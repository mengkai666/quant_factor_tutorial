import compression from 'compression';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getApps, initializeApp as initAdminApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import { classifySeat } from './lhb_seats.js';
import {
  fetchClsRealtime,
  fetchClsArticleDetail,
  fetchKplAbnormalLive,
  fetchClsPlateDrill,
  fetchStockUpReasons,
  fetchStockIntraday,
} from './cls_service.js';
import { fetchSectorRadar, fetchClsPlateUpStocks } from './sector_engine.js';
import { createTelegraphArchiveManager } from './telegraph_archive.js';
import { createVisionOcrManager, buildFreeStructuredDigest, isAllowedImageUrl } from './vision_ocr.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8')
);
const seedSnapshot = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'seed', 'seed_snapshot.json'), 'utf8')
);

// 初始化 Firebase Admin SDK（在 Cloud Run 使用默认服务身份，验签 ID Token）
const adminApp = getApps().length
  ? getApps()[0]
  : initAdminApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAdminAuth(adminApp);
const adminDb = getAdminFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const app = express();
app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '5mb' }));

// 基础安全响应头
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// 上游权威数据源（GitHub Pages 每日收盘自动更新，含 Access-Control-Allow-Origin: *）
const UPSTREAM_BASE_URL = (process.env.UPSTREAM_BASE_URL || 'https://mengkai666.github.io/app').replace(/\/+$/, '');
const UPSTREAM_CHECK_TTL_MS = 2 * 60 * 1000;
const MANUAL_REFRESH_COOLDOWN_MS = 30 * 1000;
const CACHE_TTL_MS = 60 * 1000;
const SECTIONS = ['meta', 'mood', 'crowding', 'strategy', 'focus', 'history', 'dingpan_lite'];

let snapshotCache = { data: null, source: 'seed', loadedAt: 0 };
let lastUpstreamCheckAt = 0;
let lastManualRefreshAt = 0;
let inFlightSync = null;

function hashActivationCode(rawCode) {
  return crypto
    .createHash('sha256')
    .update(String(rawCode || '').trim().toUpperCase(), 'utf8')
    .digest('hex');
}

function safeCompareSecret(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(String(provided), 'utf8');
  const b = Buffer.from(String(expected), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function snapshotVersionKey(meta) {
  const date = String(meta?.report_date || meta?.date || '').trim();
  const updated = String(meta?.updated_at || meta?.bundle_updated_at || '').trim();
  return `${date}|${updated}`;
}

function isNewerSnapshot(candidateMeta, currentMeta) {
  const cDate = String(candidateMeta?.report_date || candidateMeta?.bundle_date || candidateMeta?.date || '').trim();
  const kDate = String(currentMeta?.report_date || currentMeta?.bundle_date || currentMeta?.date || '').trim();
  if (!cDate) return false;
  if (!kDate) return true;
  if (cDate !== kDate) return cDate > kDate;
  const cUpd = String(candidateMeta?.updated_at || candidateMeta?.bundle_updated_at || '').trim();
  const kUpd = String(currentMeta?.updated_at || currentMeta?.bundle_updated_at || '').trim();
  return Boolean(cUpd && cUpd > kUpd);
}

function computeStaleDays(reportDate) {
  if (!reportDate || !/^\d{4}-\d{2}-\d{2}$/.test(reportDate)) return null;
  const nowCnStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
  const nowMs = Date.parse(`${nowCnStr}T00:00:00Z`);
  const repMs = Date.parse(`${reportDate}T00:00:00Z`);
  if (!Number.isFinite(nowMs) || !Number.isFinite(repMs)) return null;
  return Math.max(0, Math.round((nowMs - repMs) / 86400000));
}

async function fetchJsonWithTimeout(url, timeoutMs = 10000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function persistSnapshotToFirestore(normalized) {
  const reportDate = normalized.meta.report_date || '';
  const syncedAt = new Date().toISOString();
  const colRef = adminDb.collection('market_snapshots');
  const batch = adminDb.batch();
  const stats = {};
  for (const key of SECTIONS) {
    const serialized = JSON.stringify(normalized[key]);
    if (Buffer.byteLength(serialized, 'utf8') > 900000) {
      throw new Error(`分片 ${key} 超过 900KB 限制`);
    }
    stats[key] = Buffer.byteLength(serialized, 'utf8');
    batch.set(colRef.doc(key), {
      section: key,
      reportDate,
      syncedAt,
      payloadJson: serialized,
    });
  }
  await batch.commit();
  return { reportDate, syncedAt, stats };
}

function requireSyncKey(req, res, next) {
  const expected = process.env.BUNDLE_SYNC_KEY;
  if (!expected) {
    return res.status(503).json({ error: '云端同步密钥尚未配置（BUNDLE_SYNC_KEY）' });
  }
  const provided = req.get('x-sync-key') || '';
  if (!safeCompareSecret(provided, expected)) {
    return res.status(401).json({ error: '同步密钥校验失败' });
  }
  return next();
}

async function requireAuth(req, res, next) {
  const header = req.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ error: '请先使用 Google 账号登录' });
  }
  try {
    const decoded = await adminAuth.verifyIdToken(match[1].trim());
    req.user = decoded;
    return next();
  } catch (err) {
    console.warn('ID Token 验签失败:', err?.message || err);
    return res.status(401).json({ error: '登录状态已失效，请重新登录' });
  }
}

function normalizeIncomingBundle(body) {
  const raw = body?.bundle && typeof body.bundle === 'object' ? body.bundle : body;
  if (!raw || typeof raw !== 'object') {
    throw new Error('请求体必须为 JSON 对象');
  }
  const meta = raw.meta || {};
  const mood = raw.mood || raw.tab_mood || {};
  const crowding = raw.crowding || raw.tab_crowding || {};
  const strategy = raw.strategy || raw.tab_strategy || {};
  const focus = Array.isArray(raw.focus) ? raw.focus : Array.isArray(raw.tab_focus) ? raw.tab_focus : [];
  const history = Array.isArray(body?.history)
    ? body.history
    : Array.isArray(raw.history)
      ? raw.history
      : [];

  if (!meta.date && !meta.report_date && !strategy.report_date) {
    throw new Error('缺少 meta.report_date 或 meta.date 字段');
  }

  const dingpanRaw = raw.dingpan_lite || raw.tab_dingpan || null;
  const dingpan_lite = dingpanRaw
    ? {
        abnormal: dingpanRaw.abnormal || null,
        blasting: dingpanRaw.blasting || null,
      }
    : null;

  return {
    meta: {
      ...meta,
      report_date: meta.report_date || meta.date || strategy.report_date || '',
      target_date: meta.target_date || strategy.target_date || '',
      updated_at: meta.updated_at || meta.bundle_updated_at || '',
    },
    mood,
    crowding,
    strategy,
    focus,
    history,
    dingpan_lite,
  };
}

function trimCrowdingMonitorPlan(cmp) {
  if (!cmp || typeof cmp !== 'object') return null;
  return {
    title: cmp.title || '',
    headline: cmp.headline || '',
    stance: cmp.stance || '',
    primary_sector: cmp.primary_sector || '',
    facts: Array.isArray(cmp.facts) ? cmp.facts : [],
    sectors_ranked: Array.isArray(cmp.sectors_ranked) ? cmp.sectors_ranked : [],
    stock_rows: Array.isArray(cmp.stock_rows) ? cmp.stock_rows : [],
    opp_scenarios: Array.isArray(cmp.opp_scenarios) ? cmp.opp_scenarios : [],
    excluded: Array.isArray(cmp.excluded)
      ? cmp.excluded.slice(0, 16).map((x) => ({
          name: x.name || '',
          code: x.code || '',
          sector: x.sector || '',
          why: x.why || '',
          action: x.action || '',
        }))
      : [],
  };
}

function buildPublicSnapshot(full) {
  const st = full.strategy || {};
  const reportDate = full.meta?.report_date || full.meta?.date || st.report_date || '';
  const staleDays = computeStaleDays(reportDate);
  // 公共快照保留大盘定性、异动雷达、核心推演、三情景与时间表，敏感详细买卖点/作战卡片通过 /api/strategy/pro 验签下发
  return {
    meta: {
      ...(full.meta || {}),
      report_date: reportDate,
      stale_days: staleDays,
      stale_warning: staleDays !== null && staleDays > 4,
    },
    mood: full.mood || {},
    crowding: full.crowding || {},
    focus: Array.isArray(full.focus) ? full.focus : [],
    history: Array.isArray(full.history) ? full.history : [],
    dingpan_lite: full.dingpan_lite || null,
    strategy: {
      report_date: st.report_date || '',
      target_date: st.target_date || '',
      title: st.title || '',
      action_slogan: st.action_slogan || '',
      recommended_position: st.recommended_position || '',
      is_melt: Boolean(st.is_melt),
      melt_text: st.melt_text || '',
      headline_scope: st.headline_scope || null,
      conditional_execution_plan: st.conditional_execution_plan || null,
      adaptive_tactics_plan: st.adaptive_tactics_plan || null,
      crowding_monitor_plan: trimCrowdingMonitorPlan(st.crowding_monitor_plan),
      abnormal_radar: Array.isArray(st.abnormal_radar) ? st.abnormal_radar : [],
      iron_rules: Array.isArray(st.iron_rules) ? st.iron_rules : [],
      checklist: Array.isArray(st.checklist) ? st.checklist : [],
      action_timeline: Array.isArray(st.action_timeline) ? st.action_timeline : [],
      avoid_list: Array.isArray(st.avoid_list) ? st.avoid_list : [],
      mainline_matrix: Array.isArray(st.mainline_matrix) ? st.mainline_matrix : [],
      scenarios: Array.isArray(st.scenarios) ? st.scenarios : [],
      index_analysis: st.index_analysis || {},
      // 公开计数供 UI 展示锁定预览
      pro_counts: {
        stockTargets: Array.isArray(st.baotuan_stock_targets) ? st.baotuan_stock_targets.length : 0,
        cbTargets: Array.isArray(st.baotuan_cb_targets) ? st.baotuan_cb_targets.length : 0,
        priorityMatrix: Array.isArray(st.priority_matrix) ? st.priority_matrix.length : 0,
        hasMorningCard: Boolean(st.morning_card),
      },
    },
  };
}

async function syncFromUpstream({ force = false } = {}) {
  if (inFlightSync) return inFlightSync;
  inFlightSync = (async () => {
    lastUpstreamCheckAt = Date.now();
    try {
      const ver = await fetchJsonWithTimeout(`${UPSTREAM_BASE_URL}/version.json?t=${Date.now()}`, 6000);
      const currentMeta = snapshotCache.data?.meta || seedSnapshot.meta || {};
      const missingDingpan = !snapshotCache.data?.dingpan_lite?.abnormal;
      const shouldPull =
        force ||
        missingDingpan ||
        isNewerSnapshot(ver, currentMeta) ||
        (snapshotCache.source === 'seed' &&
          snapshotVersionKey(ver) === snapshotVersionKey(currentMeta));

      if (!shouldPull) {
        return { updated: false, version: ver };
      }

      // 若 version.json 与当前已加载的云端/GitHub 数据完全一致且非强制、且不缺 dingpan_lite，跳过大文件拉取
      if (
        !force &&
        !missingDingpan &&
        snapshotCache.source !== 'seed' &&
        !isNewerSnapshot(ver, currentMeta)
      ) {
        return { updated: false, version: ver };
      }

      const [rawBundle, rawHistory] = await Promise.all([
        fetchJsonWithTimeout(`${UPSTREAM_BASE_URL}/bundle.json?t=${Date.now()}`, 15000),
        fetchJsonWithTimeout(`${UPSTREAM_BASE_URL}/history_index.json?t=${Date.now()}`, 10000).catch(() => []),
      ]);
      const normalized = normalizeIncomingBundle({ bundle: rawBundle, history: rawHistory });
      if (!normalized.meta.updated_at && ver.bundle_updated_at) {
        normalized.meta.updated_at = ver.bundle_updated_at;
      }

      // 仅在数据确实不旧于当前缓存，或正在补齐 dingpan_lite 分片时才覆盖
      if (
        !snapshotCache.data ||
        missingDingpan ||
        isNewerSnapshot(normalized.meta, snapshotCache.data.meta) ||
        snapshotCache.source === 'seed' ||
        force
      ) {
        snapshotCache = { data: normalized, source: 'github-pages', loadedAt: Date.now() };
        persistSnapshotToFirestore(normalized).catch((err) => {
          console.warn('上游快照写入 Firestore 失败（不影响当前内存服务）:', err?.message || err);
        });
        return { updated: true, reportDate: normalized.meta.report_date, updatedAt: normalized.meta.updated_at };
      }
      return { updated: false, version: ver };
    } catch (err) {
      console.warn('检查上游 GitHub Pages 数据失败:', err?.message || err);
      return { updated: false, error: err?.message || String(err) };
    } finally {
      inFlightSync = null;
    }
  })();
  return inFlightSync;
}

async function loadBaselineSnapshot() {
  let bestData = seedSnapshot;
  let bestSource = 'seed';

  try {
    const colRef = adminDb.collection('market_snapshots');
    const docs = await Promise.all(SECTIONS.map((s) => colRef.doc(s).get()));
    if (docs[0].exists && typeof docs[0].data()?.payloadJson === 'string') {
      const assembled = {};
      for (let i = 0; i < SECTIONS.length; i += 1) {
        const key = SECTIONS[i];
        const snap = docs[i];
        assembled[key] =
          snap.exists && typeof snap.data()?.payloadJson === 'string'
            ? JSON.parse(snap.data().payloadJson)
            : (seedSnapshot[key] ?? null);
      }
      // 择优：只有 Firestore 里的快照不旧于内置种子时才选用 Firestore
      if (
        !isNewerSnapshot(seedSnapshot.meta, assembled.meta)
      ) {
        bestData = assembled;
        bestSource = 'cloud';
      }
    }
  } catch (err) {
    console.warn('读取云端快照失败，回退至内置种子快照:', err?.message || err);
  }

  snapshotCache = { data: bestData, source: bestSource, loadedAt: Date.now() };
  return { data: bestData, source: bestSource };
}

async function loadFullSnapshot() {
  const now = Date.now();
  if (!snapshotCache.data || now - snapshotCache.loadedAt >= CACHE_TTL_MS) {
    if (!snapshotCache.data) {
      await loadBaselineSnapshot();
    } else if (now - lastUpstreamCheckAt >= UPSTREAM_CHECK_TTL_MS) {
      // 异步非阻塞检查上游更新，不拖慢首屏响应
      syncFromUpstream().catch(() => {});
    }
  }

  const missingAbnormal = !snapshotCache.data?.dingpan_lite?.abnormal;
  if (now - lastUpstreamCheckAt >= UPSTREAM_CHECK_TTL_MS || (missingAbnormal && now - lastUpstreamCheckAt >= 30000)) {
    // 首次启动或缺少官方严重异动分片时同步等待一次快速拉取，确保首屏数据完整
    if (snapshotCache.source === 'seed' || missingAbnormal) {
      await syncFromUpstream();
    } else {
      syncFromUpstream().catch(() => {});
    }
  }

  return { data: snapshotCache.data, source: snapshotCache.source };
}

async function getOrCreateProfile(user) {
  const ref = adminDb.collection('user_profiles').doc(user.uid);
  const snap = await ref.get();
  const nowIso = new Date().toISOString();
  if (!snap.exists) {
    const profile = {
      uid: user.uid,
      email: user.email || '',
      tier: 'free',
      expiresAt: '',
      updatedAt: nowIso,
    };
    await ref.set(profile);
    return profile;
  }
  const data = snap.data() || {};
  // 若会员已过期，自动回落为 free
  if (data.tier && data.tier !== 'free' && data.expiresAt) {
    const expMs = Date.parse(data.expiresAt);
    if (Number.isFinite(expMs) && expMs < Date.now()) {
      const updated = { ...data, tier: 'free', updatedAt: nowIso };
      await ref.set(updated, { merge: true });
      return updated;
    }
  }
  return {
    uid: user.uid,
    email: data.email || user.email || '',
    tier: data.tier || 'free',
    expiresAt: data.expiresAt || '',
    updatedAt: data.updatedAt || nowIso,
  };
}

// 健康检查
app.get('/api/health', async (_req, res) => {
  const cur = snapshotCache.data?.meta || seedSnapshot.meta || {};
  res.json({
    ok: true,
    service: 'quant-terminal-web',
    source: snapshotCache.source,
    reportDate: cur.report_date || '',
    targetDate: cur.target_date || '',
    updatedAt: cur.updated_at || '',
    upstreamBaseUrl: UPSTREAM_BASE_URL,
    syncConfigured: Boolean(process.env.BUNDLE_SYNC_KEY),
    ocrConfigured: visionOcr.isConfigured(),
    ocrModel: visionOcr.getModel(),
    timestamp: new Date().toISOString(),
  });
});

// 公开快照接口（无敏感字段，自动从 GitHub Pages 保持最新 + ETag 304 省流量）
app.get('/api/snapshot', async (req, res) => {
  try {
    const { data, source } = await loadFullSnapshot();
    const pub = buildPublicSnapshot(data);
    const etag = `"${crypto
      .createHash('sha1')
      .update(`${source}|${snapshotVersionKey(pub.meta)}|${pub.meta.stale_days ?? ''}|v4`)
      .digest('hex')
      .slice(0, 16)}"`;
    res.setHeader('ETag', etag);
    res.setHeader('Cache-Control', 'public, max-age=30');
    if (req.get('if-none-match') === etag) {
      return res.status(304).end();
    }
    return res.json({ source, ...pub });
  } catch (err) {
    console.error('获取快照异常:', err);
    return res.status(500).json({ error: '行情快照读取失败' });
  }
});

// ---------- 开盘啦「复盘啦」实时匿名接口（智能盘中/盘后 TTL + Firestore 持久化 + SWR 后台刷新） ----------
const KPL_BASE_URL = 'https://apphwshhq.kaipanhong.com/w1/api/index.php';
const FUPANLA_CORE_DOC = 'fupanla_core';
const FUPANLA_EXTRA_DOC = 'fupanla_extra';
const FUPANLA_CLS_DOC = 'fupanla_cls';
let fupanlaCache = { data: null, loadedAt: 0, fsLoaded: false };
let fupanClsCache = { cls: null, abnormalLive: null, loadedAt: 0, fsLoaded: false };
let inFlightFupanCore = null;
let inFlightFupanExtra = null;
let inFlightFupanCls = null;

function getCnClockParts() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const isWeekday = map.weekday !== 'Sat' && map.weekday !== 'Sun';
  const hhmm = Number(map.hour) * 100 + Number(map.minute);
  const dateStr = `${map.year}-${map.month}-${map.day}`;
  return { isWeekday, hhmm, dateStr };
}

function isCnTradingSession() {
  const { isWeekday, hhmm } = getCnClockParts();
  return isWeekday && hhmm >= 915 && hhmm <= 1530;
}

// 盘后黄金更新窗口（15:30-18:30）：开盘啦复盘与东财龙虎榜在此期间陆续出数
function isCnPostCloseWindow() {
  const { isWeekday, hhmm } = getCnClockParts();
  return isWeekday && hhmm > 1530 && hhmm <= 1830;
}

function getFupanlaCoreTtlMs() {
  if (isCnTradingSession()) return 2 * 60 * 1000;
  if (isCnPostCloseWindow()) return 5 * 60 * 1000;
  return 30 * 60 * 1000;
}

function getFupanExtraTtlMs() {
  if (isCnTradingSession()) return 3 * 60 * 1000;
  if (isCnPostCloseWindow()) return 5 * 60 * 1000;
  return 30 * 60 * 1000;
}

function getFupanClsTtlMs() {
  if (isCnTradingSession()) return 2 * 60 * 1000;
  if (isCnPostCloseWindow()) return 5 * 60 * 1000;
  return 30 * 60 * 1000;
}

function getLhbStockTtlMs() {
  if (isCnTradingSession()) return 5 * 60 * 1000;
  if (isCnPostCloseWindow()) return 10 * 60 * 1000;
  return 30 * 60 * 1000;
}

async function persistFupanDoc(docId, payload, tradeDate = '') {
  try {
    const serialized = JSON.stringify(payload);
    if (Buffer.byteLength(serialized, 'utf8') > 900000) return;
    await adminDb.collection('market_snapshots').doc(docId).set({
      section: docId,
      reportDate: tradeDate,
      syncedAt: new Date().toISOString(),
      savedAtMs: Date.now(),
      payloadJson: serialized,
    });
  } catch (err) {
    console.warn(`写入 ${docId} 到 Firestore 失败（不影响当前服务）:`, err?.message || err);
  }
}

async function loadFupanDoc(docId) {
  try {
    const snap = await adminDb.collection('market_snapshots').doc(docId).get();
    if (!snap.exists) return null;
    const raw = snap.data() || {};
    if (typeof raw.payloadJson !== 'string') return null;
    return {
      data: JSON.parse(raw.payloadJson),
      loadedAt: Number(raw.savedAtMs) || Date.parse(raw.syncedAt || '') || 0,
    };
  } catch (err) {
    console.warn(`读取 Firestore ${docId} 失败:`, err?.message || err);
    return null;
  }
}

function fmtKplTime(sec, isOneWord = false) {
  if (isOneWord) return '一字';
  if (!sec) return '--:--';
  const d = new Date(Number(sec) * 1000);
  if (Number.isNaN(d.getTime())) return '--:--';
  return d.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Shanghai',
  });
}

function fmtYi(val) {
  const n = Number(val) || 0;
  if (n <= 0) return '--';
  if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿`;
  return `${Math.round(n / 1e4)}万`;
}

async function callKaiPanLa(moduleName, action, extra = {}) {
  const body = new URLSearchParams({
    c: moduleName,
    a: action,
    Red: '1',
    apiv: 'w46',
    PhoneOSNew: '1',
    VerSion: '6.1.6',
    DeviceID: crypto.randomUUID(),
    ...Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, String(v)])),
  });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(KPL_BASE_URL, {
      method: 'POST',
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'okhttp/3.12.13',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (String(json?.errcode) !== '0') {
      throw new Error(`errcode=${json?.errcode}`);
    }
    return json;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFupanlaLive() {
  const [tiantiRaw, plateRaw, timelineRaw] = await Promise.all([
    callKaiPanLa('FuPanLa', 'GetZhangTingTianTi'),
    callKaiPanLa('DailyLimitResumption', 'GetPlateInfo_w38', { st: 50, Index: 0 }),
    callKaiPanLa('FuPanLa', 'GetPMSL_PMLD', { st: 30, Index: 0 }),
  ]);

  const themeSummary = (tiantiRaw.ZhuShuList || []).map((row) => ({
    code: row[0] || '',
    name: row[1] || '其他',
    count: Number(row[2]) || 0,
    amount_yi: Number(((Number(row[3]) || 0) / 1e8).toFixed(1)),
    codes: String(row[4] || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  }));

  // 建立 个股代码 -> 主归属题材 映射，还原开盘啦同色系棋盘效果
  const codeThemeMap = new Map();
  themeSummary.forEach((t, idx) => {
    t.codes.forEach((c) => codeThemeMap.set(c, { name: t.name, idx }));
  });

  const ladderStocks = (tiantiRaw.StockList || [])
    .filter((item) => Array.isArray(item) && item.length >= 11)
    .map((item) => {
      const code = String(item[0]).padStart(6, '0');
      const prefix = code.startsWith('60') || code.startsWith('68') ? 'sh' : code.startsWith('4') || code.startsWith('8') || code.startsWith('9') ? 'bj' : 'sz';
      const isOneWord = Boolean(item[6]);
      const tm = codeThemeMap.get(code);
      return {
        code,
        symbol: `${prefix}${code}`,
        name: item[1] || '',
        height: Number(item[2]) || 1,
        time_sec: Number(item[3]) || 0,
        time_label: fmtKplTime(item[3], isOneWord),
        is_one_word: isOneWord,
        plate_name: item[5] || tm?.name || '',
        theme_name: tm?.name || item[5] || '其他',
        theme_idx: tm ? tm.idx : 5,
        float_yi: fmtYi(item[9]),
        order_yi: fmtYi(item[10]),
      };
    });

  const nums = plateRaw.nums || {};
  const plateReasons = (plateRaw.list || []).map((p) => ({
    plate_code: p.ZSCode || '',
    plate_name: p.ZSName || '',
    count: Number(p.num) || (p.StockList || []).length,
    stocks: (p.StockList || [])
      .filter((s) => Array.isArray(s) && s.length >= 18)
      .map((s) => {
        const code = String(s[0]).padStart(6, '0');
        const prefix = code.startsWith('60') || code.startsWith('68') ? 'sh' : code.startsWith('4') || code.startsWith('8') || code.startsWith('9') ? 'bj' : 'sz';
        return {
          code,
          symbol: `${prefix}${code}`,
          name: s[1] || '',
          change_pct: Number(s[4]) || 0,
          time_label: fmtKplTime(s[6], false),
          height_desc: s[9] || '首板',
          tags: s[11] || '',
          amount_yi: fmtYi(s[13]),
          turnover_pct: Number(s[14]) || 0,
          float_yi: fmtYi(s[15]),
          order_yi: fmtYi(s[8]),
          plate_tag: s[16] || '',
          reason_text: s[17] || '',
          opened: Number(s[18]) === 1 ? '是' : '否',
        };
      }),
  }));

  const panmianHighlights = (timelineRaw.List || []).map((ev) => ({
    time_sec: Number(ev.TimeMin) || 0,
    time_label: fmtKplTime(ev.TimeMin, false),
    tag_name: ev.TagName || '异动',
    tag_type: Number(ev.TagShuXing) || 1,
    plate_name: ev.ZSName || '',
    detail: ev.Detail || '',
    stocks: Array.isArray(ev.StockList) ? ev.StockList : [],
  }));

  return {
    source: 'kaipanla-live',
    date: plateRaw.date || tiantiRaw.date || '',
    market_stats: {
      up_count: Number(nums.SZJS) || 0,
      down_count: Number(nums.XDJS) || 0,
      zt_count: Number(nums.ZT) || ladderStocks.length,
      dt_count: Number(nums.DT) || 0,
      broken_ratio: Number(Number(nums.ZBL || 0).toFixed(2)),
      yesterday_zt_perf: Number(Number(nums.yestRase || 0).toFixed(2)),
    },
    theme_summary: themeSummary,
    ladder_stocks: ladderStocks,
    plate_reasons: plateReasons,
    panmian_highlights: panmianHighlights,
  };
}

function buildFupanlaFallback(snap) {
  const mood = snap?.mood || {};
  const tianti = Array.isArray(mood.tianti_stocks) ? mood.tianti_stocks : [];
  const plateCounts = new Map();
  tianti.forEach((s) => {
    const p = s.plate_name || s.sector || '其他';
    if (!plateCounts.has(p)) plateCounts.set(p, { name: p, count: 0, amount_yi: 0, codes: [] });
    const entry = plateCounts.get(p);
    entry.count += 1;
    entry.codes.push(s.code);
  });
  const themeSummary = [...plateCounts.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const codeThemeMap = new Map();
  themeSummary.forEach((t, idx) => t.codes.forEach((c) => codeThemeMap.set(c, { name: t.name, idx })));

  return {
    source: 'bundle-fallback',
    date: snap?.meta?.report_date || '',
    market_stats: {
      up_count: Number(mood.up_count) || 0,
      down_count: Number(mood.down_count) || 0,
      zt_count: Number(mood.zt_count) || tianti.length,
      dt_count: Number(mood.dt_count) || 0,
      broken_ratio: Number(mood.broken_ratio) || 0,
      yesterday_zt_perf: Number(mood.yesterday_zt_perf) || 0,
    },
    theme_summary: themeSummary,
    ladder_stocks: tianti.map((s) => {
      const tm = codeThemeMap.get(s.code);
      return {
        code: s.code,
        symbol: s.symbol || s.code,
        name: s.name,
        height: Number(s.height) || 1,
        time_sec: Number(s.first_limit_time) || 0,
        time_label: fmtKplTime(s.first_limit_time, Boolean(s.is_first_board)),
        is_one_word: Boolean(s.is_first_board),
        plate_name: s.plate_name || '',
        theme_name: tm?.name || s.plate_name || '其他',
        theme_idx: tm ? tm.idx : 5,
        float_yi: fmtYi(s.float_market_val),
        order_yi: '--',
      };
    }),
    plate_reasons: [],
    panmian_highlights: (mood.panmian_events || []).map((ev) => ({
      time_sec: Number(ev.time_sec) || 0,
      time_label: fmtKplTime(ev.time_sec, false),
      tag_name: ev.tag_name || '异动',
      tag_type: Number(ev.tag_type) || 1,
      plate_name: ev.plate_name || '',
      detail: ev.detail || '',
      stocks: ev.stocks || [],
    })),
  };
}

// ---------- 大幅回撤（昨日涨停+今日炸板实算）与龙虎榜动向（东财公开接口） ----------
let fupanExtraCache = { key: '', drawdown: null, lhb: null, loadedAt: 0, fsLoaded: false };

function pickPrevTradeDate(historyArr, todayDate) {
  const dates = (Array.isArray(historyArr) ? historyArr : [])
    .map((h) => String(h?.date || '').trim())
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  if (!dates.length) return '';
  const hitIdx = dates.indexOf(todayDate);
  if (hitIdx >= 0 && dates[hitIdx + 1]) return dates[hitIdx + 1];
  return dates.find((d) => d < todayDate) || '';
}

function toMarketSymbol(code) {
  const c = String(code || '').padStart(6, '0');
  if (c.startsWith('60') || c.startsWith('68')) return `sh${c}`;
  if (c.startsWith('4') || c.startsWith('8') || c.startsWith('9')) return `bj${c}`;
  return `sz${c}`;
}

async function fetchJsonHeaders(url, timeoutMs = 7000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchDrawdownList(todayDate, prevDate) {
  if (!todayDate || !prevDate) return { available: false, items: [], pool_count: 0 };
  const tCompact = todayDate.replace(/-/g, '');
  const pCompact = prevDate.replace(/-/g, '');
  const emUt = '7eea3edcaed734bea9cbfc24409ed989';
  const [prevRes, zbRes] = await Promise.all([
    fetchJsonHeaders(
      `https://push2ex.eastmoney.com/getTopicZTPool?ut=${emUt}&dpt=wz.ztzt&Pageindex=0&pagesize=200&sort=fbt:asc&date=${pCompact}`
    ).catch(() => null),
    fetchJsonHeaders(
      `https://push2ex.eastmoney.com/getTopicZBPool?ut=${emUt}&dpt=wz.ztzt&Pageindex=0&pagesize=200&sort=fbt:asc&date=${tCompact}`
    ).catch(() => null),
  ]);

  const infoMap = new Map();
  const addPool = (json, tag) => {
    const pool = json?.data?.pool || [];
    pool.forEach((x) => {
      const code = String(x.c || '').padStart(6, '0');
      if (!/^\d{6}$/.test(code)) return;
      if (!infoMap.has(code)) {
        infoMap.set(code, {
          code,
          symbol: toMarketSymbol(code),
          name: String(x.n || code),
          plate: String(x.hybk || ''),
          tag,
        });
      } else if (tag === '今日炸板') {
        infoMap.get(code).tag = '昨涨停·今炸';
      }
    });
  };
  addPool(prevRes, '昨涨停');
  addPool(zbRes, '今日炸板');
  if (!infoMap.size) return { available: false, items: [], pool_count: 0 };

  const syms = [...infoMap.values()].map((x) => x.symbol);
  const rows = [];
  for (let i = 0; i < syms.length; i += 60) {
    const batch = syms.slice(i, i + 60);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    try {
      const res = await fetch(`https://qt.gtimg.cn/q=${batch.join(',')}`, {
        signal: ctrl.signal,
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!res.ok) continue;
      // 使用 latin1 读取纯 ASCII 数值字段，股票中文名直接取东财 UTF-8，避免依赖 ICU GBK 解码
      const txt = Buffer.from(await res.arrayBuffer()).toString('latin1');
      txt.split('\n').forEach((line) => {
        const p = line.split('~');
        if (p.length < 35) return;
        const code = String(p[2] || '').padStart(6, '0');
        const meta = infoMap.get(code);
        if (!meta) return;
        const price = Number(p[3]) || 0;
        const high = Number(p[33]) || 0;
        const pct = Number(p[32]) || 0;
        const amountWan = Number(p[37]) || 0;
        if (high <= 0 || price <= 0) return;
        const ddPct = Number((((price / high) - 1) * 100).toFixed(2));
        if (ddPct <= -5) {
          rows.push({
            code,
            symbol: meta.symbol,
            name: meta.name,
            plate: meta.plate,
            source_tag: meta.tag,
            price,
            high,
            change_pct: Number(pct.toFixed(2)),
            max_drawdown_pct: ddPct,
            amount_yi: amountWan > 0 ? Number((amountWan / 1e4).toFixed(2)) : 0,
          });
        }
      });
    } catch {
      // 忽略单批超时，保留已采集部分
    } finally {
      clearTimeout(timer);
    }
  }

  rows.sort((a, b) => a.max_drawdown_pct - b.max_drawdown_pct);
  return {
    available: rows.length > 0,
    date: todayDate,
    prev_date: prevDate,
    pool_count: infoMap.size,
    items: rows.slice(0, 30),
  };
}

function isThreeDayReason(reason) {
  const s = String(reason || '');
  return s.includes('三个交易日') || s.includes('严重异常') || s.includes('连续');
}

async function fetchLhbList(tradeDate) {
  if (!tradeDate) return { available: false, items: [], seat_matrix: [], stock_seats: {} };
  const filter = encodeURIComponent(`(TRADE_DATE='${tradeDate}')`);
  const baseUrl = 'https://datacenter-web.eastmoney.com/api/data/v1/get';
  const metaUrl =
    `${baseUrl}?reportName=RPT_DAILYBILLBOARD_DETAILSNEW` +
    `&columns=SECURITY_CODE,SECURITY_NAME_ABBR,TRADE_DATE,CLOSE_PRICE,CHANGE_RATE,TURNOVERRATE,ACCUM_AMOUNT,FREE_MARKET_CAP,BILLBOARD_NET_AMT,BILLBOARD_BUY_AMT,BILLBOARD_SELL_AMT,BILLBOARD_DEAL_AMT,DEAL_NET_RATIO,EXPLANATION` +
    `&pageSize=150&pageNumber=1&sortColumns=BILLBOARD_NET_AMT&sortTypes=-1&filter=${filter}&source=WEB&client=WEB`;
  const buyUrl =
    `${baseUrl}?reportName=RPT_BILLBOARD_DAILYDETAILSBUY` +
    `&columns=SECURITY_CODE,OPERATEDEPT_CODE,OPERATEDEPT_NAME,EXPLANATION,CHANGE_RATE,BUY,SELL,NET` +
    `&pageSize=500&pageNumber=1&source=WEB&client=WEB&filter=${filter}`;
  const sellUrl =
    `${baseUrl}?reportName=RPT_BILLBOARD_DAILYDETAILSSELL` +
    `&columns=SECURITY_CODE,OPERATEDEPT_CODE,OPERATEDEPT_NAME,EXPLANATION,CHANGE_RATE,BUY,SELL,NET` +
    `&pageSize=500&pageNumber=1&source=WEB&client=WEB&filter=${filter}`;

  try {
    const [metaJson, buyJson, sellJson] = await Promise.all([
      fetchJsonHeaders(metaUrl, 8000),
      fetchJsonHeaders(buyUrl, 9000).catch(() => null),
      fetchJsonHeaders(sellUrl, 9000).catch(() => null),
    ]);

    const metaRows = metaJson?.result?.data || [];
    const byCode = new Map();
    metaRows.forEach((row) => {
      const code = String(row.SECURITY_CODE || '').padStart(6, '0');
      const net = Number(row.BILLBOARD_NET_AMT) || 0;
      const reason = String(row.EXPLANATION || '');
      const is3d = isThreeDayReason(reason);
      if (!byCode.has(code)) {
        byCode.set(code, {
          code,
          symbol: toMarketSymbol(code),
          name: String(row.SECURITY_NAME_ABBR || code),
          close: Number(row.CLOSE_PRICE) || 0,
          change_pct: Number((Number(row.CHANGE_RATE) || 0).toFixed(2)),
          turnover_pct: Number((Number(row.TURNOVERRATE) || 0).toFixed(2)),
          accum_amount: Number(row.ACCUM_AMOUNT) || 0,
          free_cap: Number(row.FREE_MARKET_CAP) || 0,
          deal_amt: Number(row.BILLBOARD_DEAL_AMT) || 0,
          net_amt: net,
          buy_amt: Number(row.BILLBOARD_BUY_AMT) || 0,
          sell_amt: Number(row.BILLBOARD_SELL_AMT) || 0,
          reason,
          is_3day: is3d,
          seat_tags: [],
        });
      } else {
        const cur = byCode.get(code);
        if (Math.abs(net) > Math.abs(cur.net_amt)) {
          cur.net_amt = net;
          cur.buy_amt = Number(row.BILLBOARD_BUY_AMT) || 0;
          cur.sell_amt = Number(row.BILLBOARD_SELL_AMT) || 0;
          cur.deal_amt = Number(row.BILLBOARD_DEAL_AMT) || cur.deal_amt;
          cur.reason = reason;
        }
        if (is3d) cur.is_3day = true;
      }
    });

    // 2. 全市场买卖席位明细聚合
    const seatGroups = new Map(); // groupId -> { meta, buy_total, sell_total, stockBuys: Map, stockSells: Map }
    const stockSeatsRaw = new Map(); // code -> { buy: [], sell: [], tags: Map }
    const deptMap = new Map(); // deptName -> { name, tag, category, buy_total, sell_total, stocks: Map }
    const seenSeatRow = new Set();

    const processSide = (rows, side) => {
      (rows || []).forEach((r) => {
        const code = String(r.SECURITY_CODE || '').padStart(6, '0');
        const deptName = String(r.OPERATEDEPT_NAME || '').trim();
        const deptCode = String(r.OPERATEDEPT_CODE || '');
        const reason = String(r.EXPLANATION || '');
        const buyAmt = Number(r.BUY) || 0;
        const sellAmt = Number(r.SELL) || 0;
        const netAmt = Number(r.NET) || (buyAmt - sellAmt);
        const dedupKey = `${side}|${code}|${deptCode}|${buyAmt.toFixed(2)}|${sellAmt.toFixed(2)}|${reason}`;
        if (seenSeatRow.has(dedupKey)) return;
        seenSeatRow.add(dedupKey);

        const stockInfo = byCode.get(code) || {
          code,
          symbol: toMarketSymbol(code),
          name: code,
          change_pct: Number((Number(r.CHANGE_RATE) || 0).toFixed(2)),
          is_3day: isThreeDayReason(reason),
        };
        const is3d = isThreeDayReason(reason) || Boolean(stockInfo.is_3day);
        const cls = classifySeat(deptName);

        // 统计活跃营业部排行（排除汇总项与纯机构专用）
        if (
          deptName &&
          deptName !== '中小投资者' &&
          deptName !== '自然人' &&
          deptName !== '其他自然人' &&
          deptName !== '机构专用'
        ) {
          if (!deptMap.has(deptName)) {
            deptMap.set(deptName, {
              name: deptName,
              tag: cls ? cls.label : '',
              category: cls ? cls.category : '',
              buy_total: 0,
              sell_total: 0,
              stocks: new Map(),
            });
          }
          const d = deptMap.get(deptName);
          const curS = d.stocks.get(code) || { code, symbol: stockInfo.symbol, name: stockInfo.name, net_amt: 0, is_3day: false };
          if (side === 'buy') {
            d.buy_total += buyAmt;
            curS.net_amt += buyAmt;
          } else {
            d.sell_total += sellAmt;
            curS.net_amt -= sellAmt;
          }
          curS.is_3day = curS.is_3day || is3d;
          d.stocks.set(code, curS);
        }

        // 记录个股前五买卖明细
        if (!stockSeatsRaw.has(code)) {
          stockSeatsRaw.set(code, { buy: [], sell: [], tags: new Map() });
        }
        const sr = stockSeatsRaw.get(code);
        const entry = {
          name: deptName,
          tag: cls ? cls.label : '',
          category: cls ? cls.category : '',
          buy_amt: buyAmt,
          sell_amt: sellAmt,
          net_amt: netAmt,
          is_3day: is3d,
        };
        sr[side].push(entry);
        if (cls && cls.category !== 'retail' && !sr.tags.has(cls.id)) {
          sr.tags.set(cls.id, { id: cls.id, label: cls.label, category: cls.category, priority: cls.priority });
        }

        // 聚合成左席位右个股矩阵
        if (!cls) return;
        if (!seatGroups.has(cls.id)) {
          seatGroups.set(cls.id, {
            id: cls.id,
            label: cls.label,
            category: cls.category,
            priority: cls.priority,
            tag_note: cls.tagNote,
            buy_total: 0,
            sell_total: 0,
            stockBuys: new Map(),
            stockSells: new Map(),
          });
        }
        const g = seatGroups.get(cls.id);
        if (side === 'buy' && buyAmt > 0) {
          g.buy_total += buyAmt;
          const prev = g.stockBuys.get(code) || {
            code,
            symbol: stockInfo.symbol,
            name: stockInfo.name,
            change_pct: stockInfo.change_pct,
            is_3day: false,
            amount: 0,
            side: 'buy',
            seats: [],
          };
          prev.amount += buyAmt;
          prev.is_3day = prev.is_3day || is3d;
          if (!prev.seats.includes(deptName)) prev.seats.push(deptName);
          g.stockBuys.set(code, prev);
        } else if (side === 'sell' && sellAmt > 0) {
          g.sell_total += sellAmt;
          const prev = g.stockSells.get(code) || {
            code,
            symbol: stockInfo.symbol,
            name: stockInfo.name,
            change_pct: stockInfo.change_pct,
            is_3day: false,
            amount: 0,
            side: 'sell',
            seats: [],
          };
          prev.amount -= sellAmt; // 卖出记负数，匹配截图 (-2.78亿)
          prev.is_3day = prev.is_3day || is3d;
          if (!prev.seats.includes(deptName)) prev.seats.push(deptName);
          g.stockSells.set(code, prev);
        }
      });
    };

    processSide(buyJson?.result?.data || [], 'buy');
    processSide(sellJson?.result?.data || [], 'sell');

    // 3. 整理 seat_matrix（机构 -> 北向 -> 游资按成交降序 -> 外资 -> 量化 -> 散户）
    const catRank = { inst: 1, north: 2, youzi: 3, foreign: 4, quant: 5, retail: 6 };
    const seatMatrix = [...seatGroups.values()]
      .map((g) => {
        const buys = [...g.stockBuys.values()].sort((a, b) => b.amount - a.amount);
        const sells = [...g.stockSells.values()].sort((a, b) => a.amount - b.amount);
        return {
          id: g.id,
          label: g.label,
          category: g.category,
          priority: g.priority,
          tag_note: g.tag_note,
          buy_total: g.buy_total,
          sell_total: -g.sell_total,
          net_total: g.buy_total - g.sell_total,
          stock_count: new Set([...buys.map((x) => x.code), ...sells.map((x) => x.code)]).size,
          stocks: [...buys, ...sells],
        };
      })
      .sort((a, b) => {
        const ra = catRank[a.category] || 9;
        const rb = catRank[b.category] || 9;
        if (ra !== rb) return ra - rb;
        const actA = a.buy_total + Math.abs(a.sell_total);
        const actB = b.buy_total + Math.abs(b.sell_total);
        return actB - actA;
      });

    // 4. 整理个股级买卖前五与席位标签
    const stockSeats = {};
    stockSeatsRaw.forEach((sr, code) => {
      const sortBuy = [...sr.buy].sort((a, b) => b.buy_amt - a.buy_amt).slice(0, 6);
      const sortSell = [...sr.sell].sort((a, b) => b.sell_amt - a.sell_amt).slice(0, 6);
      stockSeats[code] = { buy: sortBuy, sell: sortSell };
      const st = byCode.get(code);
      if (st) {
        st.seat_tags = [...sr.tags.values()]
          .sort((a, b) => a.priority - b.priority)
          .slice(0, 5)
          .map((t) => ({ id: t.id, label: t.label, category: t.category }));
      }
    });

    // 5. 整理单个活跃营业部排行（Top 50）
    const deptRanking = [...deptMap.values()]
      .map((d) => ({
        name: d.name,
        tag: d.tag,
        category: d.category,
        buy_total: d.buy_total,
        sell_total: -d.sell_total,
        net_total: d.buy_total - d.sell_total,
        total_amt: d.buy_total + d.sell_total,
        stock_count: d.stocks.size,
        stocks: [...d.stocks.values()]
          .sort((a, b) => Math.abs(b.net_amt) - Math.abs(a.net_amt))
          .slice(0, 10),
      }))
      .sort((a, b) => b.total_amt - a.total_amt)
      .slice(0, 50);

    const items = [...byCode.values()].sort((a, b) => b.net_amt - a.net_amt);
    // 单次批量补齐总市值与行业板块（失败不影响主榜）
    const mcMap = await fetchMarketCapAndIndustry(items.map((x) => x.code));
    items.forEach((x) => {
      const m = mcMap.get(x.code);
      if (m) {
        x.total_cap = m.total_cap || 0;
        if (!x.free_cap && m.free_cap) x.free_cap = m.free_cap;
        x.industry = m.industry || '';
      } else {
        x.total_cap = 0;
        x.industry = '';
      }
    });

    return {
      available: items.length > 0,
      date: tradeDate,
      seat_rows_count: seenSeatRow.size,
      seat_matrix: seatMatrix,
      dept_ranking: deptRanking,
      items,
      stock_seats: stockSeats,
    };
  } catch (err) {
    console.warn('东财龙虎榜拉取失败:', err?.message || err);
    return { available: false, date: tradeDate, items: [], seat_matrix: [], dept_ranking: [], stock_seats: {} };
  }
}

function fmtEmIntTime(raw) {
  const s = String(raw || '').padStart(6, '0');
  if (!/^\d{6}$/.test(s) || s === '000000') return '--:--';
  return `${s.slice(0, 2)}:${s.slice(2, 4)}`;
}

async function fetchMarketCapAndIndustry(codes) {
  const out = new Map();
  const clean = [...new Set((codes || []).map((c) => String(c).padStart(6, '0')).filter((c) => /^\d{6}$/.test(c)))];
  if (!clean.length) return out;
  for (let i = 0; i < clean.length; i += 80) {
    const secids = clean
      .slice(i, i + 80)
      .map((c) => `${c.startsWith('60') || c.startsWith('68') ? '1' : '0'}.${c}`)
      .join(',');
    const url = `https://push2.eastmoney.com/api/qt/ulist.np/get?fltt=2&fields=f12,f20,f21,f100&secids=${secids}`;
    try {
      const json = await fetchJsonHeaders(url, 6000);
      (json?.data?.diff || []).forEach((row) => {
        const code = String(row.f12 || '').padStart(6, '0');
        out.set(code, {
          total_cap: Number(row.f20) || 0,
          free_cap: Number(row.f21) || 0,
          industry: String(row.f100 || ''),
        });
      });
    } catch {
      // 忽略单批超时
    }
  }
  return out;
}

async function fetchZbDtPools(tradeDate) {
  if (!tradeDate) return { available: false, date: '', zb: [], dt: [], zb_count: 0, dt_count: 0 };
  const compact = tradeDate.replace(/-/g, '');
  const ut = '7eea3edcaed734bea9cbfc24409ed989';
  const [zbRes, dtRes] = await Promise.all([
    fetchJsonHeaders(
      `https://push2ex.eastmoney.com/getTopicZBPool?ut=${ut}&dpt=wz.ztzt&Pageindex=0&pagesize=120&sort=fbt:asc&date=${compact}`,
      7000
    ).catch(() => null),
    fetchJsonHeaders(
      `https://push2ex.eastmoney.com/getTopicDTPool?ut=${ut}&dpt=wz.ztzt&Pageindex=0&pagesize=120&sort=fund:desc&date=${compact}`,
      7000
    ).catch(() => null),
  ]);

  const zb = ((zbRes?.data?.pool) || []).map((x) => {
    const code = String(x.c || '').padStart(6, '0');
    return {
      code,
      symbol: toMarketSymbol(code),
      name: String(x.n || code),
      price: Number(((Number(x.p) || 0) / 1000).toFixed(2)),
      zt_price: Number(((Number(x.ztp) || 0) / 1000).toFixed(2)),
      change_pct: Number((Number(x.zdp) || 0).toFixed(2)),
      amount_yi: Number(((Number(x.amount) || 0) / 1e8).toFixed(2)),
      turnover_pct: Number((Number(x.hs) || 0).toFixed(2)),
      first_time: fmtEmIntTime(x.fbt),
      open_count: Number(x.zbc) || 0,
      plate: String(x.hybk || ''),
      zt_stat: x.zttj ? `${x.zttj.days}天${x.zttj.ct}板` : '',
    };
  });

  const dt = ((dtRes?.data?.pool) || []).map((x) => {
    const code = String(x.c || '').padStart(6, '0');
    return {
      code,
      symbol: toMarketSymbol(code),
      name: String(x.n || code),
      price: Number(((Number(x.p) || 0) / 1000).toFixed(2)),
      change_pct: Number((Number(x.zdp) || 0).toFixed(2)),
      amount_yi: Number(((Number(x.amount) || 0) / 1e8).toFixed(2)),
      turnover_pct: Number((Number(x.hs) || 0).toFixed(2)),
      fund_wan: Math.round((Number(x.fund) || 0) / 1e4),
      last_time: fmtEmIntTime(x.lbt),
      days: Number(x.days) || 1,
      open_count: Number(x.oc) || 0,
      plate: String(x.hybk || ''),
    };
  });

  const rawQdate = String(zbRes?.data?.qdate || dtRes?.data?.qdate || '').replace(/\D/g, '');
  const actualDate =
    rawQdate.length === 8
      ? `${rawQdate.slice(0, 4)}-${rawQdate.slice(4, 6)}-${rawQdate.slice(6, 8)}`
      : tradeDate;

  return {
    available: zb.length > 0 || dt.length > 0,
    date: actualDate,
    zb_count: Number(zbRes?.data?.tc) || zb.length,
    dt_count: Number(dtRes?.data?.tc) || dt.length,
    zb,
    dt,
  };
}

async function refreshFupanCore(snapData) {
  if (inFlightFupanCore) return inFlightFupanCore;
  inFlightFupanCore = (async () => {
    try {
      const live = await fetchFupanlaLive();
      fupanlaCache = { data: live, loadedAt: Date.now(), fsLoaded: true };
      persistFupanDoc(FUPANLA_CORE_DOC, live, live.date || '');
      return live;
    } catch (err) {
      console.warn('开盘啦复盘啦直连失败，保留现有缓存/回退:', err?.message || err);
      if (fupanlaCache.data) return fupanlaCache.data;
      return buildFupanlaFallback(snapData);
    } finally {
      inFlightFupanCore = null;
    }
  })();
  return inFlightFupanCore;
}

async function refreshFupanExtra(todayDate, prevDate, key, liveDateOverride = '') {
  if (inFlightFupanExtra) return inFlightFupanExtra;
  inFlightFupanExtra = (async () => {
    try {
      const tryLive = Boolean(liveDateOverride && liveDateOverride !== todayDate);
      const targetExtraDate = tryLive ? liveDateOverride : todayDate;

      const [drawdown, lhbPrimary, poolsPrimary] = await Promise.all([
        fetchDrawdownList(todayDate, prevDate).catch(() => null),
        fetchLhbList(targetExtraDate).catch(() => null),
        fetchZbDtPools(targetExtraDate).catch(() => null),
      ]);

      // 当日尚无龙虎榜/池子数据时自动回退开盘啦最近交易日
      const [lhb, pools] = await Promise.all([
        lhbPrimary?.available
          ? Promise.resolve(lhbPrimary)
          : tryLive
            ? fetchLhbList(todayDate).catch(() => null)
            : Promise.resolve(lhbPrimary),
        poolsPrimary?.available
          ? Promise.resolve(poolsPrimary)
          : tryLive
            ? fetchZbDtPools(todayDate).catch(() => null)
            : Promise.resolve(poolsPrimary),
      ]);

      const finalDrawdown = drawdown?.available ? drawdown : (fupanExtraCache.drawdown || { available: false, items: [], pool_count: 0 });
      const finalLhb = lhb?.available ? lhb : (fupanExtraCache.lhb || { available: false, items: [], seat_matrix: [], dept_ranking: [], stock_seats: {} });
      const finalPools = pools?.available ? pools : (fupanExtraCache.pools || { available: false, date: todayDate, zb: [], dt: [], zb_count: 0, dt_count: 0 });
      fupanExtraCache = { key, drawdown: finalDrawdown, lhb: finalLhb, pools: finalPools, loadedAt: Date.now(), fsLoaded: true };
      if (finalDrawdown.available || finalLhb.available || finalPools.available) {
        persistFupanDoc(
          FUPANLA_EXTRA_DOC,
          { key, drawdown: finalDrawdown, lhb: finalLhb, pools: finalPools },
          finalPools.date || finalLhb.date || todayDate
        );
      }
      return { drawdown: finalDrawdown, lhb: finalLhb, pools: finalPools };
    } finally {
      inFlightFupanExtra = null;
    }
  })();
  return inFlightFupanExtra;
}

const telegraphArchive = createTelegraphArchiveManager({
  adminDb,
  collectionName: 'market_snapshots',
});
const visionOcr = createVisionOcrManager({
  adminDb,
  collectionName: 'market_snapshots',
});

async function refreshFupanCls() {
  if (inFlightFupanCls) return inFlightFupanCls;
  inFlightFupanCls = (async () => {
    try {
      const [cls, abnormalLive] = await Promise.all([
        fetchClsRealtime().catch(() => null),
        fetchKplAbnormalLive().catch(() => null),
      ]);
      const finalCls = cls?.available
        ? cls
        : fupanClsCache.cls || {
            available: false,
            updatedAt: '',
            emotion: null,
            commentary: '',
            mainline: { chances: [], winds: [], styles: null },
            fund_heat: { d1: { inflow: [], outflow: [] }, d5: { inflow: [], outflow: [] } },
            watch_telegraph: [],
            session_summaries: null,
            telegraph: [],
            us_quotes: [],
          };
      const finalAbnormal = abnormalLive?.available ? abnormalLive : fupanClsCache.abnormalLive || null;
      fupanClsCache = {
        cls: finalCls,
        abnormalLive: finalAbnormal,
        loadedAt: Date.now(),
        fsLoaded: true,
      };
      if (finalCls.available || finalAbnormal?.available) {
        persistFupanDoc(
          FUPANLA_CLS_DOC,
          { cls: finalCls, abnormalLive: finalAbnormal },
          finalAbnormal?.date || ''
        );
        const liveItems = [...(finalCls.watch_telegraph || []), ...(finalCls.telegraph || [])];
        if (liveItems.length) {
          telegraphArchive
            .hydrateFromFirestoreOnce()
            .then(() => telegraphArchive.ingestLive(liveItems))
            .catch(() => {});
        }
      }
      return { cls: finalCls, abnormalLive: finalAbnormal };
    } finally {
      inFlightFupanCls = null;
    }
  })();
  return inFlightFupanCls;
}

async function hydrateFupanFromFirestoreOnce() {
  if (!fupanlaCache.fsLoaded) {
    fupanlaCache.fsLoaded = true;
    const saved = await loadFupanDoc(FUPANLA_CORE_DOC);
    if (saved?.data) {
      fupanlaCache = { data: saved.data, loadedAt: saved.loadedAt, fsLoaded: true };
    }
  }
  if (!fupanExtraCache.fsLoaded) {
    fupanExtraCache.fsLoaded = true;
    const savedExtra = await loadFupanDoc(FUPANLA_EXTRA_DOC);
    if (savedExtra?.data) {
      fupanExtraCache = {
        key: savedExtra.data.key || '',
        drawdown: savedExtra.data.drawdown || null,
        lhb: savedExtra.data.lhb || null,
        pools: savedExtra.data.pools || null,
        loadedAt: savedExtra.loadedAt,
        fsLoaded: true,
      };
    }
  }
  if (!fupanClsCache.fsLoaded) {
    fupanClsCache.fsLoaded = true;
    const savedCls = await loadFupanDoc(FUPANLA_CLS_DOC);
    if (savedCls?.data) {
      fupanClsCache = {
        cls: savedCls.data.cls || null,
        abnormalLive: savedCls.data.abnormalLive || null,
        loadedAt: savedCls.loadedAt,
        fsLoaded: true,
      };
    }
  }
}

app.get('/api/cls', async (req, res) => {
  const force = req.query.force === '1';
  const now = Date.now();
  if (!fupanClsCache.cls) {
    await hydrateFupanFromFirestoreOnce();
  }
  const missingCls =
    !fupanClsCache.cls?.session_summaries || !Array.isArray(fupanClsCache.cls?.watch_telegraph);
  const stale = !fupanClsCache.cls || missingCls || now - fupanClsCache.loadedAt >= getFupanClsTtlMs();
  let clsPack;
  if (force || !fupanClsCache.cls || missingCls) {
    clsPack = await refreshFupanCls();
  } else {
    clsPack = { cls: fupanClsCache.cls, abnormalLive: fupanClsCache.abnormalLive };
    if (stale) refreshFupanCls().catch(() => {});
  }
  return res.json({
    ...(clsPack.cls || { available: false }),
    abnormal_live: clsPack.abnormalLive || null,
    cache_mode: stale ? 'swr-refreshing' : 'fresh',
    trading_session: isCnTradingSession(),
  });
});

// 板块下钻 / 分时线 / 涨停原因 / 财联社盘评文章 轻量 LRU 缓存
const plateDrillCache = new Map();
const PLATE_DRILL_CACHE_MAX = 40;
const stockTlineCache = new Map();
const STOCK_TLINE_CACHE_MAX = 80;
const upReasonCache = new Map();
const UP_REASON_CACHE_MAX = 200;
const clsArticleCache = new Map();
const CLS_ARTICLE_CACHE_MAX = 20;

app.get('/api/cls/article/:id', async (req, res) => {
  const articleId = String(req.params.id || '').trim();
  if (!/^\d{4,12}$/.test(articleId)) {
    return res.status(400).json({ error: '文章编号格式无效' });
  }
  const now = Date.now();
  const ttl = isCnTradingSession() ? 5 * 60 * 1000 : 30 * 60 * 1000;
  const cached = clsArticleCache.get(articleId);
  if (cached && now - cached.loadedAt < ttl) {
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(cached.payload);
  }
  try {
    const payload = await fetchClsArticleDetail(articleId);
    if (clsArticleCache.size >= CLS_ARTICLE_CACHE_MAX) {
      clsArticleCache.delete(clsArticleCache.keys().next().value);
    }
    if (payload.available) {
      clsArticleCache.set(articleId, { loadedAt: now, payload });
    }
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(payload);
  } catch (err) {
    console.warn(`获取财联社盘评文章 ${articleId} 失败:`, err?.message || err);
    return res.status(502).json({ error: '盘评全文加载失败' });
  }
});

// 七日电报按日归档 + 看盘点评研判 + 领涨抱团股跟踪 + 明日板块预判
let lastManualBackfillAt = 0;
let batchQuoteCache = { key: '', loadedAt: 0, map: new Map() };

async function fetchBatchStockQuotes(codes = []) {
  const cleanCodes = [...new Set(codes.map((c) => String(c || '').replace(/\D/g, '').slice(-6)).filter((c) => /^\d{6}$/.test(c)))].slice(0, 45);
  if (!cleanCodes.length) return new Map();
  const key = [...cleanCodes].sort().join(',');
  const ttl = isCnTradingSession() ? 60 * 1000 : 10 * 60 * 1000;
  if (batchQuoteCache.key === key && Date.now() - batchQuoteCache.loadedAt < ttl) {
    return batchQuoteCache.map;
  }
  const symbols = cleanCodes.map((c) => toMarketSymbol(c));
  const out = new Map();
  try {
    const res = await fetch(`https://qt.gtimg.cn/q=${symbols.join(',')}`, {
      signal: AbortSignal.timeout(5500),
    });
    if (!res.ok) return batchQuoteCache.map.size ? batchQuoteCache.map : out;
    const text = await res.text();
    for (const rawLine of text.split(';')) {
      const line = rawLine.trim();
      if (!line || !line.includes('=')) continue;
      const eq = line.indexOf('=');
      const sym = line.slice(0, eq).replace(/^v_/, '').trim();
      const digits = sym.replace(/\D/g, '').slice(-6);
      const parts = line.slice(eq + 1).trim().replace(/^"|"$/g, '').split('~');
      if (!digits || parts.length < 39) continue;
      const lastPx = Number(parts[3]);
      const chgPct = Number(parts[32]);
      const turnover = Number(parts[38]);
      if (!Number.isFinite(lastPx) || !Number.isFinite(chgPct)) continue;
      out.set(digits, {
        last_px: Number(lastPx.toFixed(2)),
        chg_pct: Number(chgPct.toFixed(2)),
        chg_str: `${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%`,
        turnover_pct: Number.isFinite(turnover) ? Number(turnover.toFixed(2)) : null,
      });
    }
    if (out.size) {
      batchQuoteCache = { key, loadedAt: Date.now(), map: out };
    }
  } catch {
    // 行情批量查询失败时静默回退旧缓存
  }
  return out.size ? out : batchQuoteCache.map;
}

function buildLhbByCodeMap() {
  const map = new Map();
  const lhb = fupanExtraCache.lhb;
  if (!lhb) return map;
  const stockSeats = lhb.stock_seats || {};
  for (const item of lhb.items || []) {
    const code = String(item.code || '').replace(/\D/g, '').slice(-6);
    if (!code) continue;
    const tags = new Set();
    if (Array.isArray(item.seat_tags)) {
      item.seat_tags.forEach((t) => {
        const lbl = typeof t === 'string' ? t.trim() : String(t?.label || t?.name || t?.tag || '').trim();
        if (lbl && lbl !== '[object Object]') tags.add(lbl);
      });
    }
    const seatsObj = stockSeats[code] || stockSeats[item.code] || null;
    if (seatsObj) {
      for (const side of ['buy', 'sell']) {
        for (const s of seatsObj[side] || []) {
          const lbl = String(s?.tag || '').trim();
          if (lbl && lbl !== '[object Object]') tags.add(lbl);
        }
      }
    }
    const netAmt = Number(item.net_amt);
    const netWan = Number.isFinite(netAmt) ? Math.round(netAmt / 1e4) : null;
    map.set(code, {
      date: lhb.date || '',
      net_amt: Number.isFinite(netAmt) ? netAmt : null,
      net_str:
        netWan === null
          ? ''
          : Math.abs(netWan) >= 10000
            ? `${netWan >= 0 ? '+' : ''}${(netWan / 10000).toFixed(2)}亿`
            : `${netWan >= 0 ? '+' : ''}${netWan}万`,
      tags: [...tags].slice(0, 3),
    });
  }
  return map;
}

function collectArchiveExtraContext(stockQuotes = new Map()) {
  const liveSectors = [
    ...(fupanSectorCache.data?.cls_concepts || []),
    ...(fupanSectorCache.data?.cls_industries || []),
    ...(fupanClsCache.cls?.fund_heat?.d1?.inflow || []),
    ...(fupanClsCache.cls?.fund_heat?.d1?.outflow || []),
  ];
  return {
    ladderStocks: fupanlaCache.data?.ladder_stocks || [],
    lhbItems: fupanExtraCache.lhb?.items || [],
    zbList: fupanExtraCache.pools?.zb || [],
    dtList: fupanExtraCache.pools?.dt || [],
    bellwethers: fupanSectorCache.data?.bellwethers || [],
    liveSectors,
    lhbByCode: buildLhbByCodeMap(),
    stockQuotes,
  };
}

app.get('/api/telegraph/archive', async (req, res) => {
  try {
    const date = String(req.query.date || 'all').trim();
    const cat = String(req.query.cat || 'all').trim();
    const q = String(req.query.q || '').trim();
    const limit = Number(req.query.limit) || 260;

    if (!fupanClsCache.cls || !fupanExtraCache.lhb || !fupanlaCache.data) {
      await hydrateFupanFromFirestoreOnce();
    }
    await telegraphArchive.hydrateFromFirestoreOnce();
    const curMeta = telegraphArchive.getMeta();
    const staleBackfill =
      !curMeta.dates?.length ||
      curMeta.dates.length < 3 ||
      Date.now() - (curMeta.last_backfill_at || 0) >= 4 * 60 * 60 * 1000;

    if (!curMeta.dates?.length || curMeta.dates.length < 3) {
      await telegraphArchive.backfill7d({ force: false });
    } else if (staleBackfill) {
      telegraphArchive.backfill7d({ force: false }).catch(() => {});
    }

    const cls = fupanClsCache.cls || null;
    const queried = telegraphArchive.queryArchive({ date, cat, q, limit });

    // 先跑一次轻量分析拿到需要补行情的核心股代码，再批量查 1 次腾讯实时行情
    const baseCtx = collectArchiveExtraContext();
    const prelim = telegraphArchive.getAnalysis({
      usQuotes: cls?.us_quotes || [],
      fundHeat: cls?.fund_heat || null,
      extraContext: baseCtx,
    });
    const coreCodes = (prelim.core_stocks || []).map((s) => s.code).filter(Boolean);
    const quoteMap = await fetchBatchStockQuotes(coreCodes);
    const analysis = quoteMap.size
      ? {
          ...prelim,
          core_stocks: (prelim.core_stocks || []).map((s) => {
            const cleanCode = String(s.code || '').replace(/\D/g, '').slice(-6);
            return { ...s, quote: cleanCode ? quoteMap.get(cleanCode) || null : null };
          }),
        }
      : prelim;

    const ocrCacheMap = await visionOcr.getCachedKeys();
    res.setHeader('Cache-Control', 'no-cache');
    return res.json({
      ok: true,
      meta: telegraphArchive.getMeta(),
      ocr_configured: visionOcr.isConfigured(),
      ocr_cache_map: ocrCacheMap,
      total: queried.total,
      items: queried.items,
      analysis,
    });
  } catch (err) {
    console.warn('获取七日电报归档失败:', err?.message || err);
    return res.status(500).json({ error: '七日电报归档读取失败' });
  }
});

// 财联社看盘配图（涨停分析长图 / 连板天梯图）AI 视觉识图与免Key免费直连双模接口
let lastOcrCallAt = 0;

app.get('/api/telegraph/ocr', async (req, res) => {
  const url = String(req.query.url || '').trim();
  if (!url) return res.status(400).json({ error: '缺少图片 url 参数' });
  try {
    const cached = await visionOcr.getCached(url);
    res.setHeader('Cache-Control', 'no-cache');
    return res.json({
      ok: Boolean(cached),
      configured: visionOcr.isConfigured(),
      free_ready: true,
      model: visionOcr.getModel(),
      cached: Boolean(cached),
      result: cached,
    });
  } catch (err) {
    return res.status(500).json({ error: '读取识图缓存失败' });
  }
});

app.post('/api/telegraph/ocr', async (req, res) => {
  const url = String(req.body?.url || '').trim();
  const title = String(req.body?.title || '').trim();
  const force = Boolean(req.body?.force);
  if (!url) return res.status(400).json({ error: '缺少图片 url 参数' });
  if (!isAllowedImageUrl(url)) {
    return res.status(400).json({ error: '仅支持财联社官方配图域名' });
  }

  try {
    const cached = !force ? await visionOcr.getCached(url) : null;
    if (cached) {
      return res.json({
        ok: true,
        configured: visionOcr.isConfigured(),
        free_ready: true,
        mode: cached.mode || 'ai-vision',
        cached: true,
        result: cached,
      });
    }
    if (!visionOcr.isConfigured()) {
      // 未配置 GEMINI_API_KEY 时自动走免费零Key直连数据源（开盘啦涨停天梯 + 财联社主线/情绪）
      if (!fupanlaCache.data || !fupanClsCache.cls) {
        await hydrateFupanFromFirestoreOnce();
      }
      if (!fupanlaCache.data || !fupanClsCache.cls) {
        await Promise.all([
          !fupanlaCache.data ? refreshFupanCore(null).catch(() => null) : Promise.resolve(null),
          !fupanClsCache.cls ? refreshFupanCls().catch(() => null) : Promise.resolve(null),
        ]);
      }
      const result = buildFreeStructuredDigest({
        imageUrl: url,
        title,
        fupanla: fupanlaCache.data,
        cls: fupanClsCache.cls,
      });
      res.setHeader('Cache-Control', 'no-cache');
      return res.json({
        ok: true,
        configured: false,
        free_ready: true,
        mode: 'data-mirror',
        cached: false,
        result,
      });
    }
    const now = Date.now();
    if (now - lastOcrCallAt < 2500) {
      return res.status(429).json({ error: '识图请求过于频繁，请稍候 3 秒再试' });
    }
    lastOcrCallAt = now;
    const out = await visionOcr.analyzeImage(url, title, { force });
    return res.json({
      ok: true,
      configured: true,
      free_ready: true,
      mode: 'ai-vision',
      cached: out.cached,
      result: out.result,
    });
  } catch (err) {
    if (err?.code === 'INVALID_URL') {
      return res.status(400).json({ error: err.message });
    }
    if (err?.code === 'NOT_CONFIGURED') {
      return res.json({ ok: false, configured: false, free_ready: true, reason: 'NOT_CONFIGURED', message: err.message });
    }
    console.warn('视觉识图失败:', err?.message || err);
    return res.status(502).json({ error: err?.message || '视觉识图调用失败' });
  }
});

app.post('/api/telegraph/backfill', async (_req, res) => {
  const now = Date.now();
  if (now - lastManualBackfillAt < 60 * 1000) {
    return res.status(429).json({ error: '回溯冷却中，请 1 分钟后再试' });
  }
  lastManualBackfillAt = now;
  try {
    await telegraphArchive.hydrateFromFirestoreOnce();
    const result = await telegraphArchive.backfill7d({ force: true });
    return res.json({ ok: true, ...result });
  } catch (err) {
    console.warn('手动回溯七日电报失败:', err?.message || err);
    return res.status(500).json({ error: '回溯失败' });
  }
});

// 每日盘前 / 盘后一页纸量化简报（严格基于真实数据生成，可直接存入云端复盘笔记）
app.get('/api/briefing', async (req, res) => {
  try {
    const reqMode = String(req.query.mode || 'auto').trim();
    const nowCnParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const hhmmMap = Object.fromEntries(nowCnParts.map((p) => [p.type, p.value]));
    const hhmm = (Number(hhmmMap.hour) === 24 ? 0 : Number(hhmmMap.hour)) * 100 + Number(hhmmMap.minute);
    const mode = reqMode === 'pre' || reqMode === 'post' ? reqMode : hhmm < 1130 ? 'pre' : 'post';
    const modeLabel = mode === 'pre' ? '盘前早报' : '盘后复盘';

    const snapRes = await loadFullSnapshot();
    if (!fupanClsCache.cls || !fupanExtraCache.lhb || !fupanlaCache.data) {
      await hydrateFupanFromFirestoreOnce();
    }
    await telegraphArchive.hydrateFromFirestoreOnce();
    if (!telegraphArchive.getMeta().dates?.length) {
      await telegraphArchive.backfill7d({ force: false });
    }

    const cls = fupanClsCache.cls || null;
    const baseCtx = collectArchiveExtraContext();
    const prelim = telegraphArchive.getAnalysis({
      usQuotes: cls?.us_quotes || [],
      fundHeat: cls?.fund_heat || null,
      extraContext: baseCtx,
    });
    const coreCodes = (prelim.core_stocks || []).slice(0, 10).map((s) => s.code).filter(Boolean);
    const quoteMap = await fetchBatchStockQuotes(coreCodes);
    const coreTop = (prelim.core_stocks || []).slice(0, 8).map((s) => {
      const cc = String(s.code || '').replace(/\D/g, '').slice(-6);
      return { ...s, quote: cc ? quoteMap.get(cc) || null : null };
    });

    const meta = snapRes.data?.meta || {};
    const st = snapRes.data?.strategy || {};
    const ij = prelim.independent_judgment || {};
    const fc = prelim.tomorrow_forecast || {};
    const bt = prelim.forecast_backtest || {};
    const reportDate = ij.latest_date || meta.report_date || new Date().toISOString().slice(0, 10);
    const title = `${reportDate} ${modeLabel} · ${ij.latest_phase || '市场观察'}（${ij.latest_score ?? '--'}分）`;

    const lines = [];
    lines.push(`# ${title}`);
    lines.push(`> 数据基准：量化快照 ${meta.report_date || '--'} → ${meta.target_date || '--'} ｜ 电报归档至 ${reportDate}`);
    lines.push('');

    lines.push('## 一、情绪定性与仓位纪律');
    lines.push(`- **量化研判**：${ij.stance_title || '震荡观察'}`);
    if (st.recommended_position || st.action_slogan) {
      lines.push(`- **策略口径**：建议仓位 ${st.recommended_position || '--'}｜${st.action_slogan || ''}`);
    }
    if (fc.sentiment_guard) lines.push(`- **仓位守卫**：${fc.sentiment_guard}`);
    if (bt.verified_days > 0) {
      lines.push(`- **预判回测**：已验真 ${bt.verified_days} 天，命中率 ${bt.hit_rate ?? '--'}%（偏强 ${bt.long_hit}/${bt.long_total} · 回避 ${bt.avoid_hit}/${bt.avoid_total}）`);
    } else if (bt.pending_date) {
      lines.push(`- **预判回测**：已存档 ${bt.pending_date} 基准，待次日收盘自动验真。`);
    }
    lines.push('');

    if (Array.isArray(cls?.us_quotes) && cls.us_quotes.length) {
      lines.push('## 二、隔夜美股映射');
      lines.push(cls.us_quotes.slice(0, 6).map((q) => `- ${q.name}：${q.chg_str}（${q.a_theme}）`).join('\n'));
      lines.push('');
    }

    if (Array.isArray(ij.comparisons) && ij.comparisons.length) {
      lines.push('## 三、看盘原文 vs 独立判断');
      ij.comparisons.slice(0, 3).forEach((c) => {
        lines.push(`- **${c.dim}**：${c.judgment}`);
      });
      lines.push('');
    }

    if (coreTop.length) {
      lines.push('## 四、核心抱团 / 高标 / 退潮标的');
      coreTop.forEach((s) => {
        const px = s.quote ? `${s.quote.last_px} (${s.quote.chg_str})` : '--';
        const lhb = s.lhb?.net_str ? ` ｜ 榜${s.lhb.net_str}${s.lhb.tags?.length ? `[${s.lhb.tags.slice(0, 2).join('/')}]` : ''}` : '';
        lines.push(`- ${s.name}${s.code ? `(${s.code})` : ''} · ${s.role_label} · ${px}${lhb}`);
      });
      lines.push('');
    }

    lines.push('## 五、明日板块观察与回避');
    if (fc.watch_long?.length) {
      lines.push(`- **▲ 优先观察**：${fc.watch_long.slice(0, 4).map((x) => `${x.theme}(${x.score >= 0 ? '+' : ''}${x.score})`).join('、')}`);
    }
    if (fc.watch_avoid?.length) {
      lines.push(`- **▼ 承压回避**：${fc.watch_avoid.slice(0, 4).map((x) => `${x.theme}(${x.score})`).join('、')}`);
    }
    lines.push('');

    lines.push('## 六、风险红线与次日验证锚点');
    (ij.risk_flags || []).slice(0, 3).forEach((r) => lines.push(`- ⚠️ ${r}`));
    (ij.next_anchors || []).slice(0, 3).forEach((a) => lines.push(`- 🎯 ${a}`));
    lines.push('');
    lines.push('> 以上为多源真实数据与规则自动汇总，仅供个人复盘参考，不构成投资建议。');

    const markdown = lines.join('\n').slice(0, 2950);
    res.setHeader('Cache-Control', 'no-cache');
    return res.json({
      ok: true,
      mode,
      mode_label: modeLabel,
      date: reportDate,
      title,
      mood_score: Number.isFinite(Number(ij.latest_score)) ? Number(ij.latest_score) : 50,
      markdown,
    });
  } catch (err) {
    console.warn('生成每日简报失败:', err?.message || err);
    return res.status(500).json({ error: '每日简报生成失败' });
  }
});

app.get('/api/cls/plate/:code', async (req, res) => {
  const plateCode = String(req.params.code || '').trim();
  const plateName = String(req.query.name || '').trim();
  if (!/^[a-zA-Z0-9_-]{3,24}$/.test(plateCode)) {
    return res.status(400).json({ error: '板块代码格式无效' });
  }
  const now = Date.now();
  const ttl = isCnTradingSession() ? 3 * 60 * 1000 : 30 * 60 * 1000;
  const cached = plateDrillCache.get(plateCode);
  if (cached && now - cached.loadedAt < ttl) {
    res.setHeader('Cache-Control', 'public, max-age=120, stale-while-revalidate=300');
    return res.json(plateName ? { ...cached.payload, plate_name: plateName } : cached.payload);
  }
  try {
    const payload = await fetchClsPlateDrill(plateCode, plateName);
    if (plateDrillCache.size >= PLATE_DRILL_CACHE_MAX) {
      plateDrillCache.delete(plateDrillCache.keys().next().value);
    }
    plateDrillCache.set(plateCode, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=120');
    return res.json(payload);
  } catch (err) {
    console.warn(`获取板块 ${plateCode} 成分股失败:`, err?.message || err);
    return res.status(502).json({ error: '板块成分股加载失败' });
  }
});

app.get('/api/stock/tline', async (req, res) => {
  const rawCode = String(req.query.code || '').trim();
  const days = Number(req.query.days) === 5 ? 5 : 1;
  const digits = rawCode.replace(/^(sh|sz|bj)/i, '');
  if (!/^\d{6}$/.test(digits)) {
    return res.status(400).json({ error: '股票代码格式无效，应为 6 位数字' });
  }
  const cacheKey = `${digits}|${days}`;
  const now = Date.now();
  const ttl = isCnTradingSession() ? 2 * 60 * 1000 : 30 * 60 * 1000;
  const cached = stockTlineCache.get(cacheKey);
  if (cached && now - cached.loadedAt < ttl) {
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=180');
    return res.json(cached.payload);
  }
  try {
    const [tline, reasons] = await Promise.all([
      fetchStockIntraday(digits, days),
      fetchStockUpReasons([digits]).catch(() => ({})),
    ]);
    const upReason = reasons[tline.symbol] || Object.values(reasons)[0] || '';
    const payload = { ...tline, up_reason: upReason };
    if (stockTlineCache.size >= STOCK_TLINE_CACHE_MAX) {
      stockTlineCache.delete(stockTlineCache.keys().next().value);
    }
    stockTlineCache.set(cacheKey, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.json(payload);
  } catch (err) {
    console.warn(`获取个股 ${digits} 分时线失败:`, err?.message || err);
    return res.status(502).json({ error: '分时数据加载失败' });
  }
});

app.get('/api/cls/up-reason', async (req, res) => {
  const codes = String(req.query.codes || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 60);
  if (!codes.length) return res.json({});
  const now = Date.now();
  const ttl = 15 * 60 * 1000;
  const missing = [];
  const result = {};
  for (const c of codes) {
    const sym = toMarketSymbol(c);
    const hit = upReasonCache.get(sym);
    if (hit && now - hit.loadedAt < ttl) {
      if (hit.text) result[sym] = hit.text;
    } else {
      missing.push(sym);
    }
  }
  if (missing.length) {
    try {
      const fetched = await fetchStockUpReasons(missing);
      for (const sym of missing) {
        const text = fetched[sym] || '';
        if (upReasonCache.size >= UP_REASON_CACHE_MAX) {
          upReasonCache.delete(upReasonCache.keys().next().value);
        }
        upReasonCache.set(sym, { loadedAt: now, text });
        if (text) result[sym] = text;
      }
    } catch {
      // 原因补全失败时静默降级返回已命中缓存
    }
  }
  return res.json(result);
});

// ---------- 双源板块主线雷达 & 涨停全景接口 ----------
const FUPANLA_SECTOR_DOC = 'fupanla_sectors';
let fupanSectorCache = { data: null, loadedAt: 0, fsLoaded: false };
let inFlightSectors = null;
const plateUpCache = new Map();
const PLATE_UP_CACHE_MAX = 40;

async function refreshSectorRadar() {
  if (inFlightSectors) return inFlightSectors;
  inFlightSectors = (async () => {
    try {
      if (!fupanClsCache.cls || !fupanlaCache.data) {
        await hydrateFupanFromFirestoreOnce();
      }
      const clsData = fupanClsCache.cls || null;
      const abnormalLive = fupanClsCache.abnormalLive || null;
      const ladderStocks = fupanlaCache.data?.ladder_stocks || [];
      const data = await fetchSectorRadar({ clsData, abnormalLive, ladderStocks });
      if (data?.available) {
        fupanSectorCache = { data, loadedAt: Date.now(), fsLoaded: true };
        persistFupanDoc(FUPANLA_SECTOR_DOC, data, '');
      }
      return data;
    } finally {
      inFlightSectors = null;
    }
  })();
  return inFlightSectors;
}

app.get('/api/sector-radar', async (req, res) => {
  const force = req.query.force === '1';
  const now = Date.now();
  if (!fupanSectorCache.fsLoaded) {
    fupanSectorCache.fsLoaded = true;
    const saved = await loadFupanDoc(FUPANLA_SECTOR_DOC);
    if (saved?.data?.available) {
      fupanSectorCache = { data: saved.data, loadedAt: saved.loadedAt, fsLoaded: true };
    }
  }
  const ttl = isCnTradingSession() ? 2 * 60 * 1000 : 30 * 60 * 1000;
  const stale = !fupanSectorCache.data || now - fupanSectorCache.loadedAt >= ttl;
  let data;
  if (force || !fupanSectorCache.data) {
    data = await refreshSectorRadar();
  } else {
    data = fupanSectorCache.data;
    if (stale) refreshSectorRadar().catch(() => {});
  }
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=180');
  return res.json({
    ...(data || { available: false, fused_ranking: [], kpl_ranking: [], cls_concepts: [], cls_industries: [], cls_up_num: [], bellwethers: [] }),
    cache_mode: stale ? 'swr-refreshing' : 'fresh',
    trading_session: isCnTradingSession(),
  });
});

app.get('/api/cls/plate-up/:code', async (req, res) => {
  const plateCode = String(req.params.code || '').trim();
  if (!/^[a-zA-Z0-9_-]{3,24}$/.test(plateCode)) {
    return res.status(400).json({ error: '板块代码格式无效' });
  }
  const now = Date.now();
  const ttl = isCnTradingSession() ? 2 * 60 * 1000 : 30 * 60 * 1000;
  const hit = plateUpCache.get(plateCode);
  if (hit && now - hit.loadedAt < ttl) {
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.json(hit.payload);
  }
  try {
    const stocks = await fetchClsPlateUpStocks(plateCode);
    const payload = { plate_code: plateCode, stocks };
    if (plateUpCache.size >= PLATE_UP_CACHE_MAX) {
      plateUpCache.delete(plateUpCache.keys().next().value);
    }
    plateUpCache.set(plateCode, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.json(payload);
  } catch (err) {
    console.warn(`获取涨停全景板块 ${plateCode} 失败:`, err?.message || err);
    return res.status(502).json({ error: '涨停全景明细加载失败' });
  }
});

app.get('/api/fupanla', async (req, res) => {
  const force = req.query.force === '1';
  const now = Date.now();
  const snapRes = await loadFullSnapshot();
  const snapAbnormal = snapRes.data?.dingpan_lite?.abnormal || null;
  const distBins = snapRes.data?.mood?.distribution_bins || {};
  const historyArr = snapRes.data?.history || [];

  // 冷启动优先从 Firestore 恢复，避免首次打开干等跨洋请求
  if (!fupanlaCache.data || !fupanExtraCache.lhb || !fupanClsCache.cls) {
    await hydrateFupanFromFirestoreOnce();
  }

  const coreTtl = getFupanlaCoreTtlMs();
  const extraTtl = getFupanExtraTtlMs();
  const clsTtl = getFupanClsTtlMs();
  const coreStale = !fupanlaCache.data || now - fupanlaCache.loadedAt >= coreTtl;
  const missingClsFields =
    !fupanClsCache.cls?.indices?.length ||
    !fupanClsCache.cls?.emotion?.limit_board ||
    !fupanClsCache.cls?.session_summaries ||
    !Array.isArray(fupanClsCache.cls?.watch_telegraph) ||
    (fupanClsCache.cls?.watch_telegraph?.length > 0 && !Array.isArray(fupanClsCache.cls.watch_telegraph[0].images));
  const clsStale =
    !fupanClsCache.cls || missingClsFields || now - fupanClsCache.loadedAt >= clsTtl;

  let coreData;
  let clsPack;
  if (force || !fupanlaCache.data || !fupanClsCache.cls || missingClsFields) {
    const [coreRes, clsRes] = await Promise.all([
      force || !fupanlaCache.data ? refreshFupanCore(snapRes.data) : Promise.resolve(fupanlaCache.data),
      force || !fupanClsCache.cls || missingClsFields
        ? refreshFupanCls()
        : Promise.resolve({ cls: fupanClsCache.cls, abnormalLive: fupanClsCache.abnormalLive }),
    ]);
    coreData = coreRes;
    clsPack = clsRes;
  } else {
    coreData = fupanlaCache.data;
    clsPack = { cls: fupanClsCache.cls, abnormalLive: fupanClsCache.abnormalLive };
    if (coreStale) refreshFupanCore(snapRes.data).catch(() => {});
    if (clsStale) refreshFupanCls().catch(() => {});
  }

  const abnormal = clsPack?.abnormalLive?.available ? clsPack.abnormalLive : snapAbnormal;

  const todayDate = coreData.date || snapRes.data?.meta?.report_date || '';
  const prevDate = pickPrevTradeDate(historyArr, todayDate);
  const cnClock = getCnClockParts();
  const liveDateOverride = cnClock.isWeekday && cnClock.hhmm >= 930 ? cnClock.dateStr : '';
  const key = `${todayDate}|${liveDateOverride || todayDate}|${prevDate}`;
  const missingNewFields =
    !fupanExtraCache.pools?.available ||
    (fupanExtraCache.lhb?.items?.length > 0 && typeof fupanExtraCache.lhb.items[0].total_cap === 'undefined');
  const extraStale =
    !fupanExtraCache.lhb ||
    missingNewFields ||
    fupanExtraCache.key !== key ||
    now - fupanExtraCache.loadedAt >= extraTtl;

  let extra;
  if (force || !fupanExtraCache.lhb || missingNewFields || fupanExtraCache.key !== key) {
    extra = await refreshFupanExtra(todayDate, prevDate, key, liveDateOverride);
  } else {
    extra = {
      drawdown: fupanExtraCache.drawdown || { available: false, items: [], pool_count: 0 },
      lhb: fupanExtraCache.lhb || { available: false, items: [], seat_matrix: [], dept_ranking: [], stock_seats: {} },
      pools: fupanExtraCache.pools || { available: false, date: todayDate, zb: [], dt: [], zb_count: 0, dt_count: 0 },
    };
    if (extraStale) refreshFupanExtra(todayDate, prevDate, key, liveDateOverride).catch(() => {});
  }

  const clsWatchTop = clsPack?.cls?.watch_telegraph?.[0];
  const clsDate = String(clsWatchTop?.date_label || '').trim() || '';
  const dataDates = {
    kpl_date: coreData.date || '',
    cls_date: clsDate,
    pool_date: extra.pools?.date || '',
    lhb_date: extra.lhb?.date || '',
    cn_today: cnClock.dateStr,
  };

  const etag = `"fp-${crypto
    .createHash('sha1')
    .update(`${todayDate}|${clsDate}|${extra.pools?.date || ''}|${extra.lhb?.date || ''}|${fupanlaCache.loadedAt}|${fupanExtraCache.loadedAt}|${fupanClsCache.loadedAt}|${abnormal?.date || ''}|v8`)
    .digest('hex')
    .slice(0, 14)}"`;
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
  if (!force && req.get('if-none-match') === etag) {
    return res.status(304).end();
  }

  return res.json({
    ...coreData,
    cache_mode: coreStale || extraStale || clsStale ? 'swr-refreshing' : 'fresh',
    trading_session: isCnTradingSession(),
    post_close_window: isCnPostCloseWindow(),
    data_dates: dataDates,
    abnormal,
    dist_bins: distBins,
    drawdown: extra.drawdown,
    lhb: extra.lhb,
    pools: extra.pools,
    cls: clsPack?.cls || { available: false },
  });
});

// ---------- 龙虎榜区间上榜统计（近 3 / 5 / 10 个交易日） ----------
const lhbRangeCache = new Map();
app.get('/api/lhb/range', async (req, res) => {
  const days = [3, 5, 10].includes(Number(req.query.days)) ? Number(req.query.days) : 5;
  const snapRes = await loadFullSnapshot();
  const historyDates = (snapRes.data?.history || [])
    .map((h) => String(h?.date || '').trim())
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));

  const endDate =
    /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.end || '').trim())
      ? String(req.query.end).trim()
      : historyDates[0] || fupanlaCache.data?.date || '';
  if (!endDate) return res.json({ available: false, days, items: [] });

  const idx = historyDates.indexOf(endDate);
  let startDate = endDate;
  if (idx >= 0) {
    startDate = historyDates[Math.min(historyDates.length - 1, idx + days - 1)] || endDate;
  } else {
    const d = new Date(`${endDate}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - Math.round(days * 1.6));
    startDate = d.toISOString().slice(0, 10);
  }

  const cacheKey = `${days}|${startDate}|${endDate}`;
  const now = Date.now();
  const hit = lhbRangeCache.get(cacheKey);
  if (hit && now - hit.loadedAt < 15 * 60 * 1000) {
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(hit.payload);
  }

  const baseUrl = 'https://datacenter-web.eastmoney.com/api/data/v1/get';
  const flt = encodeURIComponent(`(TRADE_DATE>='${startDate}')(TRADE_DATE<='${endDate}')`);
  const cols =
    'SECURITY_CODE,SECURITY_NAME_ABBR,TRADE_DATE,CHANGE_RATE,BILLBOARD_NET_AMT,BILLBOARD_BUY_AMT,BILLBOARD_SELL_AMT,EXPLANATION';

  try {
    const first = await fetchJsonHeaders(
      `${baseUrl}?reportName=RPT_DAILYBILLBOARD_DETAILSNEW&columns=${cols}&filter=${flt}&pageSize=500&pageNumber=1&sortColumns=TRADE_DATE&sortTypes=-1&source=WEB&client=WEB`,
      9000
    );
    let rows = first?.result?.data || [];
    const totalPages = Math.min(3, Number(first?.result?.pages) || 1);
    if (totalPages > 1) {
      const more = await Promise.all(
        Array.from({ length: totalPages - 1 }, (_, i) =>
          fetchJsonHeaders(
            `${baseUrl}?reportName=RPT_DAILYBILLBOARD_DETAILSNEW&columns=${cols}&filter=${flt}&pageSize=500&pageNumber=${i + 2}&sortColumns=TRADE_DATE&sortTypes=-1&source=WEB&client=WEB`,
            9000
          ).catch(() => null)
        )
      );
      more.forEach((m) => {
        if (m?.result?.data) rows = rows.concat(m.result.data);
      });
    }

    // 同股同日去重后按股票聚合（防止同日多条理由虚增上榜天数）
    const byStockDay = new Map();
    rows.forEach((r) => {
      const code = String(r.SECURITY_CODE || '').padStart(6, '0');
      const d = String(r.TRADE_DATE || '').slice(0, 10);
      const key = `${code}|${d}`;
      const net = Number(r.BILLBOARD_NET_AMT) || 0;
      if (!byStockDay.has(key) || Math.abs(net) > Math.abs(byStockDay.get(key).net_amt)) {
        byStockDay.set(key, {
          code,
          name: String(r.SECURITY_NAME_ABBR || code),
          date: d,
          change_pct: Number((Number(r.CHANGE_RATE) || 0).toFixed(2)),
          net_amt: net,
          buy_amt: Number(r.BILLBOARD_BUY_AMT) || 0,
          sell_amt: Number(r.BILLBOARD_SELL_AMT) || 0,
          is_3day: isThreeDayReason(r.EXPLANATION),
        });
      }
    });

    const agg = new Map();
    byStockDay.forEach((rec) => {
      if (!agg.has(rec.code)) {
        agg.set(rec.code, {
          code: rec.code,
          symbol: toMarketSymbol(rec.code),
          name: rec.name,
          days_count: 0,
          net_total: 0,
          buy_total: 0,
          sell_total: 0,
          latest_date: rec.date,
          latest_pct: rec.change_pct,
          has_3day: false,
          dates: [],
        });
      }
      const g = agg.get(rec.code);
      g.days_count += 1;
      g.net_total += rec.net_amt;
      g.buy_total += rec.buy_amt;
      g.sell_total += rec.sell_amt;
      g.has_3day = g.has_3day || rec.is_3day;
      g.dates.push(rec.date);
      if (rec.date >= g.latest_date) {
        g.latest_date = rec.date;
        g.latest_pct = rec.change_pct;
      }
    });

    const items = [...agg.values()]
      .sort((a, b) => (b.days_count - a.days_count) || (b.net_total - a.net_total))
      .slice(0, 60);

    const payload = { available: items.length > 0, days, start_date: startDate, end_date: endDate, items };
    if (lhbRangeCache.size >= 20) lhbRangeCache.delete(lhbRangeCache.keys().next().value);
    lhbRangeCache.set(cacheKey, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(payload);
  } catch (err) {
    console.warn('龙虎榜区间统计失败:', err?.message || err);
    return res.status(502).json({ available: false, days, error: '区间龙虎榜拉取失败' });
  }
});

// ---------- 指定历史交易日的完整龙虎榜 + 炸板跌停池 ----------
const lhbByDateCache = new Map();
app.get('/api/lhb/by-date', async (req, res) => {
  const date = String(req.query.date || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: '日期格式无效，应为 YYYY-MM-DD' });
  }
  const now = Date.now();
  const hit = lhbByDateCache.get(date);
  if (hit && now - hit.loadedAt < 30 * 60 * 1000) {
    res.setHeader('Cache-Control', 'public, max-age=600');
    return res.json(hit.payload);
  }
  try {
    const [lhb, pools] = await Promise.all([
      fetchLhbList(date).catch(() => ({ available: false, date, items: [], seat_matrix: [], dept_ranking: [], stock_seats: {} })),
      fetchZbDtPools(date).catch(() => ({ available: false, date, zb: [], dt: [], zb_count: 0, dt_count: 0 })),
    ]);
    const payload = { date, lhb, pools };
    if (lhbByDateCache.size >= 20) lhbByDateCache.delete(lhbByDateCache.keys().next().value);
    lhbByDateCache.set(date, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=600');
    return res.json(payload);
  } catch (err) {
    console.warn(`历史龙虎榜 ${date} 拉取失败:`, err?.message || err);
    return res.status(502).json({ error: '历史龙虎榜拉取失败，请稍后重试' });
  }
});

// ---------- 单股龙虎榜详情（K线历史「榜」打点 + 任意上榜日买卖前五席位） ----------
const lhbStockCache = new Map();
const LHB_STOCK_CACHE_MAX = 60;

app.get('/api/lhb/stock/:code', async (req, res) => {
  const rawCode = String(req.params.code || '').replace(/^(sh|sz|bj)/i, '').trim();
  if (!/^\d{6}$/.test(rawCode)) {
    return res.status(400).json({ error: '股票代码格式无效，应为 6 位数字' });
  }
  const reqDate = String(req.query.date || '').trim();
  if (reqDate && !/^\d{4}-\d{2}-\d{2}$/.test(reqDate)) {
    return res.status(400).json({ error: '日期格式无效，应为 YYYY-MM-DD' });
  }

  const symbol = toMarketSymbol(rawCode);
  const cacheKey = `${rawCode}|${reqDate || 'latest'}`;
  const now = Date.now();
  const cached = lhbStockCache.get(cacheKey);
  if (cached && now - cached.loadedAt < getLhbStockTtlMs()) {
    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    return res.json(cached.payload);
  }

  const baseUrl = 'https://datacenter-web.eastmoney.com/api/data/v1/get';
  const histFilter = encodeURIComponent(`(SECURITY_CODE="${rawCode}")`);
  const histUrl =
    `${baseUrl}?reportName=RPT_DAILYBILLBOARD_DETAILSNEW` +
    `&columns=TRADE_DATE,SECURITY_NAME_ABBR,EXPLANATION,CLOSE_PRICE,CHANGE_RATE,TURNOVERRATE,ACCUM_AMOUNT,FREE_MARKET_CAP,BILLBOARD_NET_AMT,BILLBOARD_BUY_AMT,BILLBOARD_SELL_AMT` +
    `&filter=${histFilter}&sortColumns=TRADE_DATE&sortTypes=-1&pageSize=30&source=WEB&client=WEB`;
  const klineUrl = `https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=${symbol},day,,,65,qfq`;

  try {
    const [histJson, klineJson, reasonMap] = await Promise.all([
      fetchJsonHeaders(histUrl, 8000).catch(() => null),
      fetchJsonHeaders(klineUrl, 8000).catch(() => null),
      fetchStockUpReasons([symbol]).catch(() => ({})),
    ]);
    const upReason = reasonMap?.[symbol] || '';

    // 1. 整理该股历史所有上榜日期（同日多理由保留绝对净额最大的一条）
    const histMap = new Map();
    let stockName = rawCode;
    (histJson?.result?.data || []).forEach((r) => {
      const d = String(r.TRADE_DATE || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
      if (r.SECURITY_NAME_ABBR) stockName = String(r.SECURITY_NAME_ABBR);
      const net = Number(r.BILLBOARD_NET_AMT) || 0;
      const item = {
        date: d,
        reason: String(r.EXPLANATION || ''),
        close: Number(r.CLOSE_PRICE) || 0,
        change_pct: Number((Number(r.CHANGE_RATE) || 0).toFixed(2)),
        turnover_pct: Number((Number(r.TURNOVERRATE) || 0).toFixed(2)),
        accum_amount: Number(r.ACCUM_AMOUNT) || 0,
        free_cap: Number(r.FREE_MARKET_CAP) || 0,
        net_amt: net,
        buy_amt: Number(r.BILLBOARD_BUY_AMT) || 0,
        sell_amt: Number(r.BILLBOARD_SELL_AMT) || 0,
        is_3day: isThreeDayReason(r.EXPLANATION),
      };
      if (!histMap.has(d) || Math.abs(net) > Math.abs(histMap.get(d).net_amt)) {
        histMap.set(d, item);
      }
    });
    const lhbHistory = [...histMap.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
    const targetDate = reqDate && histMap.has(reqDate) ? reqDate : reqDate || lhbHistory[0]?.date || '';
    const activeMeta = histMap.get(targetDate) || lhbHistory[0] || null;

    // 2. 整理腾讯前复权 65 日 K 线
    const kNode = klineJson?.data?.[symbol] || {};
    const rawKlines = kNode.qfqday || kNode.day || [];
    const klines = rawKlines
      .filter((k) => Array.isArray(k) && k.length >= 6)
      .map((k) => ({
        date: String(k[0]),
        open: Number(k[1]),
        close: Number(k[2]),
        high: Number(k[3]),
        low: Number(k[4]),
        vol: Number(k[5]),
      }));

    // 3. 拉取目标上榜日买卖前五席位（同时保留单席位买额与卖额，1:1 复刻双行堆叠金额）
    let buySeats = [];
    let sellSeats = [];
    let buyTotal = activeMeta?.buy_amt || 0;
    let sellTotal = activeMeta?.sell_amt || 0;
    if (targetDate) {
      const seatFilter = encodeURIComponent(`(TRADE_DATE='${targetDate}')(SECURITY_CODE="${rawCode}")`);
      const buyUrl =
        `${baseUrl}?reportName=RPT_BILLBOARD_DAILYDETAILSBUY` +
        `&columns=OPERATEDEPT_CODE,OPERATEDEPT_NAME,EXPLANATION,BUY,SELL,NET` +
        `&filter=${seatFilter}&sortColumns=BUY&sortTypes=-1&pageSize=15&source=WEB&client=WEB`;
      const sellUrl =
        `${baseUrl}?reportName=RPT_BILLBOARD_DAILYDETAILSSELL` +
        `&columns=OPERATEDEPT_CODE,OPERATEDEPT_NAME,EXPLANATION,BUY,SELL,NET` +
        `&filter=${seatFilter}&sortColumns=SELL&sortTypes=-1&pageSize=15&source=WEB&client=WEB`;
      const [bJson, sJson] = await Promise.all([
        fetchJsonHeaders(buyUrl, 7000).catch(() => null),
        fetchJsonHeaders(sellUrl, 7000).catch(() => null),
      ]);

      const normalizeSeats = (rows, side) => {
        const seen = new Set();
        const out = [];
        const preferredReason = activeMeta?.reason || '';
        (rows || []).forEach((r) => {
          const reason = String(r.EXPLANATION || '');
          // 同日多条上榜理由时优先取主理由对应的席位
          if (preferredReason && reason && reason !== preferredReason && rows.some((x) => String(x.EXPLANATION || '') === preferredReason)) {
            return;
          }
          const buyAmt = Number(r.BUY) || 0;
          const sellAmt = Number(r.SELL) || 0;
          const deptName = String(r.OPERATEDEPT_NAME || '').trim();
          const key = `${r.OPERATEDEPT_CODE}|${buyAmt.toFixed(2)}|${sellAmt.toFixed(2)}`;
          if (seen.has(key)) return;
          seen.add(key);
          const cls = classifySeat(deptName);
          out.push({
            name: deptName,
            tag: cls ? cls.label : '',
            category: cls ? cls.category : '',
            buy_amt: buyAmt,
            sell_amt: sellAmt,
            net_amt: Number(r.NET) || (buyAmt - sellAmt),
          });
        });
        out.sort((a, b) => (side === 'buy' ? b.buy_amt - a.buy_amt : b.sell_amt - a.sell_amt));
        return out.slice(0, 5);
      };

      buySeats = normalizeSeats(bJson?.result?.data, 'buy');
      sellSeats = normalizeSeats(sJson?.result?.data, 'sell');
      if (!buyTotal && buySeats.length) buyTotal = buySeats.reduce((s, x) => s + x.buy_amt, 0);
      if (!sellTotal && sellSeats.length) sellTotal = sellSeats.reduce((s, x) => s + x.sell_amt, 0);
    }

    const payload = {
      code: rawCode,
      symbol,
      name: stockName,
      date: targetDate,
      active: activeMeta,
      lhb_history: lhbHistory,
      klines,
      buy_total: buyTotal,
      sell_total: sellTotal,
      net_total: activeMeta?.net_amt ?? (buyTotal - sellTotal),
      up_reason: upReason,
      seats: { buy: buySeats, sell: sellSeats },
    };

    if (lhbStockCache.size >= LHB_STOCK_CACHE_MAX) {
      lhbStockCache.delete(lhbStockCache.keys().next().value);
    }
    lhbStockCache.set(cacheKey, { loadedAt: now, payload });
    res.setHeader('Cache-Control', 'public, max-age=120');
    return res.json(payload);
  } catch (err) {
    console.error(`获取单股龙虎榜详情 ${rawCode} 失败:`, err?.message || err);
    return res.status(502).json({ error: '单股龙虎榜详情获取失败，请稍后重试' });
  }
});

// 历史快照内存缓存（最多保留 15 个交易日，避免占用过多单实例内存）
const historyCache = new Map();
const MAX_HISTORY_CACHE = 15;

// 公开历史快照接口（用于 30 天复盘时光机）
app.get('/api/snapshot/:date', async (req, res) => {
  const date = String(req.params.date || '').trim();
  if (!/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/.test(date)) {
    return res.status(400).json({ error: '日期格式无效，应为 YYYY-MM-DD' });
  }
  try {
    const latest = await loadFullSnapshot();
    const latestDate = latest.data?.meta?.report_date || latest.data?.meta?.date || '';
    if (date === latestDate) {
      const pub = buildPublicSnapshot(latest.data);
      return res.json({ source: latest.source, is_history: false, ...pub });
    }

    if (historyCache.has(date)) {
      const cached = historyCache.get(date);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.json({ source: 'history', is_history: true, ...cached });
    }

    const url = `${UPSTREAM_BASE_URL}/history/bundle_${date}.json`;
    let rawBundle;
    try {
      rawBundle = await fetchJsonWithTimeout(url, 12000);
    } catch (err) {
      if (String(err?.message || '').includes('HTTP 404')) {
        return res.status(404).json({ error: `未找到 ${date} 的历史复盘归档` });
      }
      throw err;
    }

    const normalized = normalizeIncomingBundle({
      bundle: rawBundle,
      history: latest.data?.history || [],
    });
    const pub = buildPublicSnapshot(normalized);
    pub.meta.stale_warning = false;
    pub.meta.stale_days = 0;

    if (historyCache.size >= MAX_HISTORY_CACHE) {
      const oldestKey = historyCache.keys().next().value;
      historyCache.delete(oldestKey);
    }
    historyCache.set(date, pub);

    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.json({ source: 'history', is_history: true, ...pub });
  } catch (err) {
    console.error(`获取历史快照 ${date} 失败:`, err?.message || err);
    return res.status(502).json({ error: '历史快照读取失败，请稍后重试' });
  }
});

// 公开手动检查刷新接口（30s 冷却防刷）
app.post('/api/snapshot/refresh', async (_req, res) => {
  const now = Date.now();
  if (now - lastManualRefreshAt < MANUAL_REFRESH_COOLDOWN_MS) {
    const waitSec = Math.ceil((MANUAL_REFRESH_COOLDOWN_MS - (now - lastManualRefreshAt)) / 1000);
    return res.status(429).json({
      ok: false,
      error: `刚刚检查过，请在 ${waitSec} 秒后再试`,
      reportDate: snapshotCache.data?.meta?.report_date || '',
      updatedAt: snapshotCache.data?.meta?.updated_at || '',
    });
  }
  lastManualRefreshAt = now;
  if (!snapshotCache.data) await loadBaselineSnapshot();
  const result = await syncFromUpstream({ force: true });
  const cur = snapshotCache.data?.meta || {};
  return res.json({
    ok: !result.error,
    updated: Boolean(result.updated),
    source: snapshotCache.source,
    reportDate: cur.report_date || '',
    targetDate: cur.target_date || '',
    updatedAt: cur.updated_at || '',
    error: result.error || '',
  });
});

// 登录后查询会员状态
app.get('/api/membership', requireAuth, async (req, res) => {
  try {
    const profile = await getOrCreateProfile(req.user);
    res.json(profile);
  } catch (err) {
    console.error('查询会员状态失败:', err);
    res.status(500).json({ error: '会员状态读取失败' });
  }
});

// 登录后读取受控完整三战法预案（免费用户可看部分前排摘要，VIP/标准解锁完整买卖触发与转债池）
app.get('/api/strategy/pro', requireAuth, async (req, res) => {
  try {
    const profile = await getOrCreateProfile(req.user);
    const { data } = await loadFullSnapshot();
    const st = data.strategy || {};
    const isStandardOrAbove = profile.tier === 'standard' || profile.tier === 'vip';
    const isVip = profile.tier === 'vip';

    if (!isStandardOrAbove) {
      return res.json({
        tier: profile.tier,
        unlocked: false,
        vipUnlocked: false,
        // 给免费登录用户展示 1 条标杆示例，引导了解功能
        previewStockTargets: Array.isArray(st.baotuan_stock_targets)
          ? st.baotuan_stock_targets.slice(0, 1)
          : [],
        baotuan_stock_targets: [],
        baotuan_cb_targets: [],
        priority_matrix: [],
        morning_card: '',
        avoid_broken_stocks: Array.isArray(st.avoid_broken_stocks)
          ? st.avoid_broken_stocks.slice(0, 5)
          : [],
      });
    }

    return res.json({
      tier: profile.tier,
      unlocked: true,
      vipUnlocked: isVip,
      previewStockTargets: [],
      baotuan_stock_targets: Array.isArray(st.baotuan_stock_targets) ? st.baotuan_stock_targets : [],
      baotuan_cb_targets: isVip && Array.isArray(st.baotuan_cb_targets) ? st.baotuan_cb_targets : [],
      priority_matrix: isVip && Array.isArray(st.priority_matrix) ? st.priority_matrix : [],
      morning_card: isVip ? st.morning_card || '' : '',
      avoid_broken_stocks: Array.isArray(st.avoid_broken_stocks) ? st.avoid_broken_stocks : [],
    });
  } catch (err) {
    console.error('读取进阶预案失败:', err);
    res.status(500).json({ error: '进阶预案读取失败' });
  }
});

// 激活码核销升级（Firestore 事务防重放）
app.post('/api/redeem', requireAuth, async (req, res) => {
  const rawCode = String(req.body?.code || '').trim();
  if (!rawCode || rawCode.length < 6 || rawCode.length > 64) {
    return res.status(400).json({ error: '请输入有效的激活码（6~64位）' });
  }
  const codeHash = hashActivationCode(rawCode);
  const codeRef = adminDb.collection('activation_codes').doc(codeHash);
  const profileRef = adminDb.collection('user_profiles').doc(req.user.uid);
  const now = new Date();
  const nowIso = now.toISOString();

  try {
    const updatedProfile = await adminDb.runTransaction(async (tx) => {
      const codeSnap = await tx.get(codeRef);
      if (!codeSnap.exists) {
        const err = new Error('激活码不存在或已失效');
        err.statusCode = 404;
        throw err;
      }
      const codeData = codeSnap.data() || {};
      if (codeData.usedBy) {
        const err = new Error('该激活码已被使用');
        err.statusCode = 409;
        throw err;
      }
      const targetTier = codeData.tier === 'vip' ? 'vip' : 'standard';
      const durationDays = Math.min(Math.max(Number(codeData.durationDays) || 30, 1), 3650);

      const profileSnap = await tx.get(profileRef);
      const current = profileSnap.exists ? profileSnap.data() || {} : {};
      const currentExp = current.expiresAt ? Date.parse(current.expiresAt) : 0;
      const baseMs = Number.isFinite(currentExp) && currentExp > now.getTime() ? currentExp : now.getTime();
      const newExp = new Date(baseMs + durationDays * 86400 * 1000).toISOString();

      // 若已是 VIP，核销标准码不降级，仅顺延有效期
      const finalTier = current.tier === 'vip' ? 'vip' : targetTier;
      const nextProfile = {
        uid: req.user.uid,
        email: req.user.email || current.email || '',
        tier: finalTier,
        expiresAt: newExp,
        updatedAt: nowIso,
      };

      tx.update(codeRef, {
        usedBy: req.user.uid,
        usedAt: nowIso,
      });
      tx.set(profileRef, nextProfile, { merge: true });
      return nextProfile;
    });

    return res.json({ ok: true, profile: updatedProfile });
  } catch (err) {
    const code = err?.statusCode || 500;
    if (code === 500) console.error('激活码核销异常:', err);
    return res.status(code).json({ error: code === 500 ? '核销失败，请稍后重试' : err.message });
  }
});

// 管理员/跑批专用：同步最新 bundle.json 到 Firestore market_snapshots/*
app.post('/api/sync/bundle', requireSyncKey, async (req, res) => {
  try {
    const normalized = normalizeIncomingBundle(req.body);
    const { reportDate, syncedAt, stats } = await persistSnapshotToFirestore(normalized);
    if (!snapshotCache.data || !isNewerSnapshot(snapshotCache.data.meta, normalized.meta)) {
      snapshotCache = { data: normalized, source: 'cloud', loadedAt: Date.now() };
    }
    return res.json({ ok: true, reportDate, syncedAt, bytes: stats });
  } catch (err) {
    console.error('同步数据包失败:', err);
    const status = String(err?.message || '').includes('超过 900KB') ? 413 : 400;
    return res.status(status).json({ error: err?.message || '数据包同步失败' });
  }
});

// 管理员专用：签发单次会员激活码（仅保存 SHA-256 哈希，不存明文）
app.post('/api/admin/codes', requireSyncKey, async (req, res) => {
  try {
    const tier = req.body?.tier === 'vip' ? 'vip' : 'standard';
    const durationDays = Math.min(Math.max(Number(req.body?.durationDays) || 30, 1), 3650);
    const count = Math.min(Math.max(Number(req.body?.count) || 1, 1), 20);
    const created = [];
    const batch = adminDb.batch();

    for (let i = 0; i < count; i += 1) {
      const raw = `${tier.toUpperCase()}-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
      const codeHash = hashActivationCode(raw);
      batch.set(adminDb.collection('activation_codes').doc(codeHash), {
        code: codeHash,
        tier,
        durationDays,
        usedBy: '',
        usedAt: '',
      });
      created.push(raw);
    }
    await batch.commit();
    return res.json({ ok: true, tier, durationDays, codes: created });
  } catch (err) {
    console.error('签发激活码失败:', err);
    return res.status(500).json({ error: '签发激活码失败' });
  }
});

// 静态资源托管（HTML/JS/CSS 使用 no-cache 确保发版即生效，大图与 ECharts 保留缓存）
app.use(
  express.static(path.join(__dirname, 'public'), {
    setHeaders(res, filePath) {
      if (/\.(html|js|css)$/i.test(filePath) && !filePath.endsWith('echarts.min.js')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      }
    },
  })
);

app.get('*', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const port = Number(process.env.PORT || 8080);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
app.listen(port, host, () => {
  console.log(`量化云终端已启动: http://localhost:${port}`);
  // 启动后立即异步预热云端与 GitHub Pages 最新快照，避免冷启动 /api/health 显示旧 seed 日期
  loadFullSnapshot().catch(() => {});
  hydrateFupanFromFirestoreOnce().catch(() => {});
});
