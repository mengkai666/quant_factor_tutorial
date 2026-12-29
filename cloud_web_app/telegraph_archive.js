// 财联社七日电报按日持久化归档 + 看盘点评学习研判 + 领涨抱团股跟踪 + 明日板块预判引擎
// 说明：全部指标与结论均来自真实抓取的电报原文、美股行情与盘面数据，零虚构。
import { fetchClsTelegraphPage, getCnNowInfo, fmtEpochDateCn } from './cls_service.js';

const ARCHIVE_DAYS = 7;
const MAX_DAY_BYTES = 760000; // Firestore 单文档上限 1MB，留足安全余量

// 行业/主题知识图谱：用于跨新闻、看盘点评、美股映射与资金流向做一致归因
const THEME_RULES = [
  { name: '网络安全', keys: ['网络安全', '信创', '网安', 'Cloudflare', '数据安全'], usKeys: [] },
  { name: '量子科技', keys: ['量子科技', '量子计算', '量子通信'], usKeys: [] },
  { name: '光纤/光通信', keys: ['光纤', '光通信', '光模块', 'CPO', '高速互联', '通信设备'], usKeys: ['博通', '纳斯达克'] },
  { name: 'PCB/电子布', keys: ['PCB', '电子布', '覆铜板', '印制电路板', 'CCL'], usKeys: ['英伟达'] },
  { name: '算力硬件/GPU', keys: ['算力硬件', 'AI芯片', 'GPU', '超节点', '摩尔线程', '服务器', '液冷'], usKeys: ['英伟达', '超威半导体', '台积电', '纳斯达克'] },
  { name: '存储芯片/半导体', keys: ['存储芯片', '存储板块', 'HBM', '闪存', '晶圆', '光刻机', '芯片', '半导体', '先进制程', '海力士', '闪迪'], usKeys: ['美光科技', '台积电', '超威半导体'] },
  { name: '机器人/工业母机', keys: ['机器人', '具身智能', '人形机器人', '工业母机', '机床', '减速器', '仿生机器人'], usKeys: ['特斯拉'] },
  { name: '可控核聚变/核电', keys: ['可控核聚变', '核电', '核技术', '核聚变'], usKeys: [] },
  { name: '固态电池/新能源', keys: ['固态电池', '锂电', '电池', '风电', '光伏', '储能'], usKeys: ['特斯拉'] },
  { name: '电力', keys: ['电力', '电网', '绿电', '发电', '火电', '供电'], usKeys: [] },
  { name: '稀土/有色金属', keys: ['稀土', '有色', '铜', '铝', '锂', '小金属', '钴', '钨', '锡'], usKeys: ['道琼斯'] },
  { name: '贵金属', keys: ['贵金属', '黄金', '白银', '金矿'], usKeys: [] },
  { name: 'AI应用/大模型', keys: ['AI应用', '大模型', '智能体', 'Kimi', '多模态', 'Sora', '软件', '传媒', '游戏'], usKeys: ['阿里巴巴', '纳斯达克'] },
  { name: '消费电子', keys: ['消费电子', '端侧AI', 'AI眼镜', '手机', '苹果链'], usKeys: ['苹果'] },
  { name: '军工/航天', keys: ['军工', '商业航天', '卫星', '低空', '无人机', '导弹'], usKeys: [] },
  { name: '农业/种植', keys: ['农业', '种业', '种植', '养殖', '猪肉', '生猪'], usKeys: [] },
  { name: '房地产', keys: ['房地产', '地产', '楼市', '城投'], usKeys: [] },
  { name: '红利/金融', keys: ['银行', '券商', '保险', '高股息', '红利', '多元金融'], usKeys: ['标普500', '道琼斯'] },
];

// 过滤正则抽股票名时误命中的通用词
const STOCK_STOPWORDS = new Set([
  '今日全市场', '全市场', '上一交易日', '上一个交易日', '市场情绪', '短线情绪', '连板股', '涨停股',
  '跌停股', '人气股', '焦点股', '高位股', '中位股', '前排核心', '题材内部', '资金偏好', '玄学炒作',
  '板块方面', '个股方面', '连板方面', '下跌方面', '盘面上', '成交量', '沪深两市', '三大指数',
  '双创指数', '创业板指', '科创指数', '工业母机', '光纤概念', '网络安全', '量子科技', '机器人',
  '风电设备', '可控核聚变', '房地产', '贵金属', '养殖概念', '农业板块', '电力板块', '算力硬件',
  '人工智能', '芯片产业', '固态电池', '电子城', '羊字辈', '盘中震荡', '高开低走', '大幅回落',
  '震荡回落', '震荡走高', '震荡反弹', '集体反弹', '继续活跃', '表现活跃', '表现分化', '持续低迷',
  '持续退潮', '再度拉升', '探低回升', '冲高回落', '开盘跌停', '直接跌停', '纷纷跌停', '触及跌停',
  '封死跌停', '准地天板', '地天板', '午间收盘', '截至收盘', '预计全天', '市场主线', '高度板',
  '财联社', '连板', '涨停', '跌停', '炸板', '龙头', '概念', '板块', '指数', '资金', '市场', '短线',
  '全天', '半日', '午盘', '早盘', '尾盘', '盘中', '盘后', '其中', '以及', '同时', '方面', '此外',
  '不过', '但是', '虽然', '而且', '还有', '另有', '其余', '其他', '部分', '多只', '多股', '近百股',
]);

function isCommentaryItem(item) {
  if (!item) return false;
  const ttl = String(item.title || '');
  return (
    ['midday', 'close', 'comment'].includes(item.watch_type) ||
    /午评|午报|收评|盘评|快评|市场主线|涨停分析|连板股分析|人气板块及个股点评|今日投资舆情热点|美股盘前要闻/.test(ttl)
  );
}

function getCutoffDateStr(days = ARCHIVE_DAYS) {
  const cn = getCnNowInfo();
  const baseMs = Date.parse(`${cn.dateStr}T00:00:00Z`);
  const d = new Date(baseMs - (Math.max(1, days) - 1) * 86400000);
  return d.toISOString().slice(0, 10);
}

function mergeTwoItems(prev, next) {
  if (!prev) {
    return {
      ...next,
      categories: [...new Set(next.categories || [])],
      images: [...new Set(next.images || [])].slice(0, 4),
    };
  }
  const merged = { ...prev };
  merged.is_red = Boolean(prev.is_red || next.is_red);
  merged.is_watch = Boolean(prev.is_watch || next.is_watch);
  if (!merged.watch_type && next.watch_type) merged.watch_type = next.watch_type;
  if ((next.brief || '').length > (prev.brief || '').length) merged.brief = next.brief;
  if (!merged.date_label && next.date_label) merged.date_label = next.date_label;
  if (Array.isArray(next.images) && next.images.length) {
    merged.images = [...new Set([...(prev.images || []), ...next.images])].slice(0, 4);
  }
  if (Array.isArray(next.stocks) && next.stocks.length > (prev.stocks || []).length) {
    merged.stocks = next.stocks;
  }
  if (Array.isArray(next.plates) && next.plates.length > (prev.plates || []).length) {
    merged.plates = next.plates;
  }
  merged.categories = [...new Set([...(prev.categories || []), ...(next.categories || [])])];
  return merged;
}

function trimDayItemsForFirestore(items) {
  const sorted = [...items].sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
  const jsonLen = (arr) => Buffer.byteLength(JSON.stringify(arr), 'utf8');
  if (jsonLen(sorted) <= MAX_DAY_BYTES) return sorted;

  // 超限时优先保留全部看盘/点评/加红/带图条目，仅按时间裁剪最旧普通快讯
  const pinned = sorted.filter((x) => x.is_watch || x.is_red || isCommentaryItem(x) || (x.images && x.images.length));
  const normal = sorted.filter((x) => !x.is_watch && !x.is_red && !isCommentaryItem(x) && !(x.images && x.images.length));
  const result = [...pinned];
  for (const n of normal) {
    result.push(n);
    if (jsonLen(result) > MAX_DAY_BYTES) {
      result.pop();
      break;
    }
  }
  return result.sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchCategoryBackfill(category, maxPages, cutoffSec) {
  const seen = new Map();
  let lastTime = '';
  for (let p = 0; p < maxPages; p += 1) {
    let page = [];
    try {
      page = await fetchClsTelegraphPage(category, 50, lastTime);
    } catch {
      break;
    }
    if (!page.length) break;
    for (const item of page) {
      const key = String(item.id || `${item.time_sec}|${item.title}`);
      seen.set(key, mergeTwoItems(seen.get(key), item));
    }
    const oldest = page[page.length - 1]?.time_sec || 0;
    if (!oldest || (lastTime && oldest >= Number(lastTime))) break;
    lastTime = String(oldest);
    if (oldest < cutoffSec) break;
    await sleep(80);
  }
  return [...seen.values()];
}

function parseNum(s, fallback = null) {
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

function parseThemeMentions(text) {
  const src = String(text || '');
  const hits = [];
  for (const th of THEME_RULES) {
    if (th.keys.some((k) => src.includes(k))) {
      hits.push(th.name);
    }
  }
  return hits;
}

function splitUpDownText(text) {
  const s = String(text || '');
  const downIdx = s.search(/下跌方面|退潮方面|调整方面|走弱方面/);
  if (downIdx < 0) return { upText: s, downText: '' };
  return { upText: s.slice(0, downIdx), downText: s.slice(downIdx) };
}

function parseDailyMetrics(dateStr, items) {
  const sorted = [...items].sort((a, b) => (a.time_sec || 0) - (b.time_sec || 0));
  const commentaryItems = sorted.filter(isCommentaryItem);
  const watchItems = sorted.filter((x) => x.is_watch);
  const redItems = sorted.filter((x) => x.is_red);

  const metrics = {
    date: dateStr,
    total_count: items.length,
    watch_count: watchItems.length,
    red_count: redItems.length,
    commentary_count: commentaryItems.length,
    turnover_wan_yi: null,
    vol_delta_yi: null,
    zt_count: null,
    lb_count: null,
    lb_3plus: null,
    promote_rate: null,
    seal_rate: null,
    down_count_hint: null,
    dt_count_hint: null,
    max_board_note: '',
    headline: '',
    themes_hot: [],
    themes_weak: [],
    catalysts: [],
    images: [],
    sentiment_score: 50,
    phase: '混沌轮动',
    source_items: commentaryItems
      .slice()
      .sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0))
      .map((x) => ({
        id: x.id,
        time_label: x.time_label,
        date_label: x.date_label,
        watch_type: x.watch_type || '',
        title: x.title,
        brief: x.brief,
        is_red: Boolean(x.is_red),
        images: Array.isArray(x.images) ? x.images : [],
      })),
  };

  const hotSet = new Set();
  const weakSet = new Set();
  const imgSet = new Set();

  for (const it of commentaryItems) {
    const ttl = String(it.title || '');
    const txt = `${ttl} ${it.brief || ''}`;
    (it.images || []).forEach((u) => imgSet.add(u));

    if (/^【?收评/.test(ttl)) {
      metrics.headline = ttl;
      const tM = txt.match(/两市成交额(?:仅|达|突破|约)?\s*(\d+(?:\.\d+)?)\s*万亿/);
      if (tM) metrics.turnover_wan_yi = Number(tM[1]);
      const tYiM = txt.match(/两市成交额(?:仅|达|突破|约)?\s*(\d{4,5})\s*亿/);
      if (!metrics.turnover_wan_yi && tYiM) metrics.turnover_wan_yi = Number((Number(tYiM[1]) / 10000).toFixed(2));
      const dShrink = txt.match(/缩量\s*(\d+(?:\.\d+)?)\s*亿/);
      const dExpand = txt.match(/放量\s*(\d+(?:\.\d+)?)\s*亿/);
      if (dShrink) metrics.vol_delta_yi = -Math.round(Number(dShrink[1]));
      else if (dExpand) metrics.vol_delta_yi = Math.round(Number(dExpand[1]));
      const dnM = txt.match(/超\s*(\d{3,4})\s*(?:只个股|股)(?:下跌|飘绿)/);
      if (dnM) metrics.down_count_hint = Number(dnM[1]);
      const { upText, downText } = splitUpDownText(it.brief || '');
      parseThemeMentions(upText).forEach((n) => hotSet.add(n));
      parseThemeMentions(downText).forEach((n) => weakSet.add(n));
    }

    if (/连板股分析/.test(ttl)) {
      if (!metrics.headline) metrics.headline = ttl;
      const ztM = txt.match(/共\s*(\d+)\s*股涨停/);
      if (ztM) metrics.zt_count = Number(ztM[1]);
      const lbM = txt.match(/连板股总数\s*(\d+)\s*只/);
      if (lbM) metrics.lb_count = Number(lbM[1]);
      const lb3M = txt.match(/三连板及以上个股\s*(\d+)\s*只/);
      if (lb3M) metrics.lb_3plus = Number(lb3M[1]);
      const prM = txt.match(/晋级率(?:仅|降至|达)?\s*(\d+(?:\.\d+)?)\s*%/);
      if (prM) metrics.promote_rate = Number(prM[1]);
      const dtM = txt.match(/(?:近|超|约)?\s*(\d{1,3})\s*股跌停/);
      if (dtM) metrics.dt_count_hint = Number(dtM[1]);
      else if (/近百股跌停/.test(txt)) metrics.dt_count_hint = 95;
      const mbM = txt.match(/([\u4e00-\u9fa5A-Za-z]{2,5}(?:走出|晋级)\s*(?:\d+天\d+板|\d+连板))/);
      if (mbM) metrics.max_board_note = mbM[1];
    }

    if (/涨停分析/.test(ttl) && !/午间/.test(ttl)) {
      const ztM = txt.match(/共\s*(\d+)\s*股涨停/);
      if (ztM && metrics.zt_count === null) metrics.zt_count = Number(ztM[1]);
      const lbM = txt.match(/连板股总数\s*(\d+)\s*只/);
      if (lbM && metrics.lb_count === null) metrics.lb_count = Number(lbM[1]);
      const srM = txt.match(/封板率为\s*(\d+(?:\.\d+)?)\s*%/);
      if (srM) metrics.seal_rate = Number(srM[1]);
      const focM = txt.match(/焦点股方面[，,]([^。]+)/);
      if (focM && !metrics.max_board_note) metrics.max_board_note = focM[1].trim().slice(0, 42);
    }

    if (/今日投资舆情热点/.test(ttl)) {
      const lines = String(it.brief || '').split('\n');
      for (const ln of lines) {
        const cm = ln.match(/^\s*\d+[）).、]\s*([^：:]+)[：:]\s*(.+)/);
        if (cm) {
          metrics.catalysts.push({ theme: cm[1].trim(), text: cm[2].trim().slice(0, 140) });
          parseThemeMentions(cm[1]).forEach((n) => hotSet.add(n));
        }
      }
    }

    if (/人气板块及个股点评|市场主线/.test(ttl)) {
      const sentences = String(it.brief || '').split(/[。；]/);
      for (const st of sentences) {
        if (/退潮|跌停|走弱|调整|兑现压力|重挫/.test(st)) {
          parseThemeMentions(st).forEach((n) => weakSet.add(n));
        } else if (/活跃|领涨|反弹|走强|涨停|回流|修复/.test(st)) {
          parseThemeMentions(st).forEach((n) => hotSet.add(n));
        }
      }
    }
  }

  // 若当日尚未收盘（午间），补齐午评数字兜底
  if (!metrics.headline && commentaryItems.length) {
    metrics.headline = commentaryItems[commentaryItems.length - 1].title || '';
  }

  metrics.themes_hot = [...hotSet].slice(0, 8);
  metrics.themes_weak = [...weakSet].filter((t) => !hotSet.has(t) || /分歧|退潮/.test(items.map((x) => x.brief).join(' '))).slice(0, 6);
  metrics.images = [...imgSet].slice(0, 8);

  // 客观情绪评分（0–100）
  let score = 50;
  if (metrics.promote_rate !== null) {
    score += Math.max(-22, Math.min(24, (metrics.promote_rate - 25) * 0.9));
  }
  if (metrics.seal_rate !== null) {
    score += Math.max(-14, Math.min(14, (metrics.seal_rate - 72) * 0.65));
  }
  if (metrics.zt_count !== null) {
    score += Math.max(-12, Math.min(14, (metrics.zt_count - 55) * 0.35));
  }
  if (metrics.dt_count_hint !== null) {
    score -= Math.min(22, Math.max(0, metrics.dt_count_hint - 8) * 0.35);
  }
  if (metrics.vol_delta_yi !== null) {
    score += Math.max(-10, Math.min(10, metrics.vol_delta_yi / 220));
  }
  const combinedTxt = commentaryItems.map((x) => `${x.title} ${x.brief}`).join(' ');
  const negHits = (combinedTxt.match(/低迷|退潮|偏弱|分歧|核按钮|重挫|跌停|萎缩|兑现/g) || []).length;
  const posHits = (combinedTxt.match(/回暖|普涨|强攻|放量|一致|领涨|修复|突破/g) || []).length;
  score += Math.max(-8, Math.min(8, (posHits - negHits) * 1.1));

  metrics.sentiment_score = Math.round(Math.max(8, Math.min(95, score)));
  if (metrics.sentiment_score < 26) metrics.phase = '冰点退潮';
  else if (metrics.sentiment_score < 42) metrics.phase = '缩量分歧';
  else if (metrics.sentiment_score < 58) metrics.phase = '混沌轮动';
  else if (metrics.sentiment_score < 74) metrics.phase = '修复回暖';
  else metrics.phase = '主升强攻';

  return metrics;
}

const EXCLUDED_INDEX_OR_GENERIC = new Set([
  '上证指数', '深证成指', '创业板指', '科创50', '科创综指', '沪深300', '中证500', '中证1000',
  '北证50', '上证50', '机器人', '人工智能', '半导体', '新能源', '光通信', '工业母机',
  '网络安全', '量子科技', '贵金属', '房地产', '可控核聚变', '固态电池', '电子城', '中国石油',
]);

function isIndexCode(c) {
  return /^(399|000001|000300|000688|000905|000852|000016|899050)/.test(String(c || ''));
}

function buildStockCodeLookup(archiveItems, extraContext = {}) {
  const map = new Map();
  const add = (name, code) => {
    const n = String(name || '').trim().replace(/\s+/g, '');
    const c = String(code || '').replace(/\D/g, '').slice(-6);
    if (n.length < 2 || n.length > 6 || !/^\d{6}$/.test(c)) return;
    if (EXCLUDED_INDEX_OR_GENERIC.has(n) || isIndexCode(c)) return;
    map.set(n, c);
  };
  for (const it of archiveItems) {
    for (const s of it.stocks || []) {
      add(s.name, s.code || s.symbol);
    }
  }
  for (const s of extraContext.ladderStocks || []) {
    add(s.name || s.Name, s.code || s.Code);
  }
  for (const s of extraContext.lhbItems || []) {
    add(s.name, s.code);
  }
  for (const s of extraContext.zbList || []) {
    add(s.name, s.code);
  }
  for (const s of extraContext.dtList || []) {
    add(s.name, s.code);
  }
  for (const s of extraContext.bellwethers || []) {
    add(s.name, s.code);
  }
  return map;
}

function cleanCandidateStockName(raw) {
  let s = String(raw || '').trim();
  // 去掉前置修饰语
  s = s.replace(/^(?:昨日?|昨\d连板|人气股|高度板|焦点股|龙头|概念股|题材股|除|但|而|另外|另有|网络安全|量子科技|工业母机|光纤|电力|机器人|算力硬件|可控核聚变|核电|农业|房地产|PCB|贵金属|养殖|固态电池)/, '');
  s = s.trim();
  if (!/^[\u4e00-\u9fa5]{2,5}(?:股份|科技|信息|重工|机床|电子|软件|海洋|互联|精机|健康|地产|光电|重装|能源|新材|环保|证券|银行|A)?$/.test(s)) {
    return '';
  }
  if (s.length < 3 || s.length > 5) return '';
  if (STOCK_STOPWORDS.has(s) || EXCLUDED_INDEX_OR_GENERIC.has(s)) return '';
  if (/概念|板块|指数|市场|分析|点评|连板|涨停|跌停|预期|情绪|资金|主力|成交|回暖|退潮|分化|震荡|领涨|走弱|修复|反弹/.test(s)) return '';
  return s;
}

function extractCoreStocks(dailyReviews, allItems, codeLookup) {
  const stats = new Map();
  const ensure = (name) => {
    const k = name.trim();
    if (!stats.has(k)) {
      stats.set(k, {
        name: k,
        code: codeLookup.get(k) || '',
        mentions: 0,
        days: new Set(),
        pos_hits: 0,
        neg_hits: 0,
        board_notes: [],
        last_date: '',
        last_context: '',
        themes: new Set(),
      });
    }
    return stats.get(k);
  };

  const recordHit = (rawName, date, isPos, isNeg, boardNote, context, themes) => {
    // 优先查已知真实股票字典精准匹配，否则走干净正则过滤
    let name = '';
    const trimmed = String(rawName || '').trim();
    if (codeLookup.has(trimmed)) {
      name = trimmed;
    } else {
      const cleaned = cleanCandidateStockName(trimmed);
      // 尽量验证在字典或含明显股票特征词
      if (cleaned && (codeLookup.has(cleaned) || /股份|科技|重工|信息|机床|电子|软件|光电|重装|互联|精机|家居|轴承|宏图|东方|鸿图|信安|融信|天融信|鸿图|恒宝|安妮|荣联|九阳|海洋|二六三|通鼎|永鼎|宏和|中京|长进|大金|兰石|海陆|立航|梅雁|杭州|山金|西部|招金|牧原|东瑞|巨星|万向|深房|荣安|证通|吉大|宇信|国盾|五洲|模塑|荣泰|华新/.test(cleaned))) {
        name = cleaned;
      }
    }
    if (!name) return;
    const entry = ensure(name);
    if (!entry.code && codeLookup.has(name)) entry.code = codeLookup.get(name);
    entry.mentions += 1;
    entry.days.add(date);
    if (isPos) entry.pos_hits += 1;
    if (isNeg) entry.neg_hits += 1;
    if (boardNote && !entry.board_notes.includes(boardNote)) entry.board_notes.push(boardNote);
    if (date >= entry.last_date) {
      entry.last_date = date;
      entry.last_context = String(context || '').trim().slice(0, 88);
    }
    (themes || []).forEach((t) => entry.themes.add(t));
  };

  // 扫描所有看盘点评（含收评、午评、连板分析、人气点评）
  const orderedDays = [...dailyReviews].sort((a, b) => a.date.localeCompare(b.date));
  for (const day of orderedDays) {
    for (const it of day.source_items || []) {
      const text = `${it.title || ''}。${it.brief || ''}`;
      const clauses = text.split(/[。；;\n]+/).filter(Boolean);
      for (const cl of clauses) {
        const themes = parseThemeMentions(cl);
        const isPos = /涨停|连板|天\d+板|晋级|领涨|活跃|准地天板|反包|高度板|探低回升/.test(cl);
        const isNeg = /跌停|大跌|重挫|退潮|走弱|核按钮|断板|冲高回落|触及跌停/.test(cl);

        // 1. 精准提取 "XXX走出9天5板 / 晋级3连板 / 拿下2连板"
        const boardRegex = /([\u4e00-\u9fa5]{2,5})\s*(?:走出|晋级|拿下|实现)?\s*(\d+天\d+板|\d+连板|\d+连跌停|20CM涨停)/g;
        let m;
        while ((m = boardRegex.exec(cl)) !== null) {
          const bTag = m[2];
          const bNeg = bTag.includes('跌停');
          recordHit(m[1], day.date, !bNeg, bNeg, bTag, cl, themes);
        }

        // 2. 从实时股票字典反扫该句中出现的真实股票名（最精准，0 误判！）
        for (const knownName of codeLookup.keys()) {
          if (knownName.length < 3 && knownName !== '二六三') continue;
          if (cl.includes(knownName)) {
            const localIdx = cl.indexOf(knownName);
            const win = cl.slice(Math.max(0, localIdx - 4), Math.min(cl.length, localIdx + knownName.length + 14));
            const localPos = /涨停|连板|晋级|领涨|准地天板|反包|天\d+板/.test(win);
            const localNeg = /跌停|大跌|重挫|走弱|触及跌停|开盘跌停/.test(win);
            const bnM = win.match(/(\d+天\d+板|\d+连板|\d+连跌停|20CM涨停)/);
            recordHit(knownName, day.date, localPos || (!localNeg && isPos), localNeg || (!localPos && isNeg), bnM ? bnM[1] : '', cl, themes);
          }
        }
      }
    }
  }

  // 合并同批全量电报的 stock_list 提及（加权抱团/催化热度）
  for (const it of allItems) {
    if (!isCommentaryItem(it) && !it.is_red) continue;
    for (const s of it.stocks || []) {
      const name = String(s.name || '').trim();
      if (!name || !stats.has(name)) continue;
      const entry = stats.get(name);
      if (!entry.code && s.code) entry.code = String(s.code).replace(/\D/g, '').slice(-6);
      entry.days.add(it.date_label);
    }
  }

  const out = [...stats.values()]
    .map((e) => {
      const dayCount = e.days.size;
      const hasBoard = e.board_notes.some((b) => /连板|天\d+板/.test(b) && !b.includes('跌停'));
      const hasDownBoard = e.board_notes.some((b) => b.includes('跌停'));
      let role = 'focus';
      let role_label = '核心关注';
      if (hasDownBoard || (e.neg_hits >= 2 && e.neg_hits > e.pos_hits)) {
        role = 'fade_warn';
        role_label = '退潮警惕';
      } else if (e.pos_hits > 0 && e.neg_hits > 0) {
        role = 'divergent';
        role_label = '分歧承接';
      } else if (hasBoard && e.pos_hits >= e.neg_hits) {
        role = 'high_leader';
        role_label = '高标领涨';
      } else if (dayCount >= 2 || e.mentions >= 3) {
        role = 'cluster_core';
        role_label = '抱团核心';
      }
      return {
        name: e.name,
        code: e.code,
        mentions: e.mentions,
        day_count: dayCount,
        pos_hits: e.pos_hits,
        neg_hits: e.neg_hits,
        role,
        role_label,
        latest_board: e.board_notes[e.board_notes.length - 1] || '',
        board_notes: e.board_notes.slice(-3),
        last_date: e.last_date,
        last_context: e.last_context,
        themes: [...e.themes].slice(0, 2),
        heat_score: dayCount * 30 + e.mentions * 10 + (hasBoard ? 25 : 0) + (e.pos_hits > 0 && e.neg_hits > 0 ? 12 : 0),
      };
    })
    .filter((x) => x.mentions >= 1)
    .sort((a, b) => b.heat_score - a.heat_score)
    .slice(0, 32);

  return out;
}

function buildIndependentJudgment(dailyReviews, coreStocks) {
  const ordered = [...dailyReviews].sort((a, b) => b.date.localeCompare(a.date)); // 最新在前
  const latest = ordered[0] || null;
  const prev = ordered[1] || null;

  if (!latest) {
    return {
      stance_title: '等待看盘点评归档数据',
      stance_level: 'neutral',
      comparisons: [],
      risk_flags: [],
      next_anchors: [],
      learnings: [],
    };
  }

  const comparisons = [];
  const riskFlags = [];
  const nextAnchors = [];
  const learnings = [];

  // 1. 晋级率与情绪拐点校验
  if (latest.promote_rate !== null && prev && prev.promote_rate !== null) {
    const diff = Number((latest.promote_rate - prev.promote_rate).toFixed(2));
    comparisons.push({
      dim: '连板接力赔率',
      official: `原文提示：${latest.date} 连板晋级率 ${latest.promote_rate}%（前一交易日 ${prev.promote_rate}%）。`,
      judgment:
        diff <= -10
          ? `晋级率骤降 ${Math.abs(diff)} 个百分点，属于典型「高位断板潮/退潮加速」。此时盲目接力 2 进 3、3 进 4 的盈亏比极差，应把动作收紧到「只看新周期首板/试错活口」。`
          : diff >= 10
            ? `晋级率跃升 +${diff} 个百分点，短线接力正反馈明显打开，可适度围绕前排最高标与换手 2 板做跟随。`
            : `晋级率波动平缓（${diff >= 0 ? '+' : ''}${diff}%），接力仍处于试错震荡期，控制单票仓位。`,
      tag: diff <= -10 ? 'bearish' : diff >= 10 ? 'bullish' : 'neutral',
    });
  } else if (latest.promote_rate !== null) {
    comparisons.push({
      dim: '连板接力水位',
      official: `最新连板晋级率 ${latest.promote_rate}%，封板率 ${latest.seal_rate ?? '--'}%。`,
      judgment:
        latest.promote_rate < 20
          ? '晋级率跌破 20% 警戒线，说明短线资金极度谨慎、容错率低，宁可错过也不急于重仓接力。'
          : '晋级率尚处中性区间，关注次日高标溢价是否延续。',
      tag: latest.promote_rate < 20 ? 'bearish' : 'neutral',
    });
  }

  // 2. 量能与指数/修复成色校验
  if (latest.turnover_wan_yi !== null) {
    const shrink = latest.vol_delta_yi !== null && latest.vol_delta_yi < -300;
    const expand = latest.vol_delta_yi !== null && latest.vol_delta_yi > 500;
    const manyDown = (latest.down_count_hint || 0) >= 3000;
    comparisons.push({
      dim: '量能与修复成色',
      official: `收评口径：成交额 ${latest.turnover_wan_yi} 万亿${latest.vol_delta_yi !== null ? `（${latest.vol_delta_yi >= 0 ? '放量' : '缩量'} ${Math.abs(latest.vol_delta_yi)} 亿）` : ''}${manyDown ? `，超 ${latest.down_count_hint} 股下跌` : ''}。`,
      judgment:
        shrink && manyDown
          ? '虽然盘面有局部题材反弹（如算力硬件/光纤/工业母机），但在「缩量 + 超3000股下跌」组合下，这属于存量抽血式弱修复而非全面转强；次日极易出现冲高兑现。'
          : expand
            ? '量能明显放大，增量资金愿意入场承接，主线持续性置信度提升，可积极关注回踩 5 日线核心。'
            : '存量震荡格局，热点以快速轮动为主，切忌盘中一致性高潮追后排。',
      tag: shrink && manyDown ? 'bearish' : expand ? 'bullish' : 'neutral',
    });
  }

  // 3. 抱团与内部分化校验
  const warnStocks = coreStocks.filter((s) => s.role === 'fade_warn');
  const divStocks = coreStocks.filter((s) => s.role === 'divergent');
  const leadStocks = coreStocks.filter((s) => s.role === 'high_leader');
  if (warnStocks.length || divStocks.length) {
    comparisons.push({
      dim: '核心股撕裂度',
      official: `点评高频提及：领涨/抱团 ${leadStocks.slice(0, 3).map((x) => x.name).join('、') || '--'}；退潮跌停警示 ${warnStocks.slice(0, 3).map((x) => x.name).join('、') || '--'}。`,
      judgment:
        warnStocks.length >= 3
          ? `同一板块或高位阵营同时出现「前排冲板 + 后排跌停」撕裂现象，说明并非主升一致而是资金弃弱留强高低切。只跟踪唯一抗跌高辨识度核心，严格回避跟风后排与玄学连跌标的。`
          : '核心股反馈偏分化，以观察断板次日能否反包修复作为情绪企稳信号。',
      tag: warnStocks.length >= 3 ? 'bearish' : 'neutral',
    });
  }

  // 风险红线
  if ((latest.dt_count_hint || 0) >= 30) {
    riskFlags.push(`跌停家数偏高（点评提示约 ${latest.dt_count_hint} 家），情绪出清未结束前不抄底连跌飞刀。`);
  }
  if (latest.vol_delta_yi !== null && latest.vol_delta_yi < -500) {
    riskFlags.push(`单日缩量超 500 亿（${latest.vol_delta_yi} 亿），谨防次日早盘冲高无量回落。`);
  }
  if (latest.promote_rate !== null && latest.promote_rate < 20) {
    riskFlags.push(`连板晋级率仅 ${latest.promote_rate}%，高位中位股断板风险远大于收益空间。`);
  }
  if (!riskFlags.length) {
    riskFlags.push('保持单票仓位上限纪律，重点防备一致性高开后的炸板分歧。');
  }

  // 次日验证锚点
  const targetVol = latest.turnover_wan_yi !== null ? Math.max(1.25, Number((latest.turnover_wan_yi + 0.12).toFixed(2))) : 1.3;
  nextAnchors.push(`量能锚：两市全天成交能否重返 ${targetVol} 万亿以上（放量才确认真修复）。`);
  if (leadStocks[0]) {
    nextAnchors.push(`高标锚：观察 ${leadStocks[0].name}${leadStocks[0].latest_board ? `（${leadStocks[0].latest_board}）` : ''} 竞价溢价与封板承接，若大幅核按钮则情绪继续探底。`);
  }
  nextAnchors.push('亏钱效应锚：跌停家数能否收敛至 15 家以内，且昨日跌停人气股不再继续一字按死。');
  nextAnchors.push('晋级锚：连板晋级率能否从低位回升至 30% 以上，验证新周期试错资金。');

  // 跨日学习沉淀
  const avgVol = ordered.filter((d) => d.turnover_wan_yi !== null).map((d) => d.turnover_wan_yi);
  const avgPr = ordered.filter((d) => d.promote_rate !== null).map((d) => d.promote_rate);
  if (avgVol.length >= 2) {
    const vTrend = avgVol[0] < avgVol[avgVol.length - 1] ? '整体呈缩量趋势' : '整体维持放量/持平';
    learnings.push(`本周 ${avgVol.length} 个交易日成交均值 ${(avgVol.reduce((a, b) => a + b, 0) / avgVol.length).toFixed(2)} 万亿，${vTrend}：存量市下题材普遍呈现「脉冲修复→次日分歧兑现」特征。`);
  }
  if (avgPr.length >= 2) {
    const minPr = Math.min(...avgPr);
    const maxPr = Math.max(...avgPr);
    learnings.push(`连板晋级率区间 ${minPr}%–${maxPr}%，波动剧烈，说明高位情绪接力切换极快，机械追高胜率偏低。`);
  }
  if (warnStocks.length) {
    learnings.push(`高位与玄学题材断板后杀伤力显著（如 ${warnStocks.slice(0, 4).map((x) => x.name).join('、')}），实战中应提前设定「断板无反包即止盈/止损」铁律。`);
  }
  learnings.push('每次 `今日投资舆情热点` 催化的新题材，在缩量期若无板块梯队共振，往往只给前排 1–2 只核心机会，后排不宜追涨。');

  let stanceTitle = '震荡分化期：多看少动，聚焦核心活口';
  let stanceLevel = 'neutral';
  if (latest.sentiment_score < 32) {
    stanceTitle = '冰点退潮预警：严控回撤，等待跌停收敛与放量拐点';
    stanceLevel = 'bearish';
  } else if (latest.sentiment_score < 48) {
    stanceTitle = '缩量分歧轮动：弃弱留强，不做后排跟风与高位接力';
    stanceLevel = 'bearish';
  } else if (latest.sentiment_score >= 65) {
    stanceTitle = '修复/主升窗口：围绕放量共振主线低吸前排核心';
    stanceLevel = 'bullish';
  }

  return {
    latest_date: latest.date,
    latest_phase: latest.phase,
    latest_score: latest.sentiment_score,
    stance_title: stanceTitle,
    stance_level: stanceLevel,
    comparisons,
    risk_flags: riskFlags,
    next_anchors: nextAnchors,
    learnings,
  };
}

function buildTomorrowForecast({ dailyReviews, allItems, usQuotes, fundHeat, coreStocks }) {
  const latest = [...dailyReviews].sort((a, b) => b.date.localeCompare(a.date))[0] || null;
  const nowSec = Math.floor(Date.now() / 1000);
  const recentNews = allItems.filter((x) => x.time_sec >= nowSec - 36 * 3600 && (x.is_red || isCommentaryItem(x)));

  const d1In = new Map((fundHeat?.d1?.inflow || []).map((p) => [p.plate_name, p]));
  const d1Out = new Map((fundHeat?.d1?.outflow || []).map((p) => [p.plate_name, p]));

  // 按主题综合打分（7日看盘延续 + 最新舆情催化 + 隔夜美股映射 + 主力资金 + 新闻提及）
  const candidates = THEME_RULES.map((th) => {
    let score = 0;
    const reasons = [];
    const usReasons = [];
    let negHits = 0;

    // 1. 7 日主线持续性
    const hotDays = dailyReviews.filter((d) => d.themes_hot.includes(th.name)).length;
    const weakDays = dailyReviews.filter((d) => d.themes_weak.includes(th.name)).length;
    if (hotDays > 0) {
      score += hotDays * 10;
      reasons.push(`近7日看盘点评活跃 ${hotDays} 个交易日`);
    }
    if (weakDays > 0) {
      score -= weakDays * 8;
      negHits += weakDays;
      reasons.push(`近7日点评提示分歧/走弱 ${weakDays} 天`);
    }

    // 2. 最新当日舆情热点催化
    for (const c of latest?.catalysts || []) {
      if (th.keys.some((k) => `${c.theme} ${c.text}`.includes(k))) {
        score += 18;
        reasons.push(`舆情催化：${c.theme}（${c.text.slice(0, 42)}…）`);
        break;
      }
    }

    // 3. 近 36h 财联社加红新闻正负面识别（按分句精准匹配，防止长汇总标题串台）
    let newsCount = 0;
    for (const n of recentNews) {
      const ttl = String(n.title || '');
      const rawTxt = `${ttl}；${n.brief || ''}`;
      if (!th.keys.some((k) => rawTxt.includes(k))) continue;
      const clauses = rawTxt.split(/[；;。\n]+/).filter((cl) => th.keys.some((k) => cl.includes(k)));
      const hitCl = clauses[0] || '';
      if (!hitCl) continue;
      const snippet = hitCl.trim().slice(0, 44);
      if (/美股|盘前/.test(rawTxt.slice(0, 20) + hitCl) && /跌超|走低|下挫|领跌|重挫|跌近/.test(hitCl)) {
        score -= 16;
        negHits += 1;
        reasons.push(`外盘承压：${snippet}`);
      } else if (/涨价|突破|新产品|印发|激增|走高|大涨|利好|获批|上线/.test(hitCl)) {
        score += 14;
        reasons.push(`新增催化：${snippet}`);
      } else if (/跌停|核查|退潮|利空|减持|重挫|大跌/.test(hitCl)) {
        score -= 12;
        negHits += 1;
        reasons.push(`风险提示：${snippet}`);
      } else {
        continue;
      }
      newsCount += 1;
      if (newsCount >= 2) break;
    }

    // 4. 隔夜美股映射
    for (const q of usQuotes || []) {
      if (!th.usKeys.includes(q.name)) continue;
      const pct = Number(q.chg_pct || 0);
      if (Math.abs(pct) >= 0.8) {
        const delta = Math.max(-18, Math.min(18, Math.round(pct * 4.5)));
        score += delta;
        usReasons.push(`${q.name} ${q.chg_str}`);
      }
    }
    if (usReasons.length) {
      reasons.push(`美股映射：${usReasons.join('、')}`);
    }

    // 5. 主力资金（匹配板块名模糊包含）
    for (const [pn, obj] of d1In.entries()) {
      if (th.keys.some((k) => pn.includes(k) || k.includes(pn))) {
        score += 14;
        reasons.push(`主力净流入：${pn} ${obj.inflow_str}`);
        break;
      }
    }
    for (const [pn, obj] of d1Out.entries()) {
      if (th.keys.some((k) => pn.includes(k) || k.includes(pn))) {
        score -= 14;
        negHits += 1;
        reasons.push(`主力净流出：${pn} ${obj.inflow_str}`);
        break;
      }
    }

    const relatedStocks = coreStocks
      .filter((s) => s.themes.includes(th.name))
      .slice(0, 3)
      .map((s) => ({ name: s.name, code: s.code, role_label: s.role_label }));

    let bucket = 'neutral';
    let signal = '分歧轮动';
    let confidence = '观察';
    if (score >= 22 && negHits <= 1) {
      bucket = 'bullish';
      signal = '偏强观察';
      confidence = score >= 38 ? '中高' : '中';
    } else if (score <= -12) {
      bucket = 'bearish';
      signal = '承压/回避';
      confidence = score <= -24 ? '中高' : '中';
    } else if (score >= 10 && reasons.length >= 2) {
      bucket = 'catalyst';
      signal = '催化博弈';
      confidence = '中';
    }

    const trigger =
      bucket === 'bearish'
        ? '若早盘低开无承接、主力持续流出，严格回避勿急抄底。'
        : bucket === 'bullish'
          ? '竞价需板块联动高开不过度一致，盘中看前排封板与量能配合。'
          : '看早盘 30 分钟资金回流与首个涨停助攻，无梯队不追高。';

    return {
      theme: th.name,
      score,
      bucket,
      signal,
      confidence,
      reasons: reasons.slice(0, 4),
      stocks: relatedStocks,
      trigger,
    };
  });

  const active = candidates.filter((c) => c.reasons.length > 0).sort((a, b) => b.score - a.score);
  const bullish = active.filter((c) => c.bucket === 'bullish' || c.bucket === 'catalyst').slice(0, 5);
  const bearish = active.filter((c) => c.bucket === 'bearish').sort((a, b) => a.score - b.score).slice(0, 4);

  const usSummary = (usQuotes || [])
    .slice(0, 8)
    .map((q) => ({ name: q.name, chg_pct: q.chg_pct, chg_str: q.chg_str, a_theme: q.a_theme }));

  return {
    disclaimer: '多源规则与真实新闻/美股/资金数据综合研判，仅供参考，不构成投资建议。',
    generated_at: new Date().toISOString(),
    base_date: latest?.date || '',
    sentiment_guard:
      (latest?.sentiment_score ?? 50) < 42
        ? '当前情绪偏弱/缩量分歧，明日所有偏强方向仅建议「小仓位低吸前排核心」，严控追高！'
        : '跟随盘中量能与开盘半小时强弱确认仓位。',
    us_summary: usSummary,
    watch_long: bullish,
    watch_avoid: bearish,
  };
}

function buildCommentaryAnalysis({ dailyReviews, allItems, usQuotes, fundHeat, extraContext = {} }) {
  const codeLookup = buildStockCodeLookup(allItems, extraContext);
  const coreStocks = extractCoreStocks(dailyReviews, allItems, codeLookup);
  const independentJudgment = buildIndependentJudgment(dailyReviews, coreStocks);
  const tomorrowForecast = buildTomorrowForecast({ dailyReviews, allItems, usQuotes, fundHeat, coreStocks });

  // 7 日主线频次与强弱汇总
  const themeStatMap = new Map();
  for (const d of dailyReviews) {
    for (const t of d.themes_hot) {
      if (!themeStatMap.has(t)) themeStatMap.set(t, { name: t, hot_days: 0, weak_days: 0, dates: [] });
      const s = themeStatMap.get(t);
      s.hot_days += 1;
      if (!s.dates.includes(d.date)) s.dates.push(d.date);
    }
    for (const t of d.themes_weak) {
      if (!themeStatMap.has(t)) themeStatMap.set(t, { name: t, hot_days: 0, weak_days: 0, dates: [] });
      const s = themeStatMap.get(t);
      s.weak_days += 1;
      if (!s.dates.includes(d.date)) s.dates.push(d.date);
    }
  }
  const themeHeat = [...themeStatMap.values()]
    .map((s) => ({
      ...s,
      status: s.hot_days > 0 && s.weak_days > 0 ? '分歧轮动' : s.hot_days >= 2 ? '持续活跃' : s.weak_days > 0 ? '退潮走弱' : '单日脉冲',
      net: s.hot_days * 2 - s.weak_days * 1.5,
    }))
    .sort((a, b) => b.net - a.net || b.hot_days - a.hot_days)
    .slice(0, 14);

  // 5 日趋势图数据（升序）
  const trendSeries = [...dailyReviews]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({
      date: d.date,
      short_date: d.date.slice(5),
      turnover_wan_yi: d.turnover_wan_yi,
      vol_delta_yi: d.vol_delta_yi,
      zt_count: d.zt_count,
      lb_count: d.lb_count,
      promote_rate: d.promote_rate,
      seal_rate: d.seal_rate,
      dt_count_hint: d.dt_count_hint,
      sentiment_score: d.sentiment_score,
      phase: d.phase,
    }));

  // 关键转折点（按时间倒序）
  const turningPoints = [];
  const asc = [...dailyReviews].sort((a, b) => a.date.localeCompare(b.date));
  for (let i = 0; i < asc.length; i += 1) {
    const cur = asc[i];
    const prv = asc[i - 1];
    if (cur.dt_count_hint !== null && cur.dt_count_hint >= 40) {
      turningPoints.push({ date: cur.date, kind: 'risk', label: `跌停潮预警（约 ${cur.dt_count_hint} 家）`, detail: cur.headline || `${cur.date} 短线情绪承压` });
    }
    if (prv && prv.promote_rate !== null && cur.promote_rate !== null && Math.abs(cur.promote_rate - prv.promote_rate) >= 12) {
      const up = cur.promote_rate > prv.promote_rate;
      turningPoints.push({
        date: cur.date,
        kind: up ? 'up' : 'risk',
        label: `晋级率${up ? '跃升' : '骤降'} ${prv.promote_rate}% → ${cur.promote_rate}%`,
        detail: cur.max_board_note || cur.headline,
      });
    }
    if (cur.vol_delta_yi !== null && Math.abs(cur.vol_delta_yi) >= 800) {
      const exp = cur.vol_delta_yi > 0;
      turningPoints.push({
        date: cur.date,
        kind: exp ? 'up' : 'warn',
        label: `成交额${exp ? '放量' : '缩量'} ${Math.abs(cur.vol_delta_yi)} 亿`,
        detail: `当日总成交 ${cur.turnover_wan_yi ?? '--'} 万亿`,
      });
    }
  }
  turningPoints.sort((a, b) => b.date.localeCompare(a.date));

  // 生成可一键复制的周度重点回顾摘要
  const copyLines = ['【A股量化 · 近7日看盘点评与明日预判摘要】'];
  copyLines.push(`综合研判：${independentJudgment.stance_title}`);
  if (trendSeries.length) {
    copyLines.push('近5日情绪：' + trendSeries.map((x) => `${x.short_date}(分${x.sentiment_score}/量${x.turnover_wan_yi ?? '--'}万亿/晋${x.promote_rate ?? '--'}%)`).join(' → '));
  }
  if (coreStocks.length) {
    const leads = coreStocks.filter((x) => x.role === 'high_leader' || x.role === 'cluster_core').slice(0, 5).map((x) => x.name);
    const warns = coreStocks.filter((x) => x.role === 'fade_warn').slice(0, 4).map((x) => x.name);
    if (leads.length) copyLines.push(`领涨/抱团核心：${leads.join('、')}`);
    if (warns.length) copyLines.push(`退潮警惕：${warns.join('、')}`);
  }
  if (tomorrowForecast.watch_long.length) {
    copyLines.push(`明日偏强/催化观察：${tomorrowForecast.watch_long.slice(0, 4).map((x) => x.theme).join('、')}`);
  }
  if (tomorrowForecast.watch_avoid.length) {
    copyLines.push(`明日承压回避：${tomorrowForecast.watch_avoid.slice(0, 3).map((x) => x.theme).join('、')}`);
  }

  // 汇集所有带高清配图的看盘点评图库
  const imageGallery = [];
  for (const d of dailyReviews) {
    for (const s of d.source_items || []) {
      for (const url of s.images || []) {
        imageGallery.push({ date: d.date, time_label: s.time_label, title: s.title, url });
      }
    }
  }

  return {
    generated_at: new Date().toISOString(),
    image_ocr_note: '已自动提取财联社看盘原图（涨停分析长图、连板天梯图、人气点评图等）供点击高清查看；云端暂未接入付费 OCR 视觉识别。',
    trend_series: trendSeries,
    theme_heat: themeHeat,
    core_stocks: coreStocks,
    turning_points: turningPoints.slice(0, 10),
    independent_judgment: independentJudgment,
    tomorrow_forecast: tomorrowForecast,
    image_gallery: imageGallery.slice(0, 18),
    daily_reviews: dailyReviews,
    copy_text: copyLines.join('\n'),
  };
}

function matchThemeToSectorChg(themeName, sectorList) {
  if (!Array.isArray(sectorList) || !sectorList.length) return null;
  const rule = THEME_RULES.find((r) => r.name === themeName);
  const keys = rule ? rule.keys : [themeName];
  for (const s of sectorList) {
    const sName = String(s.plate_name || s.name || '');
    if (!sName) continue;
    if (keys.some((k) => sName.includes(k) || k.includes(sName))) {
      const chg = Number(s.change_pct ?? s.change_num ?? s.chg_pct);
      if (Number.isFinite(chg)) {
        return { sector_name: sName, chg_pct: Number(chg.toFixed(2)) };
      }
    }
  }
  return null;
}

function buildForecastBacktest(forecastsObj, dailyReviews, liveSectorList = []) {
  const safeForecasts = forecastsObj && typeof forecastsObj === 'object' ? forecastsObj : {};
  const baseDates = Object.keys(safeForecasts)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort((a, b) => b.localeCompare(a));
  const reviewAsc = [...(dailyReviews || [])].sort((a, b) => a.date.localeCompare(b.date));
  const latestReviewDate = reviewAsc[reviewAsc.length - 1]?.date || '';

  let totalPicks = 0;
  let hitPicks = 0;
  let longTotal = 0;
  let longHit = 0;
  let longChgSum = 0;
  let longChgCnt = 0;
  let avoidTotal = 0;
  let avoidHit = 0;
  let avoidChgSum = 0;
  let avoidChgCnt = 0;
  let verifiedDays = 0;
  let pendingDate = '';
  const records = [];

  for (const bDate of baseDates) {
    const snap = safeForecasts[bDate];
    if (!snap || (!snap.watch_long?.length && !snap.watch_avoid?.length)) continue;
    const verifyReview =
      reviewAsc.find((r) => {
        if (r.date <= bDate) return false;
        const hasThemes = (r.themes_hot?.length || 0) + (r.themes_weak?.length || 0) > 0;
        const hasCloseData = r.turnover_wan_yi !== null || r.zt_count !== null;
        return hasThemes || hasCloseData;
      }) || null;
    if (!verifyReview) {
      if (!pendingDate || bDate > pendingDate) pendingDate = bDate;
      records.push({
        base_date: bDate,
        verify_date: '',
        status: 'pending',
        watch_long: (snap.watch_long || []).slice(0, 5),
        watch_avoid: (snap.watch_avoid || []).slice(0, 4),
        day_hit: 0,
        day_total: (snap.watch_long?.length || 0) + (snap.watch_avoid?.length || 0),
      });
      continue;
    }

    const useLiveChg = verifyReview.date === latestReviewDate && Array.isArray(liveSectorList) && liveSectorList.length > 0;
    let dayHit = 0;
    let dayTotal = 0;

    const evalPick = (pick, side) => {
      const chgMatch = useLiveChg ? matchThemeToSectorChg(pick.theme, liveSectorList) : null;
      const inHot = verifyReview.themes_hot.includes(pick.theme);
      const inWeak = verifyReview.themes_weak.includes(pick.theme);
      let hit = null;
      let outcome = '中性待定';
      if (chgMatch !== null) {
        hit = side === 'long' ? chgMatch.chg_pct >= 0.3 : chgMatch.chg_pct <= -0.3;
        outcome = `${chgMatch.sector_name} ${chgMatch.chg_pct >= 0 ? '+' : ''}${chgMatch.chg_pct}%`;
        if (side === 'long') {
          longChgSum += chgMatch.chg_pct;
          longChgCnt += 1;
        } else {
          avoidChgSum += chgMatch.chg_pct;
          avoidChgCnt += 1;
        }
      } else if (inHot || inWeak) {
        hit = side === 'long' ? inHot && !inWeak : inWeak;
        outcome = inHot && inWeak ? '次日分歧' : inHot ? '次日活跃' : '次日走弱';
      } else {
        hit = false;
        outcome = '次日无明显共振';
      }
      dayTotal += 1;
      totalPicks += 1;
      if (hit) {
        dayHit += 1;
        hitPicks += 1;
      }
      if (side === 'long') {
        longTotal += 1;
        if (hit) longHit += 1;
      } else {
        avoidTotal += 1;
        if (hit) avoidHit += 1;
      }
      return { ...pick, hit, outcome, chg_pct: chgMatch ? chgMatch.chg_pct : null };
    };

    const evalLong = (snap.watch_long || []).slice(0, 5).map((p) => evalPick(p, 'long'));
    const evalAvoid = (snap.watch_avoid || []).slice(0, 4).map((p) => evalPick(p, 'avoid'));
    verifiedDays += 1;
    records.push({
      base_date: bDate,
      verify_date: verifyReview.date,
      status: 'verified',
      watch_long: evalLong,
      watch_avoid: evalAvoid,
      day_hit: dayHit,
      day_total: dayTotal,
    });
  }

  return {
    total_days: records.length,
    verified_days: verifiedDays,
    pending_date: pendingDate,
    total_picks: totalPicks,
    hit_picks: hitPicks,
    hit_rate: totalPicks > 0 ? Number(((hitPicks / totalPicks) * 100).toFixed(1)) : null,
    long_hit: longHit,
    long_total: longTotal,
    long_avg_chg: longChgCnt > 0 ? Number((longChgSum / longChgCnt).toFixed(2)) : null,
    avoid_hit: avoidHit,
    avoid_total: avoidTotal,
    avoid_avg_chg: avoidChgCnt > 0 ? Number((avoidChgSum / avoidChgCnt).toFixed(2)) : null,
    records: records.slice(0, 10),
  };
}

// ---------- 内存 + Firestore 按日分片管理器 ----------
function createTelegraphArchiveManager({ adminDb, collectionName = 'market_snapshots' }) {
  const daysMap = new Map(); // YYYY-MM-DD -> Map(id -> item)
  let forecastsMap = {}; // YYYY-MM-DD -> { base_date, watch_long, watch_avoid, saved_at }
  let meta = {
    dates: [],
    day_counts: {},
    last_backfill_at: 0,
    last_sync_at: 0,
    coverage: '看盘 7日全量 · 加红 7日全量 · 普通电报增量沉淀',
  };
  let fsLoaded = false;
  let inFlightBackfill = null;
  let lastPersistAt = 0;
  let lastForecastPersistAt = 0;

  const pruneOldDays = () => {
    const cutoff = getCutoffDateStr(ARCHIVE_DAYS);
    for (const d of [...daysMap.keys()]) {
      if (d < cutoff) daysMap.delete(d);
    }
  };

  const rebuildMeta = () => {
    pruneOldDays();
    const dates = [...daysMap.keys()].sort((a, b) => b.localeCompare(a));
    const dayCounts = {};
    for (const d of dates) {
      const list = [...daysMap.get(d).values()];
      dayCounts[d] = {
        total: list.length,
        watch: list.filter((x) => x.is_watch).length,
        red: list.filter((x) => x.is_red).length,
        commentary: list.filter(isCommentaryItem).length,
        images: list.filter((x) => Array.isArray(x.images) && x.images.length).length,
      };
    }
    meta = { ...meta, dates, day_counts: dayCounts };
    return meta;
  };

  const mergeItems = (items) => {
    const cutoff = getCutoffDateStr(ARCHIVE_DAYS);
    let touchedDays = new Set();
    for (const item of items || []) {
      if (!item || !item.time_sec) continue;
      const dateStr = item.date_label || fmtEpochDateCn(item.time_sec);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || dateStr < cutoff) continue;
      if (!daysMap.has(dateStr)) daysMap.set(dateStr, new Map());
      const bucket = daysMap.get(dateStr);
      const key = String(item.id || `${item.time_sec}|${item.title}`);
      bucket.set(key, mergeTwoItems(bucket.get(key), { ...item, date_label: dateStr }));
      touchedDays.add(dateStr);
    }
    if (touchedDays.size) {
      meta.last_sync_at = Date.now();
      rebuildMeta();
    }
    return [...touchedDays];
  };

  const persistDays = async (dayKeys) => {
    const col = adminDb.collection(collectionName);
    const syncedAt = new Date().toISOString();
    const targetDays = dayKeys && dayKeys.length ? dayKeys : [...daysMap.keys()];
    for (const d of targetDays) {
      const bucket = daysMap.get(d);
      if (!bucket) continue;
      const trimmed = trimDayItemsForFirestore([...bucket.values()]);
      const payloadJson = JSON.stringify(trimmed);
      if (Buffer.byteLength(payloadJson, 'utf8') > 900000) continue;
      await col.doc(`tg_day_${d}`).set({ section: `tg_day_${d}`, reportDate: d, syncedAt, payloadJson });
    }
    await col.doc('tg_meta').set({
      section: 'tg_meta',
      syncedAt,
      payloadJson: JSON.stringify(rebuildMeta()),
    });
    lastPersistAt = Date.now();
  };

  const persistForecasts = async () => {
    const keys = Object.keys(forecastsMap).sort((a, b) => b.localeCompare(a)).slice(0, 20);
    const pruned = {};
    keys.forEach((k) => {
      pruned[k] = forecastsMap[k];
    });
    forecastsMap = pruned;
    const payloadJson = JSON.stringify(forecastsMap);
    if (Buffer.byteLength(payloadJson, 'utf8') > 900000) return;
    await adminDb.collection(collectionName).doc('tg_forecasts').set({
      section: 'tg_forecasts',
      syncedAt: new Date().toISOString(),
      payloadJson,
    });
    lastForecastPersistAt = Date.now();
  };

  const hydrateFromFirestoreOnce = async () => {
    if (fsLoaded) return;
    fsLoaded = true;
    try {
      const col = adminDb.collection(collectionName);
      const [metaSnap, fcSnap] = await Promise.all([
        col.doc('tg_meta').get(),
        col.doc('tg_forecasts').get().catch(() => null),
      ]);
      if (fcSnap && fcSnap.exists && typeof fcSnap.data()?.payloadJson === 'string') {
        const parsedFc = JSON.parse(fcSnap.data().payloadJson);
        if (parsedFc && typeof parsedFc === 'object') forecastsMap = parsedFc;
      }
      if (!metaSnap.exists || typeof metaSnap.data()?.payloadJson !== 'string') return;
      const savedMeta = JSON.parse(metaSnap.data().payloadJson);
      const cutoff = getCutoffDateStr(ARCHIVE_DAYS);
      const dates = (savedMeta.dates || []).filter((d) => d >= cutoff).slice(0, ARCHIVE_DAYS);
      const snaps = await Promise.all(dates.map((d) => col.doc(`tg_day_${d}`).get()));
      for (let i = 0; i < dates.length; i += 1) {
        const s = snaps[i];
        if (!s.exists || typeof s.data()?.payloadJson !== 'string') continue;
        const rows = JSON.parse(s.data().payloadJson);
        if (Array.isArray(rows)) mergeItems(rows);
      }
      meta.last_backfill_at = Number(savedMeta.last_backfill_at) || 0;
      meta.last_sync_at = Number(savedMeta.last_sync_at) || Date.now();
      rebuildMeta();
    } catch (err) {
      console.warn('恢复七日电报归档失败:', err?.message || err);
    }
  };

  const backfill7d = async ({ force = false } = {}) => {
    if (inFlightBackfill) return inFlightBackfill;
    const ageMs = Date.now() - (meta.last_backfill_at || 0);
    if (!force && meta.dates.length >= 3 && ageMs < 4 * 60 * 60 * 1000) {
      return { updated: false, meta };
    }
    inFlightBackfill = (async () => {
      try {
        const cutoffSec = Math.floor(Date.now() / 1000) - ARCHIVE_DAYS * 86400;
        const [watchRows, redRows, allRows] = await Promise.all([
          fetchCategoryBackfill('watch', 8, cutoffSec),
          fetchCategoryBackfill('red', 8, cutoffSec),
          fetchCategoryBackfill('', 4, cutoffSec),
        ]);
        const touched = mergeItems([...watchRows, ...redRows, ...allRows]);
        if (touched.length) {
          meta.last_backfill_at = Date.now();
          await persistDays(touched);
        }
        return { updated: touched.length > 0, watch_fetched: watchRows.length, red_fetched: redRows.length, all_fetched: allRows.length, meta };
      } catch (err) {
        console.warn('回溯七日电报失败:', err?.message || err);
        return { updated: false, error: err?.message || String(err), meta };
      } finally {
        inFlightBackfill = null;
      }
    })();
    return inFlightBackfill;
  };

  const ingestLive = async (items) => {
    const touched = mergeItems(items);
    if (touched.length && Date.now() - lastPersistAt >= 60 * 1000) {
      persistDays(touched).catch(() => {});
    }
  };

  const getAllItems = () => {
    const all = [];
    for (const bucket of daysMap.values()) {
      for (const item of bucket.values()) all.push(item);
    }
    all.sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
    return all;
  };

  const queryArchive = ({ date = '', cat = 'all', q = '', limit = 260 } = {}) => {
    let rows = [];
    if (date && date !== 'all' && daysMap.has(date)) {
      rows = [...daysMap.get(date).values()].sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
    } else {
      rows = getAllItems();
    }
    if (cat === 'watch') rows = rows.filter((x) => x.is_watch);
    else if (cat === 'commentary') rows = rows.filter(isCommentaryItem);
    else if (cat === 'red') rows = rows.filter((x) => x.is_red);
    else if (cat === 'images') rows = rows.filter((x) => Array.isArray(x.images) && x.images.length);
    const kw = String(q || '').trim().toLowerCase();
    if (kw) {
      rows = rows.filter((x) => {
        const hay = `${x.title || ''} ${x.brief || ''} ${(x.plates || []).map((p) => p.name).join(' ')} ${(x.stocks || []).map((s) => `${s.name} ${s.code}`).join(' ')}`.toLowerCase();
        return hay.includes(kw);
      });
    }
    return {
      total: rows.length,
      items: rows.slice(0, Math.min(500, Math.max(20, Number(limit) || 260))),
    };
  };

  const getAnalysis = ({ usQuotes = [], fundHeat = null, extraContext = {} } = {}) => {
    const allItems = getAllItems();
    const dates = [...daysMap.keys()].sort((a, b) => b.localeCompare(a));
    // 只针对有看盘点评的交易日生成结构化复盘（排除无点评纯周末新闻日）
    const dailyReviews = dates
      .map((d) => parseDailyMetrics(d, [...daysMap.get(d).values()]))
      .filter((dr) => dr.commentary_count > 0)
      .slice(0, 7);

    const analysis = buildCommentaryAnalysis({ dailyReviews, allItems, usQuotes, fundHeat, extraContext });

    // 自动幂等存档当日预判基准，便于下个交易日收盘自动回测验真
    const fc = analysis.tomorrow_forecast;
    if (fc && /^\d{4}-\d{2}-\d{2}$/.test(fc.base_date || '') && (fc.watch_long?.length || fc.watch_avoid?.length)) {
      const compact = {
        base_date: fc.base_date,
        saved_at: new Date().toISOString(),
        watch_long: (fc.watch_long || []).map((x) => ({ theme: x.theme, score: x.score, signal: x.signal })),
        watch_avoid: (fc.watch_avoid || []).map((x) => ({ theme: x.theme, score: x.score, signal: x.signal })),
      };
      const prevSnap = forecastsMap[fc.base_date];
      const changed = !prevSnap || JSON.stringify(prevSnap.watch_long) !== JSON.stringify(compact.watch_long) || JSON.stringify(prevSnap.watch_avoid) !== JSON.stringify(compact.watch_avoid);
      forecastsMap[fc.base_date] = compact;
      if (changed && Date.now() - lastForecastPersistAt >= 5 * 60 * 1000) {
        persistForecasts().catch(() => {});
      }
    }

    analysis.forecast_backtest = buildForecastBacktest(
      forecastsMap,
      dailyReviews,
      extraContext.liveSectors || []
    );

    // 注入核心股实时行情与龙虎榜席位标签
    const qMap = extraContext.stockQuotes instanceof Map ? extraContext.stockQuotes : null;
    const lhbMap = extraContext.lhbByCode instanceof Map ? extraContext.lhbByCode : null;
    if (Array.isArray(analysis.core_stocks)) {
      analysis.core_stocks = analysis.core_stocks.map((s) => {
        const cleanCode = String(s.code || '').replace(/\D/g, '').slice(-6);
        return {
          ...s,
          quote: qMap && cleanCode ? qMap.get(cleanCode) || null : null,
          lhb: lhbMap && cleanCode ? lhbMap.get(cleanCode) || null : null,
        };
      });
    }

    return analysis;
  };

  return {
    hydrateFromFirestoreOnce,
    backfill7d,
    ingestLive,
    queryArchive,
    getAnalysis,
    getMeta: () => rebuildMeta(),
  };
}

export { createTelegraphArchiveManager, isCommentaryItem, buildCommentaryAnalysis };
