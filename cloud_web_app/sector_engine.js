// 开盘啦 × 财联社 双源融合「板块分析 / 主线评分 / 核心风向标」引擎
// 数据来源全部为已实测可用的匿名实时接口：
//   - 开盘啦：ZhiShuRanking.RealRankingInfo（强度/涨幅/成交额/主力净额）
//   - 财联社：/web_quote/plate/plate_list (concept & industry)、/v2/quote/a/plate/plate_up_num、/v2/quote/a/plate/plate_up_stocks

const CLS_QUOTE_BASE = 'https://x-quote.cls.cn';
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

function parseNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function toMarketSymbol(code) {
  const raw = String(code || '').trim();
  if (/^(sh|sz|bj)\d{6}$/i.test(raw)) return raw.toLowerCase();
  const digits = raw.replace(/\D/g, '').slice(-6).padStart(6, '0');
  if (digits.startsWith('6') || digits.startsWith('5')) return `sh${digits}`;
  if (digits.startsWith('8') || digits.startsWith('4') || digits.startsWith('92')) return `bj${digits}`;
  return `sz${digits}`;
}

function normalizePlateName(name) {
  return String(name || '')
    .trim()
    .replace(/概念|板块|指数|主题|产业链/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function buildClsUrl(path, extra = {}) {
  const u = new URL(`${CLS_QUOTE_BASE}${path}`);
  Object.entries({ ...CLS_COMMON, ...extra }).forEach(([k, v]) => {
    u.searchParams.set(k, String(v ?? ''));
  });
  return u.toString();
}

async function fetchJson(url, headers = {}, timeoutMs = 7000) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'okhttp/4.9.3', ...headers },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchKplPlateRanking(st = 25) {
  const u = new URL(KPL_BASE_URL);
  Object.entries({
    c: 'ZhiShuRanking',
    a: 'RealRankingInfo',
    Order: '1',
    st: String(st),
    Index: '0',
    Type: '1',
    ZSType: '7',
    PhoneOSNew: '1',
    VerSion: '5.23.0.4',
  }).forEach(([k, v]) => u.searchParams.set(k, v));

  const json = await fetchJson(u.toString(), { 'User-Agent': 'Dalvik/2.1.0 (Linux; U; Android 11)' }, 7000);
  if (!json || String(json.errcode) !== '0' || !Array.isArray(json.list)) return [];
  return json.list
    .filter((row) => Array.isArray(row) && row.length >= 7)
    .map((row, idx) => {
      const amount = parseNum(row[5], 0);
      const netFlow = parseNum(row[6], 0);
      return {
        rank: idx + 1,
        kpl_code: String(row[0] || ''),
        name: String(row[1] || '').trim(),
        strength: Math.round(parseNum(row[2], 0)),
        change_pct: Number(parseNum(row[3], 0).toFixed(2)),
        speed_pct: Number(parseNum(row[4], 0).toFixed(2)),
        amount_yi: Number((amount / 1e8).toFixed(2)),
        net_yi: Number((netFlow / 1e8).toFixed(2)),
        buy_yi: Number((parseNum(row[7], 0) / 1e8).toFixed(2)),
        sell_yi: Number((parseNum(row[8], 0) / 1e8).toFixed(2)),
        vol_ratio: Number(parseNum(row[9], 0).toFixed(2)),
      };
    })
    .filter((x) => x.name);
}

async function fetchClsPlateList(type = 'concept') {
  const url = buildClsUrl('/web_quote/plate/plate_list', { type, rever: 1 });
  const json = await fetchJson(url);
  if (json.code !== 200 && json.code !== 0) return [];
  const rows = Array.isArray(json.data?.plate_data) ? json.data.plate_data : [];
  return rows
    .filter((p) => p && typeof p === 'object' && p.secu_name)
    .map((p, idx) => {
      const fs = p.first_stock || {};
      const chg = parseNum(p.change, 0);
      const fsChg = parseNum(fs.change, 0);
      const fsCode = String(fs.secu_code || '').trim();
      return {
        rank: idx + 1,
        type,
        cls_code: String(p.secu_code || ''),
        name: String(p.secu_name || '').trim(),
        change_pct: Number((chg * 100).toFixed(2)),
        net_yi: Number((parseNum(p.main_fund_diff, 0) / 1e8).toFixed(2)),
        up_count: parseNum(p.limit_up, 0),
        down_count: parseNum(p.limit_down, 0),
        zt_count: parseNum(p.limit_up_num, 0),
        dt_count: parseNum(p.limit_down_num, 0),
        leader: fs.secu_name
          ? {
              code: fsCode.replace(/\D/g, '').slice(-6),
              symbol: toMarketSymbol(fsCode),
              name: String(fs.secu_name || ''),
              last_px: Number(parseNum(fs.last_px, 0).toFixed(2)),
              change_pct: Number((fsChg * 100).toFixed(2)),
              turnover_pct: Number((parseNum(fs.tr, 0) * 100).toFixed(2)),
            }
          : null,
      };
    });
}

async function fetchClsPlateUpNum() {
  const url = buildClsUrl('/v2/quote/a/plate/plate_up_num');
  const json = await fetchJson(url);
  if (json.code !== 200 && json.code !== 0) return [];
  const rows = Array.isArray(json.data) ? json.data : [];
  return rows
    .filter((p) => p && typeof p === 'object' && p.plate_name)
    .map((p) => ({
      cls_code: String(p.plate_code || ''),
      name: String(p.plate_name || '').trim(),
      up_num: parseNum(p.up_num, 0),
    }))
    .slice(0, 30);
}

async function fetchClsPlateUpStocks(plateCode) {
  const clean = String(plateCode || '').trim();
  if (!clean) return [];
  const url = buildClsUrl('/v2/quote/a/plate/plate_up_stocks', { plate_code: clean });
  const json = await fetchJson(url);
  if (json.code !== 200 && json.code !== 0) return [];
  const rows = Array.isArray(json.data) ? json.data : [];
  return rows
    .filter((s) => s && typeof s === 'object' && s.secu_name)
    .map((s) => {
      const sc = String(s.secu_code || '').trim();
      const chgStr = String(s.change || '');
      return {
        code: sc.replace(/\D/g, '').slice(-6),
        symbol: toMarketSymbol(sc),
        name: String(s.secu_name || ''),
        change: chgStr,
        change_num: parseNum(chgStr.replace('%', '').replace('+', ''), 0),
        change_px: Number(parseNum(s.change_px, 0).toFixed(2)),
        trade_status: String(s.trade_status || ''),
      };
    });
}

function buildBellwetherStocks({ clsConcepts, clsIndustries, clsData, abnormalLive, ladderStocks }) {
  const out = [];
  const seen = new Set();

  const pushUnique = (item) => {
    const key = item.code || item.name;
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(item);
  };

  // 1. 情绪高标 / 严重异动风向标（开盘啦）
  const abnList = [
    ...(abnormalLive?.tomorrow_triggers || []),
    ...(abnormalLive?.today_triggers || []),
  ];
  for (const a of abnList.slice(0, 3)) {
    const req = Number(a.required_change_pct);
    const reason = Number.isFinite(req)
      ? `${a.rule_short || '严重异动'} · 再涨${req >= 0 ? '+' : ''}${req.toFixed(1)}%触线`
      : (a.rule_short || '严重异动观察');
    pushUnique({
      code: String(a.code || ''),
      symbol: toMarketSymbol(a.symbol || a.code),
      name: String(a.name || ''),
      role: '异动高标',
      role_cls: 'badge-up',
      plate_name: a.tag || '情绪核心',
      plate_code: '',
      change_pct: a.change_pct !== null && a.change_pct !== undefined ? Number(a.change_pct) : null,
      reason,
      source: '开盘啦异动',
    });
  }

  // 天梯最高连板锚点（避免和上面重复）
  const sortedLadder = [...(Array.isArray(ladderStocks) ? ladderStocks : [])]
    .sort((a, b) => (Number(b.height) || 0) - (Number(a.height) || 0))
    .slice(0, 2);
  for (const s of sortedLadder) {
    if ((Number(s.height) || 0) < 2) continue;
    pushUnique({
      code: String(s.code || ''),
      symbol: toMarketSymbol(s.symbol || s.code),
      name: String(s.name || ''),
      role: `${s.height}板高度`,
      role_cls: 'badge-up',
      plate_name: String(s.plate_name || s.theme_name || '连板核心'),
      plate_code: '',
      change_pct: 10.0,
      reason: `开盘啦连板高标 · ${s.time_label || ''}`,
      source: '开盘啦天梯',
    });
  }

  // 2. 主线/风口中军风向标（财联社 mainline.chances & winds）
  const chances = clsData?.mainline?.chances || [];
  for (const c of chances) {
    for (const p of c.plates || []) {
      for (const f of (p.faucets || []).slice(0, 2)) {
        pushUnique({
          code: String(f.code || ''),
          symbol: toMarketSymbol(f.symbol || f.code),
          name: String(f.name || ''),
          role: '主线中军',
          role_cls: 'badge-accent',
          plate_name: p.plate_name || c.title || '',
          plate_code: p.plate_code || '',
          change_pct: f.rise_range !== null && f.rise_range !== undefined ? Number(f.rise_range) : null,
          reason: f.reason || `${c.title} 核心龙头`,
          source: '财联社主线',
        });
      }
    }
  }
  const winds = clsData?.mainline?.winds || [];
  for (const w of winds.slice(0, 3)) {
    const f = (w.faucets || [])[0];
    if (!f) continue;
    pushUnique({
      code: String(f.code || ''),
      symbol: toMarketSymbol(f.symbol || f.code),
      name: String(f.name || ''),
      role: '风口先锋',
      role_cls: 'badge-warn',
      plate_name: w.title || '',
      plate_code: w.plate_code || '',
      change_pct: f.rise_range !== null && f.rise_range !== undefined ? Number(f.rise_range) : null,
      reason: `今日风口「${w.title}」领涨`,
      source: '财联社风口',
    });
  }

  // 3. 领涨板块先锋（财联社概念/行业 plate_list first_stock）
  for (const p of [...clsConcepts.slice(0, 5), ...clsIndustries.slice(0, 3)]) {
    if (!p.leader) continue;
    pushUnique({
      code: p.leader.code,
      symbol: p.leader.symbol,
      name: p.leader.name,
      role: p.type === 'industry' ? '行业领涨' : '概念先锋',
      role_cls: p.type === 'industry' ? 'badge-neutral' : 'badge-warn',
      plate_name: p.name,
      plate_code: p.cls_code,
      change_pct: p.leader.change_pct,
      reason: `板块 ${p.change_pct >= 0 ? '+' : ''}${p.change_pct.toFixed(2)}% · ${p.zt_count > 0 ? `${p.zt_count}涨停` : `净额${p.net_yi >= 0 ? '+' : ''}${p.net_yi}亿`}`,
      source: '财联社板块',
    });
  }

  return out.slice(0, 14);
}

// 双源共振主线评分算法（0-100，透明可解释）
function fuseSectorMainlines({ kplRanking, clsConcepts, clsIndustries, clsUpNum, clsData }) {
  const byNorm = new Map();

  const findOrCreate = (rawName, defaults = {}) => {
    const cleanName = String(rawName || '').trim();
    const norm = normalizePlateName(cleanName);
    if (!norm) return null;

    // 优先精确归一化键，其次尝试包含匹配（如「PCB概念」<->「PCB」）
    let entry = byNorm.get(norm);
    if (!entry && norm.length >= 2) {
      for (const [k, v] of byNorm.entries()) {
        if (k === norm || (k.length >= 2 && (k.includes(norm) || norm.includes(k)))) {
          entry = v;
          break;
        }
      }
    }
    if (!entry) {
      entry = {
        name: cleanName,
        kpl_code: '',
        cls_code: '',
        sources: [],
        kpl_strength: 0,
        kpl_rank: 0,
        change_pct: 0,
        net_yi: 0,
        amount_yi: 0,
        vol_ratio: 0,
        zt_count: 0,
        up_count: 0,
        down_count: 0,
        is_cls_mainline: false,
        is_cls_wind: false,
        leader: null,
        ...defaults,
      };
      byNorm.set(norm, entry);
    }
    return entry;
  };

  // 1. 灌入开盘啦强度榜
  for (const k of kplRanking) {
    const e = findOrCreate(k.name);
    if (!e) continue;
    e.kpl_code = k.kpl_code;
    e.kpl_strength = k.strength;
    e.kpl_rank = k.rank;
    e.change_pct = k.change_pct;
    e.net_yi = k.net_yi;
    e.amount_yi = k.amount_yi;
    e.vol_ratio = k.vol_ratio;
    if (!e.sources.includes('kpl')) e.sources.push('kpl');
  }

  // 2. 灌入财联社概念 & 行业领涨榜
  for (const p of [...clsConcepts, ...clsIndustries]) {
    const e = findOrCreate(p.name);
    if (!e) continue;
    if (!e.cls_code) e.cls_code = p.cls_code;
    if (!e.sources.includes('cls')) e.sources.push('cls');
    if (e.kpl_rank === 0) {
      e.change_pct = p.change_pct;
      e.net_yi = p.net_yi;
    } else if (Math.abs(p.net_yi) > Math.abs(e.net_yi)) {
      e.net_yi = p.net_yi;
    }
    e.up_count = Math.max(e.up_count, p.up_count);
    e.down_count = Math.max(e.down_count, p.down_count);
    e.zt_count = Math.max(e.zt_count, p.zt_count);
    if (!e.leader && p.leader) e.leader = p.leader;
  }

  // 3. 灌入财联社涨停全景家数
  for (const u of clsUpNum) {
    const e = findOrCreate(u.name);
    if (!e) continue;
    if (!e.cls_code) e.cls_code = u.cls_code;
    if (!e.sources.includes('cls-zt')) e.sources.push('cls-zt');
    e.zt_count = Math.max(e.zt_count, u.up_num);
  }

  // 4. 标记财联社官方主线与风口
  for (const c of clsData?.mainline?.chances || []) {
    for (const p of c.plates || []) {
      const e = findOrCreate(p.plate_name);
      if (!e) continue;
      if (!e.cls_code && p.plate_code) e.cls_code = p.plate_code;
      e.is_cls_mainline = true;
      if (!e.sources.includes('cls')) e.sources.push('cls');
      if (!e.leader && p.faucets?.[0]) {
        e.leader = {
          code: p.faucets[0].code,
          symbol: p.faucets[0].symbol,
          name: p.faucets[0].name,
          change_pct: p.faucets[0].rise_range ?? 0,
        };
      }
    }
  }
  for (const w of clsData?.mainline?.winds || []) {
    const e = findOrCreate(w.title);
    if (!e) continue;
    if (!e.cls_code && w.plate_code) e.cls_code = w.plate_code;
    e.is_cls_wind = true;
    if (!e.sources.includes('cls')) e.sources.push('cls');
    if (!e.leader && w.faucets?.[0]) {
      e.leader = {
        code: w.faucets[0].code,
        symbol: w.faucets[0].symbol,
        name: w.faucets[0].name,
        change_pct: w.faucets[0].rise_range ?? 0,
      };
    }
  }

  // 计算双源综合主线分（0-100）
  const maxStr = Math.max(1, ...kplRanking.map((k) => k.strength));
  const fused = [...byNorm.values()].map((e) => {
    const isResonant = e.sources.includes('kpl') && (e.sources.includes('cls') || e.sources.includes('cls-zt'));
    let score = 0;
    // 强度分 (0~30)
    score += Math.min(30, Math.round((e.kpl_strength / maxStr) * 30));
    // 涨幅分 (0~20)
    score += Math.max(0, Math.min(20, Math.round((e.change_pct + 1) * 4.5)));
    // 主力资金分 (0~20)
    if (e.net_yi > 0) score += Math.min(20, Math.round(e.net_yi * 1.4));
    // 涨停梯队分 (0~16)
    score += Math.min(16, e.zt_count * 3);
    // 官方主线 / 风口 / 共振加成 (0~14)
    if (isResonant) score += 8;
    if (e.is_cls_mainline) score += 4;
    if (e.is_cls_wind) score += 3;
    score = Math.max(0, Math.min(100, score));

    const tags = [];
    if (isResonant) tags.push({ label: '双源共振', cls: 'badge-up' });
    if (e.is_cls_mainline) tags.push({ label: '官方主线', cls: 'badge-accent' });
    if (e.is_cls_wind) tags.push({ label: '今日风口', cls: 'badge-warn' });
    if (e.net_yi >= 3 && e.change_pct >= 0) tags.push({ label: '主力吸筹', cls: 'badge-up' });
    if (e.net_yi <= -5 && e.change_pct < 0) tags.push({ label: '分歧兑现', cls: 'badge-down' });
    if (e.zt_count >= 5 && !isResonant) tags.push({ label: '情绪抱团', cls: 'badge-warn' });

    const breadth = e.up_count + e.down_count > 0
      ? Math.round((e.up_count / (e.up_count + e.down_count)) * 100)
      : null;

    return {
      ...e,
      score,
      is_resonant: isResonant,
      breadth_pct: breadth,
      tags: tags.slice(0, 3),
    };
  });

  fused.sort((a, b) => b.score - a.score || b.kpl_strength - a.kpl_strength || b.net_yi - a.net_yi);
  return fused.slice(0, 25);
}

export async function fetchSectorRadar({ clsData = null, abnormalLive = null, ladderStocks = [] } = {}) {
  const [kplRes, conceptRes, industryRes, upNumRes] = await Promise.allSettled([
    fetchKplPlateRanking(25),
    fetchClsPlateList('concept'),
    fetchClsPlateList('industry'),
    fetchClsPlateUpNum(),
  ]);

  const kplRanking = kplRes.status === 'fulfilled' ? kplRes.value : [];
  const clsConcepts = conceptRes.status === 'fulfilled' ? conceptRes.value : [];
  const clsIndustries = industryRes.status === 'fulfilled' ? industryRes.value : [];
  const clsUpNum = upNumRes.status === 'fulfilled' ? upNumRes.value : [];

  const fusedRanking = fuseSectorMainlines({
    kplRanking,
    clsConcepts,
    clsIndustries,
    clsUpNum,
    clsData,
  });

  const bellwethers = buildBellwetherStocks({
    clsConcepts,
    clsIndustries,
    clsData,
    abnormalLive,
    ladderStocks,
  });

  const available = Boolean(kplRanking.length || clsConcepts.length || clsIndustries.length || clsUpNum.length);

  return {
    available,
    updatedAt: new Date().toISOString(),
    fused_ranking: fusedRanking,
    kpl_ranking: kplRanking,
    cls_concepts: clsConcepts.slice(0, 20),
    cls_industries: clsIndustries.slice(0, 20),
    cls_up_num: clsUpNum.slice(0, 18),
    bellwethers,
  };
}

export { fetchClsPlateUpStocks };
