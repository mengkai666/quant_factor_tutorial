import {
  addDailyNote,
  addWatchlistItem,
  auth,
  deleteDailyNote,
  deleteWatchlistItem,
  ensureLocalhostOrigin,
  getAuthHeader,
  isEmbeddedIframe,
  isPopupFallbackError,
  signInWithGoogle,
  signOutUser,
  subscribeAuth,
  subscribeUserNotes,
  subscribeUserWatchlist,
  updateWatchlistItem,
} from './firebase-client.js';

// 本地开发时 127.0.0.1 自动跳回 localhost，以匹配 Google 登录授权域
if (ensureLocalhostOrigin()) {
  throw new Error('Redirecting to localhost for authentication');
}

const state = {
  tab: 'intraday', // 'intraday' | 'fupan' | 'news' | 'account'
  intradaySub: 'sectors', // 'sectors' | 'cls' | 'abnormal'
  accountSub: 'focus', // 'focus' | 'notes' | 'profile'
  snapshot: null,
  latestSnapshot: null,
  fupanla: null,
  fupanSub: 'tianti', // 'tianti' | 'lhb' | 'reasons' | 'drawdown' | 'mood'
  fupanDdMode: 'zb', // 'zb' | 'dt' | 'dd'
  fupanMarketMode: 'tianti', // 兼容内部调用
  fupanHighlightMode: 'highlights', // 兼容内部调用
  fupanPoolMode: 'zb', // 'zb' | 'dt'
  clsFundDays: 'd1', // 'd1' | 'd5'
  clsFeedFilter: 'all', // 'all' | 'watch' | 'red' | 'cls' | 'kpl'
  clsFeedQuery: '',
  newsSub: 'live', // 'live' | 'review' | 'archive'
  tgArchive: null,
  tgArchiveLoading: false,
  tgArchiveDate: 'all',
  tgArchiveCat: 'all', // 'all' | 'commentary' | 'watch' | 'red' | 'images'
  tgArchiveQuery: '',
  tgCoreRoleFilter: 'all', // 'all' | 'high_leader' | 'cluster_core' | 'divergent' | 'fade_warn'
  newsPendingCount: 0,
  newsPendingHighlight: 0,
  newsPendingCls: null,
  newsPollTimer: null,
  sectorRadar: null,
  sectorRadarLoading: false,
  sectorRankMode: 'fused', // 'fused' | 'kpl' | 'concept' | 'industry'
  selectedZtPlateCode: '',
  ztPlateStocksCache: {},
  ztPlateStocksLoading: false,
  fupanLhbMode: 'matrix', // 'matrix' | 'stocks' | 'dept' | 'range'
  fupanLhbCat: 'all', // 'all' | 'inst' | 'youzi' | 'quant' | 'retail'
  lhbStockSort: { col: 'net_amt', dir: 'desc' },
  lhbRangeDays: 5,
  lhbRangeData: null,
  lhbRangeLoading: false,
  lhbRangeSort: 'days', // 'days' | 'net'
  historyLhbData: null,
  historyPoolsData: null,
  lhbModal: { code: null, date: null, data: null, loading: false },
  lhbChartMode: 'kline', // 'kline' | 'tline1' | 'tline5'
  lhbTlineCache: {},
  plateModal: { code: null, name: '', data: null, loading: false },
  selectedLhbStock: null,
  fupanDrawdownSort: 'dd', // 'dd' | 'pct'
  fupanThemeFilter: null,
  fupanReasonQuery: '',
  selectedFupanStock: null,
  fpStockChartMode: 'kline', // 'kline' | 'tline1' | 'tline5'
  fpStockKlineCache: {},
  activeHistoryDate: null,
  selectedLadderStock: null,
  selectedFocusCode: null,
  confirmDeleteKey: null,
  confirmDeleteTimer: null,
  user: null,
  profile: null,
  proData: null,
  watchlist: [],
  notes: [],
  unsubWatchlist: null,
  unsubNotes: null,
  calc: {
    name: '荣联科技',
    close: 12.6,
    ret10: 90.91,
    ret30: 85.29,
    limitPct: 10,
  },
  charts: {},
  theme: localStorage.getItem('qt_theme') || 'dark',
};

const STATUS_MAP = {
  watching: { label: '观察中', cls: 'badge-accent' },
  holding: { label: '已介入', cls: 'badge-up' },
  exited: { label: '已止盈/出', cls: 'badge-down' },
  skipped: { label: '已放弃', cls: 'badge-neutral' },
};

const DISC_MAP = {
  followed: { label: '严格遵守', cls: 'badge-down' },
  partial: { label: '基本遵守', cls: 'badge-warn' },
  violated: { label: '违背纪律', cls: 'badge-up' },
};

const TIER_MAP = {
  free: { label: '体验版', cls: 'badge-neutral' },
  standard: { label: '标准会员', cls: 'badge-accent' },
  vip: { label: 'VIP 会员', cls: 'badge-up' },
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg, ms = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), ms);
}

function showPopupFallback(msg) {
  const banner = document.getElementById('popup-fallback-banner');
  const text = document.getElementById('popup-fallback-text');
  const link = document.getElementById('open-browser-link');
  if (!banner || !link) return;
  if (msg && text) text.textContent = msg;
  link.href = window.location.href;
  banner.classList.remove('hidden');
}

function hidePopupFallback() {
  document.getElementById('popup-fallback-banner')?.classList.add('hidden');
}

function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('qt_theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀' : '☾';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#09090b' : '#f4f4f5');
  // 重新绘制当前 tab 图表以适配深浅色
  renderActiveCharts();
}

function getCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function disposeChart(key) {
  if (state.charts[key]) {
    try {
      state.charts[key].dispose();
    } catch {
      // ignore
    }
    delete state.charts[key];
  }
}

function fmtTime(sec) {
  if (!sec) return '--:--';
  const d = new Date(Number(sec) * 1000);
  if (Number.isNaN(d.getTime())) return '--:--';
  return d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Shanghai' });
}

function riskBadge(level, text) {
  if (level === 'danger') return `<span class="badge badge-up">${esc(text || '极度危险')}</span>`;
  if (level === 'warn' || level === 'warning') return `<span class="badge badge-warn">${esc(text || '警戒防断板')}</span>`;
  return `<span class="badge badge-down">${esc(text || '安全垫充裕')}</span>`;
}

async function handleSignInAction() {
  if (isEmbeddedIframe()) {
    showPopupFallback('检测到处于内嵌预览窗口，请点击右侧链接在独立浏览器中打开完成 Google 登录。');
  }
  try {
    await signInWithGoogle();
    hidePopupFallback();
    showToast('已登录 Google 账号');
    return true;
  } catch (err) {
    console.warn('Google 登录异常:', err);
    if (isPopupFallbackError(err)) {
      const code = err?.code || '';
      const msg =
        code === 'auth/unauthorized-domain'
          ? '当前域名登录授权正在生效中（约需 1 分钟），请刷新后重试或在独立浏览器窗口打开。'
          : '登录弹窗被拦截或已关闭，请点击右侧链接在浏览器中打开完成 Google 登录。';
      showPopupFallback(msg);
      showToast(msg, 4200);
    } else {
      showToast(`登录失败：${err?.message || '请稍后重试'}`, 3500);
    }
    return false;
  }
}

async function ensureSignedIn() {
  if (auth.currentUser) return true;
  return handleSignInAction();
}

function updateAuthHeaderUI() {
  const btn = document.getElementById('auth-btn');
  if (!btn) return;
  if (state.user) {
    const tier = TIER_MAP[state.profile?.tier || 'free'] || TIER_MAP.free;
    const shortName = (state.user.displayName || state.user.email || '已登录').slice(0, 8);
    btn.classList.add('signed-in');
    btn.textContent = `${shortName} · ${tier.label}`;
  } else {
    btn.classList.remove('signed-in');
    btn.textContent = 'Google 登录';
  }
}

function getSourceLabel(source) {
  if (source === 'github-pages') return '最新实时源';
  if (source === 'cloud') return '云端同步';
  return '内置基准';
}

function syncHistoryBanner() {
  const banner = document.getElementById('history-mode-banner');
  const text = document.getElementById('history-mode-text');
  if (!banner || !text) return;
  if (state.activeHistoryDate) {
    text.textContent = `正在回看历史交易日 ${state.activeHistoryDate}（复盘时光机模式，观察池与笔记仍为您当前账户数据）`;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

function fmtYiLocal(val) {
  const n = Number(val) || 0;
  if (n <= 0) return '--';
  if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿`;
  return `${Math.round(n / 1e4)}万`;
}

function buildFupanlaFromSnapshot(snap) {
  const mood = snap?.mood || {};
  const tianti = Array.isArray(mood.tianti_stocks) ? mood.tianti_stocks : [];
  const plateCounts = new Map();
  tianti.forEach((s) => {
    const p = s.plate_name || s.sector || '其他';
    if (!plateCounts.has(p)) plateCounts.set(p, { name: p, count: 0, amount_yi: 0, codes: [] });
    const entry = plateCounts.get(p);
    entry.count += 1;
    entry.codes.push(String(s.code || ''));
  });
  const themeSummary = [...plateCounts.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const codeThemeMap = new Map();
  themeSummary.forEach((t, idx) => t.codes.forEach((c) => codeThemeMap.set(c, { name: t.name, idx })));

  return {
    source: state.activeHistoryDate ? 'history-snapshot' : 'bundle-fallback',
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
      const code = String(s.code || '');
      const tm = codeThemeMap.get(code);
      const isOneWord = Boolean(s.is_first_board);
      return {
        code,
        symbol: s.symbol || code,
        name: s.name || '',
        height: Number(s.height) || 1,
        time_sec: Number(s.first_limit_time) || 0,
        time_label: isOneWord ? '一字' : fmtTime(s.first_limit_time),
        is_one_word: isOneWord,
        plate_name: s.plate_name || s.sector || '',
        theme_name: tm?.name || s.plate_name || '其他',
        theme_idx: tm ? tm.idx : 5,
        float_yi: fmtYiLocal(s.float_market_val),
        order_yi: '--',
        limit_reason: s.limit_reason || '',
      };
    }),
    plate_reasons: [],
    panmian_highlights: (mood.panmian_events || []).map((ev) => ({
      time_sec: Number(ev.time_sec) || 0,
      time_label: fmtTime(ev.time_sec),
      tag_name: ev.tag_name || '异动',
      tag_type: Number(ev.tag_type) || 1,
      plate_name: ev.plate_name || '',
      detail: ev.detail || '',
      stocks: ev.stocks || [],
    })),
    abnormal: snap?.dingpan_lite?.abnormal || null,
    dist_bins: mood.distribution_bins || {},
  };
}

function getActiveFupanla() {
  if (state.activeHistoryDate) {
    const base = buildFupanlaFromSnapshot(state.snapshot);
    return {
      ...base,
      lhb: state.historyLhbData || null,
      pools: state.historyPoolsData || null,
    };
  }
  if (state.fupanla) {
    return {
      ...state.fupanla,
      abnormal: state.fupanla.abnormal || state.snapshot?.dingpan_lite?.abnormal || null,
      dist_bins: state.fupanla.dist_bins || state.snapshot?.mood?.distribution_bins || {},
    };
  }
  return buildFupanlaFromSnapshot(state.snapshot);
}

function applySnapshot(data, isHistory = false) {
  state.snapshot = data;
  state.selectedLadderStock = null;
  state.selectedFupanStock = null;
  const meta = data.meta || {};
  const headerDate = document.getElementById('header-date');
  if (headerDate) {
    const srcLabel = isHistory ? '历史回放' : getSourceLabel(data.source);
    const staleTag = !isHistory && meta.stale_warning ? ` · 滞后${meta.stale_days}天` : '';
    headerDate.textContent = `${meta.report_date || '--'} → ${meta.target_date || '--'} · ${srcLabel}${staleTag}`;
  }
  const radar = data.strategy?.abnormal_radar || [];
  if (radar.length > 0) {
    const r = radar[0];
    state.calc = {
      name: r.name || '示例标的',
      close: Number(r.latest_close) || 10,
      ret10: Number(r.ret10) || 0,
      ret30: Number(r.ret30) || 0,
      limitPct: r.is_20cm ? 20 : 10,
    };
  }
  const focus = data.focus || [];
  if (focus.length > 0 && !focus.some((x) => x.code === state.selectedFocusCode)) {
    state.selectedFocusCode = focus[0].code;
  }
  syncHistoryBanner();
}

function rerenderAllTabs() {
  renderIntraday();
  renderFupanla();
  renderNews();
  renderStrategy();
  renderFocus();
  renderNotes();
  renderAccount();
  renderActiveCharts();
}

const LS_SNAP_KEY = 'qt_cache_snapshot_v1';
const LS_FUPAN_KEY = 'qt_cache_fupanla_v1';

function saveLocalCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // 存储配额不足时静默跳过，不影响正常运行
  }
}

function readLocalCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.data || typeof parsed.data !== 'object') return null;
    // 最多复用 7 天内的本地首屏快照，随后后台会立即刷新
    if (Date.now() - (Number(parsed.savedAt) || 0) > 7 * 86400 * 1000) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

async function fetchSnapshot() {
  const res = await fetch('/api/snapshot');
  if (!res.ok) throw new Error('快照加载失败');
  const data = await res.json();
  state.latestSnapshot = data;
  state.activeHistoryDate = null;
  saveLocalCache(LS_SNAP_KEY, data);
  applySnapshot(data, false);
  if (data.meta?.stale_warning) {
    showToast(`提示：当前快照基准日为 ${data.meta.report_date}（距今 ${data.meta.stale_days} 天），可前往「情绪账户」检查更新`, 4500);
  }
}

async function fetchFupanla(force = false) {
  try {
    const url = force ? '/api/fupanla?force=1' : '/api/fupanla';
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.fupanla = data;
    saveLocalCache(LS_FUPAN_KEY, data);
  } catch (err) {
    console.warn('获取 /api/fupanla 失败，保留现有缓存/快照回退:', err?.message || err);
    if (!state.fupanla) state.fupanla = null;
  }
}

async function fetchLhbRange(days = 5) {
  const end = state.activeHistoryDate || state.fupanla?.lhb?.date || state.fupanla?.date || '';
  state.lhbRangeDays = days;
  state.lhbRangeLoading = true;
  if (state.tab === 'fupan' && state.fupanSub === 'lhb' && state.fupanLhbMode === 'range') {
    renderFupanla();
  }
  try {
    const qs = end ? `?days=${days}&end=${encodeURIComponent(end)}` : `?days=${days}`;
    const res = await fetch(`/api/lhb/range${qs}`);
    const data = await res.json();
    state.lhbRangeData = res.ok ? data : null;
  } catch {
    state.lhbRangeData = null;
  } finally {
    state.lhbRangeLoading = false;
    if (state.tab === 'fupan' && state.fupanSub === 'lhb' && state.fupanLhbMode === 'range') {
      renderFupanla();
    }
  }
}

async function fetchSectorRadar(force = false) {
  state.sectorRadarLoading = true;
  if (state.tab === 'intraday' && state.intradaySub === 'sectors') {
    renderIntraday();
  }
  try {
    const res = await fetch(force ? '/api/sector-radar?force=1' : '/api/sector-radar');
    const data = await res.json();
    if (res.ok && data?.available) {
      state.sectorRadar = data;
      // 默认选中涨停全景第一个板块并拉取涨停明细
      const firstCode = data.cls_up_num?.[0]?.cls_code || '';
      if (!state.selectedZtPlateCode && firstCode) {
        state.selectedZtPlateCode = firstCode;
        fetchZtPlateStocks(firstCode);
      }
    }
  } catch (err) {
    console.warn('获取双源板块主线雷达失败:', err?.message || err);
  } finally {
    state.sectorRadarLoading = false;
    if (state.tab === 'intraday' && state.intradaySub === 'sectors') {
      renderIntraday();
    }
  }
}

async function fetchZtPlateStocks(plateCode) {
  const code = String(plateCode || '').trim();
  if (!code) return;
  state.selectedZtPlateCode = code;
  if (state.ztPlateStocksCache[code]) {
    if (state.tab === 'intraday' && state.intradaySub === 'sectors') {
      renderIntraday();
    }
    return;
  }
  state.ztPlateStocksLoading = true;
  if (state.tab === 'intraday' && state.intradaySub === 'sectors') {
    renderIntraday();
  }
  try {
    const res = await fetch(`/api/cls/plate-up/${encodeURIComponent(code)}`);
    const json = await res.json();
    if (res.ok) {
      state.ztPlateStocksCache[code] = Array.isArray(json.stocks) ? json.stocks : [];
    }
  } catch {
    state.ztPlateStocksCache[code] = [];
  } finally {
    state.ztPlateStocksLoading = false;
    if (state.tab === 'intraday' && state.intradaySub === 'sectors') {
      renderIntraday();
    }
  }
}

async function loadSnapshotByDate(date) {
  const target = String(date || '').trim();
  const latestDate = state.latestSnapshot?.meta?.report_date || '';
  if (!target || target === latestDate) {
    resetToLatestSnapshot();
    return;
  }
  showToast(`正在加载 ${target} 复盘与龙虎榜...`, 2000);
  try {
    const [snapRes, lhbRes] = await Promise.all([
      fetch(`/api/snapshot/${encodeURIComponent(target)}`),
      fetch(`/api/lhb/by-date?date=${encodeURIComponent(target)}`).catch(() => null),
    ]);
    const data = await snapRes.json();
    if (!snapRes.ok) {
      showToast(data.error || `未找到 ${target} 的历史归档`, 3500);
      return;
    }
    state.activeHistoryDate = target;
    state.lhbRangeData = null;
    if (lhbRes && lhbRes.ok) {
      const lhbJson = await lhbRes.json().catch(() => null);
      state.historyLhbData = lhbJson?.lhb || null;
      state.historyPoolsData = lhbJson?.pools || null;
    } else {
      state.historyLhbData = null;
      state.historyPoolsData = null;
    }
    applySnapshot(data, true);
    rerenderAllTabs();
    showToast(`已切换至 ${target} 复盘与龙虎榜`, 2500);
  } catch {
    showToast('加载历史快照失败，请稍后重试', 3500);
  }
}

function resetToLatestSnapshot() {
  if (!state.latestSnapshot) return;
  state.activeHistoryDate = null;
  state.historyLhbData = null;
  state.historyPoolsData = null;
  state.lhbRangeData = null;
  applySnapshot(state.latestSnapshot, false);
  rerenderAllTabs();
  showToast(`已回到最新交易日 ${state.latestSnapshot.meta?.report_date || ''}`, 2200);
}

async function fetchAccountData() {
  if (!state.user) {
    state.profile = null;
    state.proData = null;
    updateAuthHeaderUI();
    return;
  }
  try {
    const headers = await getAuthHeader();
    const [mRes, pRes] = await Promise.all([
      fetch('/api/membership', { headers }),
      fetch('/api/strategy/pro', { headers }),
    ]);
    if (mRes.ok) state.profile = await mRes.json();
    if (pRes.ok) state.proData = await pRes.json();
  } catch (err) {
    console.warn('获取账户与进阶预案失败:', err);
  }
  updateAuthHeaderUI();
  renderStrategy();
  renderNotes();
}

function clearUserSubscriptions() {
  state.unsubWatchlist?.();
  state.unsubNotes?.();
  state.unsubWatchlist = null;
  state.unsubNotes = null;
  state.watchlist = [];
  state.notes = [];
}

function attachUserSubscriptions(user) {
  clearUserSubscriptions();
  if (!user) return;
  state.unsubWatchlist = subscribeUserWatchlist(
    user.uid,
    (items) => {
      state.watchlist = items;
      if (state.tab === 'account' && state.accountSub === 'focus') renderFocusWatchlistOnly();
    },
    (err) => {
      showToast('观察池同步失败，请确认登录权限', 3500);
      console.error(err);
    }
  );
  state.unsubNotes = subscribeUserNotes(
    user.uid,
    (items) => {
      state.notes = items;
      if (state.tab === 'account' && state.accountSub === 'notes') renderNotesListOnly();
    },
    (err) => {
      showToast('复盘笔记同步失败，请确认登录权限', 3500);
      console.error(err);
    }
  );
}

// ---------- Tab 1: 复盘啦（1:1 复刻开盘啦） ----------
function findFupanReasonDetail(fp, code, name) {
  const cleanCode = String(code || '').replace(/^(sh|sz|bj)/i, '').padStart(6, '0');
  for (const plate of fp.plate_reasons || []) {
    for (const s of plate.stocks || []) {
      if ((cleanCode && s.code === cleanCode) || (name && s.name === name)) {
        return { ...s, group_plate: plate.plate_name || '' };
      }
    }
  }
  return null;
}

function getFupanSourceBadge(source) {
  if (source === 'kaipanla-live') return { text: '开盘啦直连', cls: 'badge-up' };
  if (source === 'history-snapshot') return { text: '历史回放', cls: 'badge-accent' };
  return { text: '快照回退', cls: 'badge-neutral' };
}

function buildAbnormalAlertStripHTML(abn) {
  if (!abn || !abn.available) return '';
  const items = [];
  const seen = new Set();
  const pushUnique = (list, label) => {
    (list || []).forEach((x) => {
      const k = `${x.code}|${x.rule_short}`;
      if (seen.has(k)) return;
      seen.add(k);
      items.push({ ...x, _label: label });
    });
  };
  pushUnique(abn.tomorrow_triggers, '明日预警');
  pushUnique(abn.today_triggers, '今日触线');
  if (!items.length) return '';
  const top = items[0];
  const reqPct = Number(top.required_change_pct);
  const reqStr = Number.isFinite(reqPct) ? `${reqPct >= 0 ? '+' : ''}${reqPct.toFixed(2)}%` : '--';
  const trigPx = Number(top.trigger_price) > 0 ? `${Number(top.trigger_price).toFixed(2)}元` : '--';
  const isLive = abn.source === 'kaipanla-live';
  return `
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${isLive ? '开盘啦实时异动' : '官方严重异动'}</span>
        <strong>${esc(top.name)}</strong>
        <span class="muted mono">${esc(top.rule_short || '')} · 偏离${Number(top.deviation_pct || 0).toFixed(1)}%</span>
        <span>再涨 <strong class="up mono">${reqStr}</strong>（<span class="mono">${trigPx}</span>）触线${items.length > 1 ? ` · 共 ${items.length} 只` : ''}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">查看进度条 →</button>
    </div>`;
}

function renderUsQuotesStripHTML(usQuotes, compact = false) {
  const list = Array.isArray(usQuotes) ? usQuotes : [];
  if (!list.length) return '';
  if (compact) {
    return `
      <div class="panel" style="padding:8px 10px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px">
          <span class="badge badge-accent">隔夜美股</span>
          ${list
            .slice(0, 6)
            .map(
              (u) =>
                `<span class="mono" style="white-space:nowrap">${esc(u.name)} <strong class="${u.chg_pct >= 0 ? 'up' : 'down'}">${esc(u.chg_str)}</strong></span>`
            )
            .join('<span class="dim">·</span>')}
        </div>
      </div>`;
  }
  return `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px">
          <div class="panel-title">隔夜美股 → A 股题材映射</div>
          <span class="badge badge-accent">腾讯美股直连</span>
        </div>
        <span class="panel-sub">早盘竞价风向标 · 红涨绿跌</span>
      </div>
      <div class="cls-us-grid">
        ${list
          .map(
            (u) => `
          <div class="cls-us-card">
            <div class="cls-us-card-top">
              <strong>${esc(u.name)}</strong>
              <span class="mono ${u.chg_pct >= 0 ? 'up' : 'down'}" style="font-weight:800">${esc(u.chg_str)}</span>
            </div>
            <div class="mono dim" style="font-size:10px">${Number(u.last_px || 0).toFixed(2)}</div>
            <div style="font-size:10px;color:var(--accent);margin-top:2px">${esc(u.a_theme || '')}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>`;
}

function renderClsIndexStripHTML(indices) {
  const list = Array.isArray(indices) ? indices : [];
  if (!list.length) return '';
  return `
    <div class="cls-index-strip" aria-label="六大主要指数实时报价">
      ${list
        .map((q) => {
          const cls = Number(q.change_pct) > 0 ? 'up' : Number(q.change_pct) < 0 ? 'down' : 'muted';
          return `
            <div class="cls-idx-card">
              <span class="cls-idx-name">${esc(q.name)}</span>
              <span class="cls-idx-px mono ${cls}">${Number(q.last_px || 0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${cls}">${esc(q.change_str || '--')}</span>
            </div>`;
        })
        .join('')}
    </div>`;
}

function renderLimitPromoteBarHTML(cls, ladderDate = '') {
  const lb = cls?.emotion?.limit_board;
  const perf = cls?.limit_perf;
  if ((!lb || !Array.isArray(lb.tiers) || !lb.tiers.length) && !perf) return '';
  const tiers = lb?.tiers || [];
  const counts = lb?.counts || [];
  const rates = lb?.rates || [];
  return `
    <div class="fp-promote-bar">
      <div style="display:flex;flex-direction:column;gap:5px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-up">财联社实时晋级率</span>
          ${ladderDate ? `<span class="dim" style="font-size:10.5px">下方天梯为开盘啦 ${esc(ladderDate)} 归档</span>` : ''}
        </div>
        ${
          tiers.length
            ? `<div class="fp-promote-tiers">
                ${tiers
                  .map((t, i) => {
                    const c = counts[i] ?? '0';
                    const r = rates[i] && rates[i] !== '连板率' ? rates[i] : '';
                    return `<span class="fp-promote-chip"><strong>${esc(t)}</strong><b class="up mono">${esc(c)}</b>${r ? `<span class="mono muted">${esc(r)}</span>` : ''}</span>`;
                  })
                  .join('')}
              </div>`
            : ''
        }
      </div>
      ${
        perf
          ? `<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;align-items:center">
              <span>涨停 <strong class="up mono">${esc(perf.limit_up_num || '--')}</strong><span class="dim mono"> / 昨${esc(perf.limit_up_num_yd || '--')}</span></span>
              <span>封板 <strong class="up mono">${esc(perf.up_ratio || '--')}</strong><span class="dim mono"> / 昨${esc(perf.up_ratio_yd || '--')}</span></span>
              <span>连板 <strong class="mono" style="color:var(--accent)">${esc(perf.continuous_limit_rate || '--')}</strong><span class="dim mono"> / 昨${esc(perf.continuous_limit_rate_yd || '--')}</span></span>
            </div>`
          : ''
      }
    </div>`;
}

function renderClsFundAndMainlineHTML(fp) {
  const cls = fp.cls || {};
  if (!cls.available) {
    return `
      <div class="fp-empty-card">
        <strong>风口与资金热力图 · 暂无财联社实时数据</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          历史回放模式下不展示盘中实时主线风口与资金流；回到最新交易日并点击右上角 ↻ 刷新即可获取。
        </p>
      </div>`;
  }

  const ml = cls.mainline || {};
  const chances = Array.isArray(ml.chances) ? ml.chances : [];
  const winds = Array.isArray(ml.winds) ? ml.winds : [];
  const styles = ml.styles || null;
  const fDays = state.clsFundDays === 'd5' ? 'd5' : 'd1';
  const bucket = cls.fund_heat?.[fDays] || { inflow: [], outflow: [] };
  const inflow = Array.isArray(bucket.inflow) ? bucket.inflow : [];
  const outflow = Array.isArray(bucket.outflow) ? bucket.outflow : [];

  const maxIn = Math.max(1, ...inflow.map((x) => Math.abs(Number(x.inflow_num) || 0)));
  const maxOut = Math.max(1, ...outflow.map((x) => Math.abs(Number(x.inflow_num) || 0)));

  const fundHtml = `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">板块资金热力图</div>
          <span class="badge badge-accent">点击板块看成分股</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="chip ${fDays === 'd1' ? 'active' : ''}" data-cls-fdays="d1">今日</button>
          <button type="button" class="chip ${fDays === 'd5' ? 'active' : ''}" data-cls-fdays="d5">5日</button>
        </div>
      </div>
      <div class="cls-fund-grid">
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="up">主力净流入 Top ${inflow.length}</span><span class="dim mono" style="font-weight:500">涨跌 / 净额</span></div>
          ${inflow.length
            ? inflow
                .map((x) => {
                  const pctW = Math.min(100, Math.round((Math.abs(Number(x.inflow_num) || 0) / maxIn) * 100));
                  return `
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${esc(x.plate_code)}" data-plate-name="${esc(x.plate_name)}" title="点击查看 ${esc(x.plate_name)} 成分股">
                    <div class="cls-fund-bar inflow" style="width:${pctW}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.plate_name)}</strong>
                    <span class="mono ${Number(x.change_num) >= 0 ? 'up' : 'down'}" style="text-align:right">${esc(x.change_str || '--')}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${esc(x.inflow_str || '--')}</span>
                  </div>`;
                })
                .join('')
            : `<div class="muted" style="padding:12px;font-size:12px">暂无净流入数据</div>`}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">主力净流出 Top ${outflow.length}</span><span class="dim mono" style="font-weight:500">涨跌 / 净额</span></div>
          ${outflow.length
            ? outflow
                .map((x) => {
                  const pctW = Math.min(100, Math.round((Math.abs(Number(x.inflow_num) || 0) / maxOut) * 100));
                  return `
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${esc(x.plate_code)}" data-plate-name="${esc(x.plate_name)}" title="点击查看 ${esc(x.plate_name)} 成分股">
                    <div class="cls-fund-bar outflow" style="width:${pctW}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.plate_name)}</strong>
                    <span class="mono ${Number(x.change_num) >= 0 ? 'up' : 'down'}" style="text-align:right">${esc(x.change_str || '--')}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${esc(x.inflow_str || '--')}</span>
                  </div>`;
                })
                .join('')
            : `<div class="muted" style="padding:12px;font-size:12px">暂无净流出数据</div>`}
        </div>
      </div>
    </div>`;

  const mainlineHtml = chances.length
    ? `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">主线机会 · 资金主战场</div>
          <span class="badge badge-up">财联社主线</span>
        </div>
        <span class="panel-sub">点板块看成分股 · 点龙头跳 K 线</span>
      </div>
      ${chances
        .map(
          (c) => `
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${esc(c.title)}</strong>
            <div style="display:flex;gap:5px">
              ${c.hot ? `<span class="badge badge-up mono">热度 ${esc(c.hot)}</span>` : ''}
              ${c.continued ? `<span class="badge badge-warn mono">持续 ${esc(c.continued)}</span>` : ''}
            </div>
          </div>
          ${c.desc ? `<div class="muted" style="font-size:12px;line-height:1.5">${esc(c.desc)}</div>` : ''}
          ${(c.plates || [])
            .map(
              (p) => `
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${esc(p.plate_code)}" data-plate-name="${esc(p.plate_name)}">${esc(p.plate_name)} →</button>
                  ${p.rise_count ? `<span class="badge badge-up mono" style="margin-left:5px">${esc(p.rise_count)}涨停</span>` : ''}
                  ${p.rise_range !== null ? `<span class="mono ${Number(p.rise_range) >= 0 ? 'up' : 'down'}" style="margin-left:5px;font-weight:700">${Number(p.rise_range) >= 0 ? '+' : ''}${Number(p.rise_range).toFixed(2)}%</span>` : ''}
                </div>
                ${p.reason ? `<span class="dim" style="font-size:11px">${esc(p.reason)}</span>` : ''}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(p.faucets || [])
                  .map(
                    (f) => `
                  <button type="button" class="stock-pill" data-jump-name="${esc(f.name)}" data-jump-code="${esc(f.symbol || f.code)}">
                    <span>${esc(f.name)}</span>
                    ${f.rise_range !== null ? `<span class="mono ${Number(f.rise_range) >= 0 ? 'up' : 'down'}" style="font-size:10px;margin-left:3px">${Number(f.rise_range) >= 0 ? '+' : ''}${Number(f.rise_range).toFixed(1)}%</span>` : ''}
                    ${f.reason ? `<span class="stock-pill-plate">${esc(f.reason)}</span>` : ''}
                  </button>`
                  )
                  .join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>`
        )
        .join('')}
    </div>`
    : '';

  const windsHtml = winds.length
    ? `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">今日风口 · 龙头梯队</div>
          <span class="badge badge-warn">${winds.length} 大方向</span>
        </div>
        <span class="panel-sub">点风口名下钻成分股</span>
      </div>
      <div class="cls-wind-grid">
        ${winds
          .map(
            (w) => `
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${w.plate_code
                ? `<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${esc(w.plate_code)}" data-plate-name="${esc(w.title)}">${esc(w.title)} →</button>`
                : `<strong style="font-size:13px">${esc(w.title)}</strong>`}
              ${w.hot ? `<span class="badge badge-up mono">热度 ${esc(w.hot)}</span>` : ''}
            </div>
            ${w.interpret ? `<div class="muted" style="font-size:11.5px;line-height:1.45">${esc(w.interpret)}</div>` : ''}
            ${
              Array.isArray(w.faucets) && w.faucets.length
                ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${w.faucets
                      .map(
                        (f) => `
                      <button type="button" class="stock-pill" data-jump-name="${esc(f.name)}" data-jump-code="${esc(f.symbol || f.code)}">
                        <span>${esc(f.name)}</span>
                        ${f.rise_range !== null ? `<span class="mono ${Number(f.rise_range) >= 0 ? 'up' : 'down'}" style="font-size:10px;margin-left:3px">${Number(f.rise_range) >= 0 ? '+' : ''}${Number(f.rise_range).toFixed(1)}%</span>` : ''}
                      </button>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>`
          )
          .join('')}
      </div>
    </div>`
    : '';

  const styleHtml = styles
    ? `
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">市场风格</span>
          <strong style="font-size:13px">${esc(styles.title || styles.index_name)}</strong>
          ${styles.index_name ? `<span class="mono dim" style="font-size:11px">${esc(styles.index_name)} 30日</span>` : ''}
          ${styles.index_change30 ? `<span class="mono ${String(styles.index_change30).startsWith('-') ? 'down' : 'up'}" style="font-weight:700;font-size:12px">${esc(styles.index_change30)}</span>` : ''}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(styles.stacks || [])
            .map(
              (s) => `
            <button type="button" class="stock-pill" data-jump-name="${esc(s.name)}" data-jump-code="${esc(s.symbol || s.code)}">
              ${esc(s.name)} <span class="mono ${String(s.rise_range).startsWith('-') ? 'down' : 'up'}" style="font-size:10px">${esc(s.rise_range)}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>
      ${styles.interpret ? `<div class="muted" style="font-size:11.5px;line-height:1.45">${esc(styles.interpret)}</div>` : ''}
    </div>`
    : '';

  return `${mainlineHtml}${windsHtml}${styleHtml}${fundHtml}${renderUsQuotesStripHTML(cls.us_quotes, false)}`;
}

function renderSectorScatterChart() {
  if (!window.echarts) return;
  const dom = document.getElementById('chart-sector-scatter');
  const sr = state.sectorRadar;
  if (!dom || !sr || !Array.isArray(sr.fused_ranking) || !sr.fused_ranking.length) return;

  disposeChart('sectorScatter');
  const chart = window.echarts.init(dom);
  state.charts.sectorScatter = chart;

  const textMuted = getCssVar('--text-muted') || '#a1a1aa';
  const borderCol = getCssVar('--border') || '#27272a';
  const splitCol = getCssVar('--border-subtle') || 'rgba(255,255,255,0.06)';
  const surfaceCol = getCssVar('--surface') || '#18181b';
  const textCol = getCssVar('--text') || '#f4f4f5';

  const pts = sr.fused_ranking
    .filter((x) => x.change_pct !== null && x.net_yi !== null)
    .slice(0, 22);
  const maxStr = Math.max(100, ...pts.map((x) => Number(x.kpl_strength) || 0));

  chart.setOption({
    animation: false,
    tooltip: {
      trigger: 'item',
      backgroundColor: surfaceCol,
      borderColor: borderCol,
      textStyle: { color: textCol, fontSize: 11 },
      formatter: (p) => {
        const d = p.data?.raw;
        if (!d) return '';
        const chg = `${d.change_pct >= 0 ? '+' : ''}${d.change_pct.toFixed(2)}%`;
        const net = `${d.net_yi >= 0 ? '+' : ''}${d.net_yi.toFixed(2)}亿`;
        const strLine = d.kpl_strength > 0 ? `<div>开盘啦强度：<b>${d.kpl_strength}</b></div>` : '';
        const ztLine = d.zt_count > 0 ? `<div>涨停家数：<b>${d.zt_count}</b></div>` : '';
        const leaderLine = d.leader?.name ? `<div>风向标：${esc(d.leader.name)}</div>` : '';
        return `<div style="font-family:monospace"><div><b>${esc(d.name)}</b>（综合 ${d.score} 分）</div><div>涨幅：<b>${chg}</b> | 主力：<b>${net}</b></div>${strLine}${ztLine}${leaderLine}</div>`;
      },
    },
    grid: { left: 48, right: 20, top: 24, bottom: 32 },
    xAxis: {
      type: 'value',
      name: '涨幅%',
      nameLocation: 'end',
      nameTextStyle: { color: textMuted, fontSize: 10 },
      axisLabel: { color: textMuted, fontSize: 10 },
      splitLine: { lineStyle: { color: splitCol } },
      axisLine: { lineStyle: { color: borderCol } },
    },
    yAxis: {
      type: 'value',
      name: '净额(亿)',
      nameTextStyle: { color: textMuted, fontSize: 10 },
      axisLabel: { color: textMuted, fontSize: 10 },
      splitLine: { lineStyle: { color: splitCol } },
      axisLine: { lineStyle: { color: borderCol } },
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (val, params) => {
          const d = params?.data?.raw || {};
          if (d.kpl_strength > 0) return Math.max(14, Math.min(36, 12 + (d.kpl_strength / maxStr) * 24));
          return Math.max(12, Math.min(26, 12 + (d.zt_count || 0) * 1.6));
        },
        label: {
          show: true,
          position: 'top',
          color: textCol,
          fontSize: 10,
          formatter: (p) => String(p.data?.raw?.name || '').slice(0, 5),
        },
        labelLayout: { hideOverlap: true },
        data: pts.map((d) => ({
          value: [d.change_pct, d.net_yi],
          raw: d,
          itemStyle: {
            color:
              d.is_resonant && d.net_yi >= 0
                ? 'rgba(244,63,94,0.82)'
                : d.net_yi >= 0
                  ? 'rgba(245,158,11,0.78)'
                  : 'rgba(16,185,129,0.75)',
            borderColor: d.is_resonant ? '#fff' : 'transparent',
            borderWidth: d.is_resonant ? 1.2 : 0,
          },
        })),
        markLine: {
          symbol: 'none',
          silent: true,
          lineStyle: { color: textMuted, type: 'dashed', width: 1, opacity: 0.6 },
          label: { show: false },
          data: [{ xAxis: 0 }, { yAxis: 0 }],
        },
      },
    ],
  });

  chart.on('click', (params) => {
    const d = params?.data?.raw;
    if (!d) return;
    if (d.cls_code) {
      openPlateDrillModal(d.cls_code, d.name);
    } else {
      showToast(`「${d.name}」为开盘啦独有指数，暂不支持财联社成分股下钻`, 2500);
    }
  });
}

function renderSectorRadarHTML() {
  if (state.sectorRadarLoading && !state.sectorRadar) {
    return `<div class="fp-empty-card"><div class="spinner" style="margin:0 auto 10px"></div><strong>正在融合开盘啦强度与财联社板块数据...</strong></div>`;
  }
  const sr = state.sectorRadar;
  if (!sr || !sr.available) {
    return `
      <div class="fp-empty-card">
        <strong>板块主线与风向标 · 暂无数据</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">点击下方按钮拉取开盘啦强度榜与财联社实时板块全景。</p>
        <button type="button" class="btn btn-primary btn-sm" id="sec-refresh-btn" style="margin-top:10px">加载双源板块数据</button>
      </div>`;
  }

  const rMode = state.sectorRankMode || 'fused';
  const bws = Array.isArray(sr.bellwethers) ? sr.bellwethers : [];
  const upNums = Array.isArray(sr.cls_up_num) ? sr.cls_up_num : [];
  const activeZtCode = state.selectedZtPlateCode || upNums[0]?.cls_code || '';
  const ztStocks = state.ztPlateStocksCache[activeZtCode] || [];

  // 1. 核心风向标个股矩阵
  const bellwetherHtml = bws.length
    ? `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">核心风向标个股矩阵</div>
          <span class="badge badge-up">高标 / 主线 / 先锋</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="panel-sub">点个股看分时 · 点板块看梯队</span>
          <button type="button" class="btn btn-sm" id="sec-refresh-btn" style="padding:2px 7px" title="刷新双源板块雷达">↻</button>
        </div>
      </div>
      <div class="sec-bw-grid">
        ${bws
          .map((x) => {
            const pct = x.change_pct;
            const hasPct = pct !== null && pct !== undefined && Number.isFinite(Number(pct));
            return `
            <div class="sec-bw-card" data-bw-code="${esc(x.code)}" data-bw-name="${esc(x.name)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="badge ${esc(x.role_cls || 'badge-neutral')}" style="font-size:9.5px;padding:1px 5px">${esc(x.role)}</span>
                ${hasPct ? `<span class="mono ${Number(pct) >= 0 ? 'up' : 'down'}" style="font-size:11.5px;font-weight:800">${Number(pct) >= 0 ? '+' : ''}${Number(pct).toFixed(1)}%</span>` : `<span class="dim" style="font-size:10px">--</span>`}
              </div>
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px">
                <strong style="font-size:13px">${esc(x.name)}</strong>
                <span class="mono dim" style="font-size:10px">${esc(x.code)}</span>
              </div>
              <div style="font-size:10.5px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.plate_name || '')}</div>
              <div class="dim" style="font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.reason || '')}</div>
            </div>`;
          })
          .join('')}
      </div>
    </div>`
    : '';

  // 2. 双源散点定位图
  const scatterHtml = `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">主线定位仪（涨幅 × 主力净额 × 强度）</div>
          <span class="badge badge-accent">红=双源共振吸筹</span>
        </div>
        <span class="panel-sub">右上=真主线 · 点击气泡下钻成分股</span>
      </div>
      <div id="chart-sector-scatter" style="width:100%;height:260px"></div>
    </div>`;

  // 3. 双源榜单切换表格
  let rowsHtml = '';
  let headHtml = '';
  if (rMode === 'kpl') {
    headHtml = `<th>#</th><th>板块（开盘啦）</th><th style="text-align:right">强度</th><th style="text-align:right">涨幅</th><th style="text-align:right">主力净额</th><th style="text-align:right">成交额</th><th style="text-align:right">量比</th>`;
    rowsHtml = (sr.kpl_ranking || [])
      .map(
        (k) => `
      <tr>
        <td class="mono dim">${k.rank}</td>
        <td><strong>${esc(k.name)}</strong></td>
        <td class="mono up" style="text-align:right"><strong>${k.strength}</strong></td>
        <td class="mono ${k.change_pct >= 0 ? 'up' : 'down'}" style="text-align:right;font-weight:700">${k.change_pct >= 0 ? '+' : ''}${k.change_pct.toFixed(2)}%</td>
        <td class="mono ${k.net_yi >= 0 ? 'up' : 'down'}" style="text-align:right">${k.net_yi >= 0 ? '+' : ''}${k.net_yi.toFixed(2)}亿</td>
        <td class="mono muted" style="text-align:right">${k.amount_yi.toFixed(0)}亿</td>
        <td class="mono muted" style="text-align:right">${k.vol_ratio.toFixed(2)}</td>
      </tr>`
      )
      .join('');
  } else if (rMode === 'concept' || rMode === 'industry') {
    const list = rMode === 'industry' ? (sr.cls_industries || []) : (sr.cls_concepts || []);
    headHtml = `<th>#</th><th>板块（点击下钻）</th><th style="text-align:right">涨幅</th><th style="text-align:right">主力净额</th><th style="text-align:center">涨:跌</th><th style="text-align:center">涨停</th><th>领涨风向标</th>`;
    rowsHtml = list
      .map(
        (p) => `
      <tr>
        <td class="mono dim">${p.rank}</td>
        <td><button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${esc(p.cls_code)}" data-plate-name="${esc(p.name)}">${esc(p.name)} →</button></td>
        <td class="mono ${p.change_pct >= 0 ? 'up' : 'down'}" style="text-align:right;font-weight:700">${p.change_pct >= 0 ? '+' : ''}${p.change_pct.toFixed(2)}%</td>
        <td class="mono ${p.net_yi >= 0 ? 'up' : 'down'}" style="text-align:right">${p.net_yi >= 0 ? '+' : ''}${p.net_yi.toFixed(2)}亿</td>
        <td class="mono muted" style="text-align:center;font-size:11px"><span class="up">${p.up_count}</span>:<span class="down">${p.down_count}</span></td>
        <td class="mono up" style="text-align:center;font-weight:700">${p.zt_count}</td>
        <td>${p.leader ? `<button type="button" class="stock-pill" data-bw-code="${esc(p.leader.code)}" data-bw-name="${esc(p.leader.name)}">${esc(p.leader.name)} <span class="mono ${p.leader.change_pct >= 0 ? 'up' : 'down'}" style="font-size:10px">${p.leader.change_pct >= 0 ? '+' : ''}${p.leader.change_pct.toFixed(1)}%</span></button>` : '--'}</td>
      </tr>`
      )
      .join('');
  } else {
    headHtml = `<th>#</th><th>板块 / 共振标签</th><th style="text-align:left">主线分</th><th style="text-align:right">强度</th><th style="text-align:right">涨幅</th><th style="text-align:right">主力净额</th><th style="text-align:center">涨停</th><th>领涨风向标</th>`;
    rowsHtml = (sr.fused_ranking || [])
      .map(
        (e, idx) => `
      <tr>
        <td class="mono dim">${idx + 1}</td>
        <td style="min-width:130px">
          <div>
            ${e.cls_code
              ? `<button type="button" class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${esc(e.cls_code)}" data-plate-name="${esc(e.name)}">${esc(e.name)} →</button>`
              : `<strong>${esc(e.name)}</strong>`}
          </div>
          ${e.tags?.length ? `<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px">${e.tags.map((t) => `<span class="badge ${esc(t.cls)}" style="font-size:9px;padding:1px 4px">${esc(t.label)}</span>`).join('')}</div>` : ''}
        </td>
        <td>
          <div class="sec-score-bar">
            <span class="sec-score-track"><span class="sec-score-fill" style="width:${e.score}%"></span></span>
            <strong class="mono">${e.score}</strong>
          </div>
        </td>
        <td class="mono muted" style="text-align:right">${e.kpl_strength > 0 ? e.kpl_strength : '--'}</td>
        <td class="mono ${e.change_pct >= 0 ? 'up' : 'down'}" style="text-align:right;font-weight:700">${e.change_pct >= 0 ? '+' : ''}${e.change_pct.toFixed(2)}%</td>
        <td class="mono ${e.net_yi >= 0 ? 'up' : 'down'}" style="text-align:right">${e.net_yi !== 0 ? `${e.net_yi >= 0 ? '+' : ''}${e.net_yi.toFixed(2)}亿` : '--'}</td>
        <td class="mono up" style="text-align:center;font-weight:700">${e.zt_count > 0 ? e.zt_count : '--'}</td>
        <td>${e.leader ? `<button type="button" class="stock-pill" data-bw-code="${esc(e.leader.code)}" data-bw-name="${esc(e.leader.name)}">${esc(e.leader.name)}</button>` : '--'}</td>
      </tr>`
      )
      .join('');
  }

  const rankHtml = `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">双源共振主线评分榜</div>
          <span class="badge badge-warn">开盘啦强度 × 财联社资金/宽度</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[
            ['fused', '综合共振'],
            ['kpl', '开盘啦强度'],
            ['concept', '财联社概念'],
            ['industry', '行业主线'],
          ]
            .map(([k, lbl]) => `<button type="button" class="chip ${rMode === k ? 'active' : ''}" data-sec-rmode="${k}">${lbl}</button>`)
            .join('')}
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${headHtml}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>`;

  // 4. 涨停全景双栏联动
  const panoHtml = upNums.length
    ? `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">涨停全景双栏联动</div>
          <span class="badge badge-up">财联社涨停分布</span>
        </div>
        <span class="panel-sub">左选板块 · 右看涨停梯队（点个股看分时）</span>
      </div>
      <div class="sec-zt-pano">
        <div class="sec-zt-left">
          ${upNums
            .slice(0, 16)
            .map(
              (p) => `
            <button type="button" class="sec-zt-pitem ${p.cls_code === activeZtCode ? 'active' : ''}" data-zt-pcode="${esc(p.cls_code)}">
              <span>${esc(p.name)}</span>
              <span class="badge badge-up mono" style="font-size:10px">${p.up_num}家</span>
            </button>`
            )
            .join('')}
        </div>
        <div class="sec-zt-right">
          ${state.ztPlateStocksLoading && !ztStocks.length
            ? `<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">正在加载涨停明细...</div>`
            : ztStocks.length
              ? `
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${ztStocks
                    .map(
                      (s) => `
                    <button type="button" class="stock-pill" data-bw-code="${esc(s.code)}" data-bw-name="${esc(s.name)}" style="padding:5px 9px">
                      <strong>${esc(s.name)}</strong>
                      <span class="mono ${s.change_num >= 0 ? 'up' : 'down'}" style="margin-left:4px;font-size:11px;font-weight:700">${esc(s.change)}</span>
                    </button>`
                    )
                    .join('')}
                </div>`
              : `<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">点击左侧板块查看实时涨停/大涨明细</div>`}
        </div>
      </div>
    </div>`
    : '';

  return `${bellwetherHtml}${scatterHtml}${rankHtml}${panoHtml}`;
}

function renderFupanMarketHTML(fp) {
  const mode = state.fupanMarketMode;
  const radioHtml = '';

  if (mode === 'sectors') {
    return `${radioHtml}${renderSectorRadarHTML()}`;
  }

  if (mode === 'cls') {
    return `${radioHtml}${renderClsFundAndMainlineHTML(fp)}`;
  }

  if (mode === 'lhb') {
    const lhb = fp.lhb || {};
    const items = Array.isArray(lhb.items) ? [...lhb.items] : [];
    const matrix = Array.isArray(lhb.seat_matrix) ? lhb.seat_matrix : [];
    const stockSeatsMap = lhb.stock_seats || {};
    const lhbMode = state.fupanLhbMode || 'matrix';
    const lhbCat = state.fupanLhbCat || 'all';

    if (!lhb.available || (!items.length && !matrix.length)) {
      return `
        ${radioHtml}
        <div class="fp-empty-card">
          <strong>龙虎榜动向 · 暂无当日榜单数据</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            历史回放模式或盘后榜单尚未发布时暂不展示，回到最新收盘后点击右上角 ↻ 刷新。
          </p>
        </div>`;
    }

    const fmtLhbAmt = (val) => {
      const n = Number(val) || 0;
      const abs = Math.abs(n);
      const sign = n < 0 ? '-' : '';
      if (abs >= 1e8) return `${sign}${(abs / 1e8).toFixed(2)}亿`;
      if (abs >= 1e4) {
        const wan = abs / 1e4;
        return `${sign}${wan >= 100 ? Math.round(wan) : wan.toFixed(1)}万`;
      }
      return `${sign}${Math.round(abs)}元`;
    };

    const catLabelMap = {
      inst: { text: '机构', cls: 'lhb-cat-inst' },
      north: { text: '北向', cls: 'lhb-cat-north' },
      youzi: { text: '游资', cls: 'lhb-cat-youzi' },
      foreign: { text: '外资', cls: 'lhb-cat-foreign' },
      quant: { text: '量化', cls: 'lhb-cat-quant' },
      retail: { text: '散户', cls: 'lhb-cat-retail' },
    };

    const filteredMatrix = matrix.filter((g) => {
      if (lhbCat === 'all') return true;
      if (lhbCat === 'inst') return g.category === 'inst' || g.category === 'north';
      if (lhbCat === 'quant') return g.category === 'quant' || g.category === 'foreign';
      return g.category === lhbCat;
    });

    const selectedCode = state.selectedLhbStock;
    const selectedStock = selectedCode ? items.find((x) => x.code === selectedCode) : null;
    const selectedDetail = selectedCode ? stockSeatsMap[selectedCode] : null;

    const drawerHtml = selectedCode
      ? `
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${esc(selectedStock?.name || selectedCode)}</strong>
              <span class="mono dim" style="margin-left:6px">${esc(selectedStock?.symbol || selectedCode)}</span>
              ${selectedStock?.is_3day ? `<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3日</span>` : ''}
              ${
                selectedStock
                  ? `<span class="mono ${selectedStock.change_pct >= 0 ? 'up' : 'down'}" style="margin-left:8px;font-weight:700">${selectedStock.change_pct >= 0 ? '+' : ''}${selectedStock.change_pct.toFixed(2)}%</span>`
                  : ''
              }
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="关闭席位详情">✕</button>
          </div>
          ${selectedStock?.reason ? `<div class="item-desc" style="margin-top:4px">${esc(selectedStock.reason)}</div>` : ''}
          ${
            (selectedStock?.seat_tags || []).length
              ? `<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${selectedStock.seat_tags
                    .map((t) => `<span class="lhb-cat-badge ${catLabelMap[t.category]?.cls || 'lhb-cat-quant'}">${esc(t.label)}</span>`)
                    .join('')}
                </div>`
              : ''
          }
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">买入前五席位</strong></div>
              ${(selectedDetail?.buy || [])
                .slice(0, 5)
                .map(
                  (s) => `
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${s.tag ? `<span class="lhb-cat-badge ${catLabelMap[s.category]?.cls || 'lhb-cat-quant'}" style="margin-right:4px">${esc(s.tag)}</span>` : ''}
                    <span class="muted">${esc(s.name.replace('证券股份有限公司', '').replace('有限责任公司', '').replace('证券营业部', ''))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${fmtLhbAmt(s.buy_amt)}</strong>
                </div>`
                )
                .join('') || '<div class="dim" style="font-size:11px">暂无明细</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">卖出前五席位</strong></div>
              ${(selectedDetail?.sell || [])
                .slice(0, 5)
                .map(
                  (s) => `
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${s.tag ? `<span class="lhb-cat-badge ${catLabelMap[s.category]?.cls || 'lhb-cat-quant'}" style="margin-right:4px">${esc(s.tag)}</span>` : ''}
                    <span class="muted">${esc(s.name.replace('证券股份有限公司', '').replace('有限责任公司', '').replace('证券营业部', ''))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${fmtLhbAmt(s.sell_amt)}</strong>
                </div>`
                )
                .join('') || '<div class="dim" style="font-size:11px">暂无明细</div>'}
            </div>
          </div>
          <div class="drawer-actions">
            <button type="button" class="btn btn-sm" id="lhb-open-kline">看日 K 线 →</button>
            <button type="button" class="btn btn-primary btn-sm" id="lhb-add-wl">+ 加入观察池</button>
          </div>
        </div>`
      : '';

    const headerHtml = `
      <div class="panel" style="padding:10px 12px">
        <div class="panel-header" style="margin-bottom:8px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">龙虎榜动向</div>
            <span class="badge badge-accent">${state.activeHistoryDate ? '历史回放' : '当日上榜'} ${items.length} 只 · ${esc(lhb.date || fp.date || '')}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${lhbMode === 'matrix' ? 'active' : ''}" data-fp-lhb="matrix">席位矩阵</button>
            <button type="button" class="chip ${lhbMode === 'stocks' ? 'active' : ''}" data-fp-lhb="stocks">股票</button>
            <button type="button" class="chip ${lhbMode === 'dept' ? 'active' : ''}" data-fp-lhb="dept">营业部</button>
            <button type="button" class="chip ${lhbMode === 'range' ? 'active' : ''}" data-fp-lhb="range">区间榜</button>
          </div>
        </div>
        ${
          lhbMode === 'matrix'
            ? `<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[
                  ['all', `全部(${matrix.length})`],
                  ['inst', '机构/北向'],
                  ['youzi', '一线游资'],
                  ['quant', '外资/量化'],
                  ['retail', '散户席位'],
                ]
                  .map(
                    ([k, label]) =>
                      `<button type="button" class="btn btn-sm ${lhbCat === k ? 'btn-primary' : ''}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${k}">${label}</button>`
                  )
                  .join('')}
              </div>`
            : lhbMode === 'range'
              ? `<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3, 5, 10]
                    .map(
                      (d) =>
                        `<button type="button" class="btn btn-sm ${state.lhbRangeDays === d ? 'btn-primary' : ''}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${d}">近${d}日</button>`
                    )
                    .join('')}
                  <span class="dim" style="font-size:11px;margin-left:4px">排序：</span>
                  <button type="button" class="btn btn-sm ${state.lhbRangeSort === 'days' ? 'btn-primary' : ''}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">按上榜天数</button>
                  <button type="button" class="btn btn-sm ${state.lhbRangeSort === 'net' ? 'btn-primary' : ''}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">按区间净买</button>
                </div>`
              : ''
        }
        <div class="dim" style="font-size:10px;margin-top:6px">
          游资标签按近一年公开报道整理（已适配国泰海通更名）；点击任意股票弹出 <strong>65日 K 线红「榜」打点 + 买卖营业部双行金额</strong> 详情。
        </div>
      </div>`;

    if (lhbMode === 'matrix') {
      return `
        ${radioHtml}
        ${headerHtml}
        <div class="lhb-matrix">
          ${filteredMatrix
            .map((g) => {
              const cm = catLabelMap[g.category] || catLabelMap.quant;
              return `
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${esc(g.tag_note || '')}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${cm.cls}">${cm.text}</span>
                      <div class="lhb-seat-name">${esc(g.label)}</div>
                      ${g.buy_total > 0 ? `<div class="lhb-seat-stat mono up">买: ${fmtLhbAmt(g.buy_total)}</div>` : ''}
                      ${g.sell_total < 0 ? `<div class="lhb-seat-stat mono down">卖: ${fmtLhbAmt(g.sell_total)}</div>` : ''}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(g.stocks || [])
                      .map(
                        (s) => `
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${esc(s.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${esc(s.name)}</span>
                          ${s.is_3day ? `<span class="lhb-tag-3d">3日</span>` : ''}
                        </span>
                        <span class="lhb-amt mono ${s.amount >= 0 ? 'up' : 'down'}">(${fmtLhbAmt(s.amount)})</span>
                      </button>`
                      )
                      .join('')}
                  </div>
                </div>`;
            })
            .join('')}
        </div>`;
    }

    if (lhbMode === 'range') {
      if (state.lhbRangeLoading) {
        return `${radioHtml}${headerHtml}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>正在聚合近 ${state.lhbRangeDays} 日龙虎榜上榜频次...</p></div>`;
      }
      const rd = state.lhbRangeData;
      const rItems = Array.isArray(rd?.items) ? [...rd.items] : [];
      if (!rItems.length) {
        return `${radioHtml}${headerHtml}<div class="fp-empty-card">暂无区间龙虎榜数据</div>`;
      }
      rItems.sort((a, b) =>
        state.lhbRangeSort === 'net'
          ? b.net_total - a.net_total
          : (b.days_count - a.days_count) || (b.net_total - a.net_total)
      );
      return `
        ${radioHtml}
        ${headerHtml}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">近 ${esc(rd.days)} 日反复上榜抱团榜</div>
            <span class="panel-sub mono">${esc(rd.start_date)} ~ ${esc(rd.end_date)}</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>股票名称</th>
                  <th style="text-align:center">上榜天数</th>
                  <th style="text-align:right">区间净买</th>
                  <th style="text-align:right">买/卖(亿)</th>
                  <th style="text-align:right">最近涨幅</th>
                </tr>
              </thead>
              <tbody>
                ${rItems
                  .map(
                    (x) => `
                  <tr class="clickable" data-lhb-open="${esc(x.code)}" data-lhb-date="${esc(x.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${esc(x.name)}</strong>
                        ${x.has_3day ? `<span class="lhb-tag-3d">3日</span>` : ''}
                      </div>
                      <div class="mono dim" style="font-size:10px">${esc(x.code)} · 最近 ${esc(String(x.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${x.days_count >= 3 ? 'badge-up' : 'badge-warn'} mono">${esc(x.days_count)}天</span></td>
                    <td class="mono ${x.net_total >= 0 ? 'up' : 'down'}" style="text-align:right"><strong>${x.net_total >= 0 ? '+' : ''}${fmtLhbAmt(x.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(x.buy_total / 1e8).toFixed(2)}/${(x.sell_total / 1e8).toFixed(2)}</td>
                    <td class="mono ${x.latest_pct >= 0 ? 'up' : 'down'}" style="text-align:right">${x.latest_pct >= 0 ? '+' : ''}${x.latest_pct.toFixed(2)}%</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>`;
    }

    if (lhbMode === 'dept') {
      const depts = Array.isArray(lhb.dept_ranking) ? lhb.dept_ranking : [];
      return `
        ${radioHtml}
        ${headerHtml}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">活跃营业部排行</div>
            <span class="panel-sub mono">Top ${depts.length}（按总成交额）</span>
          </div>
          ${depts
            .map(
              (d) => `
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${d.tag ? `<span class="lhb-cat-badge ${catLabelMap[d.category]?.cls || 'lhb-cat-quant'}">${esc(d.tag)}</span>` : ''}
                  <strong style="font-size:12px">${esc(d.name.replace('证券股份有限公司', '').replace('有限责任公司', '').replace('证券营业部', ''))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">买 ${fmtLhbAmt(d.buy_total)}</span>
                  <span class="down">卖 ${fmtLhbAmt(d.sell_total)}</span>
                  <strong class="${d.net_total >= 0 ? 'up' : 'down'}">净 ${d.net_total >= 0 ? '+' : ''}${fmtLhbAmt(d.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(d.stocks || [])
                  .map(
                    (s) => `
                  <button type="button" class="stock-pill" data-lhb-open="${esc(s.code)}">
                    <span>${esc(s.name)}</span>
                    ${s.is_3day ? `<span class="lhb-tag-3d">3日</span>` : ''}
                    <span class="mono ${s.net_amt >= 0 ? 'up' : 'down'}" style="font-size:10px">${s.net_amt >= 0 ? '+' : ''}${fmtLhbAmt(s.net_amt)}</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>`;
    }

    // ── 「股票」全表（1:1 复刻截图：行业 + 席位标签 + 涨幅 / 净买入 / 换手 / 成交额 / 流通市值 / 总市值）──
    const sort = state.lhbStockSort || { col: 'net_amt', dir: 'desc' };
    const sortVal = (x, col) => Number(x[col]) || 0;
    const sorted = [...items].sort((a, b) =>
      sort.dir === 'asc' ? sortVal(a, sort.col) - sortVal(b, sort.col) : sortVal(b, sort.col) - sortVal(a, sort.col)
    );
    const arrow = (col) => (sort.col === col ? (sort.dir === 'asc' ? ' ▲' : ' ▼') : ' ↕');
    const colActive = (col) => (sort.col === col ? 'active' : '');
    const tdActive = (col) => (sort.col === col ? 'lhb-sort-col-active' : '');

    return `
      ${radioHtml}
      ${headerHtml}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>股票 / 行业 / 席位</th>
                <th class="lhb-sort-th ${colActive('change_pct')}" data-lhb-sort="change_pct" style="text-align:right">涨幅${arrow('change_pct')}</th>
                <th class="lhb-sort-th ${colActive('net_amt')}" data-lhb-sort="net_amt" style="text-align:right">净买入${arrow('net_amt')}</th>
                <th class="lhb-sort-th ${colActive('turnover_pct')}" data-lhb-sort="turnover_pct" style="text-align:right">换手${arrow('turnover_pct')}</th>
                <th class="lhb-sort-th ${colActive('accum_amount')}" data-lhb-sort="accum_amount" style="text-align:right">成交额${arrow('accum_amount')}</th>
                <th class="lhb-sort-th ${colActive('free_cap')}" data-lhb-sort="free_cap" style="text-align:right">流通市值${arrow('free_cap')}</th>
                <th class="lhb-sort-th ${colActive('total_cap')}" data-lhb-sort="total_cap" style="text-align:right">总市值${arrow('total_cap')}</th>
              </tr>
            </thead>
            <tbody>
              ${sorted
                .map((x) => {
                  const netStr = `${x.net_amt >= 0 ? '+' : ''}${fmtLhbAmt(x.net_amt)}`;
                  const amtStr = x.accum_amount > 0 ? fmtLhbAmt(x.accum_amount) : '--';
                  const freeStr = x.free_cap > 0 ? fmtLhbAmt(x.free_cap) : '--';
                  const totalStr = x.total_cap > 0 ? fmtLhbAmt(x.total_cap) : '--';
                  return `
                    <tr class="clickable" data-lhb-open="${esc(x.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${esc(x.name)}</strong>
                          ${x.is_3day ? `<span class="lhb-tag-3d">3日</span>` : ''}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${esc(x.code)}</span>
                          ${x.industry ? `<span style="color:var(--accent)">${esc(x.industry)}</span>` : ''}
                        </div>
                        ${
                          (x.seat_tags || []).length
                            ? `<div class="lhb-seat-row-tags">
                                ${x.seat_tags
                                  .map((t) => `<span class="lhb-cat-badge ${catLabelMap[t.category]?.cls || 'lhb-cat-quant'}">${esc(t.label)}</span>`)
                                  .join('')}
                              </div>`
                            : ''
                        }
                      </td>
                      <td class="mono ${tdActive('change_pct')} ${x.change_pct >= 0 ? 'up' : 'down'}" style="text-align:right"><strong>${x.change_pct >= 0 ? '+' : ''}${x.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${tdActive('net_amt')} ${x.net_amt >= 0 ? 'up' : 'down'}" style="text-align:right"><strong>${netStr}</strong></td>
                      <td class="mono ${tdActive('turnover_pct')} muted" style="text-align:right">${x.turnover_pct > 0 ? `${x.turnover_pct.toFixed(1)}%` : '--'}</td>
                      <td class="mono ${tdActive('accum_amount')}" style="text-align:right">${amtStr}</td>
                      <td class="mono ${tdActive('free_cap')} muted" style="text-align:right">${freeStr}</td>
                      <td class="mono ${tdActive('total_cap')} muted" style="text-align:right">${totalStr}</td>
                    </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  const themes = Array.isArray(fp.theme_summary) ? fp.theme_summary.slice(0, 6) : [];
  const stocks = Array.isArray(fp.ladder_stocks) ? fp.ladder_stocks : [];
  const activeFilter = state.fupanThemeFilter;

  const themeGridHtml = themes.length
    ? `
      <div class="fp-theme-grid">
        ${themes
          .map((t, idx) => {
            const isSel = activeFilter === t.name;
            const amt = Number(t.amount_yi) || 0;
            const amtLabel = amt > 0 ? `成交额${Math.floor(amt)}亿` : '点击筛选高亮';
            return `
              <button type="button" class="fp-theme-card ${isSel ? 'active' : ''}" data-fp-theme="${esc(t.name)}">
                <div class="fp-theme-name tc-${idx % 6}">${esc(t.name)}(${esc(t.count)})</div>
                <div class="fp-theme-amt mono">${amtLabel}</div>
              </button>`;
          })
          .join('')}
      </div>
      ${
        activeFilter
          ? `<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">已筛选高亮题材：<strong class="up">${esc(activeFilter)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">清除筛选</button>
             </div>`
          : ''
      }`
    : '';

  // 按连板高度分组，并按封板时间升序排列（一字优先）
  const groups = new Map();
  stocks.forEach((s) => {
    const h = Math.max(1, Number(s.height) || 1);
    if (!groups.has(h)) groups.set(h, []);
    groups.get(h).push(s);
  });
  const heights = [...groups.keys()].sort((a, b) => b - a);
  heights.forEach((h) => {
    groups.get(h).sort((a, b) => {
      if (a.is_one_word !== b.is_one_word) return a.is_one_word ? -1 : 1;
      return (Number(a.time_sec) || 0) - (Number(b.time_sec) || 0);
    });
  });

  const reasonAmountMap = new Map();
  (fp.plate_reasons || []).forEach((g) => {
    (g.stocks || []).forEach((rs) => {
      if (rs.code && rs.amount_yi && rs.amount_yi !== '--') {
        reasonAmountMap.set(rs.code, rs.amount_yi);
      }
    });
  });

  const matrixHtml = heights.length
    ? `
      <div class="fp-matrix">
        ${heights
          .map((h) => {
            const label = h === 1 ? '首板' : `${h}板`;
            const list = groups.get(h);
            return `
              <div class="fp-row">
                <div class="fp-row-label mono">${label}</div>
                <div class="fp-row-cells">
                  ${list
                    .map((s) => {
                      const isSel = state.selectedFupanStock === s.code;
                      const matchTheme =
                        !activeFilter || s.theme_name === activeFilter || s.plate_name === activeFilter;
                      const colorCls = `tc-${Math.min(5, Math.max(0, Number(s.theme_idx ?? 5)))}`;
                      const amtText = s.amount_yi || reasonAmountMap.get(s.code) || '';
                      const isBigAmt = amtText.endsWith('亿') && parseFloat(amtText) >= 10;
                      return `
                        <button type="button" class="fp-cell ${isSel ? 'selected' : ''} ${matchTheme ? '' : 'dimmed'}" data-fp-stock="${esc(s.code)}">
                          ${amtText ? `<span class="fp-amt mono ${isBigAmt ? 'big' : ''}">${esc(amtText)}</span>` : ''}
                          <span class="fp-time mono ${s.is_one_word ? 'oneword' : ''}">${esc(s.time_label || '--:--')}</span>
                          <span class="fp-sname">${esc(s.name)}</span>
                          <span class="fp-splate ${colorCls}">${esc(s.plate_name || s.theme_name || '')}</span>
                        </button>`;
                    })
                    .join('')}
                </div>
              </div>`;
          })
          .join('')}
      </div>`
    : `<div class="fp-empty-card">暂无涨停天梯数据</div>`;

  const selected = stocks.find((s) => s.code === state.selectedFupanStock);
  const selectedDetail = selected ? findFupanReasonDetail(fp, selected.code, selected.name) : null;
  const focusList = Array.isArray(state.snapshot?.focus) ? state.snapshot.focus : [];
  const selectedInFocus = selected
    ? focusList.find(
        (f) => f.name === selected.name || f.code === selected.symbol || String(f.code || '').endsWith(selected.code)
      )
    : null;

  const fpCMode = state.fpStockChartMode || 'kline';
  const selectedAmt = selected ? selectedDetail?.amount_yi || selected.amount_yi || reasonAmountMap.get(selected.code) || '--' : '--';
  const drawerHtml = selected
    ? `
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${esc(selected.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${esc(selected.symbol || selected.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${esc(selectedDetail?.height_desc || (selected.height === 1 ? '首板' : `${selected.height}板`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${esc(selected.plate_name || selected.theme_name || '')}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="关闭详情">✕</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">成交额：${esc(selectedAmt)}</span>
          <span class="sub-fact-pill mono">封板：${esc(selected.time_label || '--:--')}</span>
          <span class="sub-fact-pill mono">实际流通：${esc(selectedDetail?.float_yi || selected.float_yi || '--')}</span>
          <span class="sub-fact-pill mono">封单：${esc(selectedDetail?.order_yi || selected.order_yi || '--')}</span>
          ${selectedDetail ? `<span class="sub-fact-pill">开板：${esc(selectedDetail.opened || '--')}</span>` : ''}
          ${selectedDetail?.turnover_pct ? `<span class="sub-fact-pill mono">换手：${selectedDetail.turnover_pct.toFixed(1)}%</span>` : ''}
        </div>
        <div class="fp-reason-body">${esc(selectedDetail?.reason_text || selected.limit_reason || '暂无详细涨停逻辑说明，可切换至「涨停原因」查看')}</div>
        <div style="margin-top:10px;padding:10px 10px 6px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border-subtle)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <button type="button" class="chip ${fpCMode === 'kline' ? 'active' : ''}" data-fp-cmode="kline">日K (65日)</button>
              <button type="button" class="chip ${fpCMode === 'tline1' ? 'active' : ''}" data-fp-cmode="tline1">当日分时</button>
              <button type="button" class="chip ${fpCMode === 'tline5' ? 'active' : ''}" data-fp-cmode="tline5">5日分时</button>
            </div>
            <span class="dim mono" id="fp-chart-hint" style="font-size:10.5px">${fpCMode === 'kline' ? '前复权 · MA5/10/20 · 量能VOL5/10 · 红「榜」可点' : fpCMode === 'tline1' ? '腾讯分钟 + 均价线' : '财联社 5 日分时'}</span>
          </div>
          <div id="chart-fp-stock-kline" style="width:100%;height:280px"></div>
        </div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ 加入观察池</button>
          <button type="button" class="btn btn-sm" id="fp-open-lhb-modal">龙虎榜席位</button>
          <button type="button" class="btn btn-sm" id="fp-open-kline">${selectedInFocus ? '去完整推演 →' : '预填观察池 →'}</button>
        </div>
      </div>`
    : '';

  const heightChartHtml =
    Array.isArray(state.snapshot?.history) && state.snapshot.history.length
      ? `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">近 30 日最高连板高度折线图</div>
          <span class="panel-sub">折线=历史最高板口径 · 柱状=涨停家数（极值已截顶）· 点击日期回溯</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`
      : '';

  const promoteHtml = !state.activeHistoryDate ? renderLimitPromoteBarHTML(fp.cls, fp.date) : '';
  return `${radioHtml}${promoteHtml}${themeGridHtml}${matrixHtml}${drawerHtml}${heightChartHtml}`;
}

const WATCH_TYPE_META = {
  midday: { label: '午评', cls: 'badge-up', key: true },
  close: { label: '收评', cls: 'badge-up', key: true },
  comment: { label: '快评', cls: 'badge-accent', key: true },
  turnover: { label: '量能', cls: 'badge-warn', key: false },
  fund: { label: '主力监控', cls: 'badge-warn', key: false },
  limit: { label: '涨停追踪', cls: 'badge-up', key: false },
};

function buildClsFeedItems(fp) {
  const clsRolls = Array.isArray(fp.cls?.telegraph) ? fp.cls.telegraph : [];
  const watchRolls = Array.isArray(fp.cls?.watch_telegraph) ? fp.cls.watch_telegraph : [];
  const kplEvents = Array.isArray(fp.panmian_highlights) ? fp.panmian_highlights : [];
  const clsMap = new Map();

  [...watchRolls, ...clsRolls].forEach((r) => {
    const key = String(r.id || `${r.time_sec}|${r.title}`);
    const existing = clsMap.get(key);
    if (!existing) {
      clsMap.set(key, { ...r });
    } else {
      existing.is_red = existing.is_red || r.is_red;
      existing.is_watch = existing.is_watch || r.is_watch;
      if (!existing.watch_type && r.watch_type) existing.watch_type = r.watch_type;
      if ((r.brief || '').length > (existing.brief || '').length) existing.brief = r.brief;
      if (Array.isArray(r.images) && r.images.length) {
        existing.images = [...new Set([...(existing.images || []), ...r.images])].slice(0, 4);
      }
    }
  });

  const feed = [];

  clsMap.forEach((r) => {
    const wtMeta = WATCH_TYPE_META[r.watch_type] || null;
    const isWatch = Boolean(r.is_watch || (Array.isArray(r.categories) && r.categories.includes('watch')) || wtMeta);
    const badge = wtMeta ? wtMeta.label : r.is_red ? '加红快讯' : isWatch ? '看盘' : '财联社';
    const badgeCls = wtMeta ? wtMeta.cls : r.is_red ? 'badge-up' : isWatch ? 'badge-accent' : 'badge-neutral';
    feed.push({
      id: r.id || '',
      origin: 'cls',
      is_red: Boolean(r.is_red),
      is_watch: isWatch,
      watch_type: r.watch_type || '',
      is_key_recap: Boolean(wtMeta?.key),
      time_sec: Number(r.time_sec) || 0,
      date_label: r.date_label || '',
      time_label: r.time_label || fmtTime(r.time_sec),
      badge,
      badge_cls: badgeCls,
      title: r.title || '',
      body: r.brief || '',
      images: Array.isArray(r.images) ? r.images : [],
      plates: (r.plates || []).map((p) => p.name).filter(Boolean),
      stocks: (r.stocks || []).map((s) => ({ name: s.name, code: s.symbol || s.code })),
    });
  });

  kplEvents.forEach((ev) => {
    const stocks = (Array.isArray(ev.stocks) ? ev.stocks : [])
      .slice(0, 6)
      .map((st) => ({
        name: Array.isArray(st) ? st[1] : st?.name || st?.Name || '',
        code: Array.isArray(st) ? st[0] : st?.code || st?.Code || '',
      }))
      .filter((x) => x.name);
    feed.push({
      origin: 'kpl',
      is_red: Number(ev.tag_type) === 2,
      is_watch: false,
      watch_type: '',
      is_key_recap: false,
      time_sec: Number(ev.time_sec) || 0,
      date_label: '',
      time_label: ev.time_label || fmtTime(ev.time_sec),
      badge: ev.tag_name || '盘面异动',
      badge_cls: Number(ev.tag_type) === 2 ? 'badge-warn' : 'badge-neutral',
      title: ev.plate_name || '',
      body: ev.detail || '',
      images: [],
      plates: ev.plate_name ? [ev.plate_name] : [],
      stocks,
    });
  });

  feed.sort((a, b) => (b.time_sec || 0) - (a.time_sec || 0));
  return feed;
}

function renderThumbsHTML(images, title = '') {
  const arr = Array.isArray(images) ? images.filter(Boolean) : [];
  if (!arr.length) return '';
  return `<div class="tg-thumb-row">${arr
    .slice(0, 4)
    .map(
      (url, i) => `
      <button type="button" class="tg-thumb-btn" data-zoom-img="${esc(url)}" data-zoom-title="${esc(title || '看盘配图')}" title="点击查看高清原图">
        <img src="${esc(url)}" alt="${esc(title || '看盘配图')}" loading="lazy" referrerpolicy="no-referrer" />
        <span class="tg-thumb-badge">图${arr.length > 1 ? i + 1 : ''}</span>
      </button>`
    )
    .join('')}</div>`;
}

function isInWatchlist(code, name) {
  const list = state.watchlist || [];
  if (!list.length) return false;
  const cleanCode = String(code || '').replace(/\D/g, '').slice(-6);
  const cleanName = String(name || '').trim();
  return list.some((w) => {
    const wc = String(w.code || '').replace(/\D/g, '').slice(-6);
    const wn = String(w.name || '').trim();
    return (cleanCode && wc && cleanCode === wc) || (cleanName && wn && cleanName === wn);
  });
}

function matchWatchlistForFeed(title, body, stocks) {
  const list = state.watchlist || [];
  if (!list.length) return [];
  const txt = `${title || ''} ${body || ''}`;
  const stockCodes = new Set((stocks || []).map((s) => String(s.code || '').replace(/\D/g, '').slice(-6)).filter(Boolean));
  const stockNames = new Set((stocks || []).map((s) => String(s.name || '').trim()).filter(Boolean));
  const hits = [];
  for (const w of list) {
    const wc = String(w.code || '').replace(/\D/g, '').slice(-6);
    const wn = String(w.name || '').trim();
    if ((wc && stockCodes.has(wc)) || (wn && (stockNames.has(wn) || (wn.length >= 2 && txt.includes(wn))))) {
      hits.push(wn || wc);
    }
  }
  return [...new Set(hits)].slice(0, 3);
}

function filterClsFeedItems(fp) {
  const filter = state.clsFeedFilter || 'all';
  const q = String(state.clsFeedQuery || '').trim().toLowerCase();
  const all = buildClsFeedItems(fp).map((item) => ({
    ...item,
    wl_hits: matchWatchlistForFeed(item.title, item.body, item.stocks),
  }));
  const filtered = all.filter((item) => {
    if (filter === 'watchlist' && !item.wl_hits.length) return false;
    if (filter === 'watch' && !item.is_watch) return false;
    if (filter === 'red' && !item.is_red) return false;
    if (filter === 'cls' && item.origin !== 'cls') return false;
    if (filter === 'kpl' && item.origin !== 'kpl') return false;
    if (q) {
      const hay = [
        item.title,
        item.body,
        ...item.plates,
        ...item.stocks.map((s) => `${s.name} ${s.code}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return { total: all.length, wlTotal: all.filter((x) => x.wl_hits.length).length, filtered };
}

function formatClsFeedCountText(total, count) {
  return count < total ? `${count} / ${total} 条` : `${total} 条`;
}

function renderClsFeedListHTML(fp, preFiltered = null) {
  const filtered = preFiltered || filterClsFeedItems(fp).filtered;

  if (!filtered.length) {
    return `<div class="fp-empty-card" style="margin:8px 0">未匹配到相关电报或盘面异动（可清空关键词或切换筛选）</div>`;
  }

  return filtered
    .slice(0, 100)
    .map(
      (ev) => {
        const wlHits = Array.isArray(ev.wl_hits) ? ev.wl_hits : matchWatchlistForFeed(ev.title, ev.body, ev.stocks);
        const itemCls = wlHits.length
          ? 'tg-wl-item'
          : ev.is_red && ev.origin === 'cls'
            ? 'cls-red-item'
            : ev.is_watch && ev.origin === 'cls'
              ? 'cls-watch-item'
              : '';
        return `
    <div class="list-item ${itemCls}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${esc(ev.time_label || '--:--')}</span>
          ${wlHits.length ? `<span class="badge badge-warn" style="font-size:10px">★ 自选:${esc(wlHits.join('/'))}</span>` : ''}
          <span class="badge ${ev.badge_cls}">${esc(ev.badge)}</span>
          ${ev.is_watch && ev.is_red && ev.watch_type ? `<span class="badge badge-up" style="font-size:9.5px">加红</span>` : ''}
          ${ev.title ? `<strong style="font-size:12.5px;${(ev.is_red || ev.is_key_recap) && ev.origin === 'cls' ? 'color:var(--up)' : ''}">${esc(ev.title)}</strong>` : ''}
        </div>
        ${ev.plates.length && ev.origin === 'cls' ? `<div style="display:flex;gap:4px;flex-wrap:wrap">${ev.plates.slice(0, 2).map((pn) => `<span class="badge badge-neutral" style="font-size:10px">${esc(pn)}</span>`).join('')}</div>` : ''}
      </div>
      ${ev.body && ev.body !== ev.title ? `<div class="item-desc" style="margin-top:4px">${esc(ev.body)}</div>` : ''}
      ${renderThumbsHTML(ev.images, ev.title)}
      ${
        ev.stocks.length
          ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${ev.stocks
                .slice(0, 6)
                .map(
                  (s) =>
                    `<button type="button" class="stock-pill" data-jump-name="${esc(s.name)}" data-jump-code="${esc(s.code)}">${esc(s.name)}</button>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>`;
      }
    )
    .join('');
}

function renderFupanHighlightsHTML(fp) {
  const mode = state.fupanHighlightMode;
  const pools = fp.pools || {};
  const poolTabCount = (pools.zb_count || 0) + (pools.dt_count || 0);
  const feedCount = (fp.cls?.telegraph?.length || 0) + (fp.panmian_highlights?.length || 0);
  const radioHtml = `
    <div class="fp-radios">
      <button type="button" class="fp-radio ${mode === 'pools' ? 'active' : ''}" data-fp-hmode="pools">
        <span>${mode === 'pools' ? '●' : '○'}</span> 炸板/跌停${poolTabCount > 0 ? `<span class="mono muted" style="font-size:10px;margin-left:3px">${poolTabCount}</span>` : ''}
      </button>
      <button type="button" class="fp-radio ${mode === 'drawdown' ? 'active' : ''}" data-fp-hmode="drawdown">
        <span>${mode === 'drawdown' ? '●' : '○'}</span> 大幅回撤
      </button>
    </div>`;

  if (mode === 'feed') {
    const filter = state.clsFeedFilter || 'all';
    const { total, filtered } = filterClsFeedItems(fp);
    return `
      ${radioHtml}
      ${renderUsQuotesStripHTML(fp.cls?.us_quotes, true)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">财联社电报 × 开盘啦异动 融合直播流</div>
            <span class="badge badge-up">加红催化 + 个股反查</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${formatClsFeedCountText(total, filtered.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[
              ['all', '全部'],
              ['red', '仅加红'],
              ['cls', '财联社快讯'],
              ['kpl', '盘面异动'],
            ]
              .map(
                ([k, label]) =>
                  `<button type="button" class="chip ${filter === k ? 'active' : ''}" data-cls-ffilter="${k}">${label}</button>`
              )
              .join('')}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${esc(state.clsFeedQuery || '')}" placeholder="搜个股/板块/关键词反查催化..." />
        </div>
        <div id="cls-feed-list">${renderClsFeedListHTML(fp, filtered)}</div>
      </div>`;
  }

  if (mode === 'pools') {
    const pMode = state.fupanPoolMode === 'dt' ? 'dt' : 'zb';
    const zbList = Array.isArray(pools.zb) ? pools.zb : [];
    const dtList = Array.isArray(pools.dt) ? pools.dt : [];
    const zbCount = Number(pools.zb_count ?? zbList.length) || 0;
    const dtCount = Number(pools.dt_count ?? dtList.length) || 0;

    if (!pools.available && !zbList.length && !dtList.length) {
      return `
        ${radioHtml}
        <div class="fp-empty-card">
          <strong>炸板/跌停池 · 暂无数据</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            当前日期暂未返回东财炸板或跌停池数据，可点击右上角 ↻ 刷新重试。
          </p>
        </div>`;
    }

    const chipBar = `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${pMode === 'zb' ? '今日炸板池（触板未封）' : '今日跌停池（按封单降序）'}</div>
            <span class="badge ${pMode === 'zb' ? 'badge-warn' : 'badge-down'}">东财直连 ${esc(pools.date || fp.date || '')}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${pMode === 'zb' ? 'active' : ''}" data-fp-pool="zb">炸板池 (${zbCount})</button>
            <button type="button" class="chip ${pMode === 'dt' ? 'active' : ''}" data-fp-pool="dt">跌停池 (${dtCount})</button>
          </div>
        </div>
        ${
          pMode === 'zb'
            ? zbList.length
              ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>股票 / 行业</th>
                  <th style="text-align:right">现价 / 涨幅</th>
                  <th style="text-align:center">首封时间</th>
                  <th style="text-align:center">炸板 / 基因</th>
                  <th style="text-align:right">成交 / 换手</th>
                </tr>
              </thead>
              <tbody>
                ${zbList
                  .map(
                    (x) => `
                  <tr class="clickable" data-jump-name="${esc(x.name)}" data-jump-code="${esc(x.symbol || x.code)}">
                    <td>
                      <strong>${esc(x.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${esc(x.code)}</span>
                        ${x.plate ? ` · <span style="color:var(--accent)">${esc(x.plate)}</span>` : ''}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(x.price || 0).toFixed(2)}</div>
                      <div class="${x.change_pct >= 0 ? 'up' : 'down'}" style="font-weight:700">${x.change_pct >= 0 ? '+' : ''}${Number(x.change_pct || 0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${esc(x.first_time || '--:--')}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${esc(x.open_count || 0)}次</span>
                      ${x.zt_stat ? `<div class="dim mono" style="margin-top:2px;font-size:10px">${esc(x.zt_stat)}</div>` : ''}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(x.amount_yi || 0).toFixed(2)}亿</div>
                      <div class="dim">${Number(x.turnover_pct || 0).toFixed(1)}%</div>
                    </td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
              : `<div class="fp-empty-card">当日暂无炸板个股</div>`
            : dtList.length
              ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>股票 / 行业</th>
                  <th style="text-align:right">现价 / 跌幅</th>
                  <th style="text-align:center">末封 / 连跌</th>
                  <th style="text-align:right">封单(万)</th>
                  <th style="text-align:center">开板</th>
                  <th style="text-align:right">成交 / 换手</th>
                </tr>
              </thead>
              <tbody>
                ${dtList
                  .map(
                    (x) => `
                  <tr class="clickable" data-jump-name="${esc(x.name)}" data-jump-code="${esc(x.symbol || x.code)}">
                    <td>
                      <strong>${esc(x.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${esc(x.code)}</span>
                        ${x.plate ? ` · <span style="color:var(--accent)">${esc(x.plate)}</span>` : ''}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(x.price || 0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(x.change_pct || 0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${esc(x.last_time || '--:--')}</div>
                      <div class="down" style="font-size:10px">${Number(x.days || 1) > 1 ? `连跌${x.days}天` : '首板跌停'}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(x.fund_wan || 0).toLocaleString('zh-CN')}</strong></td>
                    <td class="mono muted" style="text-align:center">${esc(x.open_count || 0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(x.amount_yi || 0).toFixed(2)}亿</div>
                      <div class="dim">${Number(x.turnover_pct || 0).toFixed(1)}%</div>
                    </td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
              : `<div class="fp-empty-card">当日暂无跌停个股</div>`
        }
      </div>`;

    return `${radioHtml}${chipBar}`;
  }

  if (mode === 'drawdown') {
    const dd = fp.drawdown || {};
    const rawItems = Array.isArray(dd.items) ? [...dd.items] : [];
    const sortBy = state.fupanDrawdownSort || 'dd';
    const items = rawItems.sort((a, b) =>
      sortBy === 'pct' ? a.change_pct - b.change_pct : a.max_drawdown_pct - b.max_drawdown_pct
    );

    if (!dd.available || !items.length) {
      return `
        ${radioHtml}
        <div class="fp-empty-card">
          <strong>大幅回撤 · 暂无当日实算数据</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            历史回放模式暂不回算盘中最高价回撤；回到最新交易日并点击右上角 ↻ 即可实时计算昨日涨停 + 今日炸板股的最大回撤。
          </p>
        </div>`;
    }

    return `
      ${radioHtml}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${items.length}个)</strong> 统计口径：昨日涨停(${esc(dd.prev_date || '')}) + 今日炸板股（共 ${esc(dd.pool_count || items.length)} 只），按 <strong>(收盘价 / 当日最高价 - 1)</strong> 实时计算（与开盘啦公式一致）。
      </div>
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">大幅回撤榜</div>
            <span class="badge badge-warn">东财+腾讯实算</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${sortBy === 'dd' ? 'active' : ''}" data-fp-ddsort="dd">按最大回撤</button>
            <button type="button" class="chip ${sortBy === 'pct' ? 'active' : ''}" data-fp-ddsort="pct">按当日涨幅</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>股票名称</th>
                <th style="text-align:right">涨幅</th>
                <th style="text-align:right">最大回撤</th>
                <th>行业/来源</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (x) => `
                <tr class="clickable" data-jump-name="${esc(x.name)}" data-jump-code="${esc(x.symbol || x.code)}">
                  <td><strong>${esc(x.name)}</strong><div class="mono dim" style="font-size:10px">${esc(x.code)}</div></td>
                  <td class="mono ${x.change_pct >= 0 ? 'up' : 'down'}" style="text-align:right"><strong>${x.change_pct >= 0 ? '+' : ''}${x.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${x.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${esc(x.plate || '--')}</span>
                    <div class="dim">${esc(x.source_tag || '')}</div>
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  const events = Array.isArray(fp.panmian_highlights) ? fp.panmian_highlights : [];
  if (!events.length) {
    return `${radioHtml}<div class="fp-empty-card">暂无盘面亮点时间线数据</div>`;
  }

  return `
    ${radioHtml}
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">盘面亮点时间线</div>
        <span class="panel-sub mono">${events.length} 条</span>
      </div>
      ${events
        .map(
          (ev) => `
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${esc(ev.time_label || fmtTime(ev.time_sec))}</span>
              <span class="badge ${ev.tag_type === 2 ? 'badge-up' : 'badge-neutral'}" style="margin-left:6px">${esc(ev.tag_name || '异动')}</span>
              ${ev.plate_name ? `<strong style="margin-left:6px;font-size:12px">${esc(ev.plate_name)}</strong>` : ''}
            </div>
          </div>
          <div class="item-desc">${esc(ev.detail || '')}</div>
          ${
            Array.isArray(ev.stocks) && ev.stocks.length
              ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${ev.stocks
                    .slice(0, 6)
                    .map((st) => {
                      const sName = Array.isArray(st) ? st[1] : st?.name || st?.Name || '';
                      const sCode = Array.isArray(st) ? st[0] : st?.code || st?.Code || '';
                      if (!sName) return '';
                      return `<button type="button" class="stock-pill" data-jump-name="${esc(sName)}" data-jump-code="${esc(sCode)}">${esc(sName)}</button>`;
                    })
                    .join('')}
                </div>`
              : ''
          }
        </div>`
        )
        .join('')}
    </div>`;
}

function renderFupanReasonsHTML(fp) {
  const ms = fp.market_stats || {};
  const bins = fp.dist_bins || {};
  const ztTotal = Number(bins.up_num) || Number(ms.zt_count) || 0;
  const dtTotal = Number(bins.down_num) || Number(ms.dt_count) || 0;
  const yPerf = Number(ms.yesterday_zt_perf || 0);
  const query = String(state.fupanReasonQuery || '').trim().toLowerCase();

  const rawGroups = Array.isArray(fp.plate_reasons) ? fp.plate_reasons : [];
  const filteredGroups = rawGroups
    .map((g) => {
      if (!query) return g;
      const gHit = String(g.plate_name || '').toLowerCase().includes(query);
      const matchedStocks = (g.stocks || []).filter(
        (s) =>
          gHit ||
          String(s.name || '').toLowerCase().includes(query) ||
          String(s.code || '').toLowerCase().includes(query) ||
          String(s.plate_tag || '').toLowerCase().includes(query) ||
          String(s.reason_text || '').toLowerCase().includes(query)
      );
      return { ...g, stocks: matchedStocks };
    })
    .filter((g) => (g.stocks || []).length > 0);

  return `
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="请输入板块/个股/涨停关键字（如 量子 / 恒宝 / 机器人）" value="${esc(state.fupanReasonQuery)}" />
      ${state.fupanReasonQuery ? `<button type="button" class="btn btn-sm" id="fp-reason-clear">清空</button>` : ''}
    </div>

    <div class="fp-summary-grid">
      <div class="fp-summary-cell">
        <span class="muted">涨跌对比</span>
        <span class="mono"><strong class="up">${esc(ms.up_count ?? 0)}</strong> : <strong class="down">${esc(ms.down_count ?? 0)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">昨日涨停表现</span>
        <span class="mono ${yPerf >= 0 ? 'up' : 'down'}"><strong>${yPerf >= 0 ? '+' : ''}${yPerf.toFixed(2)}%</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">涨跌停(含ST/北交)</span>
        <span class="mono"><strong class="up">${esc(ztTotal)}</strong> : <strong class="down">${esc(dtTotal)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">破板率</span>
        <span class="mono up"><strong>${Number(ms.broken_ratio || 0).toFixed(2)}%</strong></span>
      </div>
    </div>

    <div id="fp-reasons-list">
      ${renderFupanReasonGroupsHTML(filteredGroups, rawGroups.length > 0, query)}
    </div>`;
}

function renderFupanReasonGroupsHTML(groups, hasRawData, query) {
  if (!hasRawData) {
    return `
      <div class="fp-empty-card">
        <strong>当前为快照/历史模式，未包含完整板块涨停原因明细</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">回到最新交易日并确保直连开盘啦复盘啦接口正常，即可查看 1./2. 完整涨停逻辑。</p>
      </div>`;
  }
  if (!groups.length) {
    return `<div class="fp-empty-card">未找到匹配「${esc(query)}」的涨停板块或逻辑</div>`;
  }
  return groups
    .map(
      (g) => `
      <div class="fp-reason-card">
        <div class="fp-plate-bar">
          <span>${esc(g.plate_name)} <span style="font-size:12px;font-weight:500;opacity:0.9">${esc(g.stocks.length)}家涨停</span></span>
          <span style="font-size:11px;font-weight:500;opacity:0.9">点击个股看K线</span>
        </div>
        <div class="fp-reason-scroll">
          <div class="fp-reason-colhdr">
            <span>股票名称</span>
            <span class="r-center">涨停时间</span>
            <span class="r-center">状态</span>
            <span class="r-right">实际流通</span>
            <span class="r-center">板块</span>
            <span class="r-center">开板</span>
            <span class="r-right">封单</span>
          </div>
          ${(g.stocks || [])
            .map(
              (s) => `
            <div class="fp-reason-item">
              <div class="fp-reason-head">
                <button type="button" class="fp-reason-stock-btn" data-jump-name="${esc(s.name)}" data-jump-code="${esc(s.symbol || s.code)}">
                  <strong>${esc(s.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${esc(s.code)}</span>
                </button>
                <span class="mono r-center">${esc(s.time_label || '--:--')}</span>
                <span class="r-center" style="color:var(--accent);font-weight:600;font-size:11px">${esc(s.height_desc || '首板')}</span>
                <span class="mono r-right">${esc(s.float_yi || '--')}</span>
                <span class="r-center" style="font-size:11px;color:var(--accent);line-height:1.25">${esc(s.plate_tag || g.plate_name || '--')}</span>
                <span class="r-center ${s.opened === '是' ? 'warn' : ''}">${esc(s.opened || '否')}</span>
                <span class="mono r-right">${esc(s.order_yi || '--')}</span>
              </div>
              <div class="fp-reason-body">${esc(s.reason_text || '暂无详细涨停逻辑')}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>`
    )
    .join('');
}

function bindReasonDynamicEvents(container) {
  container?.querySelectorAll('[data-jump-name]').forEach((btn) => {
    btn.addEventListener('click', () =>
      jumpToFocusByName(btn.getAttribute('data-jump-name'), btn.getAttribute('data-jump-code') || '')
    );
  });
}

// ---------- Tab 1: 盘中（6大指数 + 实时盘面 + 主线风向标 / 资金风口 / 实时异动） ----------
function renderIntraday() {
  const shell = document.getElementById('intraday-shell');
  const strategyEl = document.getElementById('tab-strategy');
  if (!shell) return;
  if (!state.snapshot && !state.fupanla) return;

  const fp = getActiveFupanla();
  const ms = fp.market_stats || {};
  const sub = state.intradaySub || 'sectors';
  const clsEm = fp.cls?.emotion || null;
  const clsCommentary = String(fp.cls?.commentary || '').trim();
  const useLiveCounts = Boolean(clsEm && (clsEm.up_count > 0 || clsEm.down_count > 0));
  const ztDisp = useLiveCounts ? clsEm.limit_up_count : (ms.zt_count ?? 0);
  const dtDisp = useLiveCounts ? clsEm.limit_down_count : (ms.dt_count ?? 0);
  const upDisp = useLiveCounts ? clsEm.up_count : (ms.up_count ?? 0);
  const downDisp = useLiveCounts ? clsEm.down_count : (ms.down_count ?? 0);
  const yPerf = Number(ms.yesterday_zt_perf || 0);

  const clsKpiHtml = clsEm
    ? `
        ${clsEm.turnover_str ? `<span class="dim">|</span><span>量能 <strong class="mono">${esc(clsEm.turnover_str)}</strong>${clsEm.turnover_change_str ? `<span class="mono ${String(clsEm.turnover_change_str).startsWith('-') ? 'down' : 'up'}" style="font-size:11px;margin-left:2px">(${esc(clsEm.turnover_change_str)})</span>` : ''}</span>` : ''}
        ${clsEm.preview_energy_str ? `<span class="dim">|</span><span>预测 <strong class="mono">${esc(clsEm.preview_energy_str)}</strong></span>` : ''}
        ${clsEm.up_ratio_str ? `<span class="dim">|</span><span>封板 <strong class="mono up">${esc(clsEm.up_ratio_str)}</strong></span>` : ''}
        ${clsEm.market_degree ? `<span class="dim">|</span><span>温度 <strong class="mono ${Number(clsEm.market_degree) >= 50 ? 'up' : 'down'}">${esc(clsEm.market_degree)}</strong></span>` : ''}`
    : '';
  const clsArtId = String(fp.cls?.commentary_article_id || '').trim();
  const clsCommType = String(fp.cls?.commentary_type || '盘评').trim();
  const commentaryHtml = clsCommentary
    ? `
    <div class="cls-commentary-bar">
      <span class="badge badge-up" style="flex-shrink:0">财联社${esc(clsCommType)}</span>
      <span class="cls-c-txt">${esc(clsCommentary)}</span>
      ${clsArtId ? `<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${esc(clsArtId)}" data-cls-art-title="${esc(clsCommentary)}">全文 →</button>` : ''}
    </div>`
    : '';

  const bodyHtml =
    sub === 'cls'
      ? renderClsFundAndMainlineHTML(fp)
      : sub === 'abnormal'
        ? ''
        : renderSectorRadarHTML();

  shell.innerHTML = `
    ${renderClsIndexStripHTML(fp.cls?.indices)}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${useLiveCounts ? 'badge-up' : 'badge-neutral'}" style="font-size:10px;padding:1px 5px">${useLiveCounts ? '实时盘中' : '盘面快照'}</span>
        <span>涨停<b class="up mono">${esc(ztDisp)}</b></span>
        <span class="dim">/</span>
        <span>跌停<b class="down mono">${esc(dtDisp)}</b></span>
        <span class="dim">|</span>
        <span>涨跌 <strong class="up mono">${esc(upDisp)}</strong>:<strong class="down mono">${esc(downDisp)}</strong></span>
        ${useLiveCounts && clsEm.yesterday_perf_str
          ? `<span class="dim">|</span><span>昨板 <strong class="mono ${String(clsEm.yesterday_perf_str).startsWith('-') ? 'down' : 'up'}">${esc(clsEm.yesterday_perf_str)}</strong></span>`
          : `<span class="dim">|</span><span>昨板 <strong class="mono ${yPerf >= 0 ? 'up' : 'down'}">${yPerf >= 0 ? '+' : ''}${yPerf.toFixed(2)}%</strong></span>`}
        ${clsKpiHtml}
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="intraday-refresh-btn" title="刷新实时盘面与板块主线">↻ 刷新实时</button>
      </div>
    </div>

    ${commentaryHtml}
    ${buildAbnormalAlertStripHTML(fp.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="盘中子视图">
      <button type="button" class="fp-subtab ${sub === 'sectors' ? 'active' : ''}" data-id-sub="sectors">主线风向标</button>
      <button type="button" class="fp-subtab ${sub === 'cls' ? 'active' : ''}" data-id-sub="cls">资金风口</button>
      <button type="button" class="fp-subtab ${sub === 'abnormal' ? 'active' : ''}" data-id-sub="abnormal">实时异动</button>
    </div>

    ${bodyHtml}
  `;

  if (strategyEl) {
    strategyEl.classList.toggle('hidden', sub !== 'abnormal');
  }

  document.getElementById('fp-goto-abnormal')?.addEventListener('click', () => {
    state.intradaySub = 'abnormal';
    renderIntraday();
    renderStrategy();
  });

  document.getElementById('intraday-refresh-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = '刷新中…';
    try {
      state.ztPlateStocksCache = {};
      await Promise.all([fetchFupanla(true), fetchSectorRadar(true)]);
      renderIntraday();
      showToast('已刷新最新盘中数据与板块主线');
    } catch {
      showToast('刷新失败，请稍后重试', 3000);
    } finally {
      btn.disabled = false;
      btn.textContent = '↻ 刷新实时';
    }
  });

  shell.querySelectorAll('[data-id-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-id-sub') || 'sectors';
      state.intradaySub = next;
      if (next === 'sectors' && !state.sectorRadar && !state.sectorRadarLoading) {
        fetchSectorRadar();
        return;
      }
      renderIntraday();
      if (next === 'abnormal') renderStrategy();
    });
  });

  document.getElementById('sec-refresh-btn')?.addEventListener('click', () => {
    state.ztPlateStocksCache = {};
    fetchSectorRadar(true);
  });

  shell.querySelectorAll('[data-sec-rmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sectorRankMode = btn.getAttribute('data-sec-rmode') || 'fused';
      renderIntraday();
    });
  });

  shell.querySelectorAll('[data-zt-pcode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-zt-pcode');
      if (code) fetchZtPlateStocks(code);
    });
  });

  shell.querySelectorAll('[data-cls-fdays]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.clsFundDays = btn.getAttribute('data-cls-fdays') === 'd5' ? 'd5' : 'd1';
      renderIntraday();
    });
  });

  shell.querySelectorAll('[data-plate-code]').forEach((node) => {
    node.addEventListener('click', () => {
      const code = node.getAttribute('data-plate-code') || '';
      const name = node.getAttribute('data-plate-name') || code;
      if (code) openPlateDrillModal(code, name);
    });
  });

  shell.querySelectorAll('[data-bw-code]').forEach((node) => {
    node.addEventListener('click', () => {
      const code = node.getAttribute('data-bw-code');
      if (code) openLhbStockModal(code, '', 'tline1');
    });
  });

  shell.querySelectorAll('[data-open-cls-art]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-cls-art');
      const title = btn.getAttribute('data-cls-art-title') || '财联社盘评全文';
      if (id) openClsArticleModal(id, title);
    });
  });

  bindReasonDynamicEvents(shell);

  if (state.tab === 'intraday' && sub === 'sectors' && state.sectorRadar?.available) {
    setTimeout(() => renderSectorScatterChart(), 30);
  }
}

// ---------- Tab 3: 电报（隔夜美股 + 每日午评/收评中枢 + 财联社看盘/加红电报 × 开盘啦异动） ----------
async function copyPlainText(text, okMsg = '已复制摘要') {
  const val = String(text || '').trim();
  if (!val) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(val);
    } else {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(okMsg);
  } catch {
    showToast('复制失败，请手动选中复制', 2600);
  }
}

function renderOcrResultHTML(res) {
  if (!res) return '';
  const isMirror = res.mode === 'data-mirror';
  const stocks = Array.isArray(res.stocks) ? res.stocks : [];
  const themes = Array.isArray(res.themes) ? res.themes : [];
  const cats = Array.isArray(res.catalysts) ? res.catalysts : [];
  return `
    <div class="cls-summary-card synthesized" style="margin-top:6px">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${isMirror ? '数据直连对照（免Key · 免费版）' : 'AI 识图结构化提取'}</span>
          <span class="badge badge-up" style="font-size:9.5px">${esc(res.image_type || '配图')}</span>
        </div>
        <button type="button" class="btn btn-sm" id="ocr-copy-btn">复制结果</button>
      </div>
      ${res.summary ? `<div style="font-size:12px;line-height:1.5">${esc(res.summary)}</div>` : ''}
      ${res.market_facts ? `<div class="cls-summary-limit">${esc(res.market_facts)}</div>` : ''}
      ${
        themes.length
          ? `<div style="display:flex;gap:5px;flex-wrap:wrap">
              ${themes.map((t) => `<span class="badge badge-accent" style="font-size:10px">${esc(t.name)}${t.count !== null ? ` · ${t.count}只` : ''}</span>`).join('')}
            </div>`
          : ''
      }
      ${
        stocks.length
          ? `<div class="table-wrap" style="max-height:220px;overflow:auto">
              <table class="data-table">
                <thead><tr><th>个股</th><th>板数</th><th>时间</th><th>原因</th></tr></thead>
                <tbody>
                  ${stocks
                    .map(
                      (s) => `
                    <tr>
                      <td><strong style="font-size:12px">${esc(s.name)}</strong>${s.is_leader ? ' <span class="badge badge-up" style="font-size:9px">前排</span>' : ''}</td>
                      <td class="mono up">${esc(s.board || '--')}</td>
                      <td class="mono dim">${esc(s.time || '--')}</td>
                      <td style="font-size:11.5px">${esc(s.reason || '--')}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }
      ${
        cats.length
          ? `<ul class="tg-fc-reasons">${cats.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`
          : ''
      }
      <div class="dim mono" style="font-size:10px">模型：${esc(res.model || 'gemini-2.5-flash')}${isMirror ? ' · 实时直连开盘啦与财联社，永久 $0' : ' · 结果已永久缓存'}</div>
    </div>`;
}

function buildOcrCopyText(res) {
  const prefix = res.mode === 'data-mirror' ? '免Key数据对照' : 'AI 识图';
  const lines = [`【${prefix} · ${res.image_type || '配图'}】${res.title || ''}`];
  if (res.summary) lines.push(res.summary);
  if (res.market_facts) lines.push(`关键数字：${res.market_facts}`);
  if (res.themes?.length) lines.push(`板块分布：${res.themes.map((t) => `${t.name}${t.count !== null ? `(${t.count})` : ''}`).join('、')}`);
  if (res.stocks?.length) {
    lines.push('个股明细：');
    res.stocks.slice(0, 35).forEach((s) => lines.push(`- ${s.name} | ${s.board || '--'} | ${s.time || '--'} | ${s.reason || '--'}`));
  }
  return lines.join('\n');
}

function openImageLightboxModal(url, title = '财联社看盘原图') {
  const cleanUrl = String(url || '').trim();
  if (!cleanUrl) return;
  const modal = document.getElementById('plate-drill-modal');
  const titleEl = document.getElementById('plate-modal-title');
  const subEl = document.getElementById('plate-modal-sub');
  const body = document.getElementById('plate-modal-body');
  if (!modal || !body) return;
  if (titleEl) titleEl.textContent = title || '看盘配图';
  if (subEl) {
    subEl.className = 'badge badge-accent';
    subEl.textContent = '高清原图（长图可上下滚动）';
  }
  body.innerHTML = `
    <div class="tg-lightbox-wrap" style="max-height:54vh">
      <img src="${esc(cleanUrl)}" alt="${esc(title)}" referrerpolicy="no-referrer" />
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <button type="button" class="btn btn-primary btn-sm" id="ocr-run-btn">提取结构化数据（免费）</button>
        <span class="dim" id="ocr-status-txt" style="font-size:11px">正在检查识图状态...</span>
      </div>
      <a href="${esc(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">新标签打开原图 ↗</a>
    </div>
    <div id="ocr-result-box"></div>`;
  modal.classList.remove('hidden');

  const statusEl = document.getElementById('ocr-status-txt');
  const runBtn = document.getElementById('ocr-run-btn');
  const resultBox = document.getElementById('ocr-result-box');
  let aiConfigured = false;

  const paintOcr = (ocrRes, cachedFlag) => {
    if (!resultBox) return;
    const isMirror = ocrRes.mode === 'data-mirror';
    resultBox.innerHTML = renderOcrResultHTML(ocrRes);
    if (statusEl) {
      statusEl.textContent = isMirror
        ? '已通过免Key数据源直连生成（永久 $0）'
        : cachedFlag
          ? '已命中云端识图缓存'
          : '识别完成并已永久缓存';
    }
    if (runBtn) runBtn.textContent = isMirror ? '刷新对照表' : '重新识别';
    if (!isMirror && state.tgArchive) {
      state.tgArchive.ocr_cache_map = {
        ...(state.tgArchive.ocr_cache_map || {}),
        [cleanUrl]: { analyzed_at: ocrRes.analyzed_at, image_type: ocrRes.image_type, stock_count: (ocrRes.stocks || []).length },
      };
    }
    document.getElementById('ocr-copy-btn')?.addEventListener('click', () => {
      copyPlainText(buildOcrCopyText(ocrRes), isMirror ? '已复制对照表' : '已复制识图结果');
    });
  };

  fetch(`/api/telegraph/ocr?url=${encodeURIComponent(cleanUrl)}`, { cache: 'no-cache' })
    .then((r) => r.json())
    .then((d) => {
      aiConfigured = Boolean(d?.configured);
      if (d?.cached && d.result) {
        paintOcr(d.result, true);
      } else if (d && !d.configured) {
        if (runBtn) runBtn.textContent = '提取结构化数据（免费）';
        if (statusEl) statusEl.textContent = '免Key免费直连就绪（配置 GEMINI_API_KEY 可升级 AI 直读原图）';
      } else {
        if (runBtn) runBtn.textContent = 'AI 识图提取';
        if (statusEl) statusEl.textContent = `就绪（${d?.model || 'gemini-2.5-flash'} · 每图仅调 1 次）`;
      }
    })
    .catch(() => {
      if (statusEl) statusEl.textContent = '点击按钮提取结构化涨停/主线对照表';
    });

  runBtn?.addEventListener('click', async () => {
    runBtn.disabled = true;
    if (statusEl) {
      statusEl.textContent = aiConfigured
        ? 'AI 正在识别图片文字与涨停梯队...'
        : '正在直连开盘啦与财联社提取结构化数据...';
    }
    try {
      const r = await fetch('/api/telegraph/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: cleanUrl, title, force: Boolean(resultBox?.innerHTML) }),
      });
      const d = await r.json();
      if (d?.ok && d.result) {
        paintOcr(d.result, Boolean(d.cached));
      } else if (d?.reason === 'NOT_CONFIGURED') {
        if (statusEl) statusEl.textContent = '云端尚未配置 GEMINI_API_KEY';
        if (resultBox) {
          resultBox.innerHTML = `<div class="fp-empty-card" style="margin-top:6px"><strong>待配置视觉模型密钥</strong><p class="dim" style="margin-top:4px">${esc(d.message || '请在 Cloud Run 环境变量中添加 GEMINI_API_KEY 后刷新重试。')}</p></div>`;
        }
      } else {
        throw new Error(d?.error || '提取失败');
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = `提取失败：${err?.message || '请稍后重试'}`;
    } finally {
      runBtn.disabled = false;
    }
  });
}

async function openDailyBriefingModal(mode = 'auto') {
  const modal = document.getElementById('plate-drill-modal');
  const titleEl = document.getElementById('plate-modal-title');
  const subEl = document.getElementById('plate-modal-sub');
  const body = document.getElementById('plate-modal-body');
  if (!modal || !body) return;
  if (titleEl) titleEl.textContent = '每日一页纸量化简报';
  if (subEl) {
    subEl.className = 'badge badge-accent';
    subEl.textContent = '汇总生成中...';
  }
  body.innerHTML = `<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>正在整合主快照、电报归档、美股与龙虎榜席位...</p></div>`;
  modal.classList.remove('hidden');

  try {
    const res = await fetch(`/api/briefing?mode=${encodeURIComponent(mode)}`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data?.ok) throw new Error(data?.error || '生成失败');

    if (titleEl) titleEl.textContent = data.title || '每日量化简报';
    if (subEl) {
      subEl.className = 'badge badge-up';
      subEl.textContent = `${data.mode_label || '简报'} · ${data.date || ''}`;
    }

    body.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <div style="display:flex;gap:5px">
          <button type="button" class="chip ${data.mode === 'pre' ? 'active' : ''}" id="bf-mode-pre">盘前早报</button>
          <button type="button" class="chip ${data.mode === 'post' ? 'active' : ''}" id="bf-mode-post">盘后复盘</button>
        </div>
        <span class="dim mono" style="font-size:11px">约 ${String(data.markdown || '').length} 字</span>
      </div>
      <div class="cls-article-body" style="background:rgba(148,163,184,0.06);border:1px solid var(--border-subtle);border-radius:8px;padding:10px 12px">
        <pre style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:12.5px;line-height:1.6">${esc(data.markdown || '')}</pre>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <button type="button" class="btn btn-sm" id="bf-copy-btn">复制全文</button>
        <button type="button" class="btn btn-sm" id="bf-download-btn">下载 .md</button>
        <button type="button" class="btn btn-sm" id="bf-fill-note-btn">填入笔记草稿</button>
        <button type="button" class="btn btn-primary btn-sm" id="bf-save-note-btn">存入云端笔记</button>
      </div>`;

    document.getElementById('bf-mode-pre')?.addEventListener('click', () => openDailyBriefingModal('pre'));
    document.getElementById('bf-mode-post')?.addEventListener('click', () => openDailyBriefingModal('post'));
    document.getElementById('bf-copy-btn')?.addEventListener('click', () => {
      copyPlainText(data.markdown || '', '已复制简报全文');
    });
    document.getElementById('bf-download-btn')?.addEventListener('click', () => {
      triggerDownload(`量化简报_${data.date || 'today'}_${data.mode || 'post'}.md`, data.markdown || '', 'text/markdown;charset=utf-8');
    });
    document.getElementById('bf-fill-note-btn')?.addEventListener('click', () => {
      modal.classList.add('hidden');
      state.tab = 'account';
      state.accountSub = 'notes';
      switchTab('account');
      setTimeout(() => {
        const dEl = document.getElementById('note-date');
        const tEl = document.getElementById('note-title');
        const mEl = document.getElementById('note-mood');
        const mvEl = document.getElementById('note-mood-val');
        const cEl = document.getElementById('note-content');
        if (dEl && data.date) dEl.value = data.date;
        if (tEl) tEl.value = String(data.title || '').slice(0, 120);
        if (mEl) mEl.value = String(data.mood_score ?? 50);
        if (mvEl) mvEl.textContent = String(data.mood_score ?? 50);
        if (cEl) cEl.value = String(data.markdown || '').slice(0, 3000);
        showToast('已填入复盘笔记草稿，可修改后保存');
      }, 60);
    });
    document.getElementById('bf-save-note-btn')?.addEventListener('click', async () => {
      if (!(await ensureSignedIn())) return;
      const btn = document.getElementById('bf-save-note-btn');
      if (btn) btn.disabled = true;
      try {
        await addDailyNote({
          tradeDate: data.date || new Date().toISOString().slice(0, 10),
          discipline: 'followed',
          title: String(data.title || '每日量化简报').slice(0, 120),
          moodScore: Number(data.mood_score ?? 50),
          content: String(data.markdown || '').slice(0, 3000),
        });
        showToast('简报已存入云端复盘笔记');
      } catch {
        showToast('保存失败，请确认登录状态', 3200);
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  } catch (err) {
    if (subEl) {
      subEl.className = 'badge badge-neutral';
      subEl.textContent = '生成失败';
    }
    body.innerHTML = `<div class="fp-empty-card"><strong>简报生成失败</strong><p class="dim">${esc(err?.message || '请稍后重试')}</p></div>`;
  }
}

function bindImageZoomEvents(root) {
  if (!root) return;
  root.querySelectorAll('[data-zoom-img]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = btn.getAttribute('data-zoom-img');
      const title = btn.getAttribute('data-zoom-title') || '看盘配图';
      if (url) openImageLightboxModal(url, title);
    });
  });
}

function openWatchRecapModal(recap) {
  if (!recap) return;
  const modal = document.getElementById('plate-drill-modal');
  const titleEl = document.getElementById('plate-modal-title');
  const subEl = document.getElementById('plate-modal-sub');
  const body = document.getElementById('plate-modal-body');
  if (!modal || !body) return;
  const wtMeta = WATCH_TYPE_META[recap.watch_type] || { label: '看盘', cls: 'badge-accent' };
  if (titleEl) titleEl.textContent = recap.title || '看盘速评';
  if (subEl) {
    subEl.className = `badge ${wtMeta.cls}`;
    subEl.textContent = `${wtMeta.label} · ${recap.date_label || ''} ${recap.time_label || ''}`.trim();
  }
  body.innerHTML = `
    <div class="cls-article-body">
      <p>${esc(recap.brief || recap.title || '暂无正文')}</p>
      ${renderThumbsHTML(recap.images, recap.title)}
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button type="button" class="btn btn-sm" id="watch-recap-copy-btn">复制要点</button>
    </div>`;
  document.getElementById('watch-recap-copy-btn')?.addEventListener('click', () => {
    copyPlainText(`【${recap.time_label || ''} ${recap.title || ''}】\n${recap.brief || ''}`, '已复制看盘要点');
  });
  bindImageZoomEvents(body);
  modal.classList.remove('hidden');
}

async function openClsArticleModal(articleId, fallbackTitle = '财联社盘评全文') {
  const cleanId = String(articleId || '').trim();
  if (!cleanId) return;
  const modal = document.getElementById('plate-drill-modal');
  const titleEl = document.getElementById('plate-modal-title');
  const subEl = document.getElementById('plate-modal-sub');
  const body = document.getElementById('plate-modal-body');
  if (!modal || !body) return;

  if (titleEl) titleEl.textContent = fallbackTitle;
  if (subEl) {
    subEl.className = 'badge badge-accent';
    subEl.textContent = '财联社原文加载中...';
  }
  body.innerHTML = `<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>正在抓取财联社午报/收评全文...</p></div>`;
  modal.classList.remove('hidden');

  try {
    const res = await fetch(`/api/cls/article/${encodeURIComponent(cleanId)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.available || !Array.isArray(data.paragraphs) || !data.paragraphs.length) {
      throw new Error('原文暂不可用');
    }
    if (titleEl) titleEl.textContent = data.title || fallbackTitle;
    if (subEl) {
      subEl.className = 'badge badge-up';
      subEl.textContent = `${data.type || '盘评'} · ${data.date_label || ''} ${data.time_label || ''}`.trim();
    }
    const parasHtml = data.paragraphs
      .map((p) => {
        const isHeading = /^(一|二|三|四|五|六|七|八)、|【[^】]{2,18}】$/.test(p.trim());
        return `<p class="${isHeading ? 'cls-art-heading' : ''}">${esc(p)}</p>`;
      })
      .join('');
    body.innerHTML = `
      <div class="cls-article-body">${parasHtml}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
        <a href="${esc(data.source_url || `https://www.cls.cn/detail/${cleanId}`)}" target="_blank" rel="noopener noreferrer" class="dim" style="font-size:11.5px;text-decoration:underline">打开财联社原网页 ↗</a>
        <button type="button" class="btn btn-sm" id="cls-art-copy-btn">复制全文</button>
      </div>`;
    document.getElementById('cls-art-copy-btn')?.addEventListener('click', () => {
      copyPlainText(`${data.title || ''}\n\n${data.paragraphs.join('\n')}`, '已复制盘评全文');
    });
  } catch (err) {
    if (subEl) {
      subEl.className = 'badge badge-neutral';
      subEl.textContent = '抓取降级';
    }
    body.innerHTML = `
      <div class="fp-empty-card">
        <strong>暂时无法直接拉取该篇全文</strong>
        <p class="dim" style="margin:6px 0">${esc(err?.message || '网络波动')}</p>
        <a href="https://www.cls.cn/detail/${encodeURIComponent(cleanId)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">前往财联社查看原文 ↗</a>
      </div>`;
  }
}

function renderSessionSummaryCardHTML(card) {
  if (!card) return '';
  const statusCls = card.status === 'official' ? 'official' : card.status === 'synthesized' ? 'synthesized' : '';
  const badgeCls = card.status === 'official' ? 'badge-up' : card.status === 'synthesized' ? 'badge-accent' : 'badge-neutral';
  const bulletsHtml = (Array.isArray(card.bullets) ? card.bullets : [])
    .map((b) => `<li><strong>${esc(b.label)}：</strong>${esc(b.text)}</li>`)
    .join('');

  return `
    <div class="cls-summary-card ${statusCls}">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${esc(card.title)}</span>
          <span class="mono dim" style="font-weight:400;font-size:11px">${esc(card.time_label || '')}</span>
        </div>
        <span class="badge ${badgeCls}" style="font-size:10px">${esc(card.source_label || '')}</span>
      </div>
      <div class="cls-summary-headline">${esc(card.headline || '')}</div>
      ${card.summary ? `<div class="cls-summary-official">${esc(card.summary)}</div>` : ''}
      ${card.limit_note ? `<div class="cls-summary-limit">${esc(card.limit_note)}</div>` : ''}
      ${bulletsHtml ? `<ul class="cls-summary-bullets">${bulletsHtml}</ul>` : ''}
      <div class="cls-summary-foot">
        ${card.article_id ? `<button type="button" class="btn btn-sm" data-open-cls-art="${esc(card.article_id)}" data-cls-art-title="${esc(card.headline || card.title)}">阅读全文 →</button>` : ''}
        <button type="button" class="btn btn-sm" data-copy-summary="${esc(card.slot)}">复制摘要</button>
      </div>
    </div>`;
}

function renderSessionSummariesHTML(cls) {
  const ss = cls?.session_summaries;
  const official = ss?.official_commentary || (cls?.commentary ? { title: cls.commentary, article_id: cls.commentary_article_id || '', type: cls.commentary_type || '盘评' } : null);
  const recaps = Array.isArray(ss?.watch_recaps) ? ss.watch_recaps : [];

  const barHtml = official?.title
    ? `<div class="cls-commentary-bar" style="margin-bottom:0">
        <span class="badge badge-up" style="flex-shrink:0">财联社${esc(official.type || '盘评')}</span>
        <span class="cls-c-txt">${esc(official.title)}</span>
        ${official.article_id ? `<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${esc(official.article_id)}" data-cls-art-title="${esc(official.title)}">全文 →</button>` : ''}
      </div>`
    : '';

  const cardsHtml = ss?.midday_card || ss?.close_card
    ? `<div class="cls-summary-grid">
        ${renderSessionSummaryCardHTML(ss.midday_card)}
        ${renderSessionSummaryCardHTML(ss.close_card)}
      </div>`
    : '';

  const timelineHtml = recaps.length
    ? `<div class="cls-recap-timeline" aria-label="盘中看盘快评时间轴">
        ${recaps
          .map((r, idx) => {
            const wtMeta = WATCH_TYPE_META[r.watch_type] || { label: '看盘', cls: 'badge-accent', key: false };
            return `<button type="button" class="cls-recap-chip ${wtMeta.key ? 'is-key' : ''}" data-watch-recap-idx="${idx}" title="${esc(r.title)}">
              <div class="cls-recap-chip-top">
                <span class="mono dim">${esc(r.time_label || '--:--')}</span>
                <span class="badge ${wtMeta.cls}" style="font-size:9.5px;padding:1px 5px">${esc(wtMeta.label)}</span>
              </div>
              <div class="cls-recap-chip-txt">${esc(r.title)}</div>
            </button>`;
          })
          .join('')}
      </div>`
    : '';

  if (!barHtml && !cardsHtml && !timelineHtml) return '';
  return `<div class="cls-session-hub">${barHtml}${cardsHtml}${timelineHtml}</div>`;
}

async function fetchTelegraphArchive(forceBackfill = false) {
  if (state.tgArchiveLoading) return;
  state.tgArchiveLoading = true;
  try {
    if (forceBackfill) {
      const bfRes = await fetch('/api/telegraph/backfill', { method: 'POST' });
      if (bfRes.status === 429) {
        showToast('回溯冷却中，请 1 分钟后再试', 2600);
      } else if (!bfRes.ok) {
        throw new Error(`HTTP ${bfRes.status}`);
      }
    }
    const res = await fetch('/api/telegraph/archive?date=all&cat=all&limit=500');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.ok) {
      state.tgArchive = data;
    }
  } catch (err) {
    console.warn('加载七日电报归档失败:', err?.message || err);
    if (forceBackfill) showToast('回溯七日电报失败，请稍后重试', 3000);
  } finally {
    state.tgArchiveLoading = false;
    if (state.tab === 'news' && state.newsSub !== 'live') {
      renderNews();
    }
  }
}

function renderTgTrendChart() {
  const dom = document.getElementById('chart-tg-trend');
  if (!dom || typeof window.echarts === 'undefined') return;
  const series = state.tgArchive?.analysis?.trend_series || [];
  if (!series.length) return;

  if (state.charts.tgTrend) {
    try {
      state.charts.tgTrend.dispose();
    } catch {
      // ignore
    }
  }
  const chart = window.echarts.init(dom);
  state.charts.tgTrend = chart;

  const upColor = getCssVar('--up') || '#f43f5e';
  const downColor = getCssVar('--down') || '#10b981';
  const accentColor = getCssVar('--accent') || '#3b82f6';
  const mutedColor = getCssVar('--text-muted') || '#a1a1aa';
  const borderColor = getCssVar('--border') || 'rgba(148,163,184,0.22)';

  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: getCssVar('--surface') || '#18181b',
      borderColor,
      textStyle: { color: getCssVar('--text') || '#f4f4f5', fontSize: 12 },
    },
    legend: {
      top: 0,
      textStyle: { color: mutedColor, fontSize: 11 },
      data: ['成交额(万亿)', '情绪评分', '晋级率(%)'],
    },
    grid: { left: 42, right: 44, top: 32, bottom: 26 },
    xAxis: {
      type: 'category',
      data: series.map((s) => s.short_date),
      axisLabel: { color: mutedColor, fontSize: 11 },
      axisLine: { lineStyle: { color: borderColor } },
    },
    yAxis: [
      {
        type: 'value',
        name: '万亿',
        nameTextStyle: { color: mutedColor, fontSize: 10 },
        axisLabel: { color: mutedColor, fontSize: 10 },
        splitLine: { lineStyle: { color: borderColor, type: 'dashed' } },
      },
      {
        type: 'value',
        min: 0,
        max: 100,
        name: '分/%',
        nameTextStyle: { color: mutedColor, fontSize: 10 },
        axisLabel: { color: mutedColor, fontSize: 10 },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '成交额(万亿)',
        type: 'bar',
        barMaxWidth: 28,
        data: series.map((s) => s.turnover_wan_yi),
        itemStyle: { color: 'rgba(148,163,184,0.38)', borderRadius: [4, 4, 0, 0] },
      },
      {
        name: '情绪评分',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbolSize: 7,
        data: series.map((s) => s.sentiment_score),
        lineStyle: { color: upColor, width: 2.2 },
        itemStyle: { color: upColor },
      },
      {
        name: '晋级率(%)',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbolSize: 6,
        data: series.map((s) => s.promote_rate),
        lineStyle: { color: accentColor, width: 2, type: 'dashed' },
        itemStyle: { color: downColor },
      },
    ],
  });
}

function renderNewsReviewHTML() {
  if (!state.tgArchive) {
    return `<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>正在汇总近 7 日看盘点评、核心抱团股与明日板块预判...</p></div>`;
  }
  const an = state.tgArchive.analysis || {};
  const meta = state.tgArchive.meta || {};
  const ij = an.independent_judgment || {};
  const fc = an.tomorrow_forecast || {};
  const trend = Array.isArray(an.trend_series) ? an.trend_series : [];
  const themes = Array.isArray(an.theme_heat) ? an.theme_heat : [];
  const coreAll = Array.isArray(an.core_stocks) ? an.core_stocks : [];
  const roleFilter = state.tgCoreRoleFilter || 'all';
  const coreFiltered = roleFilter === 'all' ? coreAll : coreAll.filter((s) => s.role === roleFilter);
  const tps = Array.isArray(an.turning_points) ? an.turning_points : [];
  const gallery = Array.isArray(an.image_gallery) ? an.image_gallery : [];
  const days = Array.isArray(an.daily_reviews) ? an.daily_reviews : [];
  const totalCached = Object.values(meta.day_counts || {}).reduce((s, x) => s + (x.total || 0), 0);

  const stanceCls = ij.stance_level === 'bearish' ? 'bearish' : ij.stance_level === 'bullish' ? 'bullish' : '';
  const roleMeta = {
    high_leader: { label: '高标领涨', cls: 'badge-up' },
    cluster_core: { label: '抱团核心', cls: 'badge-accent' },
    divergent: { label: '分歧承接', cls: 'badge-warn' },
    fade_warn: { label: '退潮警惕', cls: 'badge-down' },
    focus: { label: '核心关注', cls: 'badge-neutral' },
  };

  return `
    <div class="tg-stance-banner ${stanceCls}">
      <div style="display:flex;flex-direction:column;gap:3px;min-width:0;flex:1">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge ${ij.stance_level === 'bearish' ? 'badge-down' : ij.stance_level === 'bullish' ? 'badge-up' : 'badge-accent'}">量化独立研判</span>
          <strong style="font-size:13.5px">${esc(ij.stance_title || '震荡观察')}</strong>
        </div>
        <div class="dim" style="font-size:11.5px">
          最新周期：<strong class="mono">${esc(ij.latest_date || '--')}</strong> · ${esc(ij.latest_phase || '--')}（情绪分 <strong class="mono">${esc(ij.latest_score ?? '--')}</strong>）
          · 已缓存近7日 <strong class="mono">${totalCached}</strong> 条（${esc(meta.coverage || '')}）
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="btn btn-primary btn-sm" id="tg-briefing-btn">生成一页纸简报</button>
        <button type="button" class="btn btn-sm" id="tg-copy-review-btn">复制周度摘要</button>
        <button type="button" class="btn btn-sm" id="tg-backfill-btn" ${state.tgArchiveLoading ? 'disabled' : ''}>${state.tgArchiveLoading ? '回溯中...' : '↻ 补齐7日'}</button>
      </div>
    </div>

    <!-- 1. 明日板块预判（结合新闻 + 隔夜美股 + 资金 + 情绪周期） -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">明日板块观察与预判（美股 × 新闻 × 舆情 × 资金）</div>
          <span class="badge badge-warn">基于 ${esc(fc.base_date || '--')} 收盘与最新消息</span>
        </div>
        <span class="panel-sub">${esc(fc.disclaimer || '')}</span>
      </div>
      ${fc.sentiment_guard ? `<div class="cls-summary-limit" style="margin-bottom:8px"><strong>仓位守卫：</strong>${esc(fc.sentiment_guard)}</div>` : ''}
      ${
        Array.isArray(fc.us_summary) && fc.us_summary.length
          ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;font-size:11px">
              <span class="dim">美股映射锚点：</span>
              ${fc.us_summary
                .map(
                  (u) =>
                    `<span class="badge ${Number(u.chg_pct) >= 0 ? 'badge-up' : 'badge-down'}" style="font-size:10.5px">${esc(u.name)} ${esc(u.chg_str)}</span>`
                )
                .join('')}
            </div>`
          : ''
      }
      <div class="tg-forecast-grid">
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--up)">▲ 优先观察 / 催化博弈</div>
          ${
            fc.watch_long?.length
              ? fc.watch_long
                  .map(
                    (c) => `
                <div class="tg-fc-card ${c.bucket === 'bullish' ? 'bull' : 'cat'}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${esc(c.theme)}</strong>
                      <span class="badge ${c.bucket === 'bullish' ? 'badge-up' : 'badge-accent'}" style="font-size:10px">${esc(c.signal)}</span>
                      <span class="dim" style="font-size:10.5px">置信度:${esc(c.confidence)}</span>
                    </div>
                    <span class="mono up" style="font-size:11px;font-weight:700">得分 ${c.score >= 0 ? '+' : ''}${c.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(c.reasons || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
                  <div class="dim" style="font-size:11px"><strong>确认条件：</strong>${esc(c.trigger)}</div>
                  ${
                    c.stocks?.length
                      ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px">
                          ${c.stocks
                            .map((s) => `<button type="button" class="stock-pill" data-tg-stock-code="${esc(s.code)}" data-tg-stock-name="${esc(s.name)}">${esc(s.name)} <span class="dim">${esc(s.role_label)}</span></button>`)
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>`
                  )
                  .join('')
              : `<div class="fp-empty-card">当前消息与美股组合下暂未出现高置信度偏多方向</div>`
          }
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--down)">▼ 承压回避 / 退潮警惕</div>
          ${
            fc.watch_avoid?.length
              ? fc.watch_avoid
                  .map(
                    (c) => `
                <div class="tg-fc-card bear">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${esc(c.theme)}</strong>
                      <span class="badge badge-down" style="font-size:10px">${esc(c.signal)}</span>
                    </div>
                    <span class="mono down" style="font-size:11px;font-weight:700">${c.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(c.reasons || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
                  <div class="dim" style="font-size:11px">${esc(c.trigger)}</div>
                </div>`
                  )
                  .join('')
              : `<div class="fp-empty-card">暂无明显共振承压方向</div>`
          }
        </div>
      </div>
    </div>

    <!-- 1.5 预判回测与胜率追踪 -->
    ${(() => {
      const bt = an.forecast_backtest || {};
      const hasVerified = Number(bt.verified_days) > 0 && Number(bt.total_picks) > 0;
      return `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">明日预判 · 次日自动回测与胜率追踪</div>
            <span class="badge ${hasVerified ? 'badge-up' : 'badge-accent'}">${hasVerified ? `已验真 ${bt.verified_days} 个交易日` : '已存档基准 · 待次日收盘验真'}</span>
          </div>
          <span class="panel-sub">${bt.pending_date ? `待验真基准：${esc(bt.pending_date)}` : '每日收盘自动快照归档'}</span>
        </div>
        <div class="tg-bt-strip">
          <div class="tg-bt-kpi">
            <span class="lbl">综合命中率</span>
            <span class="val mono ${bt.hit_rate !== null && bt.hit_rate >= 55 ? 'up' : ''}">${bt.hit_rate !== null && bt.hit_rate !== undefined ? `${bt.hit_rate}%` : '待验真'}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">偏强组命中 / 均幅</span>
            <span class="val mono up">${hasVerified ? `${bt.long_hit}/${bt.long_total}${bt.long_avg_chg !== null ? ` · ${bt.long_avg_chg >= 0 ? '+' : ''}${bt.long_avg_chg}%` : ''}` : '待验真'}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">回避组命中 / 均幅</span>
            <span class="val mono down">${hasVerified ? `${bt.avoid_hit}/${bt.avoid_total}${bt.avoid_avg_chg !== null ? ` · ${bt.avoid_avg_chg >= 0 ? '+' : ''}${bt.avoid_avg_chg}%` : ''}` : '待验真'}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">累计跟踪天数</span>
            <span class="val mono">${esc(bt.total_days || 0)} 天</span>
          </div>
        </div>
        ${
          !hasVerified
            ? `<div class="dim" style="font-size:11.5px;line-height:1.45">说明：已将 <strong class="mono">${esc(bt.pending_date || fc.base_date || '--')}</strong> 的预判结果持久化写入云端基准库，将在下个交易日收盘后自动对照真实板块涨跌幅与活跃度打分，绝不伪造历史回测胜率。</div>`
            : `<div style="display:flex;flex-direction:column;gap:5px">
                ${(bt.records || [])
                  .slice(0, 4)
                  .map(
                    (rec) => `
                  <div style="font-size:11.5px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px dashed var(--border-subtle);padding-bottom:4px">
                    <span><strong class="mono">${esc(rec.base_date)}</strong> → <strong class="mono">${esc(rec.verify_date || '待收盘')}</strong></span>
                    <span class="mono ${rec.status === 'verified' ? 'up' : 'dim'}">${rec.status === 'verified' ? `命中 ${rec.day_hit}/${rec.day_total}` : `已存档 ${rec.day_total} 个方向`}</span>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>`;
    })()}

    <!-- 2. 财联社原文 vs 量化独立判断对照 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">看盘原文 vs 量化独立判断</div>
        <span class="panel-sub">拒绝复读原文 · 基于跨日晋级率/量能/跌停斜率给出修正</span>
      </div>
      ${(ij.comparisons || [])
        .map(
          (cp) => `
        <div class="tg-compare-item">
          <div style="display:flex;align-items:center;gap:6px">
            <span class="badge ${cp.tag === 'bearish' ? 'badge-down' : cp.tag === 'bullish' ? 'badge-up' : 'badge-neutral'}">${esc(cp.dim)}</span>
          </div>
          <div class="tg-compare-off">${esc(cp.official)}</div>
          <div class="tg-compare-jdg"><strong>独立判断：</strong>${esc(cp.judgment)}</div>
        </div>`
        )
        .join('')}
      <div class="tg-forecast-grid" style="margin-top:8px">
        <div class="cls-summary-limit">
          <strong>风险红线：</strong>
          <ul class="tg-fc-reasons" style="color:inherit;margin-top:3px">${(ij.risk_flags || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>
        <div class="cls-summary-official">
          <strong>次日验证锚点：</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(ij.next_anchors || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>

    <!-- 3. 近 5 日情绪与量能趋势图 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">近 5 日量能 × 情绪分 × 连板晋级率走势</div>
        <span class="panel-sub">数据直接提取自每日看盘收评 / 连板股分析原文</span>
      </div>
      <div id="chart-tg-trend" class="chart-box" style="height:220px"></div>
      <div class="table-wrap" style="margin-top:8px">
        <table class="data-table">
          <thead>
            <tr>
              <th>交易日</th>
              <th>阶段</th>
              <th>情绪分</th>
              <th>成交额</th>
              <th>增减(亿)</th>
              <th>涨停</th>
              <th>连板</th>
              <th>晋级率</th>
              <th>封板率</th>
              <th>跌停提示</th>
            </tr>
          </thead>
          <tbody>
            ${[...trend]
              .reverse()
              .map(
                (r) => `
              <tr>
                <td class="mono">${esc(r.short_date)}</td>
                <td><span class="badge ${r.sentiment_score < 42 ? 'badge-down' : r.sentiment_score >= 65 ? 'badge-up' : 'badge-neutral'}">${esc(r.phase)}</span></td>
                <td class="mono ${r.sentiment_score >= 55 ? 'up' : 'down'}">${r.sentiment_score}</td>
                <td class="mono">${r.turnover_wan_yi !== null ? `${r.turnover_wan_yi}万亿` : '--'}</td>
                <td class="mono ${r.vol_delta_yi !== null ? (r.vol_delta_yi >= 0 ? 'up' : 'down') : ''}">${r.vol_delta_yi !== null ? `${r.vol_delta_yi >= 0 ? '+' : ''}${r.vol_delta_yi}` : '--'}</td>
                <td class="mono">${r.zt_count ?? '--'}</td>
                <td class="mono">${r.lb_count ?? '--'}</td>
                <td class="mono ${r.promote_rate !== null && r.promote_rate < 20 ? 'down' : ''}">${r.promote_rate !== null ? `${r.promote_rate}%` : '--'}</td>
                <td class="mono">${r.seal_rate !== null ? `${r.seal_rate}%` : '--'}</td>
                <td class="mono ${r.dt_count_hint !== null && r.dt_count_hint >= 30 ? 'down' : ''}">${r.dt_count_hint ?? '--'}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 4. 7 日核心领涨股 / 阶段抱团股跟踪 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">7 日点评核心股 · 领涨 / 抱团 / 退潮跟踪</div>
        <span class="panel-sub">点个股看分时与龙虎榜（共追踪 ${coreAll.length} 只）</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
        ${[
          ['all', `全部 ${coreAll.length}`],
          ['high_leader', '高标领涨'],
          ['cluster_core', '抱团核心'],
          ['divergent', '分歧承接'],
          ['fade_warn', '退潮警惕'],
        ]
          .map(
            ([k, label]) =>
              `<button type="button" class="chip ${roleFilter === k ? 'active' : ''}" data-tg-role="${k}">${label}</button>`
          )
          .join('')}
      </div>
      ${
        coreFiltered.length
          ? `<div class="tg-stock-grid">
              ${coreFiltered
                .slice(0, 20)
                .map((s) => {
                  const rm = roleMeta[s.role] || roleMeta.focus;
                  const q = s.quote || null;
                  const lhb = s.lhb || null;
                  const saved = isInWatchlist(s.code, s.name);
                  const chgCls = q ? (Number(q.chg_pct) >= 0 ? 'up' : 'down') : '';
                  const lhbTags = Array.isArray(lhb?.tags) ? lhb.tags.slice(0, 2) : [];
                  return `
                  <div class="tg-stock-card ${esc(s.role)}" role="button" tabindex="0" data-tg-stock-code="${esc(s.code)}" data-tg-stock-name="${esc(s.name)}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
                      <strong style="font-size:13px">${esc(s.name)}</strong>
                      <span class="badge ${rm.cls}" style="font-size:9.5px">${esc(rm.label)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:4px">
                      <span class="mono dim" style="font-size:10.5px">${s.code ? esc(s.code) : '待补代码'} · ${s.day_count}天/${s.mentions}次</span>
                      ${q ? `<span class="mono ${chgCls}" style="font-size:11px;font-weight:700">${esc(q.last_px)} ${esc(q.chg_str)}</span>` : ''}
                    </div>
                    ${
                      s.latest_board || lhb?.net_str || lhbTags.length
                        ? `<div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
                            ${s.latest_board ? `<span class="badge ${s.latest_board.includes('跌停') ? 'badge-down' : 'badge-up'}" style="font-size:9.5px">${esc(s.latest_board)}</span>` : ''}
                            ${lhb?.net_str ? `<span class="badge ${Number(lhb.net_amt) >= 0 ? 'badge-up' : 'badge-down'}" style="font-size:9.5px">榜${esc(lhb.net_str)}</span>` : ''}
                            ${lhbTags.map((t) => `<span class="badge badge-warn" style="font-size:9.5px">${esc(t)}</span>`).join('')}
                          </div>`
                        : ''
                    }
                    <div class="dim" style="font-size:10.5px;line-height:1.35">${esc((s.last_context || '').slice(0, 46))}</div>
                    <div class="tg-stock-foot">
                      <div style="display:flex;gap:3px;flex-wrap:wrap">
                        ${(s.themes || []).slice(0, 2).map((t) => `<span class="badge badge-neutral" style="font-size:9px">${esc(t)}</span>`).join('')}
                      </div>
                      <button type="button" class="tg-wl-btn ${saved ? 'saved' : ''}" data-tg-add-wl="${esc(s.code)}" data-tg-wl-name="${esc(s.name)}" data-tg-wl-sector="${esc((s.themes || [])[0] || s.role_label || '核心抱团')}" data-tg-wl-note="${esc((s.last_context || '').slice(0, 120))}" ${saved ? 'disabled' : ''}>${saved ? '★ 已自选' : '☆ 加自选'}</button>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>`
          : `<div class="fp-empty-card">该分类下暂无匹配个股</div>`
      }
    </div>

    <!-- 5. 7 日主线频次强弱 + 关键转折与规律沉淀 -->
    <div class="tg-forecast-grid">
      <div class="panel">
        <div class="panel-header"><div class="panel-title">7 日主线题材频次与持续性</div></div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${themes
            .map(
              (t) => `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;border-bottom:1px solid var(--border-subtle);padding-bottom:5px">
              <div style="display:flex;align-items:center;gap:6px">
                <strong>${esc(t.name)}</strong>
                <span class="badge ${t.status === '持续活跃' ? 'badge-up' : t.status === '退潮走弱' ? 'badge-down' : 'badge-warn'}" style="font-size:10px">${esc(t.status)}</span>
              </div>
              <span class="mono dim">活跃 ${t.hot_days}天 / 分歧 ${t.weak_days}天</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="panel-title">一周关键转折点 & 学习沉淀</div></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">
          ${tps
            .slice(0, 6)
            .map(
              (tp) => `
            <div style="font-size:11.8px;display:flex;gap:6px;align-items:flex-start">
              <span class="mono dim" style="flex-shrink:0">${esc(tp.date.slice(5))}</span>
              <span class="badge ${tp.kind === 'risk' ? 'badge-down' : tp.kind === 'up' ? 'badge-up' : 'badge-warn'}" style="flex-shrink:0;font-size:10px">${esc(tp.label)}</span>
            </div>`
            )
            .join('')}
        </div>
        <div class="cls-summary-official">
          <strong>跨日学习规律：</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(ij.learnings || []).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>

    <!-- 6. 看盘原图图集（涨停长图 / 连板天梯 / 人气点评） -->
    ${
      gallery.length
        ? (() => {
            const ocrMap = state.tgArchive?.ocr_cache_map || {};
            const ocrReady = Boolean(state.tgArchive?.ocr_configured);
            return `<div class="panel">
            <div class="panel-header" style="flex-wrap:wrap">
              <div class="panel-title">近 7 日看盘高清配图库（${gallery.length} 张）</div>
              <span class="panel-sub">${ocrReady ? '点击原图即可 AI 识图提取（永久缓存，每图仅调 1 次）' : '点击查看高清原图，支持免Key免费提取同日涨停/主线对照表（配 GEMINI_API_KEY 可升级 AI 读图）'}</span>
            </div>
            <div class="tg-gallery-grid">
              ${gallery
                .map(
                  (g) => {
                    const hit = ocrMap[g.url];
                    return `
                <button type="button" class="tg-gallery-card" style="position:relative" data-zoom-img="${esc(g.url)}" data-zoom-title="${esc(`${g.date} ${g.time_label} ${g.title}`)}">
                  <img src="${esc(g.url)}" alt="${esc(g.title)}" loading="lazy" referrerpolicy="no-referrer" />
                  ${hit ? `<span class="badge badge-up" style="position:absolute;top:5px;right:5px;font-size:9px;padding:1px 5px">已识图${hit.stock_count ? `·${hit.stock_count}股` : ''}</span>` : ''}
                  <div class="tg-gallery-cap"><span class="mono dim">${esc(g.date.slice(5))}</span> ${esc(g.title)}</div>
                </button>`;
                  }
                )
                .join('')}
            </div>
          </div>`;
          })()
        : ''
    }

    <!-- 7. 每日点评原文归档展开抽屉 -->
    <div class="panel">
      <div class="panel-header"><div class="panel-title">每日看盘点评原始归档</div><span class="panel-sub">点击展开查看当日全部点评与配图</span></div>
      ${days
        .map(
          (d, idx) => `
        <details class="tg-day-card" ${idx === 0 ? 'open' : ''}>
          <summary>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <strong class="mono">${esc(d.date)}</strong>
              <span class="badge ${d.sentiment_score < 42 ? 'badge-down' : d.sentiment_score >= 65 ? 'badge-up' : 'badge-neutral'}">${esc(d.phase)} ${d.sentiment_score}</span>
              <span class="dim" style="font-size:11.5px">${esc(d.headline || '')}</span>
            </div>
            <span class="mono dim" style="font-size:11px">点评 ${d.commentary_count} 条 · 图 ${d.images?.length || 0} 张</span>
          </summary>
          <div class="tg-day-body">
            ${(d.source_items || [])
              .map(
                (it) => `
              <div class="list-item cls-watch-item" style="padding:7px 9px">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <span class="mono dim" style="font-size:11px">${esc(it.time_label)}</span>
                  <strong style="font-size:12px">${esc(it.title)}</strong>
                </div>
                <div class="item-desc" style="white-space:pre-line">${esc(it.brief)}</div>
                ${renderThumbsHTML(it.images, `${d.date} ${it.title}`)}
              </div>`
              )
              .join('')}
          </div>
        </details>`
        )
        .join('')}
    </div>
  `;
}

function renderNewsArchiveHTML() {
  if (!state.tgArchive) {
    return `<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>正在读取近 7 日电报缓存...</p></div>`;
  }
  const meta = state.tgArchive.meta || {};
  const dates = Array.isArray(meta.dates) ? meta.dates : [];
  const allItems = Array.isArray(state.tgArchive.items) ? state.tgArchive.items : [];
  const selDate = state.tgArchiveDate || 'all';
  const selCat = state.tgArchiveCat || 'all';
  const q = String(state.tgArchiveQuery || '').trim().toLowerCase();

  const filtered = allItems.filter((it) => {
    if (selDate !== 'all' && it.date_label !== selDate) return false;
    const isComm =
      ['midday', 'close', 'comment'].includes(it.watch_type) ||
      /午评|午报|收评|盘评|快评|市场主线|涨停分析|连板股分析|人气板块及个股点评|今日投资舆情热点|美股盘前要闻/.test(it.title || '');
    if (selCat === 'commentary' && !isComm) return false;
    if (selCat === 'watch' && !it.is_watch) return false;
    if (selCat === 'red' && !it.is_red) return false;
    if (selCat === 'images' && !(Array.isArray(it.images) && it.images.length)) return false;
    if (q) {
      const hay = `${it.title || ''} ${it.brief || ''} ${(it.plates || []).map((p) => p.name).join(' ')} ${(it.stocks || []).map((s) => `${s.name} ${s.code}`).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const totalCount = Object.values(meta.day_counts || {}).reduce((s, x) => s + (x.total || 0), 0);

  return `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">近 7 日电报持久化缓存库</div>
          <span class="badge badge-accent">${totalCount} 条</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="panel-sub">${esc(meta.coverage || '')}</span>
          <button type="button" class="btn btn-sm" id="tg-arch-backfill-btn" ${state.tgArchiveLoading ? 'disabled' : ''}>${state.tgArchiveLoading ? '回溯中...' : '↻ 补齐'}</button>
        </div>
      </div>

      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
        <button type="button" class="chip ${selDate === 'all' ? 'active' : ''}" data-arch-date="all">近7日全量</button>
        ${dates
          .map((d) => {
            const dc = meta.day_counts?.[d] || {};
            return `<button type="button" class="chip ${selDate === d ? 'active' : ''}" data-arch-date="${esc(d)}">${esc(d.slice(5))} <span class="mono muted">${dc.total || 0}</span></button>`;
          })
          .join('')}
      </div>

      <div class="cls-filter-bar">
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[
            ['all', '全部'],
            ['commentary', '点评总结'],
            ['watch', '看盘'],
            ['red', '仅加红'],
            ['images', '含图'],
          ]
            .map(
              ([k, label]) =>
                `<button type="button" class="chip ${selCat === k ? 'active' : ''}" data-arch-cat="${k}">${label}</button>`
            )
            .join('')}
        </div>
        <input id="tg-arch-search" class="input cls-search-input" type="search" value="${esc(state.tgArchiveQuery || '')}" placeholder="检索近7日关键词/个股/板块..." />
      </div>

      <div class="dim" style="font-size:11px;margin-bottom:8px">命中 <strong class="mono">${filtered.length}</strong> 条（最多展示前 150 条）</div>

      <div>
        ${
          filtered.length
            ? filtered
                .slice(0, 150)
                .map((it) => {
                  const wtMeta = WATCH_TYPE_META[it.watch_type] || null;
                  const badge = wtMeta ? wtMeta.label : it.is_red ? '加红' : it.is_watch ? '看盘' : '快讯';
                  const badgeCls = wtMeta ? wtMeta.cls : it.is_red ? 'badge-up' : it.is_watch ? 'badge-accent' : 'badge-neutral';
                  return `
                  <div class="list-item ${it.is_red ? 'cls-red-item' : it.is_watch ? 'cls-watch-item' : ''}">
                    <div class="item-top" style="flex-wrap:wrap">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                        <span class="mono dim">${esc((it.date_label || '').slice(5))} ${esc(it.time_label || '')}</span>
                        <span class="badge ${badgeCls}">${esc(badge)}</span>
                        <strong style="font-size:12.5px;${it.is_red ? 'color:var(--up)' : ''}">${esc(it.title || '')}</strong>
                      </div>
                    </div>
                    ${it.brief && it.brief !== it.title ? `<div class="item-desc" style="margin-top:4px;white-space:pre-line">${esc(it.brief)}</div>` : ''}
                    ${renderThumbsHTML(it.images, `${it.date_label || ''} ${it.title || ''}`)}
                  </div>`;
                })
                .join('')
            : `<div class="fp-empty-card">未找到匹配的历史电报</div>`
        }
      </div>
    </div>
  `;
}

function isCnTradingNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    if (map.weekday === 'Sat' || map.weekday === 'Sun') return false;
    const hhmm = (Number(map.hour) === 24 ? 0 : Number(map.hour)) * 100 + Number(map.minute);
    return hhmm >= 915 && hhmm <= 1530;
  } catch {
    return false;
  }
}

async function pollLatestTelegraphSilent() {
  if (document.hidden || state.tab !== 'news' || state.newsSub !== 'live') return;
  if (!isCnTradingNow()) return;
  if (document.activeElement?.id === 'cls-feed-search') return;
  try {
    const res = await fetch('/api/cls');
    if (!res.ok) return;
    const freshCls = await res.json();
    if (!freshCls?.available) return;
    const curCls = state.fupanla?.cls || {};
    const curIds = new Set([...(curCls.telegraph || []), ...(curCls.watch_telegraph || [])].map((x) => String(x.id || `${x.time_sec}|${x.title}`)));
    const freshItems = [...(freshCls.telegraph || []), ...(freshCls.watch_telegraph || [])];
    const seen = new Set();
    let newCount = 0;
    let hiCount = 0;
    for (const it of freshItems) {
      const k = String(it.id || `${it.time_sec}|${it.title}`);
      if (seen.has(k) || curIds.has(k)) continue;
      seen.add(k);
      newCount += 1;
      const wl = matchWatchlistForFeed(it.title, it.brief, it.stocks);
      if (it.is_red || it.is_watch || wl.length) hiCount += 1;
    }
    if (newCount > 0) {
      state.newsPendingCount = newCount;
      state.newsPendingHighlight = hiCount;
      state.newsPendingCls = freshCls;
      renderNews();
    }
  } catch {
    // 静默轮询异常不影响当前页面阅读
  }
}

function startNewsAutoPolling() {
  if (state.newsPollTimer) return;
  state.newsPollTimer = setInterval(() => {
    pollLatestTelegraphSilent().catch(() => {});
  }, 60 * 1000);
}

function renderNews() {
  const el = document.getElementById('tab-news');
  if (!el) return;
  const sub = state.newsSub || 'live';
  const fp = getActiveFupanla();
  const tradingNow = isCnTradingNow();

  if (sub !== 'live' && !state.tgArchive && !state.tgArchiveLoading) {
    fetchTelegraphArchive(false);
  }

  const subtabsHtml = `
    <div class="fp-subtabs tg-subtabs" role="tablist" aria-label="电报子视图">
      <button type="button" class="fp-subtab ${sub === 'live' ? 'active' : ''}" data-news-sub="live">实时电报</button>
      <button type="button" class="fp-subtab ${sub === 'review' ? 'active' : ''}" data-news-sub="review">研判与7日回顾</button>
      <button type="button" class="fp-subtab ${sub === 'archive' ? 'active' : ''}" data-news-sub="archive">7日历史电报</button>
    </div>`;

  let bodyHtml = '';
  if (sub === 'review') {
    bodyHtml = renderNewsReviewHTML();
  } else if (sub === 'archive') {
    bodyHtml = renderNewsArchiveHTML();
  } else {
    const filter = state.clsFeedFilter || 'all';
    const allItems = buildClsFeedItems(fp);
    const watchCount = allItems.filter((x) => x.is_watch).length;
    const { total, wlTotal, filtered } = filterClsFeedItems(fp);
    const pendingBannerHtml =
      state.newsPendingCount > 0
        ? `<button type="button" class="tg-new-banner" id="tg-apply-new-btn">⚡ 收到 ${state.newsPendingCount} 条新电报${state.newsPendingHighlight > 0 ? `（含 ${state.newsPendingHighlight} 条加红/看盘/自选）` : ''} · 点击立即加载</button>`
        : '';
    bodyHtml = `
      ${pendingBannerHtml}
      ${renderSessionSummariesHTML(fp.cls)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">财联社电报（含看盘）× 开盘啦异动</div>
            <span class="tg-poll-pill" title="${tradingNow ? '盘中每 60 秒自动静默检测新电报' : '当前非 A 股盘中时段，自动休眠省流量'}">
              <span class="tg-poll-dot ${tradingNow ? 'live' : ''}"></span>${tradingNow ? '盘中盯盘 60s' : '休眠待开盘'}
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="panel-sub mono" id="cls-feed-count">${formatClsFeedCountText(total, filtered.length)}</span>
            <button type="button" class="btn btn-sm" id="news-refresh-btn" title="刷新最新电报">↻</button>
          </div>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[
              ['all', '全部'],
              ['watchlist', wlTotal > 0 ? `★ 自选 ${wlTotal}` : '★ 自选'],
              ['watch', watchCount > 0 ? `看盘 ${watchCount}` : '看盘'],
              ['red', '仅加红'],
              ['cls', '财联社快讯'],
              ['kpl', '盘面异动'],
            ]
              .map(
                ([k, label]) =>
                  `<button type="button" class="chip ${filter === k ? 'active' : ''}" data-news-filter="${k}">${label}</button>`
              )
              .join('')}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${esc(state.clsFeedQuery || '')}" placeholder="搜个股/板块/午评/快评反查..." />
        </div>
        <div id="cls-feed-list">${renderClsFeedListHTML(fp, filtered)}</div>
      </div>`;
  }

  el.innerHTML = `
    ${renderUsQuotesStripHTML(fp.cls?.us_quotes, true)}
    ${subtabsHtml}
    ${bodyHtml}
  `;

  el.querySelectorAll('[data-news-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.newsSub = btn.getAttribute('data-news-sub') || 'live';
      renderNews();
    });
  });

  bindImageZoomEvents(el);

  if (sub === 'live') {
    document.getElementById('tg-apply-new-btn')?.addEventListener('click', () => {
      if (state.newsPendingCls && state.fupanla) {
        state.fupanla = { ...state.fupanla, cls: state.newsPendingCls };
      }
      state.newsPendingCount = 0;
      state.newsPendingHighlight = 0;
      state.newsPendingCls = null;
      renderNews();
      showToast('已加载最新电报快讯');
    });
    const recaps = Array.isArray(fp.cls?.session_summaries?.watch_recaps) ? fp.cls.session_summaries.watch_recaps : [];
    el.querySelectorAll('[data-open-cls-art]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-cls-art');
        const title = btn.getAttribute('data-cls-art-title') || '财联社盘评全文';
        if (id) openClsArticleModal(id, title);
      });
    });
    el.querySelectorAll('[data-copy-summary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-copy-summary');
        const card = slot === 'midday' ? fp.cls?.session_summaries?.midday_card : fp.cls?.session_summaries?.close_card;
        if (card?.copy_text) copyPlainText(card.copy_text, `已复制${card.title}`);
      });
    });
    el.querySelectorAll('[data-watch-recap-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-watch-recap-idx'));
        if (Number.isFinite(idx) && recaps[idx]) openWatchRecapModal(recaps[idx]);
      });
    });
    document.getElementById('news-refresh-btn')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      try {
        await fetchFupanla(true);
        state.newsPendingCount = 0;
        state.newsPendingHighlight = 0;
        state.newsPendingCls = null;
        renderNews();
        showToast('已刷新最新看盘与电报快讯');
      } catch {
        showToast('电报刷新失败，请稍后重试', 3000);
      } finally {
        btn.disabled = false;
      }
    });
    el.querySelectorAll('[data-news-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.clsFeedFilter = btn.getAttribute('data-news-filter') || 'all';
        renderNews();
      });
    });
    document.getElementById('cls-feed-search')?.addEventListener('input', (e) => {
      state.clsFeedQuery = e.target.value || '';
      const res = filterClsFeedItems(fp);
      const countEl = document.getElementById('cls-feed-count');
      if (countEl) countEl.textContent = formatClsFeedCountText(res.total, res.filtered.length);
      const listEl = document.getElementById('cls-feed-list');
      if (listEl) {
        listEl.innerHTML = renderClsFeedListHTML(fp, res.filtered);
        bindReasonDynamicEvents(listEl);
        bindImageZoomEvents(listEl);
      }
    });
    bindReasonDynamicEvents(el);
  } else if (sub === 'review') {
    document.getElementById('tg-briefing-btn')?.addEventListener('click', () => openDailyBriefingModal('auto'));
    document.getElementById('tg-copy-review-btn')?.addEventListener('click', () => {
      if (state.tgArchive?.analysis?.copy_text) {
        copyPlainText(state.tgArchive.analysis.copy_text, '已复制周度研判与预判摘要');
      }
    });
    document.getElementById('tg-backfill-btn')?.addEventListener('click', () => fetchTelegraphArchive(true));
    el.querySelectorAll('[data-tg-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tgCoreRoleFilter = btn.getAttribute('data-tg-role') || 'all';
        renderNews();
      });
    });
    el.querySelectorAll('[data-tg-add-wl]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (!(await ensureSignedIn())) return;
        const code = btn.getAttribute('data-tg-add-wl') || '';
        const name = btn.getAttribute('data-tg-wl-name') || '';
        const sector = btn.getAttribute('data-tg-wl-sector') || '核心抱团';
        const note = btn.getAttribute('data-tg-wl-note') || '';
        btn.disabled = true;
        try {
          await addWatchlistItem({
            code: code || name,
            name,
            sector,
            entryPlan: '跟踪竞价溢价与前排承接力度',
            stopLoss: '断板且次日无反包减仓防守',
            positionPlan: '轻仓观察',
            status: 'watching',
            note,
          });
          btn.classList.add('saved');
          btn.textContent = '★ 已自选';
          showToast(`已将 ${name} 加入云端观察池`);
        } catch {
          btn.disabled = false;
          showToast('加入失败，请确认登录状态', 3200);
        }
      });
    });
    el.querySelectorAll('[data-tg-stock-code]').forEach((node) => {
      node.addEventListener('click', () => {
        const code = node.getAttribute('data-tg-stock-code') || '';
        const name = node.getAttribute('data-tg-stock-name') || '';
        if (code && /^\d{6}$/.test(code)) {
          openLhbStockModal(code, '', 'tline1');
        } else if (name) {
          showToast(`「${name}」暂未匹配到 6 位代码，可在顶部搜索查看`, 2600);
        }
      });
    });
    setTimeout(() => renderTgTrendChart(), 40);
  } else if (sub === 'archive') {
    document.getElementById('tg-arch-backfill-btn')?.addEventListener('click', () => fetchTelegraphArchive(true));
    el.querySelectorAll('[data-arch-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tgArchiveDate = btn.getAttribute('data-arch-date') || 'all';
        renderNews();
      });
    });
    el.querySelectorAll('[data-arch-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tgArchiveCat = btn.getAttribute('data-arch-cat') || 'all';
        renderNews();
      });
    });
    document.getElementById('tg-arch-search')?.addEventListener('input', (e) => {
      state.tgArchiveQuery = e.target.value || '';
      const curPos = e.target.selectionStart || 0;
      renderNews();
      const nextInput = document.getElementById('tg-arch-search');
      if (nextInput) {
        nextInput.focus();
        try {
          nextInput.setSelectionRange(curPos, curPos);
        } catch {
          // ignore
        }
      }
    });
  }
}

// ---------- Tab 2 子视图：情绪周期（从原「情绪账户」剥离） ----------
function renderFupanMoodHTML() {
  const meta = state.snapshot?.meta || {};
  const mood = state.snapshot?.mood || {};
  const st = state.snapshot?.strategy || {};
  const hs = st.headline_scope || null;
  const colorTag = mood.color_tag || 'amber';

  return `
    ${
      hs
        ? `
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">今日锚点</span>
          <strong>${esc(hs.label || '等待确认')}</strong>
          <span class="muted">建议仓位：<strong class="mono">${esc(hs.position || st.recommended_position || '--')}</strong></span>
        </div>
        <div class="anchor-links">
          ${(hs.names || [])
            .map((nm) => `<button type="button" class="stock-pill" data-jump-name="${esc(nm)}">${esc(nm)} <span class="stock-pill-plate">看K线 →</span></button>`)
            .join('')}
        </div>
      </div>`
        : ''
    }

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${esc(colorTag)}">
          <div class="degree-val mono ${colorTag === 'rose' ? 'up' : colorTag === 'emerald' ? 'down' : 'warn'}">${esc(mood.degree ?? '--')}</div>
          <div class="degree-unit">情绪度</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${esc(mood.status_text || '盘后复盘')}</div>
          <div>
            <span class="badge ${colorTag === 'rose' ? 'badge-up' : colorTag === 'emerald' ? 'badge-down' : 'badge-warn'}">
              ${colorTag === 'rose' ? '顺势进攻' : colorTag === 'emerald' ? '冰点防守' : '分歧试错'}
            </span>
          </div>
          <div class="mood-pos">建议仓位：<strong>${esc(st.recommended_position || '控仓观察')}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">两市成交</div>
            <div class="kpi-value mono">${esc(mood.turnover || '--')}</div>
            <div class="kpi-sub mono">${esc(mood.turnover_change || '')}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">涨停 / 跌停</div>
            <div class="kpi-value mono"><span class="up">${esc(mood.zt_count ?? 0)}</span> / <span class="down">${esc(mood.dt_count ?? 0)}</span></div>
            <div class="kpi-sub mono">炸板率 ${esc(mood.broken_ratio ?? 0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">上涨 / 下跌</div>
            <div class="kpi-value mono"><span class="up">${esc(mood.up_count ?? 0)}</span>/<span class="down">${esc(mood.down_count ?? 0)}</span></div>
            <div class="kpi-sub mono">昨板溢价 <span class="${Number(mood.yesterday_zt_perf) >= 0 ? 'up' : 'down'}">${Number(mood.yesterday_zt_perf) >= 0 ? '+' : ''}${Number(mood.yesterday_zt_perf || 0).toFixed(2)}%</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">近 30 日情绪周期曲线</div>
          <select id="history-date-select" class="select date-picker-select mono" aria-label="切换历史交易日">
            ${(state.snapshot?.history || [])
              .map(
                (h) =>
                  `<option value="${esc(h.date)}" ${h.date === (meta.report_date || '') ? 'selected' : ''}>${esc(h.date)} (${esc(h.degree)}分)</option>`
              )
              .join('')}
          </select>
        </div>
        <div id="chart-history" class="chart-box"></div>
        <div class="panel-sub" style="margin-top:4px">点击曲线任意一天或下拉选择，一键回溯当天完整复盘</div>
      </div>

      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">近 30 日最高连板高度折线图</div>
          <span class="panel-sub">折线=最高板 · 柱状=涨停家数</span>
        </div>
        <div id="chart-height-notes" class="chart-box"></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">全市场涨跌分布</div>
        <span class="panel-sub">红涨绿跌 · 含ST/北交所口径</span>
      </div>
      <div id="chart-dist" class="chart-box"></div>
    </div>
  `;
}

// ---------- Tab 4: 我的（自选K线 / 复盘笔记 / 账户设置） ----------
function renderAccount() {
  const bar = document.getElementById('account-subtabs');
  const focusEl = document.getElementById('tab-focus');
  const notesEl = document.getElementById('tab-notes');
  if (!bar) return;
  const sub = state.accountSub || 'focus';

  bar.innerHTML = `
    <div class="fp-subtabs" role="tablist" aria-label="我的子视图">
      <button type="button" class="fp-subtab ${sub === 'focus' ? 'active' : ''}" data-acct-sub="focus">自选K线</button>
      <button type="button" class="fp-subtab ${sub === 'notes' ? 'active' : ''}" data-acct-sub="notes">复盘笔记</button>
      <button type="button" class="fp-subtab ${sub === 'profile' ? 'active' : ''}" data-acct-sub="profile">账户设置</button>
    </div>
  `;

  if (focusEl) focusEl.classList.toggle('hidden', sub !== 'focus');
  if (notesEl) notesEl.classList.toggle('hidden', sub === 'focus');

  bar.querySelectorAll('[data-acct-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.accountSub = btn.getAttribute('data-acct-sub') || 'focus';
      renderAccount();
      renderNotes();
      if (state.accountSub === 'focus') {
        renderFocus();
        setTimeout(() => renderFocusKline(), 40);
      }
    });
  });
}

// ---------- Tab 2: 复盘（纯盘后复盘：涨停天梯 / 龙虎榜 / 涨停原因 / 回撤炸板 / 情绪周期） ----------
function renderFupanla() {
  const el = document.getElementById('tab-fupan');
  if (!el) return;
  if (!state.snapshot && !state.fupanla) return;

  const fp = getActiveFupanla();
  const ms = fp.market_stats || {};
  const srcBadge = getFupanSourceBadge(fp.source);
  const sub = ['tianti', 'lhb', 'reasons', 'drawdown', 'mood'].includes(state.fupanSub) ? state.fupanSub : 'tianti';
  state.fupanSub = sub;
  const yPerf = Number(ms.yesterday_zt_perf || 0);
  const dateStr = state.activeHistoryDate || fp.date || state.snapshot?.meta?.report_date || '--';
  const rawDates = (state.snapshot?.history || []).map((h) => String(h.date || '').trim()).filter(Boolean);
  if (dateStr && dateStr !== '--' && !rawDates.includes(dateStr)) rawDates.push(dateStr);
  const histDatesDesc = [...new Set(rawDates)].sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  const curDateIdx = histDatesDesc.indexOf(dateStr);
  const prevDate = curDateIdx >= 0 && curDateIdx + 1 < histDatesDesc.length ? histDatesDesc[curDateIdx + 1] : '';
  const nextDate = curDateIdx > 0 ? histDatesDesc[curDateIdx - 1] : '';

  let bodyHtml = '';
  if (sub === 'tianti') {
    state.fupanMarketMode = 'tianti';
    bodyHtml = renderFupanMarketHTML(fp);
  } else if (sub === 'lhb') {
    state.fupanMarketMode = 'lhb';
    bodyHtml = renderFupanMarketHTML(fp);
  } else if (sub === 'reasons') {
    bodyHtml = renderFupanReasonsHTML(fp);
  } else if (sub === 'drawdown') {
    if (state.fupanHighlightMode !== 'drawdown' && state.fupanHighlightMode !== 'pools') {
      state.fupanHighlightMode = 'pools';
    }
    bodyHtml = renderFupanHighlightsHTML(fp);
  } else {
    bodyHtml = renderFupanMoodHTML();
  }

  const dDates = !state.activeHistoryDate ? fp.data_dates || {} : {};
  const newestDate = [dDates.cls_date, dDates.pool_date, dDates.lhb_date, dDates.kpl_date]
    .filter(Boolean)
    .sort()
    .slice(-1)[0] || '';
  const fmtMmDd = (s) => (s && s.length >= 10 ? s.slice(5) : s || '--');
  const buildDatePill = (label, dt, waitNote) => {
    if (!dt) return '';
    const lagging = Boolean(newestDate && dt < newestDate);
    return `<span class="fp-date-pill ${lagging ? 'lagging' : 'fresh'}">${esc(label)} <b class="mono">${esc(fmtMmDd(dt))}</b>${lagging ? ` · ${esc(waitNote)}` : ''}</span>`;
  };
  const sourceDatesHtml =
    !state.activeHistoryDate && newestDate
      ? `<div class="fp-source-dates" aria-label="各数据源实际日期">
          ${buildDatePill('财联社情绪', dDates.cls_date, '更新中')}
          ${buildDatePill('炸板/跌停池', dDates.pool_date, '更新中')}
          ${buildDatePill('开盘啦天梯/原因', dDates.kpl_date, '上游更新中')}
          ${buildDatePill('龙虎榜', dDates.lhb_date, '待公布')}
          ${dDates.kpl_date && newestDate > dDates.kpl_date ? `<span class="dim" style="font-size:10.5px">（盘后每 5 分钟自动重拉）</span>` : ''}
        </div>`
      : '';

  el.innerHTML = `
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${srcBadge.cls}">${srcBadge.text}${dDates.kpl_date ? ` · ${esc(fmtMmDd(dDates.kpl_date))}` : ''}</span>
        <span>涨停<b class="up mono">${esc(ms.zt_count ?? 0)}</b></span>
        <span class="dim">/</span>
        <span>跌停<b class="down mono">${esc(ms.dt_count ?? 0)}</b></span>
        <span class="dim">|</span>
        <span>涨跌 <strong class="up mono">${esc(ms.up_count ?? 0)}</strong>:<strong class="down mono">${esc(ms.down_count ?? 0)}</strong></span>
        <span class="dim">|</span>
        <span>昨板 <strong class="mono ${yPerf >= 0 ? 'up' : 'down'}">${yPerf >= 0 ? '+' : ''}${yPerf.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>破板 <strong class="mono up">${Number(ms.broken_ratio || 0).toFixed(1)}%</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${prevDate ? '' : 'disabled'} title="${prevDate ? `上一交易日 ${prevDate}` : '已是记录最早日期'}" style="padding:2px 6px">◀</button>
          <select id="fp-date-select" class="select mono" aria-label="切换复盘交易日" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${
              histDatesDesc.length
                ? histDatesDesc
                    .map((d) => `<option value="${esc(d)}" ${d === dateStr ? 'selected' : ''}>${esc(d)}</option>`)
                    .join('')
                : `<option value="${esc(dateStr)}" selected>${esc(dateStr)}</option>`
            }
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${nextDate ? '' : 'disabled'} title="${nextDate ? `下一交易日 ${nextDate}` : '已是最新交易日'}" style="padding:2px 6px">▶</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="刷新复盘数据">↻</button>
      </div>
    </div>

    ${sourceDatesHtml}

    <div class="fp-subtabs fp-subtabs-scroll" role="tablist" aria-label="复盘子视图">
      <button type="button" class="fp-subtab ${sub === 'tianti' ? 'active' : ''}" data-fp-sub="tianti">涨停天梯</button>
      <button type="button" class="fp-subtab ${sub === 'lhb' ? 'active' : ''}" data-fp-sub="lhb">龙虎榜</button>
      <button type="button" class="fp-subtab ${sub === 'reasons' ? 'active' : ''}" data-fp-sub="reasons">涨停原因</button>
      <button type="button" class="fp-subtab ${sub === 'drawdown' ? 'active' : ''}" data-fp-sub="drawdown">回撤炸板</button>
      <button type="button" class="fp-subtab ${sub === 'mood' ? 'active' : ''}" data-fp-sub="mood">情绪周期</button>
    </div>

    ${bodyHtml}
  `;

  document.getElementById('history-date-select')?.addEventListener('change', (e) => {
    loadSnapshotByDate(e.target.value);
  });

  if (sub === 'mood' && state.tab === 'fupan') {
    setTimeout(() => {
      renderMoodCharts();
      renderMaxHeightChart('chart-height-notes', 'heightNotes');
    }, 30);
  }
  if (sub === 'tianti' && state.tab === 'fupan') {
    setTimeout(() => renderMaxHeightChart('chart-height-fp', 'heightFp'), 30);
  }

  document.getElementById('fp-goto-abnormal')?.addEventListener('click', () => {
    state.intradaySub = 'abnormal';
    switchTab('intraday');
  });

  document.getElementById('fp-date-prev')?.addEventListener('click', () => {
    if (prevDate) loadSnapshotByDate(prevDate);
  });
  document.getElementById('fp-date-next')?.addEventListener('click', () => {
    if (nextDate) loadSnapshotByDate(nextDate);
  });
  document.getElementById('fp-date-select')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val) loadSnapshotByDate(val);
  });

  document.getElementById('fp-refresh-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = '…';
    try {
      state.lhbRangeData = null;
      await Promise.all([fetchSnapshot(), fetchFupanla(true)]);
      rerenderAllTabs();
      showToast('已刷新复盘啦最新盘面');
    } catch {
      showToast('刷新失败，请稍后重试', 3000);
    } finally {
      btn.disabled = false;
      btn.textContent = '↻';
    }
  });

  el.querySelectorAll('[data-fp-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fupanSub = btn.getAttribute('data-fp-sub');
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-fp-mmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-fp-mmode');
      state.fupanMarketMode = next;
      state.selectedFupanStock = null;
      if (next === 'sectors' && !state.sectorRadar && !state.sectorRadarLoading) {
        fetchSectorRadar();
        return;
      }
      renderFupanla();
    });
  });

  document.getElementById('sec-refresh-btn')?.addEventListener('click', () => {
    state.ztPlateStocksCache = {};
    fetchSectorRadar(true);
  });

  el.querySelectorAll('[data-sec-rmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sectorRankMode = btn.getAttribute('data-sec-rmode') || 'fused';
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-zt-pcode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-zt-pcode');
      if (code) fetchZtPlateStocks(code);
    });
  });

  el.querySelectorAll('[data-bw-code]').forEach((node) => {
    node.addEventListener('click', () => {
      const code = node.getAttribute('data-bw-code');
      if (code) openLhbStockModal(code, '', 'tline1');
    });
  });

  if (sub === 'market' && state.fupanMarketMode === 'sectors' && state.sectorRadar?.available) {
    setTimeout(() => renderSectorScatterChart(), 30);
  }

  el.querySelectorAll('[data-fp-hmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fupanHighlightMode = btn.getAttribute('data-fp-hmode');
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-fp-pool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fupanPoolMode = btn.getAttribute('data-fp-pool') === 'dt' ? 'dt' : 'zb';
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-cls-fdays]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.clsFundDays = btn.getAttribute('data-cls-fdays') === 'd5' ? 'd5' : 'd1';
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-plate-code]').forEach((node) => {
    node.addEventListener('click', () => {
      const code = node.getAttribute('data-plate-code') || '';
      const name = node.getAttribute('data-plate-name') || code;
      if (code) openPlateDrillModal(code, name);
    });
  });

  el.querySelectorAll('[data-cls-ffilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.clsFeedFilter = btn.getAttribute('data-cls-ffilter') || 'all';
      renderFupanla();
    });
  });

  document.getElementById('cls-feed-search')?.addEventListener('input', (e) => {
    state.clsFeedQuery = e.target.value || '';
    const { total, filtered } = filterClsFeedItems(fp);
    const countEl = document.getElementById('cls-feed-count');
    if (countEl) countEl.textContent = formatClsFeedCountText(total, filtered.length);
    const listEl = document.getElementById('cls-feed-list');
    if (listEl) {
      listEl.innerHTML = renderClsFeedListHTML(fp, filtered);
      bindReasonDynamicEvents(listEl);
    }
  });

  el.querySelectorAll('[data-fp-lhb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.getAttribute('data-fp-lhb');
      state.fupanLhbMode = nextMode;
      state.selectedLhbStock = null;
      if (nextMode === 'range' && !state.lhbRangeData && !state.lhbRangeLoading) {
        fetchLhbRange(state.lhbRangeDays || 5);
        return;
      }
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-lhb-rdays]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const days = Number(btn.getAttribute('data-lhb-rdays')) || 5;
      fetchLhbRange(days);
    });
  });

  el.querySelectorAll('[data-lhb-rsort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lhbRangeSort = btn.getAttribute('data-lhb-rsort') === 'net' ? 'net' : 'days';
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-fp-lhbcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fupanLhbCat = btn.getAttribute('data-fp-lhbcat');
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-lhb-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-lhb-sort');
      const cur = state.lhbStockSort || { col: 'net_amt', dir: 'desc' };
      const nextDir = cur.col === col ? (cur.dir === 'desc' ? 'asc' : 'desc') : 'desc';
      state.lhbStockSort = { col, dir: nextDir };
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-lhb-open]').forEach((node) => {
    node.addEventListener('click', () => {
      const code = node.getAttribute('data-lhb-open');
      const targetDate = node.getAttribute('data-lhb-date') || fp.lhb?.date || fp.date || '';
      if (code) openLhbStockModal(code, targetDate);
    });
  });

  el.querySelectorAll('[data-fp-ddsort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fupanDrawdownSort = btn.getAttribute('data-fp-ddsort');
      renderFupanla();
    });
  });

  el.querySelectorAll('[data-fp-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-fp-theme');
      state.fupanThemeFilter = state.fupanThemeFilter === name ? null : name;
      renderFupanla();
    });
  });

  document.getElementById('fp-clear-theme')?.addEventListener('click', () => {
    state.fupanThemeFilter = null;
    renderFupanla();
  });

  el.querySelectorAll('[data-fp-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-fp-stock');
      const next = state.selectedFupanStock === code ? null : code;
      state.selectedFupanStock = next;
      renderFupanla();
      if (next) {
        setTimeout(() => {
          document.getElementById('fp-stock-drawer')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 40);
      }
    });
  });

  document.getElementById('fp-close-drawer')?.addEventListener('click', () => {
    state.selectedFupanStock = null;
    disposeChart('fpStockChart');
    renderFupanla();
  });

  document.getElementById('fp-open-lhb-modal')?.addEventListener('click', () => {
    const selected = (fp.ladder_stocks || []).find((s) => s.code === state.selectedFupanStock);
    if (!selected) return;
    openLhbStockModal(selected.code, '', state.fpStockChartMode || 'kline');
  });

  el.querySelectorAll('[data-fp-cmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-fp-cmode') || 'kline';
      if (state.fpStockChartMode === mode) return;
      state.fpStockChartMode = mode;
      el.querySelectorAll('[data-fp-cmode]').forEach((b) => b.classList.toggle('active', b === btn));
      const hint = document.getElementById('fp-chart-hint');
      if (hint) {
        hint.textContent =
          mode === 'kline' ? '前复权 · MA5/10/20 · 量能VOL5/10 · 红「榜」可点' : mode === 'tline1' ? '腾讯分钟 + 均价线' : '财联社 5 日分时';
      }
      if (state.selectedFupanStock) {
        loadAndRenderFpStockChart(state.selectedFupanStock);
      }
    });
  });

  document.getElementById('fp-open-kline')?.addEventListener('click', () => {
    const selected = (fp.ladder_stocks || []).find((s) => s.code === state.selectedFupanStock);
    if (!selected) return;
    jumpToFocusByName(selected.name, selected.symbol || selected.code);
  });

  document.getElementById('fp-add-wl')?.addEventListener('click', async () => {
    const selected = (fp.ladder_stocks || []).find((s) => s.code === state.selectedFupanStock);
    if (!selected) return;
    if (!(await ensureSignedIn())) return;
    const detail = findFupanReasonDetail(fp, selected.code, selected.name);
    try {
      await addWatchlistItem({
        code: selected.symbol || selected.code,
        name: selected.name,
        sector: selected.plate_name || selected.theme_name || '',
        entryPlan: `${selected.height === 1 ? '首板' : `${selected.height}板`}梯队观察，核验分时承接与封单质量`,
        stopLoss: '跌破昨日涨停收盘价防守',
        positionPlan: '待定',
        status: 'watching',
        note: String(detail?.reason_text || selected.limit_reason || '').slice(0, 180),
      });
      showToast(`已将 ${selected.name} 加入云端观察池`);
    } catch {
      showToast('加入失败，请确认登录状态', 3500);
    }
  });

  // 涨停原因搜索（局部重绘，保持输入焦点）
  const searchInput = document.getElementById('fp-reason-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.fupanReasonQuery = e.target.value;
      const q = String(state.fupanReasonQuery || '').trim().toLowerCase();
      const rawGroups = Array.isArray(fp.plate_reasons) ? fp.plate_reasons : [];
      const filtered = rawGroups
        .map((g) => {
          if (!q) return g;
          const gHit = String(g.plate_name || '').toLowerCase().includes(q);
          const matchedStocks = (g.stocks || []).filter(
            (s) =>
              gHit ||
              String(s.name || '').toLowerCase().includes(q) ||
              String(s.code || '').toLowerCase().includes(q) ||
              String(s.plate_tag || '').toLowerCase().includes(q) ||
              String(s.reason_text || '').toLowerCase().includes(q)
          );
          return { ...g, stocks: matchedStocks };
        })
        .filter((g) => (g.stocks || []).length > 0);
      const listEl = document.getElementById('fp-reasons-list');
      if (listEl) {
        listEl.innerHTML = renderFupanReasonGroupsHTML(filtered, rawGroups.length > 0, q);
        bindReasonDynamicEvents(listEl);
      }
    });
  }

  document.getElementById('fp-reason-clear')?.addEventListener('click', () => {
    state.fupanReasonQuery = '';
    renderFupanla();
  });

  bindReasonDynamicEvents(el);
  if (state.tab === 'fupan' && state.fupanSub === 'tianti') {
    setTimeout(() => {
      renderMaxHeightChart('chart-height-fp', 'heightFp');
      if (state.selectedFupanStock) {
        loadAndRenderFpStockChart(state.selectedFupanStock);
      } else {
        disposeChart('fpStockChart');
      }
    }, 20);
  }
}

// ---------- 单股龙虎榜详情弹窗（1:1 复刻 K线红「榜」打点 + 双行买卖金额） ----------
function fmtWan(val) {
  const n = Number(val) || 0;
  return (n / 1e4).toFixed(2);
}

function fmtYiOrWan(val) {
  const n = Number(val) || 0;
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1e8) return `${sign}${(abs / 1e8).toFixed(2)}亿`;
  if (abs >= 1e4) return `${sign}${(abs / 1e4).toFixed(2)}万`;
  return `${sign}${Math.round(abs)}元`;
}

function calcMA(klines, n) {
  return klines.map((_, idx) => {
    if (idx < n - 1) return null;
    let sum = 0;
    for (let i = idx - n + 1; i <= idx; i += 1) sum += klines[i].close;
    return Number((sum / n).toFixed(2));
  });
}

function fmtVolHand(v) {
  const n = Number(v) || 0;
  if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿手`;
  if (n >= 1e4) return `${(n / 1e4).toFixed(1)}万手`;
  return `${Math.round(n)}手`;
}

function calcVolMA(klines, n) {
  return klines.map((_, idx) => {
    if (idx < n - 1) return null;
    let sum = 0;
    for (let i = idx - n + 1; i <= idx; i += 1) sum += Number(klines[i].vol) || 0;
    return Number((sum / n).toFixed(0));
  });
}

function renderStockKlineIntoDom(dom, chartKey, data) {
  if (!window.echarts || !dom) return;
  const klines = Array.isArray(data?.klines) ? data.klines : [];
  if (!klines.length) {
    dom.innerHTML = `<div class="muted" style="padding:75px 0;text-align:center;font-size:12px">暂无日 K 线数据</div>`;
    return;
  }

  dom.innerHTML = '';
  disposeChart(chartKey);
  const chart = window.echarts.init(dom);
  state.charts[chartKey] = chart;

  const textColor = getCssVar('--text-muted');
  const lineColor = getCssVar('--border');
  const upColor = getCssVar('--up');
  const downColor = getCssVar('--down');
  const warnColor = getCssVar('--warn');
  const accentColor = getCssVar('--accent');

  const dates = klines.map((k) => k.date);
  const shortDates = dates.map((d) => d.slice(5));
  const dateIdx = new Map(dates.map((d, i) => [d, i]));
  const ohlc = klines.map((k) => [k.open, k.close, k.low, k.high]);
  const vols = klines.map((k) => {
    const isUp = Number(k.close) >= Number(k.open);
    return {
      value: Number(k.vol) || 0,
      itemStyle: {
        color: isUp ? 'rgba(244, 63, 94, 0.72)' : 'rgba(16, 185, 129, 0.72)',
      },
    };
  });
  const volMa5 = calcVolMA(klines, 5);
  const volMa10 = calcVolMA(klines, 10);

  // 给所有历史龙虎榜日期打上红底「榜」字 pin（当前选中日期放大高亮）
  const activeDate = data.date || '';
  const markPoints = (data.lhb_history || [])
    .filter((h) => dateIdx.has(h.date))
    .map((h) => {
      const idx = dateIdx.get(h.date);
      const isCur = h.date === activeDate;
      return {
        name: h.date,
        value: '榜',
        coord: [idx, klines[idx].high],
        symbol: 'circle',
        symbolSize: isCur ? 22 : 17,
        symbolOffset: [0, -12],
        itemStyle: {
          color: isCur ? '#e11d48' : 'rgba(244, 63, 94, 0.85)',
          borderColor: isCur ? '#fff' : 'rgba(255,255,255,0.6)',
          borderWidth: isCur ? 1.5 : 0.8,
        },
        label: {
          show: true,
          color: '#fff',
          fontSize: isCur ? 10 : 9,
          fontWeight: 700,
          formatter: '榜',
        },
      };
    });

  const activeMarkArea =
    activeDate && dateIdx.has(activeDate)
      ? {
          silent: true,
          itemStyle: { color: 'rgba(244, 63, 94, 0.12)' },
          data: [[{ xAxis: dateIdx.get(activeDate) }, { xAxis: dateIdx.get(activeDate) }]],
        }
      : undefined;

  chart.setOption({
    animation: false,
    axisPointer: { link: [{ xAxisIndex: 'all' }] },
    grid: [
      { left: 48, right: 12, top: 26, height: '55%' },
      { left: 48, right: 12, top: '70%', bottom: 22 },
    ],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: getCssVar('--surface-3'),
      borderColor: lineColor,
      textStyle: { color: getCssVar('--text'), fontSize: 11 },
      formatter: (params) => {
        const idx = params?.[0]?.dataIndex;
        if (idx === undefined || !klines[idx]) return '';
        const k = klines[idx];
        const prevClose = idx > 0 ? Number(klines[idx - 1].close) : Number(k.open);
        const chgPct = prevClose > 0 ? (((Number(k.close) - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
        const chgCls = Number(chgPct) >= 0 ? upColor : downColor;
        const ma5v = volMa5[idx];
        return `
          <div style="font-family:monospace;line-height:1.5">
            <div style="font-weight:700;margin-bottom:2px">${esc(k.date)}</div>
            <div>开 ${Number(k.open).toFixed(2)} · 收 <b style="color:${chgCls}">${Number(k.close).toFixed(2)} (${Number(chgPct) >= 0 ? '+' : ''}${chgPct}%)</b></div>
            <div>高 ${Number(k.high).toFixed(2)} · 低 ${Number(k.low).toFixed(2)}</div>
            <div>量能 <b>${fmtVolHand(k.vol)}</b>${ma5v !== null ? ` <span style="opacity:.75">(5日均 ${fmtVolHand(ma5v)})</span>` : ''}</div>
          </div>`;
      },
    },
    xAxis: [
      {
        type: 'category',
        data: shortDates,
        axisLine: { lineStyle: { color: lineColor } },
        axisLabel: { show: false },
        axisTick: { show: false },
      },
      {
        type: 'category',
        gridIndex: 1,
        data: shortDates,
        axisLine: { lineStyle: { color: lineColor } },
        axisLabel: { color: textColor, fontSize: 9 },
        axisTick: { show: false },
      },
    ],
    yAxis: [
      {
        scale: true,
        axisLabel: { color: textColor, fontSize: 9 },
        splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.4 } },
      },
      {
        gridIndex: 1,
        splitNumber: 2,
        axisLabel: {
          color: textColor,
          fontSize: 9,
          formatter: (v) => {
            const n = Number(v) || 0;
            if (n === 0) return '0';
            if (n >= 1e8) return `${(n / 1e8).toFixed(1)}亿`;
            if (n >= 1e4) return `${(n / 1e4).toFixed(0)}万`;
            return String(Math.round(n));
          },
        },
        axisLine: { show: false },
        splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.25 } },
      },
    ],
    series: [
      {
        name: '日K',
        type: 'candlestick',
        data: ohlc,
        itemStyle: { color: upColor, color0: downColor, borderColor: upColor, borderColor0: downColor },
        markPoint: { data: markPoints },
        markArea: activeMarkArea,
      },
      { name: 'MA5', type: 'line', data: calcMA(klines, 5), smooth: true, showSymbol: false, lineStyle: { width: 1, color: warnColor } },
      { name: 'MA10', type: 'line', data: calcMA(klines, 10), smooth: true, showSymbol: false, lineStyle: { width: 1, color: accentColor } },
      { name: 'MA20', type: 'line', data: calcMA(klines, 20), smooth: true, showSymbol: false, lineStyle: { width: 1, color: '#a78bfa' } },
      {
        name: '成交量',
        type: 'bar',
        xAxisIndex: 1,
        yAxisIndex: 1,
        data: vols,
        barMaxWidth: 8,
        markArea: activeMarkArea,
      },
      { name: 'VOL5', type: 'line', xAxisIndex: 1, yAxisIndex: 1, data: volMa5, smooth: true, showSymbol: false, lineStyle: { width: 1, color: warnColor, opacity: 0.85 } },
      { name: 'VOL10', type: 'line', xAxisIndex: 1, yAxisIndex: 1, data: volMa10, smooth: true, showSymbol: false, lineStyle: { width: 1, color: accentColor, opacity: 0.8 } },
    ],
  });

  // 点击红「榜」打点直接切换该日龙虎榜席位
  chart.on('click', (params) => {
    if (params.componentType === 'markPoint' && params.name) {
      openLhbStockModal(data.code, params.name);
    }
  });
}

function renderStockTlineIntoDom(dom, chartKey, tl) {
  if (!window.echarts || !dom || !tl) return;
  dom.innerHTML = '';
  const pal = {
    surface: getCssVar('--surface') || '#18181b',
    border: getCssVar('--border') || '#27272a',
    text: getCssVar('--text') || '#f4f4f5',
    muted: getCssVar('--text-muted') || '#a1a1aa',
    split: getCssVar('--border-subtle') || 'rgba(255,255,255,0.06)',
  };
  disposeChart(chartKey);
  const chart = window.echarts.init(dom);
  state.charts[chartKey] = chart;

  const times = tl.points.map((p) => p.time);
  const prices = tl.points.map((p) => p.price);
  const avgs = tl.points.map((p) => p.av_px);
  const vols = tl.points.map((p, i) => {
    const prevPx = i > 0 ? tl.points[i - 1].price : tl.preclose || p.price;
    return {
      value: p.vol,
      itemStyle: { color: p.price >= prevPx ? 'rgba(244,63,94,0.6)' : 'rgba(16,185,129,0.6)' },
    };
  });
  const pre = Number(tl.preclose) || prices[0] || 0;
  const lastPx = prices[prices.length - 1] ?? pre;
  const lineCol = lastPx >= pre ? '#f43f5e' : '#10b981';

  chart.setOption({
    animation: false,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: pal.surface,
      borderColor: pal.border,
      textStyle: { color: pal.text, fontSize: 11 },
      formatter: (params) => {
        const p = params?.[0];
        if (!p) return '';
        const pt = tl.points[p.dataIndex];
        const chg = pre > 0 ? (((pt.price - pre) / pre) * 100).toFixed(2) : '0.00';
        return `<div style="font-family:monospace"><div>${esc(pt.time)}</div><div>价格：<b>${pt.price.toFixed(2)}</b> (${Number(chg) >= 0 ? '+' : ''}${chg}%)</div><div>均价：${pt.av_px.toFixed(2)}</div></div>`;
      },
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }] },
    grid: [
      { left: 50, right: 14, top: 12, bottom: 68 },
      { left: 50, right: 14, top: '71%', bottom: 22 },
    ],
    xAxis: [
      { type: 'category', data: times, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { show: false }, axisTick: { show: false } },
      { type: 'category', gridIndex: 1, data: times, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 9, interval: Math.max(0, Math.floor(times.length / 4)) }, axisTick: { show: false } },
    ],
    yAxis: [
      {
        scale: true,
        axisLabel: { color: pal.muted, fontSize: 10, formatter: (v) => Number(v).toFixed(2) },
        splitLine: { lineStyle: { color: pal.split } },
      },
      { gridIndex: 1, axisLabel: { show: false }, axisLine: { show: false }, splitLine: { show: false } },
    ],
    series: [
      {
        name: '分时',
        type: 'line',
        data: prices,
        symbol: 'none',
        lineStyle: { color: lineCol, width: 1.8 },
        areaStyle: { color: lastPx >= pre ? 'rgba(244,63,94,0.12)' : 'rgba(16,185,129,0.12)' },
        markLine: pre > 0 ? {
          symbol: 'none',
          silent: true,
          label: { color: pal.muted, fontSize: 9, formatter: `昨收 ${pre.toFixed(2)}` },
          lineStyle: { color: pal.muted, type: 'dashed', width: 1 },
          data: [{ yAxis: pre }],
        } : undefined,
      },
      { name: '均价', type: 'line', data: avgs, symbol: 'none', lineStyle: { color: '#f59e0b', width: 1.2, type: 'dashed' } },
      { name: '量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: vols, barMaxWidth: 4 },
    ],
  });
}

function renderLhbModalKline(data) {
  const dom = document.getElementById('chart-lhb-kline');
  if (!dom) return;
  renderStockKlineIntoDom(dom, 'lhbKline', data);
}

async function loadAndRenderFpStockChart(code) {
  const dom = document.getElementById('chart-fp-stock-kline');
  if (!dom || !window.echarts) return;
  const cleanCode = String(code || '').replace(/^(sh|sz|bj)/i, '').trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    dom.innerHTML = `<div class="muted" style="padding:75px 0;text-align:center;font-size:12px">无效股票代码</div>`;
    return;
  }
  const mode = state.fpStockChartMode || 'kline';
  if (mode === 'kline') {
    let data = state.fpStockKlineCache[cleanCode];
    if (!data) {
      dom.innerHTML = `<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">正在加载 65 日前复权 K 线...</div>`;
      try {
        const res = await fetch(`/api/lhb/stock/${encodeURIComponent(cleanCode)}`);
        const json = await res.json();
        if (res.ok && json?.klines?.length) {
          data = json;
          state.fpStockKlineCache[cleanCode] = data;
        }
      } catch {
        data = null;
      }
    }
    const latestDom = document.getElementById('chart-fp-stock-kline');
    if (!latestDom || state.selectedFupanStock !== code || (state.fpStockChartMode || 'kline') !== 'kline') return;
    if (!data || !Array.isArray(data.klines) || !data.klines.length) {
      latestDom.innerHTML = `<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">暂未获取到该股日 K 线数据</div>`;
      return;
    }
    renderStockKlineIntoDom(latestDom, 'fpStockChart', data);
    return;
  }

  const days = mode === 'tline5' ? 5 : 1;
  const cacheKey = `${cleanCode}|${days}`;
  let tl = state.lhbTlineCache[cacheKey];
  if (!tl) {
    dom.innerHTML = `<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">正在加载${days === 5 ? ' 5 日' : '当日'}分时...</div>`;
    try {
      const res = await fetch(`/api/stock/tline?code=${encodeURIComponent(cleanCode)}&days=${days}`);
      tl = await res.json();
      if (res.ok && tl?.available) {
        state.lhbTlineCache[cacheKey] = tl;
      }
    } catch {
      tl = null;
    }
  }
  const latestDom = document.getElementById('chart-fp-stock-kline');
  if (!latestDom || state.selectedFupanStock !== code || state.fpStockChartMode !== mode) return;
  if (!tl || !tl.available || !Array.isArray(tl.points) || !tl.points.length) {
    latestDom.innerHTML = `<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">暂无${days === 5 ? ' 5 日' : '当日'}分时数据</div>`;
    return;
  }
  renderStockTlineIntoDom(latestDom, 'fpStockChart', tl);
}

function renderLhbModalBody() {
  const body = document.getElementById('lhb-modal-body');
  const titleEl = document.getElementById('lhb-modal-title');
  const codeEl = document.getElementById('lhb-modal-code');
  if (!body) return;

  const { code, loading, data } = state.lhbModal;
  if (titleEl) titleEl.textContent = data?.name || code || '--';
  if (codeEl) codeEl.textContent = data?.symbol || code || '--';

  if (loading) {
    body.innerHTML = `<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>正在拉取 65 日 K 线与席位明细...</p></div>`;
    return;
  }
  if (!data) {
    body.innerHTML = `<div class="fp-empty-card">暂未获取到该股龙虎榜详情</div>`;
    return;
  }

  const active = data.active || {};
  const hist = Array.isArray(data.lhb_history) ? data.lhb_history : [];
  const curIdx = hist.findIndex((h) => h.date === data.date);
  const olderDate = curIdx >= 0 && curIdx + 1 < hist.length ? hist[curIdx + 1].date : '';
  const newerDate = curIdx > 0 ? hist[curIdx - 1].date : '';

  const catCls = {
    inst: 'lhb-cat-inst',
    north: 'lhb-cat-north',
    youzi: 'lhb-cat-youzi',
    foreign: 'lhb-cat-foreign',
    quant: 'lhb-cat-quant',
    retail: 'lhb-cat-retail',
  };

  const renderSeatRows = (rows, primarySide) => {
    if (!rows || !rows.length) {
      return `<div class="dim" style="padding:10px;font-size:12px;text-align:center">暂无席位明细</div>`;
    }
    return rows
      .map((s) => {
        const shortName = String(s.name || '')
          .replace('证券股份有限公司', '')
          .replace('有限责任公司', '')
          .replace('证券营业部', '');
        const topAmt =
          primarySide === 'buy'
            ? `<span class="up mono"><strong>${fmtWan(s.buy_amt)}</strong></span>`
            : `<span class="down mono"><strong>${fmtWan(s.sell_amt)}</strong></span>`;
        const subAmt =
          primarySide === 'buy'
            ? s.sell_amt > 0
              ? `<span class="down mono">${fmtWan(s.sell_amt)}</span>`
              : `<span class="dim mono">0.00</span>`
            : s.buy_amt > 0
              ? `<span class="up mono">${fmtWan(s.buy_amt)}</span>`
              : `<span class="dim mono">0.00</span>`;
        return `
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${s.tag ? `<span class="lhb-cat-badge ${catCls[s.category] || 'lhb-cat-quant'}">${esc(s.tag)}</span>` : ''}
              <span style="line-height:1.3">${esc(shortName)}</span>
            </div>
            <div class="lhb-seat-amounts">${topAmt}${subAmt}</div>
          </div>`;
      })
      .join('');
  };

  const pct = Number(active.change_pct || 0);
  const net = Number(data.net_total || 0);
  const cMode = state.lhbChartMode || 'kline';
  const upReasonTxt = String(data.up_reason || '').trim();

  body.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${cMode === 'kline' ? 'active' : ''}" data-lhb-cmode="kline">日K (65日)</button>
        <button type="button" class="chip ${cMode === 'tline1' ? 'active' : ''}" data-lhb-cmode="tline1">当日分时</button>
        <button type="button" class="chip ${cMode === 'tline5' ? 'active' : ''}" data-lhb-cmode="tline5">5日分时</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${cMode === 'kline' ? '前复权 · 量能VOL5/10 · 红「榜」可点' : cMode === 'tline1' ? '腾讯分钟 + 均价线' : '财联社 5 日分时'}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:255px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">收盘</span>
        <strong class="mono ${pct >= 0 ? 'up' : 'down'}">${Number(active.close || 0).toFixed(2)}</strong>
        <strong class="mono ${pct >= 0 ? 'up' : 'down'}">${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${olderDate ? '' : 'disabled'} style="padding:2px 8px" title="上一上榜日">◀</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${hist
            .map(
              (h) =>
                `<option value="${esc(h.date)}" ${h.date === data.date ? 'selected' : ''}>${esc(h.date)}${h.is_3day ? ' (3日)' : ''}</option>`
            )
            .join('')}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${newerDate ? '' : 'disabled'} style="padding:2px 8px" title="下一上榜日">▶</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">流通市值</span> <strong class="mono">${active.free_cap ? fmtYiOrWan(active.free_cap) : '--'}</strong></div>
      <div><span class="muted">换手率</span> <strong class="mono">${active.turnover_pct ? `${active.turnover_pct.toFixed(2)}%` : '--'}</strong></div>
      <div><span class="muted">今日净买</span> <strong class="mono ${net >= 0 ? 'up' : 'down'}">${net >= 0 ? '+' : ''}${fmtYiOrWan(net)}</strong></div>
      <div><span class="muted">成交额</span> <strong class="mono">${active.accum_amount ? fmtYiOrWan(active.accum_amount) : '--'}</strong></div>
    </div>

    ${upReasonTxt ? `<div class="lhb-reason-box"><strong>核心逻辑：</strong>${esc(upReasonTxt)}</div>` : ''}
    ${active.reason ? `<div class="dim" style="font-size:11px;padding:0 2px">上榜理由：<span style="color:var(--text-muted)">${esc(active.reason)}</span>（共 ${hist.length} 次上榜 · 可点 K 线上红「榜」切换日期）</div>` : ''}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>买入营业部（Top 5）</span>
        <span>金额(万) · 上买下卖</span>
      </div>
      ${renderSeatRows(data.seats?.buy, 'buy')}
      <div class="lhb-seat-footer">
        <span class="muted">买入总计</span>
        <span class="up mono">${fmtWan(data.buy_total)} 万元</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>卖出营业部（Top 5）</span>
        <span>金额(万) · 上卖下买</span>
      </div>
      ${renderSeatRows(data.seats?.sell, 'sell')}
      <div class="lhb-seat-footer">
        <span class="muted">卖出总计</span>
        <span class="down mono">${fmtWan(data.sell_total)} 万元</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">看完整 K 线分析 →</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ 加入观察池</button>
    </div>
  `;

  body.querySelectorAll('[data-lhb-cmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-lhb-cmode') || 'kline';
      state.lhbChartMode = mode;
      renderLhbModalBody();
    });
  });
  document.getElementById('lhb-date-older')?.addEventListener('click', () => {
    if (olderDate) openLhbStockModal(data.code, olderDate);
  });
  document.getElementById('lhb-date-newer')?.addEventListener('click', () => {
    if (newerDate) openLhbStockModal(data.code, newerDate);
  });
  document.getElementById('lhb-date-select')?.addEventListener('change', (e) => {
    if (e.target.value) openLhbStockModal(data.code, e.target.value);
  });
  document.getElementById('lhb-modal-kline')?.addEventListener('click', () => {
    closeLhbStockModal();
    jumpToFocusByName(data.name, data.symbol);
  });
  document.getElementById('lhb-modal-wl')?.addEventListener('click', async () => {
    if (!(await ensureSignedIn())) return;
    const seatTags = [...new Set([...(data.seats?.buy || []), ...(data.seats?.sell || [])].map((x) => x.tag).filter(Boolean))];
    try {
      await addWatchlistItem({
        code: data.symbol || data.code,
        name: data.name,
        sector: seatTags.length ? `龙虎榜:${seatTags.slice(0, 3).join('/')}` : '龙虎榜',
        entryPlan: '核验次日溢价与机构/游资承接力度',
        stopLoss: `跌破龙虎榜当日收盘价 ${Number(active.close || 0).toFixed(2)} 元防守`,
        positionPlan: '待定',
        status: 'watching',
        note: String(upReasonTxt || active.reason || '').slice(0, 180),
      });
      showToast(`已将 ${data.name} 加入云端观察池`);
    } catch {
      showToast('加入失败，请确认登录状态', 3500);
    }
  });

  if (cMode === 'kline') {
    setTimeout(() => renderLhbModalKline(data), 30);
  } else {
    setTimeout(() => loadAndRenderLhbTline(data.code, cMode === 'tline5' ? 5 : 1), 30);
  }
}

async function loadAndRenderLhbTline(code, days = 1) {
  const dom = document.getElementById('chart-lhb-kline');
  if (!dom || !window.echarts) return;
  const cacheKey = `${code}|${days}`;
  let tl = state.lhbTlineCache[cacheKey];
  if (!tl) {
    dom.innerHTML = `<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">正在加载${days === 5 ? ' 5 日' : '当日'}分时...</div>`;
    try {
      const res = await fetch(`/api/stock/tline?code=${encodeURIComponent(code)}&days=${days}`);
      tl = await res.json();
      if (res.ok && tl?.available) {
        state.lhbTlineCache[cacheKey] = tl;
      }
    } catch {
      tl = null;
    }
  }
  const latestDom = document.getElementById('chart-lhb-kline');
  if (!latestDom || state.lhbChartMode === 'kline') return;
  if (!tl || !tl.available || !Array.isArray(tl.points) || !tl.points.length) {
    latestDom.innerHTML = `<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">暂无${days === 5 ? ' 5 日' : '当日'}分时数据</div>`;
    return;
  }
  // 如果当前弹窗之前没拿到 up_reason，顺手补进界面
  if (tl.up_reason && state.lhbModal.data && !state.lhbModal.data.up_reason && state.lhbModal.code === code) {
    state.lhbModal.data.up_reason = tl.up_reason;
  }
  renderStockTlineIntoDom(latestDom, 'lhbKline', tl);
}

async function openLhbStockModal(code, date = '', preferredChart = 'kline') {
  const modal = document.getElementById('lhb-detail-modal');
  if (!modal) return;
  const cleanCode = String(code || '').replace(/^(sh|sz|bj)/i, '').trim();
  if (!cleanCode) return;

  state.lhbChartMode = preferredChart || 'kline';
  modal.classList.remove('hidden');
  state.lhbModal = { code: cleanCode, date, data: state.lhbModal.code === cleanCode ? state.lhbModal.data : null, loading: true };
  renderLhbModalBody();

  try {
    const qs = date ? `?date=${encodeURIComponent(date)}` : '';
    const res = await fetch(`/api/lhb/stock/${encodeURIComponent(cleanCode)}${qs}`);
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || '加载失败');
    state.lhbModal = { code: cleanCode, date: json.date, data: json, loading: false };
    renderLhbModalBody();
  } catch (err) {
    state.lhbModal = { code: cleanCode, date, data: null, loading: false };
    renderLhbModalBody();
    showToast(err?.message || '获取单股龙虎榜详情失败', 3000);
  }
}

function closeLhbStockModal() {
  document.getElementById('lhb-detail-modal')?.classList.add('hidden');
  disposeChart('lhbKline');
}

function renderPlateModalBody() {
  const titleEl = document.getElementById('plate-modal-title');
  const subEl = document.getElementById('plate-modal-sub');
  const body = document.getElementById('plate-modal-body');
  if (!body) return;
  const pm = state.plateModal || {};
  if (titleEl) titleEl.textContent = pm.name || pm.code || '板块详情';
  if (subEl) subEl.textContent = pm.data?.total ? `成分股 ${pm.data.total} 只` : '财联社成分股';

  if (pm.loading) {
    body.innerHTML = `<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">正在加载板块成分股与人气龙头...</div>`;
    return;
  }
  const d = pm.data;
  if (!d || !d.available) {
    body.innerHTML = `<div class="fp-empty-card">暂无该板块成分股数据，请稍后重试</div>`;
    return;
  }

  const popHtml = Array.isArray(d.popular) && d.popular.length
    ? `
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge badge-up">人气龙头</span>
        ${d.popular
          .map(
            (p) => `
          <button type="button" class="stock-pill" data-pm-tline="${esc(p.code)}" data-pm-name="${esc(p.name)}">
            ${esc(p.name)} <span class="mono ${String(p.change).startsWith('-') ? 'down' : 'up'}" style="font-size:10px">${esc(p.change || '')}</span>
          </button>`
          )
          .join('')}
      </div>`
    : '';

  body.innerHTML = `
    ${popHtml}
    <div class="table-wrap" style="max-height:58vh;overflow-y:auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>股票 / 业务亮点</th>
            <th style="text-align:right">现价</th>
            <th style="text-align:right">涨幅</th>
            <th style="text-align:right">流通市值</th>
            <th style="text-align:center">看盘</th>
          </tr>
        </thead>
        <tbody>
          ${(d.stocks || [])
            .map((s) => `
            <tr>
              <td style="min-width:170px">
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <strong>${esc(s.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${esc(s.code)}</span>
                  ${s.is_core ? `<span class="badge badge-warn" style="font-size:9px;padding:1px 4px">核心</span>` : ''}
                </div>
                ${s.assoc_desc ? `<div class="dim" style="font-size:10.5px;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(s.assoc_desc)}</div>` : ''}
              </td>
              <td class="mono" style="text-align:right">${esc(s.last_px)}</td>
              <td class="mono ${s.change_num >= 0 ? 'up' : 'down'}" style="text-align:right;font-weight:700">${esc(s.change)}</td>
              <td class="mono muted" style="text-align:right;font-size:11px">${esc(s.float_cap || '--')}</td>
              <td style="text-align:center;white-space:nowrap">
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-tline="${esc(s.code)}" data-pm-name="${esc(s.name)}">分时</button>
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-kline="${esc(s.name)}" data-pm-symbol="${esc(s.symbol || s.code)}">K线</button>
              </td>
            </tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  body.querySelectorAll('[data-pm-tline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = btn.getAttribute('data-pm-tline');
      if (c) {
        closePlateDrillModal();
        openLhbStockModal(c, '', 'tline1');
      }
    });
  });
  body.querySelectorAll('[data-pm-kline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nm = btn.getAttribute('data-pm-kline') || '';
      const sym = btn.getAttribute('data-pm-symbol') || '';
      closePlateDrillModal();
      jumpToFocusByName(nm, sym);
    });
  });
}

async function openPlateDrillModal(plateCode, plateName = '') {
  const modal = document.getElementById('plate-drill-modal');
  if (!modal || !plateCode) return;
  modal.classList.remove('hidden');
  state.plateModal = { code: plateCode, name: plateName || plateCode, data: null, loading: true };
  renderPlateModalBody();
  try {
    const res = await fetch(`/api/cls/plate/${encodeURIComponent(plateCode)}?name=${encodeURIComponent(plateName || '')}`);
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || '加载失败');
    state.plateModal = { code: plateCode, name: plateName || json.plate_name || plateCode, data: json, loading: false };
    renderPlateModalBody();
  } catch (err) {
    state.plateModal = { code: plateCode, name: plateName || plateCode, data: null, loading: false };
    renderPlateModalBody();
    showToast(err?.message || '板块成分股加载失败', 3000);
  }
}

function closePlateDrillModal() {
  document.getElementById('plate-drill-modal')?.classList.add('hidden');
}

function stepLhbModalStock(delta) {
  const items = state.fupanla?.lhb?.items || [];
  if (!items.length || !state.lhbModal.code) return;
  const idx = items.findIndex((x) => x.code === state.lhbModal.code);
  const nextIdx = idx < 0 ? 0 : (idx + delta + items.length) % items.length;
  openLhbStockModal(items[nextIdx].code, state.fupanla?.lhb?.date || '');
}

function parseHeightVal(raw) {
  const m = String(raw ?? '').match(/(\d+)/);
  return m ? Number(m[1]) : 0;
}

function renderMaxHeightChart(elId, chartKey) {
  if (!window.echarts || !state.snapshot) return;
  const dom = document.getElementById(elId);
  if (!dom) return;
  const hist = [...(state.snapshot.history || [])].reverse();
  if (!hist.length) return;

  disposeChart(chartKey);
  const chart = window.echarts.init(dom);
  state.charts[chartKey] = chart;

  const textColor = getCssVar('--text-muted');
  const lineColor = getCssVar('--border');
  const upColor = getCssVar('--up');
  const accentColor = getCssVar('--accent');

  const rawZts = hist.map((x) => Number(x.zt_count) || 0);
  const normalZts = rawZts.filter((v) => v > 0 && v <= 300);
  const maxNormalZt = normalZts.length ? Math.max(...normalZts) : 120;
  const ztAxisMax = Math.max(100, Math.ceil((maxNormalZt * 1.25) / 20) * 20);

  chart.setOption({
    animation: false,
    grid: { left: 32, right: 38, top: 24, bottom: 26 },
    legend: {
      top: 0,
      textStyle: { color: textColor, fontSize: 10 },
      data: ['最高连板', '涨停家数'],
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: getCssVar('--surface-3'),
      borderColor: lineColor,
      textStyle: { color: getCssVar('--text'), fontSize: 12 },
      formatter: (params) => {
        const idx = params?.[0]?.dataIndex ?? 0;
        const row = hist[idx];
        if (!row) return '';
        const hVal = parseHeightVal(row.max_height);
        const ztRaw = Number(row.zt_count) || 0;
        const ztNote = ztRaw > ztAxisMax ? ' <span style="color:#f59e0b">（上游极值，柱高已截顶）</span>' : '';
        return `
          <div style="font-weight:700;margin-bottom:2px">${esc(row.date)}</div>
          <div>最高连板：<strong style="color:${upColor}">${hVal}板</strong>${row.top_stock ? `（${esc(row.top_stock)}）` : ''}</div>
          <div>涨停家数：<strong>${ztRaw}</strong> 家${ztNote} · 跌停 ${esc(row.dt_count ?? 0)} 家</div>
          <div>情绪度：${esc(row.degree ?? '--')} 分（${esc(row.status || '')}）</div>`;
      },
    },
    xAxis: {
      type: 'category',
      data: hist.map((x) => String(x.date || '').slice(5)),
      axisLabel: { color: textColor, fontSize: 10 },
      axisLine: { lineStyle: { color: lineColor } },
    },
    yAxis: [
      {
        type: 'value',
        name: '板',
        nameTextStyle: { color: textColor, fontSize: 10 },
        minInterval: 1,
        axisLabel: { color: textColor, fontSize: 10, formatter: '{value}' },
        splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.45 } },
      },
      {
        type: 'value',
        name: '家',
        max: ztAxisMax,
        nameTextStyle: { color: textColor, fontSize: 10 },
        axisLabel: { color: textColor, fontSize: 10 },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '涨停家数',
        type: 'bar',
        yAxisIndex: 1,
        barMaxWidth: 12,
        data: rawZts.map((v) => ({
          value: Math.min(v, ztAxisMax),
          itemStyle: {
            color: v > ztAxisMax ? '#f59e0b' : accentColor,
            opacity: v > ztAxisMax ? 0.55 : 0.3,
            borderRadius: [2, 2, 0, 0],
          },
        })),
      },
      {
        name: '最高连板',
        type: 'line',
        yAxisIndex: 0,
        smooth: false,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: upColor, width: 2.2 },
        itemStyle: { color: upColor },
        label: {
          show: true,
          position: 'top',
          color: upColor,
          fontSize: 9,
          formatter: (p) => (p.value > 0 ? `${p.value}` : ''),
        },
        areaStyle: {
          color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(244, 63, 94, 0.22)' },
            { offset: 1, color: 'rgba(244, 63, 94, 0.02)' },
          ]),
        },
        data: hist.map((x) => parseHeightVal(x.max_height)),
      },
    ],
  });

  chart.on('click', (params) => {
    const target = hist[params.dataIndex];
    if (target && target.date) loadSnapshotByDate(target.date);
  });
}

function jumpToFocusByName(name, code = '') {
  const focusList = Array.isArray(state.snapshot?.focus) ? state.snapshot.focus : [];
  const hit = focusList.find(
    (f) => (code && f.code === code) || (name && f.name === name)
  );
  if (hit) {
    state.selectedFocusCode = hit.code;
    state.accountSub = 'focus';
    renderAccount();
    renderFocus();
    switchTab('account');
    showToast(`已定位 ${hit.name} 日 K 线`);
  } else {
    state.accountSub = 'focus';
    renderAccount();
    switchTab('account');
    setTimeout(() => {
      const codeInput = document.getElementById('wl-code');
      const nameInput = document.getElementById('wl-name');
      if (codeInput && code) codeInput.value = code;
      if (nameInput && name) nameInput.value = name;
    }, 60);
    showToast(`${name || code} 暂未含 K 线快照，已为你预填至新增观察池表单`, 3500);
  }
}

function renderMoodCharts() {
  if (!window.echarts || !state.snapshot) return;
  const textColor = getCssVar('--text-muted');
  const lineColor = getCssVar('--border');
  const upColor = getCssVar('--up');
  const downColor = getCssVar('--down');
  const warnColor = getCssVar('--warn');

  // 近30日情绪曲线（关闭渐进动画，切页签秒显完整序列）
  const histEl = document.getElementById('chart-history');
  if (histEl) {
    disposeChart('history');
    const hist = [...(state.snapshot.history || [])].reverse();
    const chart = window.echarts.init(histEl);
    state.charts.history = chart;
    chart.setOption({
      animation: false,
      grid: { left: 32, right: 14, top: 18, bottom: 26 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: getCssVar('--surface-3'),
        borderColor: lineColor,
        textStyle: { color: getCssVar('--text'), fontSize: 12 },
      },
      xAxis: {
        type: 'category',
        data: hist.map((x) => String(x.date || '').slice(5)),
        axisLabel: { color: textColor, fontSize: 10 },
        axisLine: { lineStyle: { color: lineColor } },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: textColor, fontSize: 10 },
        splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.5 } },
      },
      series: [
        {
          name: '情绪度',
          type: 'line',
          smooth: true,
          symbolSize: 5,
          data: hist.map((x) => Number(x.degree) || 0),
          lineStyle: { color: warnColor, width: 2 },
          itemStyle: { color: warnColor },
          areaStyle: {
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(245, 158, 11, 0.28)' },
              { offset: 1, color: 'rgba(245, 158, 11, 0.02)' },
            ]),
          },
          markLine: {
            silent: true,
            symbol: 'none',
            label: { show: false },
            data: [
              { yAxis: 80, lineStyle: { color: upColor, type: 'dashed', width: 1 } },
              { yAxis: 25, lineStyle: { color: downColor, type: 'dashed', width: 1 } },
            ],
          },
        },
      ],
    });
    chart.on('click', (params) => {
      const target = hist[params.dataIndex];
      if (target && target.date) loadSnapshotByDate(target.date);
    });
  }

  // 涨跌分布直方图
  const distEl = document.getElementById('chart-dist');
  if (distEl) {
    disposeChart('dist');
    const bins = state.snapshot.mood?.distribution_bins || {};
    const labels = ['跌停', '<-8', '-8~-6', '-6~-4', '-4~-2', '-2~0', '平', '0~2', '2~4', '4~6', '6~8', '>8', '涨停'];
    const vals = [
      bins.down_num || 0,
      bins.down_10 || 0,
      bins.down_8 || 0,
      bins.down_6 || 0,
      bins.down_4 || 0,
      bins.down_2 || 0,
      bins.flat_num || 0,
      bins.up_2 || 0,
      bins.up_4 || 0,
      bins.up_6 || 0,
      bins.up_8 || 0,
      bins.up_10 || 0,
      bins.up_num || 0,
    ];
    const chart = window.echarts.init(distEl);
    state.charts.dist = chart;
    chart.setOption({
      animation: false,
      grid: { left: 36, right: 12, top: 18, bottom: 28 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: getCssVar('--surface-3'),
        borderColor: lineColor,
        textStyle: { color: getCssVar('--text'), fontSize: 12 },
      },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { color: textColor, fontSize: 9, interval: 0, rotate: 28 },
        axisLine: { lineStyle: { color: lineColor } },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: textColor, fontSize: 10 },
        splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.5 } },
      },
      series: [
        {
          type: 'bar',
          data: vals.map((v, idx) => ({
            value: v,
            itemStyle: {
              color: idx < 6 ? downColor : idx === 6 ? textColor : upColor,
              borderRadius: [3, 3, 0, 0],
            },
          })),
        },
      ],
    });
  }
}

// ---------- Tab 2 辅助：官方严重异动进度条 + 精简抱团主线 ----------
function renderOfficialAbnormalPanelHTML() {
  const abn = state.fupanla?.abnormal || state.snapshot?.dingpan_lite?.abnormal || null;
  if (!abn || !abn.available) {
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">官方严重异动触线进度条</div>
          <span class="badge badge-neutral">暂无直连数据</span>
        </div>
        <div class="muted" style="font-size:12px">当前交易日快照暂未附带严重异动偏离值列表，可使用下方速算器测算。</div>
      </div>`;
  }

  const seen = new Set();
  const rows = [];
  const collect = (list, label) => {
    (list || []).forEach((x) => {
      const key = `${x.code}|${x.rule_short}|${x.window_days}`;
      if (seen.has(key)) return;
      seen.add(key);
      rows.push({ ...x, _badge: label });
    });
  };
  collect(abn.tomorrow_triggers, '明日预警');
  collect(abn.today_triggers, '今日触线');
  collect(abn.hot_deviation, '高偏离');
  collect(abn.zdjk_list, '重点监控');

  if (!rows.length) {
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">官方严重异动触线进度条</div>
          <span class="badge badge-down">今日无逼近红线标的</span>
        </div>
        <div class="muted" style="font-size:12px">基准日 ${esc(abn.date || '--')} · 全市场暂无严重异动即将触线预警。</div>
      </div>`;
  }

  return `
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">开盘啦官方严重异动触线进度条</div>
        <span class="panel-sub mono">基准 ${esc(abn.date || '--')} · 共 ${esc(rows.length)} 条</span>
      </div>
      <div class="grid-2">
        ${rows
          .map((x) => {
            const ruleStr = String(x.rule_short || '');
            const threshold = ruleStr.includes('200') ? 200 : 100;
            const dev = Math.max(0, Number(x.deviation_pct) || 0);
            const pctWidth = Math.min(100, (dev / threshold) * 100);
            const tone = pctWidth >= 90 || x.is_triggered ? 'danger' : pctWidth >= 75 ? 'warn' : '';
            const req = Number(x.required_change_pct);
            const reqText = Number.isFinite(req) ? `${req >= 0 ? '+' : ''}${req.toFixed(2)}%` : '--';
            const trigPx = Number(x.trigger_price) > 0 ? `${Number(x.trigger_price).toFixed(2)}元` : '--';
            return `
              <div class="mini-card clickable" data-jump-name="${esc(x.name)}" data-jump-code="${esc(x.symbol || x.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${esc(x.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${esc(x.code)}</span>
                    ${x.tag ? `<span class="badge badge-neutral" style="margin-left:5px">${esc(x.tag)}</span>` : ''}
                  </div>
                  <span class="badge ${tone === 'danger' ? 'badge-up' : tone === 'warn' ? 'badge-warn' : 'badge-down'}">${esc(x._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${esc(ruleStr || `${threshold}%规则`)}（第${esc(x.window_days || '--')}日）</span>
                  <strong class="${tone === 'danger' ? 'up' : tone === 'warn' ? 'warn' : 'down'}">${dev.toFixed(2)}% / ${threshold}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${tone}" style="width:${pctWidth.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  触线涨幅：<strong class="up mono">${reqText}</strong> · 触线价：<strong class="mono">${trigPx}</strong>
                  ${x.space_pct != null ? ` · 剩余空间 <span class="mono">${Number(x.space_pct).toFixed(2)}%</span>` : ''}
                </div>
              </div>`;
          })
          .join('')}
      </div>
    </div>`;
}

function renderCompactCrowdingHTML() {
  const c = state.snapshot?.crowding || {};
  const mt = c.monitor_tracks || {};
  const cmp = state.snapshot?.strategy?.crowding_monitor_plan || null;
  const ranked = mt.sectors_ranked || [];
  const dragons = mt.space_dragons || [];
  const cores = mt.trend_cores || [];
  const broken = mt.broken_recovery || [];
  const bonds = mt.speculative_bonds || [];

  const cmpHtml =
    cmp && cmp.headline
      ? `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">${esc(cmp.title || '抱团方向与风控锚点')}</div>
          ${cmp.primary_sector ? `<span class="badge badge-warn">观察主线 · ${esc(cmp.primary_sector)}</span>` : ''}
        </div>
        <div class="alert-bar amber"><strong>${esc(cmp.headline)}</strong></div>
        ${cmp.stance ? `<p class="item-desc" style="margin-top:8px">${esc(cmp.stance)}</p>` : ''}
        ${
          (cmp.stock_rows || []).length
            ? `
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table">
              <thead><tr><th>锚定标的</th><th>定位</th><th>判断结论</th><th>主触发条件</th></tr></thead>
              <tbody>
                ${cmp.stock_rows
                  .map(
                    (row) => `
                  <tr class="clickable" data-jump-name="${esc(row.name)}" data-jump-code="${esc(row.code || '')}">
                    <td><strong>${esc(row.name)}</strong> <span class="mono dim">${esc(row.code || '')}</span></td>
                    <td><span class="badge badge-neutral">${esc(row.sector || '')}</span></td>
                    <td style="font-size:12px">${esc(row.verdict || '')}</td>
                    <td style="font-size:12px" class="muted">${esc(row.trigger || '')}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
            : ''
        }
        ${
          (cmp.opp_scenarios || []).length
            ? `
          <div class="grid-2" style="margin-top:10px">
            ${cmp.opp_scenarios
              .map(
                (sc) => `
              <div class="mini-card">
                <div class="item-top">
                  <strong>${esc(sc.title)}</strong>
                  <span class="badge badge-accent">${esc(sc.action || '')}</span>
                </div>
                <div class="item-desc">触发：${esc(sc.trigger || '')}</div>
                ${sc.invalid ? `<div class="item-desc down">失效：${esc(sc.invalid)}</div>` : ''}
              </div>`
              )
              .join('')}
          </div>`
            : ''
        }
      </div>`
      : '';

  const ladderTracksHtml =
    dragons.length || cores.length || broken.length || bonds.length || ranked.length
      ? `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">抱团梯队与板块强度</div>
          <span class="panel-sub mono">基准 ${esc(mt.baseline_date || '')}</span>
        </div>
        ${
          ranked.length
            ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>板块名称</th><th>阶段定性</th><th>涨停/晋级</th><th>最高板</th><th>上涨占比</th><th>强度分</th></tr></thead>
              <tbody>
                ${ranked
                  .slice(0, 8)
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${esc(r.name)}</strong></td>
                    <td><span class="badge ${String(r.sector_type || '').includes('主升') ? 'badge-up' : 'badge-warn'}">${esc(r.sector_type || '--')}</span></td>
                    <td class="mono">${esc(r.count ?? 0)} / ${esc(r.continuation_count ?? 0)}</td>
                    <td class="mono">${esc(r.max_height ?? 0)}板</td>
                    <td class="mono ${Number(r.sector_up_ratio_pct) >= 50 ? 'up' : 'down'}">${Number(r.sector_up_ratio_pct || 0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(r.composite_score || 0).toFixed(1)}</strong></td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
            : ''
        }
        ${
          dragons.length
            ? `
          <details class="details-toggle" open>
            <summary>空间龙梯队（${dragons.length} 只）</summary>
            <div class="faucet-grid">
              ${dragons
                .slice(0, 6)
                .map(
                  (d) => `
                <div class="mini-card clickable" data-jump-name="${esc(d.name)}" data-jump-code="${esc(d.code || '')}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${esc(d.name)} <span class="mono dim">${esc(d.limit_streak || '')}板</span></strong>
                    <span class="mono ${Number(d.r1) >= 0 ? 'up' : 'down'}">${Number(d.r1) >= 0 ? '+' : ''}${Number(d.r1 || 0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${esc(d.sector || '')} · 成交 ${Number(d.amount_yi || 0).toFixed(2)}亿</div>
                </div>`
                )
                .join('')}
            </div>
          </details>`
            : ''
        }
        ${
          cores.length
            ? `
          <details class="details-toggle">
            <summary>容量中军核心（${cores.length} 只）</summary>
            <div class="faucet-grid">
              ${cores
                .slice(0, 6)
                .map(
                  (d) => `
                <div class="mini-card clickable" data-jump-name="${esc(d.name)}" data-jump-code="${esc(d.code || '')}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${esc(d.name)}</strong>
                    <span class="mono ${Number(d.r1) >= 0 ? 'up' : 'down'}">${Number(d.r1) >= 0 ? '+' : ''}${Number(d.r1 || 0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${esc(d.sector || '')} · 5日 ${Number(d.r5 || 0).toFixed(1)}% · 成交 ${Number(d.amount_yi || 0).toFixed(2)}亿</div>
                </div>`
                )
                .join('')}
            </div>
          </details>`
            : ''
        }
        ${
          broken.length
            ? `
          <details class="details-toggle">
            <summary>断板核心观察（${broken.length} 只）</summary>
            <div class="faucet-grid">
              ${broken
                .slice(0, 6)
                .map(
                  (d) => `
                <div class="mini-card clickable" data-jump-name="${esc(d.name)}" data-jump-code="${esc(d.code || '')}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${esc(d.name)}</strong>
                    <span class="badge badge-neutral">${esc(d.stage || '待验')}</span>
                  </div>
                  <div class="item-desc">当日 <span class="${Number(d.r1) >= 0 ? 'up' : 'down'}">${Number(d.r1 || 0).toFixed(2)}%</span> · 5日 ${Number(d.r5 || 0).toFixed(1)}%</div>
                </div>`
                )
                .join('')}
            </div>
          </details>`
            : ''
        }
        ${
          bonds.length
            ? `
          <details class="details-toggle">
            <summary>活跃投机转债与强赎监测（${bonds.length} 只）</summary>
            <div class="faucet-grid">
              ${bonds
                .map(
                  (b) => `
                <div class="mini-card">
                  <div class="item-top">
                    <strong>${esc(b.name)} <span class="mono dim">${esc(b.code || '')}</span></strong>
                    <span class="mono ${Number(b.bond_r1) >= 0 ? 'up' : 'down'}">${Number(b.bond_r1) >= 0 ? '+' : ''}${Number(b.bond_r1 || 0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${esc(b.stock_name || '')} · 溢价 ${Number(b.premium_pct || 0).toFixed(1)}% · 成交 ${Number(b.amount_yi || 0).toFixed(1)}亿</div>
                </div>`
                )
                .join('')}
            </div>
          </details>`
            : ''
        }
      </div>`
      : '';

  return cmpHtml + ladderTracksHtml;
}

// ---------- Tab 3: 异动雷达与预案 ----------
function computeAbnormalSim(c) {
  const rate = c.limitPct / 100;
  const close = Math.max(0.01, Number(c.close) || 10);
  const ret10 = Number(c.ret10) || 0;
  const ret30 = Number(c.ret30) || 0;
  const base10 = close / (1 + ret10 / 100);
  const base30 = close / (1 + ret30 / 100);
  const rows = [];
  for (let n = 1; n <= 3; n += 1) {
    const simPx = close * Math.pow(1 + rate, n);
    const simRet10 = (simPx / base10 - 1) * 100;
    const simRet30 = (simPx / base30 - 1) * 100;
    const safety10 = 100 - simRet10;
    const safety30 = 200 - simRet30;
    let level = 'safe';
    let label = '安全垫充裕';
    if (safety10 <= 0 || safety30 <= 0) {
      level = 'danger';
      label = '触发严重异动红线';
    } else if (safety10 < 15 || safety30 < 25) {
      level = 'warn';
      label = '逼近红线·防主动断板';
    }
    rows.push({ n, simPx, simRet10, simRet30, safety10, safety30, level, label });
  }
  return rows;
}

function renderCalcResultHTML() {
  const rows = computeAbnormalSim(state.calc);
  return rows
    .map(
      (r) => `
    <div class="calc-card ${r.level}">
      <div class="item-top">
        <strong class="mono">+${r.n} 板</strong>
        <span class="mono ${r.level === 'danger' ? 'up' : r.level === 'warn' ? 'warn' : 'down'}">${r.simPx.toFixed(2)}元</span>
      </div>
      <div class="item-desc mono">10日 ${r.simRet10 >= 0 ? '+' : ''}${r.simRet10.toFixed(1)}% (余${r.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30日 ${r.simRet30 >= 0 ? '+' : ''}${r.simRet30.toFixed(1)}% (余${r.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${r.level === 'danger' ? 'badge-up' : r.level === 'warn' ? 'badge-warn' : 'badge-down'}">${r.label}</span></div>
    </div>`
    )
    .join('');
}

function renderProSectionHTML(st) {
  const counts = st.pro_counts || {};
  if (!state.user) {
    return `
      <div class="locked-box">
        <strong>登录后解锁完整三战法作战室</strong>
        <p class="muted" style="font-size:12px">包含 ${esc(counts.stockTargets || 0)} 组股票核心买点/止损预案、${esc(counts.cbTargets || 0)} 只可转债 T+0 套利池与晨会作战卡片。</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">使用 Google 账号登录解锁</button>
      </div>`;
  }

  const pro = state.proData;
  if (!pro) {
    return `<div class="muted" style="font-size:12px;padding:8px 0">正在核验会员权限...</div>`;
  }

  if (!pro.unlocked) {
    const sample = pro.previewStockTargets?.[0];
    return `
      ${
        sample
          ? `
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>【示例预览】${esc(sample.role)} · ${esc(sample.name)}</strong>
            <span class="badge badge-neutral">体验版仅开放1条</span>
          </div>
          <div class="item-desc">${esc(sample.metric || '')}</div>
        </div>`
          : ''
      }
      <div class="locked-box">
        <strong>升级标准/VIP 解锁全部 ${esc(counts.stockTargets || 0)} 组战法 + 转债 T+0 + 晨会作战卡</strong>
        <p class="muted" style="font-size:12px">当前账户等级：体验版（free）。请前往「复盘账户」页面输入激活码升级，实时生效。</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">去输入激活码升级</button>
      </div>`;
  }

  const stocksHtml = (pro.baotuan_stock_targets || [])
    .map(
      (g) => `
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${esc(g.role)} · ${esc(g.name)}</strong>
        <span class="badge badge-up">${esc(g.sector || '')}</span>
      </div>
      <div class="item-desc">${esc(g.metric || '')}</div>
      ${(g.stock_details || [])
        .map(
          (d) => `
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-size:12px">
          <div class="item-top">
            <strong>${esc(d.name)} <span class="mono dim">${esc(d.code)}</span></strong>
            <span class="badge badge-neutral">${esc(d.badge || '')}</span>
          </div>
          <div class="item-desc mono">${esc(d.metrics || '')}</div>
          <div class="item-desc"><span class="up"><strong>买入触发：</strong></span>${esc(d.buy_trigger || '')}</div>
          <div class="item-desc"><span class="down"><strong>止损底线：</strong></span>${esc(d.stop_loss || '')}</div>
        </div>`
        )
        .join('')}
    </div>`
    )
    .join('');

  const cbHtml =
    pro.vipUnlocked && (pro.baotuan_cb_targets || []).length
      ? `
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP · 可转债 T+0 套利共振池</h4>
      <div class="grid-2">
        ${pro.baotuan_cb_targets
          .map(
            (cb) => `
          <div class="mini-card">
            <div class="item-top">
              <strong>${esc(cb.bond_name)} <span class="mono dim">${esc(cb.bond_code)}</span></strong>
              <span class="badge badge-up">${esc(cb.pos || 'T+0')}</span>
            </div>
            <div class="item-desc">${esc(cb.stock_name)} · ${esc(cb.stock_pct)}</div>
            <div class="item-desc mono">${esc(cb.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>执行：</strong></span>${esc(cb.action)}</div>
            <div class="item-desc"><span class="down"><strong>止损：</strong></span>${esc(cb.stop)}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>`
      : !pro.vipUnlocked
        ? `<div class="alert-bar amber" style="margin-top:10px">当前为标准会员，升级 <strong>VIP 会员</strong> 可进一步解锁可转债 T+0 池与晨会作战卡片。</div>`
        : '';

  const morningHtml =
    pro.vipUnlocked && pro.morning_card
      ? `
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP · 晨会操盘作战卡片</h4>
      <pre class="morning-pre mono">${esc(pro.morning_card)}</pre>
    </div>`
      : '';

  return stocksHtml + cbHtml + morningHtml;
}

function renderStrategy() {
  const el = document.getElementById('tab-strategy');
  if (!el || !state.snapshot) return;
  const st = state.snapshot.strategy || {};
  const cep = st.conditional_execution_plan || null;
  const atp = st.adaptive_tactics_plan || null;
  const radar = st.abnormal_radar || [];
  const rules = st.iron_rules || [];
  const timeline = st.action_timeline || st.checklist || [];
  const scenarios = st.scenarios || [];
  const avoidList = st.avoid_list || [];

  el.innerHTML = `
    ${renderOfficialAbnormalPanelHTML()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${esc(st.title || '明日实战推演')}</div>
        <span class="badge badge-warn">仓位 ${esc(st.recommended_position || '--')}</span>
      </div>
      ${st.melt_text ? `<div class="alert-bar">${esc(st.melt_text)}</div>` : ''}
      ${
        rules.length
          ? `<details class="details-toggle">
               <summary>展开风控铁律摘要（${rules.length} 条）</summary>
               <div style="margin-top:6px">
                 ${rules
                   .map(
                     (r) => `
                   <div class="list-item">
                     <strong style="font-size:13px">${esc(r.tag)}</strong>
                     <div class="item-desc">${esc(r.sub || r.detail || '')}</div>
                   </div>`
                   )
                   .join('')}
               </div>
             </details>`
          : ''
      }
    </div>

    ${renderCompactCrowdingHTML()}

    ${
      cep && Array.isArray(cep.rows) && cep.rows.length
        ? `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${esc(cep.title || '明日条件执行计划与锚定标的')}</div>
          <span class="badge badge-up">${esc(cep.position_summary || '')}</span>
        </div>
        <div class="grid-2">
          ${cep.rows
            .map(
              (row) => `
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${row.role_tone === 'attack' ? 'badge-up' : 'badge-accent'}">${esc(row.marker || '观察')}</span>
                  <strong style="margin-left:6px">${esc(row.name)}</strong>
                  <span class="mono dim">${esc(row.code || '')}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${esc(row.meta || '')}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">执行：</strong>${esc(row.action || '')}</div>
              <div class="item-desc"><strong>触发：</strong>${esc(row.trigger || '')}</div>
              <div class="item-desc"><strong class="down">失效：</strong>${esc(row.invalid || '')}</div>
              ${
                Array.isArray(row.catalyst_news) && row.catalyst_news.length
                  ? `<div class="item-desc"><span class="badge badge-neutral">电报</span> ${esc(row.catalyst_news[0].title)}</div>`
                  : ''
              }
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${esc(row.name)}" data-jump-code="${esc(row.code || '')}">看 K 线 →</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${esc(row.code || '')}">+ 观察池</button>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>`
        : ''
    }

    ${
      atp && Array.isArray(atp.cards) && atp.cards.length
        ? `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${esc(atp.title || '四大战法自适应推演')}</div>
          <span class="panel-sub">${esc(atp.subtitle || '')}</span>
        </div>
        <div class="grid-2">
          ${atp.cards
            .map(
              (c) => `
            <div class="tactic-card ${esc(c.tone || '')}">
              <div class="item-top">
                <strong style="font-size:13px">${esc(c.name)}</strong>
                <span class="badge ${c.badge_tone === 'purple' ? 'badge-purple' : c.badge_tone === 'gold' ? 'badge-warn' : 'badge-neutral'}">${esc(c.badge || '')}</span>
              </div>
              ${(c.bullets || [])
                .map(
                  (b) => `
                <div class="item-desc" style="margin-top:6px">
                  <strong>${esc(b.label || '')}：</strong>${esc(b.text || '')}
                </div>`
                )
                .join('')}
            </div>`
            )
            .join('')}
        </div>
        ${
          Array.isArray(atp.checklist_rows) && atp.checklist_rows.length
            ? `
          <details class="details-toggle">
            <summary>展开四战法对照清单（${atp.checklist_rows.length} 条）</summary>
            <div class="table-wrap" style="margin-top:6px">
              <table class="data-table">
                <thead><tr><th>战法</th><th>标的</th><th>状态</th><th>动作</th><th>止损</th></tr></thead>
                <tbody>
                  ${atp.checklist_rows
                    .map(
                      (r) => `
                    <tr>
                      <td><strong>${esc(r.tactic)}</strong></td>
                      <td>${esc(r.targets)}</td>
                      <td><span class="badge badge-neutral">${esc(r.state)}</span></td>
                      <td class="muted">${esc(r.action)}</td>
                      <td class="down">${esc(r.stop)}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </details>`
            : ''
        }
      </div>`
        : ''
    }

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">严重异动安全雷达</div>
        <span class="panel-sub">点击任意行填入下方速算器</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>标的</th>
              <th>板块</th>
              <th>现价</th>
              <th>10日涨幅</th>
              <th>30日涨幅</th>
              <th>预警等级</th>
            </tr>
          </thead>
          <tbody>
            ${radar
              .map(
                (r, idx) => `
              <tr class="clickable" data-radar-idx="${idx}">
                <td><strong>${esc(r.name)}</strong> <span class="mono dim">${esc(r.code)}</span></td>
                <td>${esc(r.sector || '--')}</td>
                <td class="mono">${Number(r.latest_close || 0).toFixed(2)}</td>
                <td class="mono up">+${Number(r.ret10 || 0).toFixed(1)}%</td>
                <td class="mono">${Number(r.ret30 || 0).toFixed(1)}%</td>
                <td>${riskBadge(r.risk_level, r.risk_text)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">严重异动涨幅速算器</div>
        <span class="panel-sub" id="calc-target-label">当前：${esc(state.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">最新收盘价 (元)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${esc(state.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">当前 10 日涨幅 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${esc(state.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">当前 30 日涨幅 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${esc(state.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">涨停板幅度</label>
          <select id="calc-limit" class="select">
            <option value="10" ${state.calc.limitPct === 10 ? 'selected' : ''}>主板 (+10%)</option>
            <option value="20" ${state.calc.limitPct === 20 ? 'selected' : ''}>创业 / 科创 (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${renderCalcResultHTML()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">三战法预案作战室</div>
        <span class="badge ${state.proData?.vipUnlocked ? 'badge-up' : state.proData?.unlocked ? 'badge-accent' : 'badge-neutral'}">
          ${state.proData?.vipUnlocked ? 'VIP 已解锁' : state.proData?.unlocked ? '标准已解锁' : '权限分层'}
        </span>
      </div>
      ${renderProSectionHTML(st)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">明日三情景推演</div>
        </div>
        ${scenarios
          .map(
            (sc) => `
          <div class="list-item">
            <div class="item-top">
              <strong>${esc(sc.name)}</strong>
              <span class="badge ${sc.color === 'rose' ? 'badge-up' : sc.color === 'emerald' ? 'badge-down' : 'badge-warn'}">${esc(sc.pos || '')}</span>
            </div>
            <div class="item-desc">${esc(sc.premise || '')}</div>
          </div>`
          )
          .join('')}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">竞价与盘中行动检查表</div>
        </div>
        ${timeline
          .map(
            (t) => `
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${esc(t.time)}</strong>
            <div class="item-desc">${esc(t.focus)}</div>
            <div class="item-desc"><span class="up">通过：</span>${esc(t.pass_cond || '')}</div>
            <div class="item-desc"><span class="down">放弃：</span>${esc(t.fail_cond || '')}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">避坑与断板警示清单</div>
        <span class="panel-sub">${avoidList.length} 只</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${avoidList
          .slice(0, 12)
          .map((item) => `<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${esc(item)}</span>`)
          .join('')}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-radar-idx]').forEach((row) => {
    row.addEventListener('click', () => {
      const r = radar[Number(row.getAttribute('data-radar-idx'))];
      if (!r) return;
      state.calc = {
        name: r.name,
        close: Number(r.latest_close) || 10,
        ret10: Number(r.ret10) || 0,
        ret30: Number(r.ret30) || 0,
        limitPct: r.is_20cm ? 20 : 10,
      };
      renderStrategy();
      showToast(`已将 ${r.name} 填入速算器`);
    });
  });

  ['calc-close', 'calc-ret10', 'calc-ret30', 'calc-limit'].forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', () => {
      state.calc.close = Number(document.getElementById('calc-close')?.value) || 0;
      state.calc.ret10 = Number(document.getElementById('calc-ret10')?.value) || 0;
      state.calc.ret30 = Number(document.getElementById('calc-ret30')?.value) || 0;
      state.calc.limitPct = Number(document.getElementById('calc-limit')?.value) || 10;
      const box = document.getElementById('calc-results');
      if (box) box.innerHTML = renderCalcResultHTML();
    });
  });

  document.getElementById('pro-signin-btn')?.addEventListener('click', handleSignInAction);
  document.getElementById('go-redeem-btn')?.addEventListener('click', () => {
    state.accountSub = 'profile';
    renderAccount();
    renderNotes();
    switchTab('account');
  });

  el.querySelectorAll('[data-jump-name]').forEach((btn) => {
    btn.addEventListener('click', () =>
      jumpToFocusByName(btn.getAttribute('data-jump-name'), btn.getAttribute('data-jump-code') || '')
    );
  });

  el.querySelectorAll('[data-cep-add]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-cep-add');
      const row = (cep?.rows || []).find((r) => r.code === code);
      if (!row) return;
      if (!(await ensureSignedIn())) return;
      try {
        await addWatchlistItem({
          code: row.code,
          name: row.name,
          sector: row.plate_name || row.sector || '',
          entryPlan: row.trigger || row.action || '',
          stopLoss: row.invalid || '',
          positionPlan: cep.position_summary || '待定',
          status: 'watching',
          note: `${row.marker || ''} · ${row.action || ''}`.slice(0, 180),
        });
        showToast(`已将 ${row.name} 加入云端观察池`);
      } catch {
        showToast('加入失败，请确认登录状态', 3500);
      }
    });
  });
}

// ---------- Tab 4: K线与个人观察池 ----------
function requestConfirmDelete(key, onRerender) {
  if (state.confirmDeleteKey === key) {
    clearTimeout(state.confirmDeleteTimer);
    state.confirmDeleteKey = null;
    return true;
  }
  state.confirmDeleteKey = key;
  clearTimeout(state.confirmDeleteTimer);
  onRerender();
  state.confirmDeleteTimer = setTimeout(() => {
    if (state.confirmDeleteKey === key) {
      state.confirmDeleteKey = null;
      onRerender();
    }
  }, 3000);
  return false;
}

function openWatchlistEditModal(item) {
  const modal = document.getElementById('wl-edit-modal');
  if (!modal || !item) return;
  document.getElementById('wl-edit-title').textContent = `编辑 · ${item.name} (${item.code})`;
  document.getElementById('wl-edit-id').value = item.id;
  document.getElementById('wl-edit-sector').value = item.sector || '';
  document.getElementById('wl-edit-pos').value = item.positionPlan || '';
  document.getElementById('wl-edit-status').value = item.status || 'watching';
  document.getElementById('wl-edit-entry').value = item.entryPlan || '';
  document.getElementById('wl-edit-stop').value = item.stopLoss || '';
  document.getElementById('wl-edit-note').value = item.note || '';
  modal.classList.remove('hidden');
}

function closeWatchlistEditModal() {
  document.getElementById('wl-edit-modal')?.classList.add('hidden');
}

function renderFocusWatchlistHTML() {
  if (!state.user) {
    return `
      <div class="locked-box">
        <strong>我的云端观察池</strong>
        <p class="muted" style="font-size:12px">登录 Google 账号后，可一键收藏上方标的并记录个人买入触发价、硬性止损与仓位计划，手机电脑实时同步。</p>
        <button type="button" class="btn btn-primary btn-sm" id="wl-signin-btn">登录启用观察池</button>
      </div>`;
  }
  if (!state.watchlist.length) {
    return `<div class="muted" style="font-size:12px;padding:8px 0">观察池暂无记录，点击上方「加入我的观察池」或在右侧表单手动添加。</div>`;
  }
  return state.watchlist
    .map((item) => {
      const sm = STATUS_MAP[item.status] || STATUS_MAP.watching;
      const confirming = state.confirmDeleteKey === `wl:${item.id}`;
      return `
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${esc(item.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${esc(item.code)}</span>
              ${item.sector ? `<span class="badge badge-neutral" style="margin-left:6px">${esc(item.sector)}</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${esc(item.id)}">
                ${Object.entries(STATUS_MAP)
                  .map(([k, v]) => `<option value="${k}" ${item.status === k ? 'selected' : ''}>${v.label}</option>`)
                  .join('')}
              </select>
              <button type="button" class="btn btn-edit-sm" data-wl-edit="${esc(item.id)}">编辑</button>
              <button type="button" class="btn ${confirming ? 'btn-confirm-del' : 'btn-ghost-danger'}" data-wl-del="${esc(item.id)}">${confirming ? '确认删?' : '删除'}</button>
            </div>
          </div>
          <div class="item-desc">
            <span class="badge ${sm.cls}" style="margin-right:6px">${sm.label}</span>
            ${item.positionPlan ? `计划仓位：<strong>${esc(item.positionPlan)}</strong>` : ''}
          </div>
          ${item.entryPlan ? `<div class="item-desc"><span class="up">买入触发：</span>${esc(item.entryPlan)}</div>` : ''}
          ${item.stopLoss ? `<div class="item-desc"><span class="down">硬性止损：</span>${esc(item.stopLoss)}</div>` : ''}
          ${item.note ? `<div class="item-desc">备注：${esc(item.note)}</div>` : ''}
        </div>`;
    })
    .join('');
}

function bindWatchlistEvents() {
  document.getElementById('wl-signin-btn')?.addEventListener('click', handleSignInAction);
  document.querySelectorAll('[data-wl-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-wl-edit');
      const hit = state.watchlist.find((x) => x.id === id);
      if (hit) openWatchlistEditModal(hit);
    });
  });
  document.querySelectorAll('[data-wl-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-wl-del');
      if (!id) return;
      if (!requestConfirmDelete(`wl:${id}`, renderFocusWatchlistOnly)) {
        showToast('再点一次「确认删?」即可移除', 2800);
        return;
      }
      try {
        await deleteWatchlistItem(id);
        showToast('已从观察池移除');
      } catch (err) {
        showToast('删除失败，请重试');
      }
    });
  });
  document.querySelectorAll('[data-wl-status]').forEach((sel) => {
    sel.addEventListener('change', async () => {
      const id = sel.getAttribute('data-wl-status');
      try {
        await updateWatchlistItem(id, { status: sel.value });
        showToast('状态已同步云端');
      } catch (err) {
        showToast('更新失败，请重试');
      }
    });
  });
}

function renderFocusWatchlistOnly() {
  const container = document.getElementById('wl-list-container');
  if (!container) return;
  container.innerHTML = renderFocusWatchlistHTML();
  bindWatchlistEvents();
  renderFocusKline();
}

function renderFocus() {
  const el = document.getElementById('tab-focus');
  if (!el || !state.snapshot) return;
  const list = state.snapshot.focus || [];
  const item = list.find((x) => x.code === state.selectedFocusCode) || list[0];

  el.innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">重点观察池与日 K 线结构</div>
        <span class="panel-sub">${list.length} 只核心标的</span>
      </div>
      <div class="chip-strip">
        ${list
          .map((x) => {
            const hNum = Number(x.height);
            const poolMatch = String(x.pool_type || '').match(/(\d+)\s*板/);
            const tag = hNum > 0 ? `${hNum}板` : poolMatch ? `${poolMatch[1]}板` : '观察';
            return `
          <button type="button" class="chip ${item && x.code === item.code ? 'active' : ''}" data-focus-code="${esc(x.code)}">
            ${esc(x.name)} · ${esc(tag)}
          </button>`;
          })
          .join('')}
      </div>
      ${
        item
          ? `
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${esc(item.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${esc(item.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${esc(item.sector_label || item.sector || '')}</span>
              ${item.abnormal ? riskBadge(item.abnormal.risk_level, item.abnormal.risk_text) : ''}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="mono up" style="font-size:18px;font-weight:800">${Number(item.latest_close || 0).toFixed(2)}元</span>
              <button type="button" class="btn btn-primary btn-sm" id="quick-add-wl">+ 加入观察池</button>
            </div>
          </div>
          <div id="chart-kline" class="chart-box-tall" style="margin-top:10px"></div>
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc"><span class="up"><strong>介入核验：</strong></span>${esc(item.entry_rule || '--')}</div>
              <div class="item-desc" style="margin-top:6px"><span class="down"><strong>防守底线：</strong></span>${esc(item.defense_rule || '--')}</div>
            </div>
            <div class="mini-card">
              <div class="item-desc"><strong>涨停逻辑：</strong>${esc(item.limit_reason || '--')}</div>
              ${
                Array.isArray(item.catalyst_news) && item.catalyst_news.length
                  ? `
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle)">
                  <div class="item-desc" style="margin-bottom:4px"><span class="badge badge-accent">催化电报</span> <strong>最新相关资讯</strong></div>
                  ${item.catalyst_news
                    .slice(0, 3)
                    .map(
                      (n) => `
                    <div class="item-desc" style="margin-top:4px">
                      <span class="mono dim">${esc(n.time_str || '')}</span>
                      <strong style="margin-left:4px">${esc(n.title || '')}</strong>
                      ${n.brief ? `<div class="dim" style="margin-top:2px;line-height:1.45">${esc(n.brief)}</div>` : ''}
                    </div>`
                    )
                    .join('')}
                </div>`
                  : ''
              }
            </div>
          </div>
        </div>`
          : `<div class="muted">暂无重点标的</div>`
      }
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">我的云端观察池</div>
          <span class="panel-sub mono">${state.watchlist.length} 只</span>
        </div>
        <div id="wl-list-container">${renderFocusWatchlistHTML()}</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">新增 / 定制观察预案</div>
        </div>
        <form id="wl-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="wl-code">股票 / 转债代码</label>
            <input id="wl-code" class="input mono" required maxlength="20" placeholder="如 sz000158" value="${esc(item?.code || '')}" />
          </div>
          <div class="field">
            <label for="wl-name">标的名称</label>
            <input id="wl-name" class="input" required maxlength="60" placeholder="如 常山北明" value="${esc(item?.name || '')}" />
          </div>
          <div class="field">
            <label for="wl-sector">主线板块</label>
            <input id="wl-sector" class="input" maxlength="60" placeholder="如 AI算力" value="${esc(item?.sector_label || item?.sector || '')}" />
          </div>
          <div class="field">
            <label for="wl-pos">计划仓位</label>
            <input id="wl-pos" class="input" maxlength="80" placeholder="如 1成试错" />
          </div>
          <div class="field full">
            <label for="wl-entry">买入触发价 / 条件</label>
            <input id="wl-entry" class="input" maxlength="300" placeholder="如 回踩MA5承接放量转强" />
          </div>
          <div class="field full">
            <label for="wl-stop">硬性止损 / 防守位</label>
            <input id="wl-stop" class="input" maxlength="200" placeholder="如 跌破昨日收盘价坚决离场" />
          </div>
          <div class="field full">
            <label for="wl-note">个人备注</label>
            <textarea id="wl-note" class="textarea" maxlength="600" placeholder="记录核心逻辑与纪律提醒"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">保存到云端观察池</button>
          </div>
        </form>
      </div>
    </div>
  `;

  el.querySelectorAll('[data-focus-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedFocusCode = btn.getAttribute('data-focus-code');
      renderFocus();
      renderFocusKline();
    });
  });

  document.getElementById('quick-add-wl')?.addEventListener('click', async () => {
    if (!item) return;
    if (!(await ensureSignedIn())) return;
    try {
      await addWatchlistItem({
        code: item.code,
        name: item.name,
        sector: item.sector_label || item.sector || '',
        entryPlan: item.entry_rule || '',
        stopLoss: item.defense_rule || '',
        positionPlan: '待定',
        status: 'watching',
        note: `异动参考：${item.abnormal?.risk_text || '--'}`,
      });
      showToast(`已将 ${item.name} 加入云端观察池`);
    } catch (err) {
      showToast('添加失败，请检查代码格式或登录状态', 3500);
    }
  });

  document.getElementById('wl-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!(await ensureSignedIn())) return;
    const code = document.getElementById('wl-code').value.trim();
    const name = document.getElementById('wl-name').value.trim();
    if (!/^[a-zA-Z0-9.]+$/.test(code)) {
      showToast('代码只能包含字母、数字或小数点');
      return;
    }
    try {
      await addWatchlistItem({
        code,
        name,
        sector: document.getElementById('wl-sector').value,
        positionPlan: document.getElementById('wl-pos').value,
        entryPlan: document.getElementById('wl-entry').value,
        stopLoss: document.getElementById('wl-stop').value,
        note: document.getElementById('wl-note').value,
        status: 'watching',
      });
      e.target.reset();
      showToast(`已保存 ${name} 至云端观察池`);
    } catch (err) {
      showToast('保存失败，请检查输入格式', 3500);
    }
  });

  bindWatchlistEvents();
}

function extractRefPrice(text) {
  const m = String(text || '').match(/([0-9]+(?:\.[0-9]{1,3})?)/);
  if (!m) return null;
  const val = Number(m[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

function renderFocusKline() {
  if (!window.echarts || !state.snapshot) return;
  const chartEl = document.getElementById('chart-kline');
  if (!chartEl) return;
  const list = state.snapshot.focus || [];
  const item = list.find((x) => x.code === state.selectedFocusCode) || list[0];
  if (!item || !Array.isArray(item.candles) || !item.candles.length) return;

  disposeChart('kline');
  const chart = window.echarts.init(chartEl);
  state.charts.kline = chart;

  const textColor = getCssVar('--text-muted');
  const lineColor = getCssVar('--border');
  const upColor = getCssVar('--up');
  const downColor = getCssVar('--down');
  const warnColor = getCssVar('--warn');
  const accentColor = getCssVar('--accent');

  const dates = item.candles.map((c) => String(c.time || '').slice(5));
  const ohlc = item.candles.map((c) => [c.open, c.close, c.low, c.high]);
  const vols = item.candles.map((c) => ({
    value: c.volume || 0,
    itemStyle: { color: c.close >= c.open ? upColor : downColor, opacity: 0.55 },
  }));
  const ema5Map = new Map((item.ema5 || []).map((x) => [x.time, x.value]));
  const ema20Map = new Map((item.ema20 || []).map((x) => [x.time, x.value]));
  const ema5 = item.candles.map((c) => ema5Map.get(c.time) ?? null);
  const ema20 = item.candles.map((c) => ema20Map.get(c.time) ?? null);

  // 自动叠加个人观察池中的买入触发价 / 硬性止损位参考线
  const itemCodeLower = String(item.code || '').toLowerCase();
  const wlHit = (state.watchlist || []).find((w) => {
    const wc = String(w.code || '').toLowerCase();
    return wc && (wc === itemCodeLower || itemCodeLower.endsWith(wc) || wc.endsWith(itemCodeLower));
  });
  const markLines = [];
  if (wlHit) {
    const entryPx = extractRefPrice(wlHit.entryPlan);
    const stopPx = extractRefPrice(wlHit.stopLoss);
    const refClose = Number(item.latest_close) || 0;
    if (entryPx && (!refClose || (entryPx > refClose * 0.4 && entryPx < refClose * 2.2))) {
      markLines.push({
        yAxis: entryPx,
        name: '买入参考',
        lineStyle: { color: upColor, type: 'dashed', width: 1.5 },
        label: { formatter: `买点 ${entryPx}`, color: upColor, fontSize: 10 },
      });
    }
    if (stopPx && (!refClose || (stopPx > refClose * 0.4 && stopPx < refClose * 2.2))) {
      markLines.push({
        yAxis: stopPx,
        name: '止损参考',
        lineStyle: { color: downColor, type: 'dashed', width: 1.5 },
        label: { formatter: `止损 ${stopPx}`, color: downColor, fontSize: 10 },
      });
    }
  }

  chart.setOption({
    animation: false,
    legend: {
      top: 0,
      textStyle: { color: textColor, fontSize: 11 },
      data: ['K线', 'EMA5', 'EMA20'],
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: getCssVar('--surface-3'),
      borderColor: lineColor,
      textStyle: { color: getCssVar('--text'), fontSize: 11 },
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }] },
    grid: [
      { left: 42, right: 12, top: 28, height: '58%' },
      { left: 42, right: 12, top: '74%', height: '18%' },
    ],
    xAxis: [
      { type: 'category', data: dates, axisLabel: { show: false }, axisLine: { lineStyle: { color: lineColor } } },
      { type: 'category', gridIndex: 1, data: dates, axisLabel: { color: textColor, fontSize: 10 }, axisLine: { lineStyle: { color: lineColor } } },
    ],
    yAxis: [
      { scale: true, axisLabel: { color: textColor, fontSize: 10 }, splitLine: { lineStyle: { color: lineColor, type: 'dashed', opacity: 0.4 } } },
      { scale: true, gridIndex: 1, splitNumber: 2, axisLabel: { show: false }, splitLine: { show: false } },
    ],
    dataZoom: [
      { type: 'inside', xAxisIndex: [0, 1], start: 20, end: 100 },
    ],
    series: [
      {
        name: 'K线',
        type: 'candlestick',
        data: ohlc,
        itemStyle: { color: upColor, color0: downColor, borderColor: upColor, borderColor0: downColor },
        markLine: markLines.length ? { silent: true, symbol: 'none', data: markLines } : undefined,
      },
      { name: 'EMA5', type: 'line', data: ema5, smooth: true, showSymbol: false, lineStyle: { width: 1.5, color: warnColor } },
      { name: 'EMA20', type: 'line', data: ema20, smooth: true, showSymbol: false, lineStyle: { width: 1.5, color: accentColor } },
      { name: '成交量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: vols },
    ],
  });
}

// ---------- Tab 5: 复盘笔记与会员账户 ----------
function renderNotesListHTML() {
  if (!state.user) {
    return `
      <div class="locked-box">
        <strong>登录保存每日复盘笔记</strong>
        <p class="muted" style="font-size:12px">盘后情绪打分、纪律打卡与复盘总结将实时同步至个人云端空间。</p>
        <button type="button" class="btn btn-primary btn-sm" id="notes-signin-btn">使用 Google 账号登录</button>
      </div>`;
  }
  if (!state.notes.length) {
    return `<div class="muted" style="font-size:12px;padding:8px 0">暂无复盘记录，写下今天第一篇盘后复盘吧。</div>`;
  }
  return state.notes
    .map((n) => {
      const dm = DISC_MAP[n.discipline] || DISC_MAP.followed;
      const confirming = state.confirmDeleteKey === `note:${n.id}`;
      return `
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${esc(n.tradeDate)}</span>
              <strong style="margin-left:6px">${esc(n.title)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="badge ${dm.cls}">${dm.label}</span>
              <span class="badge badge-neutral mono">${esc(n.moodScore)}分</span>
              <button type="button" class="btn ${confirming ? 'btn-confirm-del' : 'btn-ghost-danger'}" data-note-del="${esc(n.id)}">${confirming ? '确认删?' : '删除'}</button>
            </div>
          </div>
          <p class="item-desc" style="white-space:pre-wrap">${esc(n.content)}</p>
        </div>`;
    })
    .join('');
}

function bindNotesListEvents() {
  document.getElementById('notes-signin-btn')?.addEventListener('click', handleSignInAction);
  document.querySelectorAll('[data-note-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-note-del');
      if (!id) return;
      if (!requestConfirmDelete(`note:${id}`, renderNotesListOnly)) {
        showToast('再点一次「确认删?」即可删除笔记', 2800);
        return;
      }
      try {
        await deleteDailyNote(id);
        showToast('复盘记录已删除');
      } catch (err) {
        showToast('删除失败，请重试');
      }
    });
  });
}

function renderNotesListOnly() {
  const container = document.getElementById('notes-list-container');
  if (!container) return;
  container.innerHTML = renderNotesListHTML();
  bindNotesListEvents();
}

function renderNotes() {
  const el = document.getElementById('tab-notes');
  if (!el) return;
  const meta = state.snapshot?.meta || {};
  const today = meta.report_date || new Date().toISOString().slice(0, 10);
  const tierInfo = TIER_MAP[state.profile?.tier || 'free'] || TIER_MAP.free;
  const expStr = state.profile?.expiresAt ? state.profile.expiresAt.slice(0, 10) : '长期体验';
  const showProfile = state.accountSub === 'profile';

  const accountHtml = `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">账户与会员权益</div>
          <span class="badge ${tierInfo.cls}">${tierInfo.label}</span>
        </div>
        ${
          state.user
            ? `
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${esc(state.user.displayName || 'Google 用户')}</strong>
              <div class="item-desc mono">${esc(state.user.email || '')}</div>
              <div class="item-desc">权益到期：${esc(expStr)}</div>
            </div>
            <button type="button" class="btn btn-sm" id="logout-btn">退出登录</button>
          </div>
          <form id="redeem-form" style="display:flex;gap:8px;margin-top:8px">
            <input id="redeem-input" class="input mono" required minlength="6" maxlength="64" placeholder="输入激活码升级标准/VIP" />
            <button type="submit" class="btn btn-primary btn-sm" style="white-space:nowrap">兑换升级</button>
          </form>`
            : `
          <div class="locked-box">
            <strong>尚未登录</strong>
            <p class="muted" style="font-size:12px">登录后可同步观察池、保存复盘笔记、兑换会员激活码解锁完整三战法预案。</p>
            <button type="button" class="btn btn-primary btn-sm" id="acct-signin-btn">使用 Google 账号登录</button>
          </div>`
        }
        <div class="item-top" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);flex-wrap:wrap">
          <div class="item-desc" style="margin-top:0">
            基准：<span class="mono">${esc(meta.report_date || '--')}</span> → <span class="mono">${esc(meta.target_date || '--')}</span> · 来源：${getSourceLabel(state.snapshot?.source)}
            ${meta.updated_at ? `<br />更新时间：<span class="mono">${esc(meta.updated_at)}</span>` : ''}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="btn btn-sm" id="refresh-snapshot-btn">检查最新数据</button>
            <button type="button" class="btn btn-sm" id="export-json-btn">导出 JSON</button>
            <button type="button" class="btn btn-sm" id="export-md-btn">导出 MD</button>
          </div>
        </div>
      </div>`;

  const notesHtml = `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">写盘后复盘与纪律打卡</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="notes-briefing-pre-btn">盘前早报</button>
            <button type="button" class="btn btn-primary btn-sm" id="notes-briefing-post-btn">一键生成盘后简报</button>
          </div>
        </div>
        <form id="note-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="note-date">交易日期</label>
            <input id="note-date" class="input mono" type="date" required value="${esc(today)}" />
          </div>
          <div class="field">
            <label for="note-disc">执行纪律</label>
            <select id="note-disc" class="select">
              <option value="followed">严格遵守预案</option>
              <option value="partial">基本遵守（小偏差）</option>
              <option value="violated">违背纪律（需复盘）</option>
            </select>
          </div>
          <div class="field full">
            <label for="note-title">复盘标题</label>
            <input id="note-title" class="input" required maxlength="120" placeholder="如：AI算力分歧承接与明日节奏" />
          </div>
          <div class="field full">
            <label for="note-mood">主观情绪打分：<span id="note-mood-val" class="mono">60</span> 分</label>
            <input id="note-mood" type="range" min="0" max="100" value="60" />
          </div>
          <div class="field full">
            <label for="note-content">复盘内容</label>
            <textarea id="note-content" class="textarea" required maxlength="3000" placeholder="记录今日做对/做错的操作、市场主线变化及明日应对纪律"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">保存复盘笔记</button>
          </div>
        </form>
      </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">我的历史复盘记录</div>
        <span class="panel-sub mono">${state.notes.length} 篇</span>
      </div>
      <div id="notes-list-container">${renderNotesListHTML()}</div>
    </div>`;

  el.innerHTML = showProfile ? accountHtml : notesHtml;

  document.getElementById('notes-briefing-pre-btn')?.addEventListener('click', () => openDailyBriefingModal('pre'));
  document.getElementById('notes-briefing-post-btn')?.addEventListener('click', () => openDailyBriefingModal('post'));
  document.getElementById('acct-signin-btn')?.addEventListener('click', handleSignInAction);
  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    await signOutUser();
    showToast('已退出登录');
  });

  document.getElementById('export-json-btn')?.addEventListener('click', () => {
    if (!state.watchlist.length && !state.notes.length) {
      showToast('暂无可导出的观察池或复盘笔记（请先登录同步）');
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      account: state.user?.email || '',
      reportDate: meta.report_date || '',
      watchlist: state.watchlist,
      notes: state.notes,
    };
    triggerDownload(
      `量化终端备份_${meta.report_date || 'latest'}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('已导出 JSON 备份文件');
  });

  document.getElementById('export-md-btn')?.addEventListener('click', () => {
    if (!state.watchlist.length && !state.notes.length) {
      showToast('暂无可导出的观察池或复盘笔记（请先登录同步）');
      return;
    }
    const lines = [
      `# 量化投研个人复盘备份（${meta.report_date || ''}）`,
      '',
      `> 导出时间：${new Date().toLocaleString('zh-CN')}`,
      '',
      `## 一、个人观察池（${state.watchlist.length} 只）`,
      '',
      ...state.watchlist.map(
        (w) =>
          `- **${w.name} (${w.code})** [${(STATUS_MAP[w.status] || {}).label || w.status}] 板块：${w.sector || '--'} | 仓位：${w.positionPlan || '--'}\n  - 买入触发：${w.entryPlan || '--'}\n  - 硬性止损：${w.stopLoss || '--'}\n  - 备注：${w.note || '--'}`
      ),
      '',
      `## 二、每日复盘笔记（${state.notes.length} 篇）`,
      '',
      ...state.notes.map(
        (n) =>
          `### ${n.tradeDate} · ${n.title}（${(DISC_MAP[n.discipline] || {}).label || n.discipline} · 情绪 ${n.moodScore}分）\n\n${n.content}\n`
      ),
    ];
    triggerDownload(
      `量化复盘归档_${meta.report_date || 'latest'}.md`,
      lines.join('\n'),
      'text/markdown;charset=utf-8'
    );
    showToast('已导出 Markdown 复盘归档');
  });

  document.getElementById('history-date-select')?.addEventListener('change', (e) => {
    loadSnapshotByDate(e.target.value);
  });

  el.querySelectorAll('[data-jump-name]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToFocusByName(btn.getAttribute('data-jump-name')));
  });

  document.getElementById('refresh-snapshot-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = '检查中...';
    try {
      const res = await fetch('/api/snapshot/refresh', { method: 'POST' });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || '检查更新失败', 3500);
        return;
      }
      state.lhbRangeData = null;
      await Promise.all([fetchSnapshot(), fetchFupanla(true)]);
      rerenderAllTabs();
      showToast(
        json.updated
          ? `已同步最新数据：${json.reportDate}（${json.updatedAt || ''}）`
          : `当前已是最新数据：${json.reportDate}（${json.updatedAt || ''}）`,
        3500
      );
    } catch {
      showToast('检查更新失败，请稍后重试', 3500);
    } finally {
      btn.disabled = false;
      btn.textContent = '检查最新数据';
    }
  });

  document.getElementById('note-mood')?.addEventListener('input', (e) => {
    const val = document.getElementById('note-mood-val');
    if (val) val.textContent = e.target.value;
  });

  document.getElementById('redeem-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!(await ensureSignedIn())) return;
    const code = document.getElementById('redeem-input').value.trim();
    try {
      const headers = { 'Content-Type': 'application/json', ...(await getAuthHeader()) };
      const res = await fetch('/api/redeem', {
        method: 'POST',
        headers,
        body: JSON.stringify({ code }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || '兑换失败', 3500);
        return;
      }
      state.profile = json.profile;
      showToast(`兑换成功！当前等级：${TIER_MAP[json.profile.tier]?.label || json.profile.tier}`, 3500);
      await fetchAccountData();
    } catch (err) {
      showToast('网络异常，兑换失败', 3500);
    }
  });

  document.getElementById('note-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!(await ensureSignedIn())) return;
    try {
      await addDailyNote({
        tradeDate: document.getElementById('note-date').value,
        discipline: document.getElementById('note-disc').value,
        title: document.getElementById('note-title').value,
        moodScore: Number(document.getElementById('note-mood').value),
        content: document.getElementById('note-content').value,
      });
      e.target.reset();
      document.getElementById('note-date').value = today;
      document.getElementById('note-mood').value = '60';
      document.getElementById('note-mood-val').textContent = '60';
      showToast('复盘笔记已同步云端');
    } catch (err) {
      showToast('保存失败，请检查输入格式', 3500);
    }
  });

  bindNotesListEvents();
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderActiveCharts() {
  if (state.tab === 'intraday' && state.intradaySub === 'sectors' && state.sectorRadar?.available) {
    renderSectorScatterChart();
  }
  if (state.tab === 'fupan' && state.fupanSub === 'tianti') {
    renderMaxHeightChart('chart-height-fp', 'heightFp');
  }
  if (state.tab === 'fupan' && state.fupanSub === 'mood') {
    renderMoodCharts();
    renderMaxHeightChart('chart-height-notes', 'heightNotes');
  }
  if (state.tab === 'account' && state.accountSub === 'focus') {
    renderFocusKline();
  }
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
  document.getElementById(`tab-${tab}`)?.classList.remove('hidden');
  document.querySelectorAll('[data-tab]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-tab') === tab);
  });
  if (tab === 'intraday') {
    renderIntraday();
    if (state.intradaySub === 'sectors' && !state.sectorRadar && !state.sectorRadarLoading) {
      fetchSectorRadar();
    } else if (state.intradaySub === 'abnormal') {
      renderStrategy();
    }
  } else if (tab === 'fupan') {
    renderFupanla();
  } else if (tab === 'news') {
    renderNews();
  } else if (tab === 'account') {
    renderAccount();
    if (state.accountSub === 'focus') renderFocus();
    else renderNotes();
  }
  setTimeout(renderActiveCharts, 40);
}

function buildSearchIndex() {
  const map = new Map();
  const upsert = (name, code, sector, tag, extra = {}) => {
    const cleanName = String(name || '').trim();
    const cleanCode = String(code || '').trim();
    if (!cleanName && !cleanCode) return;
    const key = cleanName || cleanCode;
    if (!map.has(key)) {
      map.set(key, { name: cleanName || cleanCode, code: cleanCode, sector: sector || '', tags: new Set(), radar: null, hasKline: false });
    }
    const entry = map.get(key);
    if (!entry.code && cleanCode) entry.code = cleanCode;
    if (!entry.sector && sector) entry.sector = sector;
    if (tag) entry.tags.add(tag);
    if (extra.radar) entry.radar = extra.radar;
    if (extra.hasKline) entry.hasKline = true;
  };

  const snap = state.snapshot || {};
  const fp = state.fupanla || {};
  (snap.focus || []).forEach((x) =>
    upsert(x.name, x.code, x.sector_label || x.sector, '含K线', { hasKline: true })
  );
  (fp.ladder_stocks || snap.mood?.tianti_stocks || []).forEach((x) =>
    upsert(x.name, x.symbol || x.code, x.plate_name || x.theme_name || x.sector, `${x.height || 1}板梯队`)
  );
  (fp.drawdown?.items || []).forEach((x) =>
    upsert(x.name, x.symbol || x.code, x.plate, `回撤${x.max_drawdown_pct}%`)
  );
  (fp.lhb?.items || []).forEach((x) =>
    upsert(x.name, x.symbol || x.code, '', x.net_amt >= 0 ? '龙虎净买' : '龙虎净卖')
  );
  (snap.strategy?.abnormal_radar || []).forEach((x) =>
    upsert(x.name, x.code, x.sector, x.risk_level === 'danger' ? '异动危险' : x.risk_level === 'warning' ? '异动警戒' : '异动雷达', { radar: x })
  );
  (snap.strategy?.conditional_execution_plan?.rows || []).forEach((x) =>
    upsert(x.name, x.code, x.plate_name || x.sector, x.marker ? `执行:${x.marker}` : '条件计划')
  );
  const mt = snap.crowding?.monitor_tracks || {};
  (mt.space_dragons || []).forEach((x) => upsert(x.name, x.code, x.sector, '空间龙'));
  (mt.trend_cores || []).forEach((x) => upsert(x.name, x.code, x.sector, '容量中军'));
  (mt.broken_recovery || []).forEach((x) => upsert(x.name, x.code, x.sector, '断板核心'));
  (state.watchlist || []).forEach((x) =>
    upsert(x.name, x.code, x.sector, '我的观察池')
  );

  return [...map.values()].map((e) => ({ ...e, tags: [...e.tags] }));
}

function renderSearchResults(queryText = '') {
  const container = document.getElementById('search-results');
  if (!container) return;
  const q = String(queryText || '').trim().toLowerCase();
  const all = buildSearchIndex();
  const hits = q
    ? all.filter(
        (x) =>
          x.name.toLowerCase().includes(q) ||
          x.code.toLowerCase().includes(q) ||
          x.sector.toLowerCase().includes(q) ||
          x.tags.some((t) => t.toLowerCase().includes(q))
      )
    : all.slice(0, 12);

  if (!hits.length) {
    container.innerHTML = `<div class="muted" style="padding:14px;text-align:center;font-size:12px">未找到匹配「${esc(queryText)}」的标的</div>`;
    return;
  }

  container.innerHTML = hits
    .slice(0, 24)
    .map(
      (x, idx) => `
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${esc(x.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${esc(x.code)}</span>
          ${x.sector ? `<span class="muted" style="margin-left:6px;font-size:11px">${esc(x.sector)}</span>` : ''}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${idx}">${x.hasKline ? '看K线' : '去观察池'}</button>
          ${x.radar ? `<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${idx}">填速算器</button>` : ''}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${x.tags.map((t) => `<span class="badge ${t.includes('危险') ? 'badge-up' : t.includes('观察池') ? 'badge-accent' : t.includes('警戒') ? 'badge-warn' : 'badge-neutral'}">${esc(t)}</span>`).join('')}
      </div>
    </div>`
    )
    .join('');

  container.querySelectorAll('[data-sr-kline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hit = hits[Number(btn.getAttribute('data-sr-kline'))];
      closeSearchModal();
      if (hit) jumpToFocusByName(hit.name, hit.code);
    });
  });

  container.querySelectorAll('[data-sr-calc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hit = hits[Number(btn.getAttribute('data-sr-calc'))];
      closeSearchModal();
      if (hit?.radar) {
        const r = hit.radar;
        state.calc = {
          name: r.name,
          close: Number(r.latest_close) || 10,
          ret10: Number(r.ret10) || 0,
          ret30: Number(r.ret30) || 0,
          limitPct: r.is_20cm ? 20 : 10,
        };
        renderStrategy();
        state.intradaySub = 'abnormal';
        switchTab('intraday');
        showToast(`已将 ${r.name} 填入速算器`);
      }
    });
  });
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  if (!modal || !input) return;
  modal.classList.remove('hidden');
  input.value = '';
  renderSearchResults('');
  setTimeout(() => input.focus(), 40);
}

function closeSearchModal() {
  document.getElementById('search-modal')?.classList.add('hidden');
}

async function bootstrap() {
  applyTheme(state.theme);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('search-open-btn')?.addEventListener('click', openSearchModal);
  document.getElementById('search-close-btn')?.addEventListener('click', closeSearchModal);
  document.getElementById('search-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'search-modal') closeSearchModal();
  });
  document.getElementById('search-input')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.getElementById('wl-edit-close-btn')?.addEventListener('click', closeWatchlistEditModal);
  document.getElementById('wl-edit-cancel-btn')?.addEventListener('click', closeWatchlistEditModal);
  document.getElementById('wl-edit-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'wl-edit-modal') closeWatchlistEditModal();
  });
  document.getElementById('wl-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('wl-edit-id').value;
    if (!id) return;
    try {
      await updateWatchlistItem(id, {
        sector: document.getElementById('wl-edit-sector').value,
        positionPlan: document.getElementById('wl-edit-pos').value,
        status: document.getElementById('wl-edit-status').value,
        entryPlan: document.getElementById('wl-edit-entry').value,
        stopLoss: document.getElementById('wl-edit-stop').value,
        note: document.getElementById('wl-edit-note').value,
      });
      closeWatchlistEditModal();
      showToast('观察池预案已更新并同步云端');
    } catch {
      showToast('保存修改失败，请检查输入格式', 3500);
    }
  });

  document.getElementById('back-to-latest-btn')?.addEventListener('click', resetToLatestSnapshot);

  document.getElementById('lhb-modal-close')?.addEventListener('click', closeLhbStockModal);
  document.getElementById('lhb-modal-prev')?.addEventListener('click', () => stepLhbModalStock(-1));
  document.getElementById('lhb-modal-next')?.addEventListener('click', () => stepLhbModalStock(1));
  document.getElementById('lhb-detail-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lhb-detail-modal') closeLhbStockModal();
  });
  document.getElementById('plate-modal-close')?.addEventListener('click', closePlateDrillModal);
  document.getElementById('plate-drill-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'plate-drill-modal') closePlateDrillModal();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeSearchModal();
      closeWatchlistEditModal();
      closeLhbStockModal();
      closePlateDrillModal();
    }
  });

  document.getElementById('auth-btn')?.addEventListener('click', async () => {
    if (state.user) {
      state.accountSub = 'profile';
      switchTab('account');
    } else {
      await handleSignInAction();
    }
  });

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  window.addEventListener('resize', () => {
    Object.values(state.charts).forEach((ch) => {
      try {
        ch.resize();
      } catch {
        // ignore
      }
    });
  });

  subscribeAuth(async (user) => {
    state.user = user || null;
    attachUserSubscriptions(state.user);
    updateAuthHeaderUI();
    await fetchAccountData();
    if (state.tab === 'account' && state.accountSub === 'focus') renderFocusWatchlistOnly();
  });

  // 1. 先用本地缓存秒开渲染（0ms 看到界面，避免转圈等待）
  const cachedSnap = readLocalCache(LS_SNAP_KEY);
  const cachedFupan = readLocalCache(LS_FUPAN_KEY);
  let painted = false;
  if (cachedSnap || cachedFupan) {
    if (cachedFupan) state.fupanla = cachedFupan;
    if (cachedSnap) {
      state.latestSnapshot = cachedSnap;
      applySnapshot(cachedSnap, false);
    }
    document.getElementById('loading-view')?.classList.add('hidden');
    rerenderAllTabs();
    switchTab('intraday');
    painted = true;
  }

  // 2. 后台并行拉取最新数据，谁先到谁先刷新，互不阻塞
  const sectorJob = fetchSectorRadar().catch(() => {});

  const snapJob = fetchSnapshot()
    .then(() => {
      if (!painted) {
        document.getElementById('loading-view')?.classList.add('hidden');
        rerenderAllTabs();
        switchTab('intraday');
        painted = true;
      } else if (!state.activeHistoryDate) {
        renderStrategy();
        renderFocus();
        renderNotes();
        if (state.tab === 'intraday') renderIntraday();
        if (state.tab === 'fupan') renderFupanla();
        if (state.tab === 'news') renderNews();
        renderActiveCharts();
      }
    })
    .catch((err) => {
      if (!painted) {
        const loading = document.getElementById('loading-view');
        if (loading) loading.innerHTML = `<p class="up">加载行情快照失败：${esc(err?.message || '请稍后刷新')}</p>`;
      }
    });

  const fupanJob = fetchFupanla()
    .then(() => {
      if (!state.fupanla) return;
      if (!painted) {
        document.getElementById('loading-view')?.classList.add('hidden');
        rerenderAllTabs();
        switchTab('intraday');
        painted = true;
      } else if (!state.activeHistoryDate) {
        if (state.tab === 'intraday') renderIntraday();
        else if (state.tab === 'fupan' && document.activeElement?.id !== 'fp-reason-search') renderFupanla();
        else if (state.tab === 'news' && state.newsSub === 'live' && document.activeElement?.id !== 'cls-feed-search') renderNews();
      }
    })
    .catch(() => {});

  // 仅在首次完全无缓存时等待任一完成；有缓存时不阻塞
  if (!painted) {
    await Promise.race([snapJob, fupanJob, sectorJob]);
  }
  startNewsAutoPolling();
}

window.addEventListener('DOMContentLoaded', bootstrap);
