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

function normalizeRolls(rolls) {
  const out = [];
  for (const r of rolls || []) {
    if (!r || typeof r !== 'object' || r.is_ad) continue;
    let title = String(r.title || '').trim();
    const content = String(r.content || r.brief || '').trim();
    const brief = String(r.brief || '').trim();
    if (!title && !content) continue;
    if (!title && content) {
      title = content.split('】')[0].replace(/^【/, '').trim().slice(0, 80);
    }
    const level = String(r.level || 'C').trim().toUpperCase();
    const ctime = parseNum(r.ctime, 0);
    const plates = (Array.isArray(r.plate_list) ? r.plate_list : [])
      .filter((p) => p && p.name)
      .slice(0, 4)
      .map((p) => ({ code: String(p.code || ''), name: String(p.name || '') }));
    const stocks = (Array.isArray(r.stock_list) ? r.stock_list : [])
      .filter((s) => s && (s.name || s.Name))
      .slice(0, 6)
      .map((s) => {
        const sc = String(s.StockID || s.code || '').trim();
        const digits = sc.replace(/\D/g, '').slice(-6);
        return {
          code: digits || sc,
          symbol: digits ? toMarketSymbol(digits) : sc,
          name: String(s.name || s.Name || ''),
        };
      });
    out.push({
      id: r.id || `${ctime}-${title.slice(0, 12)}`,
      title,
      brief: (brief || content).slice(0, 180),
      time_sec: ctime,
      time_label: fmtEpochTimeHHMM(ctime),
      level,
      is_red: level === 'A' || level === 'B',
      is_top: Boolean(r.is_top),
      reading_num: parseNum(r.reading_num, 0),
      plates,
      stocks,
    });
  }
  return out;
}

function mergeTelegraphs(allRolls, redRolls) {
  const seen = new Set();
  const merged = [];
  for (const item of [...(redRolls || []), ...(allRolls || [])]) {
    const key = item.id || `${item.time_sec}|${item.title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }
  merged.sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
  return merged.slice(0, 45);
}

async function fetchClsTelegraph(category = '', rn = 25) {
  const params = {
    app: 'CailianpressWeb',
    category: String(category || ''),
    lastTime: '',
    os: 'web',
    rn: String(rn),
    sv: '8.4.6',
  };
  params.sign = webSign(params);
  const u = new URL(CLS_WEB_TELEGRAPH);
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  const json = await fetchJson(u.toString(), {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    Referer: 'https://www.cls.cn/telegraph',
  });
  if (json.errno !== 0 && json.errno !== 200 && json.errno !== undefined) return [];
  return normalizeRolls(json.data?.roll_data || []);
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

  const commentaryTitle =
    commentRes.status === 'fulfilled' ? String(commentRes.value?.data?.article_title || '').trim() : '';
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

  const telegraph = mergeTelegraphs(
    allRes.status === 'fulfilled' ? allRes.value : [],
    redRes.status === 'fulfilled' ? redRes.value : []
  );

  const usQuotes = usRes.status === 'fulfilled' ? usRes.value : [];

  const available = Boolean(
    emotion ||
      indices.length ||
      commentaryTitle ||
      mlParsed.chances.length ||
      mlParsed.winds.length ||
      fundHeat.d1.inflow.length ||
      telegraph.length ||
      usQuotes.length
  );

  return {
    available,
    updatedAt: new Date().toISOString(),
    emotion,
    indices,
    limit_perf: limitPerf,
    commentary: commentaryTitle,
    mainline: {
      chances: mlParsed.chances,
      winds: mlParsed.winds,
      styles: mlParsed.styles,
    },
    fund_heat: fundHeat,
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
  fetchKplAbnormalLive,
  fetchClsPlateDrill,
  fetchStockUpReasons,
  fetchStockIntraday,
};
