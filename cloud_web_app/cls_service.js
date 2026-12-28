// 财联社实时融合服务 + 开盘啦严重异动偏离值实时直连模块
// 说明：复用主仓库 src/data_sources/cls_client.py 与 kaipanla_client.py 已验证的匿名协议
import crypto from 'node:crypto';

const CLS_QUOTE_BASE = 'https://x-quote.cls.cn';
const CLS_CONTENT_BASE = 'https://api3.cls.cn';
const CLS_WEB_TELEGRAPH = 'https://www.cls.cn/v1/roll/get_roll_list';
const KPL_BASE_URL = 'https://apphwshhq.kaipanhong.com/w1/api/index.php';

const CLS_COMMON = {
  app: 'cailianpress',
  sv: '8.5.4',
  os: 'android',
  mb: 'nubia-NX709J',
  ov: '28',
  channel: '8',
  sign: '5b4c4c6a3b9db1dd279a0d713111c4d0',
  motif: '0',
  net: '',
  province_code: '4107',
  uid: '',
  token: '',
};

const US_TARGETS = [
  { key: 'us.IXIC', name: '纳斯达克', kind: 'index', a_theme: 'AI算力/科技成长' },
  { key: 'us.INX', name: '标普500', kind: 'index', a_theme: '全球风险偏好' },
  { key: 'us.DJI', name: '道琼斯', kind: 'index', a_theme: '传统周期/价值' },
  { key: 'usNVDA', name: '英伟达', kind: 'stock', a_theme: 'GPU/算力芯片/CPO' },
  { key: 'usTSLA', name: '特斯拉', kind: 'stock', a_theme: '人形机器人/智驾' },
  { key: 'usMU', name: '美光科技', kind: 'stock', a_theme: '存储芯片/HBM' },
  { key: 'usAMD', name: '超威半导体', kind: 'stock', a_theme: 'AI芯片/服务器' },
  { key: 'usAVGO', name: '博通', kind: 'stock', a_theme: '光通信/高速互联' },
  { key: 'usTSM', name: '台积电', kind: 'stock', a_theme: '晶圆代工/光刻机' },
  { key: 'usAAPL', name: '苹果', kind: 'stock', a_theme: '消费电子/端侧AI' },
  { key: 'usBABA', name: '阿里巴巴', kind: 'stock', a_theme: '中概电商/国产AI云' },
];

function webSign(params) {
  const qs = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  const sha1 = crypto.createHash('sha1').update(qs, 'utf8').digest('hex');
  return crypto.createHash('md5').update(sha1, 'utf8').digest('hex');
}

function toMarketSymbol(code) {
  const raw = String(code || '').trim();
  if (/^(sh|sz|bj)\d{6}$/i.test(raw)) return raw.toLowerCase();
  const digits = raw.replace(/\D/g, '').slice(-6).padStart(6, '0');
  if (digits.startsWith('6') || digits.startsWith('5')) return `sh${digits}`;
  if (digits.startsWith('8') || digits.startsWith('4') || digits.startsWith('92')) return `bj${digits}`;
  return `sz${digits}`;
}

function parseNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function parseOptNum(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

async function fetchJson(url, headers = {}, timeoutMs = 6500) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'okhttp/4.9.3', ...headers },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function buildClsUrl(base, path, extra = {}) {
  const u = new URL(`${base}${path}`);
  Object.entries({ ...CLS_COMMON, ...extra }).forEach(([k, v]) => {
    u.searchParams.set(k, String(v ?? ''));
  });
  return u.toString();
}

function fmtEpochTimeHHMM(sec) {
  const ts = Number(sec);
  if (!Number.isFinite(ts) || ts <= 0) return '--:--';
  const d = new Date(ts * 1000);
  return d.toLocaleTimeString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });
}

function stripHtml(raw) {
  return decodeHtmlEntities(
    String(raw || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getCnNowInfo() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  }).formatToParts(now);
  const m = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const hour = Number(m.hour) === 24 ? 0 : Number(m.hour);
  const minute = Number(m.minute);
  return {
    dateStr: `${m.year}-${m.month}-${m.day}`,
    mmdd: `${m.month}-${m.day}`,
    hhmm: hour * 100 + minute,
    isWeekend: m.weekday === 'Sat' || m.weekday === 'Sun',
  };
}

function fmtEpochDateCn(sec) {
  const ts = Number(sec);
  if (!Number.isFinite(ts) || ts <= 0) return '';
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date(ts * 1000));
}

function classifyWatchType(title, content) {
  const ttl = String(title || '').trim();
  const full = `${ttl} ${content || ''}`;
  // 先匹配盘中量能节点，防止「预计全天成交」被误判为收评
  if (/成交额突破|开盘半小时|预计全天成交|预计两市全天成交|两市缩量|两市放量/.test(ttl)) return 'turnover';
  if (/^【?(午评|午报|午间收盘|午间涨停分析)|午间涨停分析|早盘盘面回顾/.test(ttl)) return 'midday';
  if (/^【?(收评|收盘|收盘总结|盘后)|收盘涨停分析|连板股分析|【收评】/.test(ttl) && !/预计|开盘|早盘|半日|午间/.test(ttl)) return 'close';
  if (/\d+点(半)?快评|市场主线：|盘中快评|盘面回顾/.test(ttl)) return 'comment';
  if (/主力资金监控|净流入超|净流出超|净买入超|净卖出超/.test(ttl)) return 'fund';
  if (/涨停分析|连板|涨停|跌停|炸板|封板率/.test(ttl)) return 'limit';
  if (/成交额突破|预计全天成交/.test(full)) return 'turnover';
  return '';
}

function extractRollImages(r) {
  const candidates = [];
  if (Array.isArray(r.images)) candidates.push(...r.images);
  if (typeof r.img === 'string' && r.img.trim()) candidates.push(...r.img.split(','));
  if (Array.isArray(r.imgs)) candidates.push(...r.imgs);
  const contentHtml = String(r.content || '');
  const htmlMatches = contentHtml.match(/<img[^>]+src=["']([^"']+)["']/gi) || [];
  for (const m of htmlMatches) {
    const srcM = m.match(/src=["']([^"']+)["']/i);
    if (srcM?.[1]) candidates.push(srcM[1]);
  }
  const seen = new Set();
  const out = [];
  for (const raw of candidates) {
    const u = String(raw || '').trim();
    if (!u || !/^https?:\/\//i.test(u)) continue;
    if (/\/share\/roll\.png|\/share\/cls|default_share|favicon/i.test(u)) continue;
    if (seen.has(u)) continue;
    seen.add(u);
    out.push(u);
    if (out.length >= 4) break;
  }
  return out;
}

function normalizeRolls(rolls, extraCategory = '') {
  const out = [];
  for (const r of rolls || []) {
    if (!r || typeof r !== 'object' || r.is_ad) continue;
    let title = stripHtml(r.title || '');
    const contentClean = stripHtml(r.content || r.brief || '');
    const briefClean = stripHtml(r.brief || '');
    if (!title && !contentClean) continue;
    if (!title && contentClean) {
      title = contentClean.split('】')[0].replace(/^【/, '').trim().slice(0, 80);
    }
    const level = String(r.level || 'C').trim().toUpperCase();
    const ctime = parseNum(r.ctime, 0);
    const plates = (Array.isArray(r.plate_list) ? r.plate_list : [])
      .filter((p) => p && p.name)
      .slice(0, 5)
      .map((p) => ({ code: String(p.code || ''), name: String(p.name || '') }));
    const stocks = (Array.isArray(r.stock_list) ? r.stock_list : [])
      .filter((s) => s && (s.name || s.Name))
      .slice(0, 8)
      .map((s) => {
        const sc = String(s.StockID || s.code || '').trim();
        const digits = sc.replace(/\D/g, '').slice(-6);
        return {
          code: digits || sc,
          symbol: digits ? toMarketSymbol(digits) : sc,
          name: String(s.name || s.Name || ''),
        };
      });
    const images = extractRollImages(r);
    const watchType = extraCategory === 'watch' ? classifyWatchType(title, contentClean) : classifyWatchType(title, '');
    const isLongRecap =
      watchType === 'midday' ||
      watchType === 'close' ||
      watchType === 'comment' ||
      /人气板块及个股点评|今日投资舆情热点|美股盘前要闻|涨停分析|连板股分析/.test(title);
    const baseText = briefClean || contentClean;
    const isRed = level === 'A' || level === 'B';
    const cats = [];
    if (extraCategory) cats.push(extraCategory);
    if (isRed && !cats.includes('red')) cats.push('red');
    out.push({
      id: r.id || `${ctime}-${title.slice(0, 12)}`,
      title,
      brief: (isLongRecap ? contentClean : baseText).slice(0, isLongRecap ? 1200 : 240),
      time_sec: ctime,
      date_label: fmtEpochDateCn(ctime),
      time_label: fmtEpochTimeHHMM(ctime),
      level,
      is_red: isRed,
      is_top: Boolean(r.is_top),
      is_watch: extraCategory === 'watch',
      watch_type: watchType,
      categories: cats,
      reading_num: parseNum(r.reading_num, 0),
      images,
      plates,
      stocks,
    });
  }
  return out;
}

function mergeTelegraphs(allRolls, redRolls, watchRolls = []) {
  const byKey = new Map();
  for (const item of [...(watchRolls || []), ...(redRolls || []), ...(allRolls || [])]) {
    const key = String(item.id || `${item.time_sec}|${item.title}`);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, {
        ...item,
        categories: [...(item.categories || [])],
        images: [...(item.images || [])],
      });
    } else {
      existing.is_red = existing.is_red || item.is_red;
      existing.is_watch = existing.is_watch || item.is_watch;
      if (!existing.watch_type && item.watch_type) existing.watch_type = item.watch_type;
      if ((item.brief || '').length > (existing.brief || '').length) existing.brief = item.brief;
      if (Array.isArray(item.images) && item.images.length) {
        existing.images = [...new Set([...(existing.images || []), ...item.images])].slice(0, 4);
      }
      const mergedCats = new Set([...(existing.categories || []), ...(item.categories || [])]);
      existing.categories = [...mergedCats];
    }
  }
  const merged = [...byKey.values()];
  merged.sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
  return merged.slice(0, 95);
}

async function fetchClsTelegraphPage(category = '', rn = 50, lastTime = '') {
  const params = {
    app: 'CailianpressWeb',
    category: String(category || ''),
    last_time: String(lastTime || ''),
    os: 'web',
    rn: String(Math.min(50, Math.max(10, Number(rn) || 40))),
    sv: '8.4.6',
  };
  if (lastTime) {
    params.refresh_type = '1';
  }
  params.sign = webSign(params);
  const u = new URL(CLS_WEB_TELEGRAPH);
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  const json = await fetchJson(u.toString(), {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    Referer: 'https://www.cls.cn/telegraph',
  }, 8000);
  if (json.errno !== 0 && json.errno !== 200 && json.errno !== undefined) return [];
  return normalizeRolls(json.data?.roll_data || [], category);
}

async function fetchClsTelegraph(category = '', rn = 25) {
  return fetchClsTelegraphPage(category, rn, '');
}

async function fetchClsFundHeat(days = 1, rever = 0, num = 8) {
  const url = buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/plate/fund_heat', {
    way: 'money_inflow',
    num,
    days,
    rever,
  });
  const json = await fetchJson(url);
  if (json.code !== 200 && json.code !== 0) return [];
  return (Array.isArray(json.data) ? json.data : [])
    .filter((p) => p && typeof p === 'object' && p.secu_name)
    .map((p) => ({
      plate_code: String(p.secu_code || ''),
      plate_name: String(p.secu_name || ''),
      change_str: String(p.change || ''),
      change_num: parseNum(p.change_num, 0),
      inflow_str: String(p.money_inflow || ''),
      inflow_num: parseNum(p.money_inflow_num, 0),
    }));
}

async function fetchUsMarketQuotes() {
  const query = US_TARGETS.map((t) => t.key).join(',');
  const metaMap = new Map(US_TARGETS.map((t) => [t.key, t]));
  const res = await fetch(`https://qt.gtimg.cn/q=${query}`, {
    signal: AbortSignal.timeout(6500),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const txt = await res.text();
  const out = [];
  for (const rawLine of txt.split(';')) {
    const line = rawLine.trim();
    if (!line || !line.includes('=')) continue;
    const eq = line.indexOf('=');
    const key = line.slice(0, eq).replace(/^v_/, '').trim();
    const meta = metaMap.get(key);
    if (!meta) continue;
    const parts = line.slice(eq + 1).trim().replace(/^"|"$/g, '').split('~');
    if (parts.length < 34) continue;
    const lastPx = parseNum(parts[3], NaN);
    const chgPct = parseNum(parts[32], NaN);
    if (!Number.isFinite(lastPx) || !Number.isFinite(chgPct)) continue;
    out.push({
      symbol: key,
      name: meta.name,
      kind: meta.kind,
      a_theme: meta.a_theme,
      last_px: Number(lastPx.toFixed(2)),
      chg_pct: Number(chgPct.toFixed(2)),
      chg_str: `${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%`,
      time: String(parts[30] || ''),
    });
  }
  return out;
}

function parseMainlineAndTuyere(mlRaw, tyRaw) {
  const d = mlRaw?.data || {};
  const tuyereList = (tyRaw?.data?.today_tuyere || [])
    .filter((x) => x && typeof x === 'object')
    .map((x) => ({
      id: x.id,
      title: String(x.title || '').trim(),
      plate_code: String(x.plate_code || ''),
      interpret: String(x.interpret || '').trim(),
    }));
  const tuyereById = new Map(tuyereList.map((t) => [String(t.id), t]));

  const chances = (Array.isArray(d.chances) ? d.chances : [])
    .filter((c) => c && typeof c === 'object')
    .map((c) => {
      const plates = (Array.isArray(c.plates) ? c.plates : [])
        .filter((p) => p && typeof p === 'object')
        .map((p) => {
          const faucets = [];
          for (const k of ['faucet_1', 'faucet_2', 'faucet_3']) {
            const f = p[k];
            if (!f || !f.stock_name) continue;
            const sc = String(f.stock_code || '').trim();
            faucets.push({
              name: String(f.stock_name || ''),
              code: sc.replace(/\D/g, '').slice(-6),
              symbol: toMarketSymbol(sc),
              reason: String(f.reason || ''),
              rise_range: parseOptNum(f.rise_range),
            });
          }
          return {
            plate_code: String(p.code || ''),
            plate_name: String(p.name || ''),
            reason: String(p.reason || ''),
            rise_count: parseNum(p.rise_count, 0),
            rise_range: parseOptNum(p.rise_range),
            faucets,
            article_title: String(p.article?.title || ''),
          };
        });
      return {
        id: c.id,
        title: String(c.title || ''),
        hot: parseNum(c.hot, 0),
        continued: parseNum(c.continued, 0),
        desc: String(c.mainLine_desc || ''),
        plates,
      };
    });

  const winds = (Array.isArray(d.winds) ? d.winds : [])
    .filter((w) => w && typeof w === 'object')
    .map((w) => {
      const matched = tuyereById.get(String(w.id));
      const faucets = (Array.isArray(w.faucet_stocks) ? w.faucet_stocks : [])
        .filter((f) => f && f.stock_name)
        .map((f) => {
          const sc = String(f.stock_code || '').trim();
          return {
            name: String(f.stock_name || ''),
            code: sc.replace(/\D/g, '').slice(-6),
            symbol: toMarketSymbol(sc),
            rise_range: parseOptNum(f.rise_range),
          };
        });
      return {
        id: w.id,
        title: String(matched?.title || w.title || w.name || ''),
        plate_code: String(matched?.plate_code || w.plate_code || ''),
        interpret: String(matched?.interpret || ''),
        hot: parseNum(w.hot, 0),
        plate_change: parseOptNum(w.plate_change),
        faucets,
      };
    });

  // 补齐只在 today_tuyere 中出现的条目
  const seenWindIds = new Set(winds.map((w) => String(w.id)));
  for (const t of tuyereList) {
    if (!seenWindIds.has(String(t.id))) {
      winds.push({
        id: t.id,
        title: t.title,
        plate_code: t.plate_code,
        interpret: t.interpret,
        hot: 0,
        plate_change: null,
        faucets: [],
      });
    }
  }

  let styles = null;
  if (d.styles && typeof d.styles === 'object') {
    const idx = d.styles.index_1 || {};
    styles = {
      title: String(d.styles.title || ''),
      interpret: String(d.styles.interpret || ''),
      index_name: String(idx.name || '').trim(),
      index_change30: String(idx.change30 || ''),
      stacks: (Array.isArray(idx.stacks) ? idx.stacks : [])
        .filter((s) => s && s.stock_name)
        .slice(0, 3)
        .map((s) => {
          const sc = String(s.stock_code || '').trim();
          return {
            name: String(s.stock_name || ''),
            code: sc.replace(/\D/g, '').slice(-6),
            symbol: toMarketSymbol(sc),
            rise_range: String(s.rise_range || ''),
            last_px: String(s.last_px || ''),
          };
        }),
    };
  }

  return { chances, winds, styles, tuyere: tuyereList };
}

const INDEX_ORDER = ['sh000001', 'sz399001', 'sz399006', 'sh000688', 'sh000300', 'sh000905'];

async function fetchClsIndexHome() {
  const url = buildClsUrl(CLS_QUOTE_BASE, '/quote/index/home');
  const json = await fetchJson(url);
  if (json.code !== 200 && json.code !== 0) return [];
  const rawQuotes = Array.isArray(json.data?.index_quote) ? json.data.index_quote : [];
  const orderMap = new Map(INDEX_ORDER.map((c, i) => [c, i]));
  return rawQuotes
    .filter((q) => q && typeof q === 'object' && q.secu_code)
    .map((q) => {
      const chg = parseOptNum(q.change);
      const chgPct = chg !== null ? Number((chg * 100).toFixed(2)) : 0;
      return {
        code: String(q.secu_code || ''),
        name: String(q.secu_name || '').trim(),
        last_px: Number(parseNum(q.last_px, 0).toFixed(2)),
        change_pct: chgPct,
        change_str: `${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%`,
        change_px: Number(parseNum(q.change_px, 0).toFixed(2)),
        up_num: parseNum(q.up_num, 0),
        down_num: parseNum(q.down_num, 0),
      };
    })
    .sort((a, b) => (orderMap.get(a.code) ?? 99) - (orderMap.get(b.code) ?? 99))
    .slice(0, 6);
}

async function fetchClsLimitPerf() {
  const url = buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/stock/limit_up_performance');
  const json = await fetchJson(url);
  const d = json?.data || {};
  if (!d || !Object.keys(d).length) return null;
  return {
    continuous_limit_rate: String(d.continuous_limit_rate || ''),
    continuous_limit_rate_yd: String(d.continuous_limit_rate_yd || ''),
    limit_up_num: String(d.limit_up_num || ''),
    limit_up_num_yd: String(d.limit_up_num_yd || ''),
    up_ratio: String(d.up_ratio || ''),
    up_ratio_yd: String(d.up_ratio_yd || ''),
  };
}

async function fetchClsPlateDrill(plateCode, plateName = '') {
  const cleanCode = String(plateCode || '').trim();
  if (!cleanCode) return { available: false, plate_code: '', plate_name: plateName, total: 0, popular: [], stocks: [] };
  const [stocksRes, popRes] = await Promise.allSettled([
    fetchJson(buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/plate/stocks', {
      plate_code: cleanCode,
      way: 'change',
      reverse: 1,
      only_core: 0,
    })),
    fetchJson(buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/plate/popular_stocks', {
      plate_code: cleanCode,
    })),
  ]);

  const rawStocks = stocksRes.status === 'fulfilled' ? stocksRes.value?.data?.stocks || [] : [];
  const stocks = (Array.isArray(rawStocks) ? rawStocks : [])
    .filter((s) => s && typeof s === 'object' && s.stock_name)
    .map((s) => {
      const sc = String(s.stock_code || '').trim();
      const chgStr = String(s.change || '');
      const chgNum = parseNum(chgStr.replace('%', '').replace('+', ''), 0);
      return {
        code: sc.replace(/\D/g, '').slice(-6),
        symbol: toMarketSymbol(sc),
        name: String(s.stock_name || ''),
        last_px: String(s.last_px || '--'),
        change: chgStr || '--',
        change_num: chgNum,
        is_core: Boolean(Number(s.is_core)),
        float_cap: String(s.col2 || ''),
        assoc_desc: String(s.assoc_desc || '').trim().slice(0, 140),
        limit_up_days: parseNum(s.limit_up_days, 0),
      };
    });

  const rawPop = popRes.status === 'fulfilled' ? popRes.value?.data || [] : [];
  const popArr = Array.isArray(rawPop) ? rawPop : rawPop?.items || [];
  const popular = popArr
    .filter((p) => p && typeof p === 'object' && (p.secu_name || p.name))
    .slice(0, 5)
    .map((p) => {
      const sc = String(p.secu_code || p.code || '').trim();
      return {
        code: sc.replace(/\D/g, '').slice(-6),
        symbol: toMarketSymbol(sc),
        name: String(p.secu_name || p.name || ''),
        change: String(p.change || ''),
      };
    });

  return {
    available: stocks.length > 0 || popular.length > 0,
    plate_code: cleanCode,
    plate_name: plateName,
    total: stocks.length,
    popular,
    stocks: stocks.slice(0, 50),
  };
}

async function fetchStockUpReasons(codes = []) {
  const clean = [...new Set(codes.map((c) => toMarketSymbol(c)).filter((c) => /^(sh|sz|bj)\d{6}$/.test(c)))].slice(0, 60);
  if (!clean.length) return {};
  const url = buildClsUrl(CLS_QUOTE_BASE, '/quote/stock/up_reason', {
    secu_codes: clean.join(','),
  });
  const json = await fetchJson(url);
  const data = json?.data;
  if (!data || typeof data !== 'object') return {};
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    if (typeof v === 'string' && v.trim()) {
      out[k] = v.trim();
    }
  }
  return out;
}

async function fetchStockIntraday(rawCode, days = 1) {
  const symbol = toMarketSymbol(rawCode);
  const code = symbol.replace(/^(sh|sz|bj)/, '');
  if (!/^\d{6}$/.test(code)) {
    return { available: false, code, symbol, days, preclose: 0, points: [] };
  }

  if (days === 5) {
    const url = buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/stock/tline_5d', { secu_code: symbol });
    const json = await fetchJson(url, {}, 7500);
    const line = Array.isArray(json?.data?.line) ? json.data.line : [];
    if (!line.length) return { available: false, code, symbol, days: 5, preclose: 0, points: [] };
    const preclose = parseNum(line[0].preclose_px || line[0].last_px, 0);
    // 适当抽样保证手机渲染丝滑（每 4 个点取 1 个，保留约 240 个点）
    const step = line.length > 320 ? Math.ceil(line.length / 260) : 1;
    const points = [];
    for (let i = 0; i < line.length; i += step) {
      const p = line[i];
      const dtStr = String(p.date || '');
      const mmdd = dtStr.length === 8 ? `${dtStr.slice(4, 6)}-${dtStr.slice(6, 8)}` : dtStr;
      const minRaw = String(p.minute || '').padStart(4, '0');
      const hhmm = minRaw.length === 4 ? `${minRaw.slice(0, 2)}:${minRaw.slice(2, 4)}` : minRaw;
      points.push({
        time: `${mmdd} ${hhmm}`,
        price: Number(parseNum(p.last_px, 0).toFixed(2)),
        av_px: Number(parseNum(p.av_px || p.last_px, 0).toFixed(2)),
        vol: parseNum(p.business_amount, 0),
      });
    }
    return { available: points.length > 0, code, symbol, days: 5, source: 'cls-5d', preclose: Number(preclose.toFixed(2)), points };
  }

  // 当日分时走腾讯分钟接口（实测财联社 tline 对个股返回空，腾讯含成交量额可精准算均价线）
  const url = `https://web.ifzq.gtimg.cn/appstock/app/minute/query?code=${symbol}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const block = json?.data?.[symbol];
  const rows = block?.data?.data || [];
  const qt = block?.qt?.[symbol] || [];
  const preclose = parseNum(qt[4], 0);
  if (!Array.isArray(rows) || !rows.length) {
    return { available: false, code, symbol, days: 1, preclose, points: [] };
  }

  let prevVol = 0;
  const points = rows
    .map((line) => {
      const parts = String(line || '').trim().split(/\s+/);
      if (parts.length < 3) return null;
      const hhmmRaw = parts[0];
      const time = hhmmRaw.length === 4 ? `${hhmmRaw.slice(0, 2)}:${hhmmRaw.slice(2, 4)}` : hhmmRaw;
      const price = parseNum(parts[1], 0);
      const cumVol = parseNum(parts[2], 0); // 手
      const cumAmt = parseNum(parts[3], 0); // 元
      const vol = Math.max(0, cumVol - prevVol);
      prevVol = cumVol;
      // 自适应成交量单位：主板/创业板通常为「手(×100股)」，科创板等可能为「股(×1)」
      let avPx = price;
      if (cumVol > 0 && cumAmt > 0) {
        const rawAvg = cumAmt / cumVol;
        const lotFactor = price > 0 && rawAvg > price * 20 ? 100 : 1;
        const candidate = rawAvg / lotFactor;
        if (price <= 0 || (candidate > price * 0.5 && candidate < price * 2.0)) {
          avPx = candidate;
        }
      }
      return {
        time,
        price: Number(price.toFixed(2)),
        av_px: Number(avPx.toFixed(2)),
        vol: Math.round(vol),
      };
    })
    .filter(Boolean);

  return {
    available: points.length > 0,
    code,
    symbol,
    days: 1,
    source: 'tencent-1d',
    date: String(block?.data?.date || ''),
    preclose: Number(preclose.toFixed(2)),
    points,
  };
}

function parseCommentaryArticleId(jumpUrl) {
  const m = String(jumpUrl || '').match(/article_id=(\d+)/);
  return m ? m[1] : '';
}

function detectCommentaryType(title) {
  const t = String(title || '');
  if (/午报|午评|早盘/.test(t)) return '午评';
  if (/收评|收盘|全天/.test(t)) return '收评';
  return '盘评';
}

async function fetchClsArticleDetail(articleId) {
  const cleanId = String(articleId || '').trim();
  if (!/^\d{4,12}$/.test(cleanId)) {
    return { available: false, id: cleanId, title: '', paragraphs: [] };
  }
  const sourceUrl = `https://www.cls.cn/detail/${cleanId}`;
  const res = await fetch(sourceUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.cls.cn/telegraph',
    },
    signal: AbortSignal.timeout(7500),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) return { available: false, id: cleanId, title: '', paragraphs: [], source_url: sourceUrl };

  const nd = JSON.parse(match[1]);
  const dd = nd?.props?.pageProps?.articleDetail || {};
  const title = stripHtml(dd.title || '');
  const brief = stripHtml(dd.brief || '');
  const ctime = parseNum(dd.ctime, 0);
  const rawText = stripHtml(dd.content || '');
  const paragraphs = rawText
    .split('\n')
    .map((line) => line.replace(/^\s+|\s+$/g, ''))
    .filter((line) => line.length >= 2)
    .filter((line) => !/^(免责声明|本文由财联社|财联社声明|（完）)/.test(line))
    .slice(0, 60);

  return {
    available: Boolean(title || paragraphs.length),
    id: cleanId,
    title,
    brief,
    type: detectCommentaryType(title),
    date_label: fmtEpochDateCn(ctime),
    time_label: fmtEpochTimeHHMM(ctime),
    paragraphs,
    source_url: sourceUrl,
  };
}

function buildSynthesizedBullets({ indices, emotion, limitPerf, mainline, fundHeat, sessionLabel }) {
  const bullets = [];
  // 1. 指数表现
  const keyIdx = ['sh000001', 'sz399001', 'sz399006', 'sh000688']
    .map((code) => (indices || []).find((x) => x.code === code))
    .filter(Boolean);
  if (keyIdx.length) {
    const idxText = keyIdx.map((x) => `${x.name.replace(/指数$/, '')} ${x.change_str}`).join('，');
    const breath = emotion && (emotion.up_count || emotion.down_count)
      ? `；全市场 ${emotion.up_count} 涨 / ${emotion.down_count} 跌`
      : '';
    bullets.push({ label: '指数与宽度', text: `${idxText}${breath}。` });
  }

  // 2. 量能与短线情绪
  if (emotion) {
    const eParts = [];
    if (emotion.turnover_str) {
      eParts.push(`两市成交 ${emotion.turnover_str}${emotion.turnover_change_str ? `（较昨日${emotion.turnover_change_str}）` : ''}`);
    }
    if (emotion.preview_energy_str) {
      eParts.push(`预估全天 ${emotion.preview_energy_str}`);
    }
    if (emotion.limit_up_count || emotion.limit_down_count) {
      eParts.push(`涨停 ${emotion.limit_up_count} / 跌停 ${emotion.limit_down_count}`);
    }
    if (emotion.up_ratio_str) {
      eParts.push(`封板率 ${emotion.up_ratio_str}`);
    }
    if (limitPerf?.continuous_limit_rate) {
      eParts.push(`连板晋级率 ${limitPerf.continuous_limit_rate}`);
    }
    if (eParts.length) {
      bullets.push({ label: '量能与情绪', text: `${eParts.join('，')}。` });
    }
  }

  // 3. 主线与资金流向
  const hotThemes = [
    ...(mainline?.chances || []).map((c) => c.title),
    ...(mainline?.winds || []).map((w) => w.title),
  ]
    .filter(Boolean)
    .slice(0, 3);
  const inTop = (fundHeat?.d1?.inflow || []).slice(0, 2).map((p) => `${p.plate_name}(${p.inflow_str})`);
  const outTop = (fundHeat?.d1?.outflow || []).slice(0, 2).map((p) => `${p.plate_name}(${p.inflow_str})`);
  const flowParts = [];
  if (hotThemes.length) flowParts.push(`主线/风口：${hotThemes.join('、')}`);
  if (inTop.length) flowParts.push(`主力净流入 ${inTop.join('、')}`);
  if (outTop.length) flowParts.push(`净流出 ${outTop.join('、')}`);
  if (flowParts.length) {
    bullets.push({ label: '主线与资金', text: `${flowParts.join('；')}。` });
  }

  // 4. 客观节奏提示
  if (emotion) {
    const chgTxt = String(emotion.turnover_change_str || '');
    const isShrink = chgTxt.includes('-') || chgTxt.includes('缩');
    const ratioNum = parseNum(String(emotion.up_ratio_str || '').replace('%', ''), 0);
    const total = (emotion.up_count || 0) + (emotion.down_count || 0);
    const upShare = total > 0 ? (emotion.up_count / total) * 100 : 50;
    let stance = '震荡分化，控制节奏去弱留强';
    if (!isShrink && upShare >= 58 && ratioNum >= 72) stance = '放量普涨偏强，围绕主线核心低吸跟随';
    else if (isShrink && upShare < 42) stance = '缩量偏弱轮动，严控追高与仓位回撤';
    else if (isShrink && upShare >= 55) stance = '缩量修复轮动，注意持续性并逢高兑现';
    else if (!isShrink && upShare < 45) stance = '放量分歧换手，聚焦抗跌高辨识度抱团';
    bullets.push({ label: `${sessionLabel}节奏`, text: `${stance}（热度 ${emotion.market_degree || '--'}）。` });
  }
  return bullets;
}

function buildSessionSummaries({ commentaryTitle, commentaryArticleId, watchRolls, indices, emotion, limitPerf, mainline, fundHeat }) {
  const cnNow = getCnNowInfo();
  const safeWatch = Array.isArray(watchRolls) ? watchRolls : [];
  // 优先匹配当日，如无当日条目（周末/盘前）则回退最新一批看盘条目
  const todayWatch = safeWatch.filter((r) => r.date_label === cnNow.dateStr);
  const pool = todayWatch.length ? todayWatch : safeWatch;
  const activeDate = pool[0]?.date_label || cnNow.dateStr;

  // 精选盘评时间轴：午评 / 收评 / 整点快评 / 市场主线 / 成交额节点 / 重点主力监控
  const watchRecaps = pool
    .filter((r) => ['midday', 'close', 'comment', 'turnover', 'fund'].includes(r.watch_type))
    .slice(0, 12)
    .map((r) => ({
      id: r.id,
      time_label: r.time_label,
      date_label: r.date_label,
      watch_type: r.watch_type,
      level: r.level,
      is_red: r.is_red,
      title: r.title,
      brief: r.brief,
      images: Array.isArray(r.images) ? r.images : [],
    }));

  const findWatchBy = (type, kw) =>
    pool.find((r) => r.watch_type === type && (!kw || kw.test(r.title))) || null;

  const middayOfficial = findWatchBy('midday', /午评|午报|午间收盘/) || findWatchBy('midday');
  const middayLimit = pool.find((r) => r.watch_type === 'midday' && /涨停分析/.test(r.title)) || null;
  const closeOfficial = findWatchBy('close', /收评|收盘总结/) || findWatchBy('close');
  const closeLimit = pool.find((r) => r.watch_type === 'close' && /涨停分析|连板/.test(r.title)) || null;

  const middayBullets = buildSynthesizedBullets({ indices, emotion, limitPerf, mainline, fundHeat, sessionLabel: '午盘' });
  const closeBullets = buildSynthesizedBullets({ indices, emotion, limitPerf, mainline, fundHeat, sessionLabel: '尾盘' });

  const makeCopyText = (title, official, limitNote, bullets) => {
    const lines = [`【${title} · ${activeDate}】`];
    if (official?.brief) lines.push(`财联社要点：${official.brief}`);
    if (limitNote?.brief) lines.push(`涨停统计：${limitNote.brief}`);
    if (bullets.length) {
      lines.push('量化数据汇总：');
      bullets.forEach((b) => lines.push(`- ${b.label}：${b.text}`));
    }
    return lines.join('\n');
  };

  const isSameDayLive = activeDate === cnNow.dateStr;
  const afterMidday = !isSameDayLive || cnNow.hhmm >= 1130;
  const afterClose = !isSameDayLive || cnNow.hhmm >= 1500;

  const middayCard = {
    slot: 'midday',
    title: '11:30 午盘速评',
    date_label: middayOfficial?.date_label || activeDate,
    time_label: middayOfficial?.time_label || '11:30',
    status: middayOfficial ? 'official' : afterMidday ? 'synthesized' : 'pending',
    source_label: middayOfficial ? '财联社看盘原文' : afterMidday ? '实时数据汇总' : '等待 11:30 午盘',
    headline: middayOfficial?.title || (afterMidday ? '午盘数据自动速评（待财联社原文推送）' : '尚未到 11:30 午盘时间'),
    summary: middayOfficial?.brief || '',
    limit_note: middayLimit?.brief || '',
    bullets: middayBullets,
    article_id: detectCommentaryType(commentaryTitle) === '午评' ? commentaryArticleId : '',
    copy_text: makeCopyText('11:30 午盘速评', middayOfficial, middayLimit, middayBullets),
  };

  const closeCard = {
    slot: 'close',
    title: '15:00 收盘总结',
    date_label: closeOfficial?.date_label || activeDate,
    time_label: closeOfficial?.time_label || '15:00',
    status: closeOfficial ? 'official' : afterClose ? 'synthesized' : 'pending',
    source_label: closeOfficial ? '财联社看盘原文' : afterClose ? '实时数据汇总' : '盘中待 15:00 收盘',
    headline: closeOfficial?.title || (afterClose ? '收盘数据自动总结（待财联社原文推送）' : '交易时段中 · 暂展示实时数据预演'),
    summary: closeOfficial?.brief || '',
    limit_note: closeLimit?.brief || '',
    bullets: closeBullets,
    article_id: detectCommentaryType(commentaryTitle) === '收评' ? commentaryArticleId : '',
    copy_text: makeCopyText('15:00 收盘总结', closeOfficial, closeLimit, closeBullets),
  };

  return {
    date_label: activeDate,
    official_commentary: commentaryTitle
      ? {
          title: commentaryTitle,
          article_id: commentaryArticleId,
          type: detectCommentaryType(commentaryTitle),
        }
      : null,
    midday_card: middayCard,
    close_card: closeCard,
    watch_recaps: watchRecaps,
  };
}

async function fetchClsRealtime() {
  const [
    emotionRes,
    commentRes,
    indexRes,
    perfRes,
    mlRes,
    tyRes,
    in1Res,
    out1Res,
    in5Res,
    out5Res,
    redRes,
    watchRes,
    allRes,
    usRes,
  ] = await Promise.allSettled([
    fetchJson(buildClsUrl(CLS_QUOTE_BASE, '/v2/quote/a/stock/emotion')),
    fetchJson(buildClsUrl(CLS_CONTENT_BASE, '/api/subject/dapan/new/article')),
    fetchClsIndexHome(),
    fetchClsLimitPerf(),
    fetchJson(buildClsUrl(CLS_CONTENT_BASE, '/v2/dingPan/mainline')),
    fetchJson(buildClsUrl(CLS_CONTENT_BASE, '/v2/todayTuyere')),
    fetchClsFundHeat(1, 0, 8),
    fetchClsFundHeat(1, 1, 8),
    fetchClsFundHeat(5, 0, 8),
    fetchClsFundHeat(5, 1, 8),
    fetchClsTelegraph('red', 25),
    fetchClsTelegraph('watch', 45),
    fetchClsTelegraph('', 25),
    fetchUsMarketQuotes(),
  ]);

  const emData = emotionRes.status === 'fulfilled' ? emotionRes.value?.data || {} : {};
  const dis = emData.up_down_dis || {};
  const lb = emData.limit_up_board || {};
  const emotion = emData && Object.keys(emData).length
    ? {
        market_degree: parseNum(emData.market_degree, 0),
        turnover_str: String(emData.shsz_balance || ''),
        turnover_change_str: String(emData.shsz_balance_change_px || ''),
        preview_energy_str: String(emData.preview_balance || ''),
        preview_change_str: String(emData.preview_balance_change_px || ''),
        up_ratio_str: String(emData.up_ratio || ''),
        sealed_count: parseNum(emData.up_ratio_num, 0),
        touched_count: parseNum(emData.up_open_num, 0),
        yesterday_perf_str: String(emData.performance || ''),
        open_high_ratio_str: String(emData.up_open_ratio || ''),
        profit_ratio_str: String(emData.profit_ratio || ''),
        up_count: parseNum(dis.rise_num, 0),
        down_count: parseNum(dis.fall_num, 0),
        limit_up_count: parseNum(dis.up_num, 0),
        limit_down_count: parseNum(dis.down_num, 0),
        limit_board: {
          tiers: Array.isArray(lb.row1) ? lb.row1 : [],
          counts: Array.isArray(lb.row2) ? lb.row2 : [],
          rates: Array.isArray(lb.row3) ? lb.row3 : [],
        },
      }
    : null;

  const commentData = commentRes.status === 'fulfilled' ? commentRes.value?.data || {} : {};
  const commentaryTitle = String(commentData.article_title || '').trim();
  const commentaryArticleId = parseCommentaryArticleId(commentData.jump || '');
  const commentaryType = detectCommentaryType(commentaryTitle);
  const indices = indexRes.status === 'fulfilled' ? indexRes.value : [];
  const limitPerf = perfRes.status === 'fulfilled' ? perfRes.value : null;

  const mlParsed = parseMainlineAndTuyere(
    mlRes.status === 'fulfilled' ? mlRes.value : null,
    tyRes.status === 'fulfilled' ? tyRes.value : null
  );

  const fundHeat = {
    d1: {
      inflow: in1Res.status === 'fulfilled' ? in1Res.value : [],
      outflow: out1Res.status === 'fulfilled' ? out1Res.value : [],
    },
    d5: {
      inflow: in5Res.status === 'fulfilled' ? in5Res.value : [],
      outflow: out5Res.status === 'fulfilled' ? out5Res.value : [],
    },
  };

  const watchTelegraph = watchRes.status === 'fulfilled' ? watchRes.value : [];
  const redTelegraph = redRes.status === 'fulfilled' ? redRes.value : [];
  const allTelegraph = allRes.status === 'fulfilled' ? allRes.value : [];
  const telegraph = mergeTelegraphs(allTelegraph, redTelegraph, watchTelegraph);

  const sessionSummaries = buildSessionSummaries({
    commentaryTitle,
    commentaryArticleId,
    watchRolls: watchTelegraph,
    indices,
    emotion,
    limitPerf,
    mainline: { chances: mlParsed.chances, winds: mlParsed.winds, styles: mlParsed.styles },
    fundHeat,
  });

  const usQuotes = usRes.status === 'fulfilled' ? usRes.value : [];

  const available = Boolean(
    emotion ||
      indices.length ||
      commentaryTitle ||
      mlParsed.chances.length ||
      mlParsed.winds.length ||
      fundHeat.d1.inflow.length ||
      telegraph.length ||
      watchTelegraph.length ||
      usQuotes.length
  );

  return {
    available,
    updatedAt: new Date().toISOString(),
    emotion,
    indices,
    limit_perf: limitPerf,
    commentary: commentaryTitle,
    commentary_article_id: commentaryArticleId,
    commentary_type: commentaryType,
    session_summaries: sessionSummaries,
    mainline: {
      chances: mlParsed.chances,
      winds: mlParsed.winds,
      styles: mlParsed.styles,
    },
    fund_heat: fundHeat,
    watch_telegraph: watchTelegraph,
    telegraph,
    us_quotes: usQuotes,
  };
}

// ---------- 开盘啦严重异动/偏离值实时直连（StockBidYiDong.GetPianLiZhi_Index） ----------
function shortAbnormalRule(rule, windowDays = 0) {
  const txt = String(rule || '');
  if (txt.includes('10个交易日') && txt.includes('100%')) return '10日100%';
  if (txt.includes('30个交易日') && txt.includes('200%')) return '30日200%';
  if (txt.includes('同向异动')) return '复牌10日同向';
  if (txt.includes('停牌核查')) return '停牌核查';
  return windowDays ? `${windowDays}日异动` : (txt.slice(0, 10) || '严重异动');
}

async function fetchKplAbnormalLive() {
  const u = new URL(KPL_BASE_URL);
  Object.entries({
    c: 'StockBidYiDong',
    a: 'GetPianLiZhi_Index',
    apiv: 'w44',
    ZDJK_Type: '1',
    PhoneOSNew: '1',
    VerSion: '5.23.0.4',
  }).forEach(([k, v]) => u.searchParams.set(k, v));

  const raw = await fetchJson(u.toString(), { 'User-Agent': 'Dalvik/2.1.0 (Linux; U; Android 11)' }, 6500);
  if (!raw || String(raw.errcode) !== '0' || !Array.isArray(raw.List)) {
    return { available: false, date: '', many_abnormal_count: 0, tomorrow_triggers: [], today_triggers: [], recent_abnormal: [], hot_deviation: [], zdjk_list: [], wxhj_list: [] };
  }

  const zdjkList = Array.isArray(raw.ZDJKList) ? raw.ZDJKList : [];
  const wxhjList = Array.isArray(raw.WXHJList) ? raw.WXHJList : [];
  const zdjkCodes = new Set(
    zdjkList
      .map((z) => String(z?.StockID || z?.code || '').replace(/\D/g, '').slice(-6))
      .filter(Boolean)
  );

  const tomorrow = [];
  const today = [];
  const recent = [];
  const hotMap = new Map();

  for (const row of raw.List) {
    if (!Array.isArray(row) || row.length < 13) continue;
    const code = String(row[0] || '').replace(/\D/g, '').slice(-6).padStart(6, '0');
    const rule = String(row[3] || '');
    const statusText = String(row[12] || '');
    const stateMark = parseNum(row[2], 0);
    const chgVal = parseOptNum(row[4]);
    const windowDays = parseNum(row[5], 0);
    const devVal = parseOptNum(row[6]);
    const reqVal = parseOptNum(row[8]);
    const trigPx = parseOptNum(row[11]);

    const isSuspended = statusText.includes('停牌') || rule.includes('停牌');
    const isTriggered = statusText.includes('已达到严重异动') || statusText.includes('已触发');
    const isZdjk = zdjkCodes.has(code) || rule.includes('同向异动');

    let spacePct = null;
    if (stateMark === 1 && reqVal !== null) {
      spacePct = Number(reqVal.toFixed(2));
    } else if (reqVal !== null && !isSuspended) {
      spacePct = Number((reqVal - (chgVal ?? 0)).toFixed(2));
    }

    const item = {
      code,
      symbol: toMarketSymbol(code),
      name: String(row[1] || ''),
      tag: isZdjk ? '重点监控' : '',
      sub_tag: '',
      state_mark: stateMark,
      change_pct: stateMark === 1 ? 0 : (chgVal !== null ? Number(chgVal.toFixed(2)) : null),
      required_change_pct: reqVal !== null ? Number(reqVal.toFixed(2)) : null,
      trigger_price: trigPx !== null && trigPx > 0 ? Number(trigPx.toFixed(2)) : null,
      space_pct: spacePct,
      deviation_pct: devVal !== null ? Number(devVal.toFixed(2)) : null,
      window_days: windowDays,
      rule,
      rule_short: shortAbnormalRule(rule, windowDays),
      trigger_text: String(row[7] || ''),
      abnormal_start_date: String(row[10] || ''),
      status_text: statusText,
      is_suspended: isSuspended,
      is_triggered: isTriggered,
      is_zdjk: isZdjk,
    };

    if (isSuspended || isTriggered) {
      recent.push({ ...item, category: isSuspended ? 'suspended' : 'triggered' });
    } else if (stateMark === 1) {
      tomorrow.push(item);
    } else {
      today.push(item);
    }

    if (!isSuspended && item.deviation_pct !== null) {
      const hk = `${code}|${windowDays}`;
      const prev = hotMap.get(hk);
      if (!prev || stateMark === 0) hotMap.set(hk, item);
    }
  }

  const bySpace = (a, b) => (a.space_pct ?? 999) - (b.space_pct ?? 999);
  tomorrow.sort(bySpace);
  today.sort(bySpace);
  const hotDeviation = [...hotMap.values()].sort((a, b) => (b.deviation_pct ?? 0) - (a.deviation_pct ?? 0));

  return {
    available: true,
    source: 'kaipanla-live',
    date: String(raw.Day || ''),
    time: raw.Time || null,
    count: raw.List.length,
    many_abnormal_count: parseNum(raw.Many_Num, 0),
    tomorrow_triggers: tomorrow,
    today_triggers: today,
    recent_abnormal: recent,
    hot_deviation: hotDeviation,
    zdjk_list: zdjkList,
    wxhj_list: wxhjList,
  };
}

export {
  fetchClsRealtime,
  fetchClsTelegraphPage,
  fetchClsArticleDetail,
  fetchKplAbnormalLive,
  fetchClsPlateDrill,
  fetchStockUpReasons,
  fetchStockIntraday,
  getCnNowInfo,
  fmtEpochDateCn,
  classifyWatchType,
};
