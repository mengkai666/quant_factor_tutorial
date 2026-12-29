// 财联社看盘配图（涨停分析长图 / 连板天梯图 / 人气点评图）视觉识图与 Firestore 永久缓存模块
// 说明：零额外 npm 依赖，直接调用 Gemini Flash REST API；仅允许白名单图片域名防止 SSRF。
import crypto from 'node:crypto';

const ALLOWED_IMAGE_HOSTS = new Set(['image.cls.cn', 'img.cls.cn', 'img2.cls.cn']);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_OCR_CACHE_ITEMS = 60;
const OCR_CACHE_DOC = 'tg_ocr_cache';

function getOcrModel() {
  return String(process.env.GEMINI_OCR_MODEL || 'gemini-2.5-flash').trim();
}

function isOcrConfigured() {
  return Boolean(String(process.env.GEMINI_API_KEY || '').trim());
}

function hashImageUrl(url) {
  return crypto.createHash('sha1').update(String(url || '').trim(), 'utf8').digest('hex').slice(0, 16);
}

function isAllowedImageUrl(rawUrl) {
  try {
    const u = new URL(String(rawUrl || '').trim());
    if (u.protocol !== 'https:') return false;
    return ALLOWED_IMAGE_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function extractJsonObject(text) {
  const src = String(text || '').trim();
  if (!src) return null;
  const fenced = src.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = (fenced ? fenced[1] : src).trim();
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1));
  } catch {
    return null;
  }
}

function normalizeOcrResult(raw, url, title) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const themes = (Array.isArray(obj.themes) ? obj.themes : [])
    .filter((t) => t && t.name)
    .slice(0, 12)
    .map((t) => ({
      name: String(t.name || '').trim().slice(0, 24),
      count: Number.isFinite(Number(t.count)) ? Number(t.count) : null,
      note: String(t.note || '').trim().slice(0, 80),
    }));
  const stocks = (Array.isArray(obj.stocks) ? obj.stocks : [])
    .filter((s) => s && s.name)
    .slice(0, 40)
    .map((s) => ({
      name: String(s.name || '').trim().slice(0, 16),
      board: String(s.board || '').trim().slice(0, 16),
      time: String(s.time || '').trim().slice(0, 12),
      reason: String(s.reason || '').trim().slice(0, 80),
      is_leader: Boolean(s.is_leader),
    }));
  const catalysts = (Array.isArray(obj.catalysts) ? obj.catalysts : [])
    .map((c) => String(c || '').trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 8);

  return {
    url,
    title: String(title || '').trim().slice(0, 80),
    image_type: String(obj.image_type || '盘面配图').trim().slice(0, 24),
    summary: String(obj.summary || '').trim().slice(0, 260),
    market_facts: String(obj.market_facts || '').trim().slice(0, 200),
    themes,
    stocks,
    catalysts,
    model: getOcrModel(),
    analyzed_at: new Date().toISOString(),
  };
}

async function downloadImageBase64(imageUrl) {
  const res = await fetch(imageUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      Referer: 'https://www.cls.cn/telegraph',
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`图片下载失败: HTTP ${res.status}`);
  const lenHeader = Number(res.headers.get('content-length') || 0);
  if (lenHeader > MAX_IMAGE_BYTES) throw new Error('图片超过 8MB 限制');
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_IMAGE_BYTES) throw new Error('图片超过 8MB 限制');
  const ct = String(res.headers.get('content-type') || '').toLowerCase();
  const mimeType = ct.includes('png')
    ? 'image/png'
    : ct.includes('webp')
      ? 'image/webp'
      : 'image/jpeg';
  return { mimeType, base64: buf.toString('base64') };
}

async function callGeminiVision(imageUrl, title = '') {
  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    const err = new Error('云端尚未配置 GEMINI_API_KEY');
    err.code = 'NOT_CONFIGURED';
    throw err;
  }
  const { mimeType, base64 } = await downloadImageBase64(imageUrl);
  const model = getOcrModel();
  const prompt = [
    '你是一名专业的A股短线复盘分析师。请严格依据图片中真实可见的文字和数据提取信息，不要编造或猜测看不清的内容。',
    title ? `图片标题参考：${title}` : '',
    '请仅返回如下 JSON 对象（不要有多余说明文字）：',
    '{',
    '  "image_type": "涨停分析长图 / 连板天梯图 / 人气板块点评 / 舆情热点 / 其他",',
    '  "summary": "用1-2句简体中文总结该图核心信息",',
    '  "market_facts": "提取图中的关键统计数字（如涨停家数、连板数、封板率、晋级率等，没有则留空）",',
    '  "themes": [{"name": "板块名", "count": 5, "note": "简要特征"}],',
    '  "stocks": [{"name": "股票简称", "board": "如3连板/首板/9天5板", "time": "如09:30", "reason": "涨停/异动原因", "is_leader": true}],',
    '  "catalysts": ["图中的核心催化或要点"]',
    '}',
    '要求：stocks 最多提取最核心的 35 只（连板与前排优先）；看不清的字段留空字符串或 null。',
  ]
    .filter(Boolean)
    .join('\n');

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64 } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 2048,
        responseMimeType: 'application/json',
      },
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`视觉模型调用失败: HTTP ${res.status} ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.map((p) => p?.text || '').join('') || '';
  const parsed = extractJsonObject(rawText);
  if (!parsed) {
    throw new Error('视觉模型未返回可解析的 JSON 结果');
  }
  return normalizeOcrResult(parsed, imageUrl, title);
}

function createVisionOcrManager({ adminDb, collectionName = 'market_snapshots' }) {
  let cacheObj = {}; // hash -> result
  let fsLoaded = false;
  const inFlight = new Map();

  const hydrateOnce = async () => {
    if (fsLoaded) return;
    fsLoaded = true;
    try {
      const snap = await adminDb.collection(collectionName).doc(OCR_CACHE_DOC).get();
      if (snap.exists && typeof snap.data()?.payloadJson === 'string') {
        const parsed = JSON.parse(snap.data().payloadJson);
        if (parsed && typeof parsed === 'object') cacheObj = parsed;
      }
    } catch (err) {
      console.warn('恢复配图识图缓存失败:', err?.message || err);
    }
  };

  const persist = async () => {
    const entries = Object.entries(cacheObj)
      .sort((a, b) => String(b[1]?.analyzed_at || '').localeCompare(String(a[1]?.analyzed_at || '')))
      .slice(0, MAX_OCR_CACHE_ITEMS);
    const trimmed = Object.fromEntries(entries);
    cacheObj = trimmed;
    const payloadJson = JSON.stringify(trimmed);
    if (Buffer.byteLength(payloadJson, 'utf8') > 900000) return;
    await adminDb.collection(collectionName).doc(OCR_CACHE_DOC).set({
      section: OCR_CACHE_DOC,
      syncedAt: new Date().toISOString(),
      payloadJson,
    });
  };

  const getCached = async (imageUrl) => {
    await hydrateOnce();
    const key = hashImageUrl(imageUrl);
    return cacheObj[key] || null;
  };

  const getCachedKeys = async () => {
    await hydrateOnce();
    const map = {};
    for (const [k, v] of Object.entries(cacheObj)) {
      if (v?.url) map[v.url] = { analyzed_at: v.analyzed_at, image_type: v.image_type, stock_count: (v.stocks || []).length };
    }
    return map;
  };

  const analyzeImage = async (imageUrl, title = '', { force = false } = {}) => {
    if (!isAllowedImageUrl(imageUrl)) {
      const err = new Error('仅支持识别财联社官方配图域名（image.cls.cn / img.cls.cn）');
      err.code = 'INVALID_URL';
      throw err;
    }
    await hydrateOnce();
    const key = hashImageUrl(imageUrl);
    if (!force && cacheObj[key]) {
      return { cached: true, result: cacheObj[key] };
    }
    if (inFlight.has(key)) {
      return inFlight.get(key);
    }
    const job = (async () => {
      try {
        const result = await callGeminiVision(imageUrl, title);
        cacheObj[key] = result;
        persist().catch(() => {});
        return { cached: false, result };
      } finally {
        inFlight.delete(key);
      }
    })();
    inFlight.set(key, job);
    return job;
  };

  return {
    isConfigured: isOcrConfigured,
    getModel: getOcrModel,
    getCached,
    getCachedKeys,
    analyzeImage,
  };
}

function buildFreeStructuredDigest({ imageUrl, title = '', fupanla = null, cls = null }) {
  const ladder = Array.isArray(fupanla?.ladder_stocks) ? fupanla.ladder_stocks : [];
  const em = cls?.emotion || null;
  const perf = cls?.limit_perf || null;
  const ml = cls?.mainline || {};
  const isBoardChart = /连板|涨停|人气板块|舆情|盘面|午评|收评/.test(String(title || ''));
  const fpDate = String(fupanla?.date || '').trim();
  const urlDateMatch = String(imageUrl || '').match(/\/images\/(\d{4})(\d{2})(\d{2})\//);
  const imgDate = urlDateMatch ? `${urlDateMatch[1]}-${urlDateMatch[2]}-${urlDateMatch[3]}` : '';
  const dateHint = fpDate && imgDate && fpDate !== imgDate ? `（注：当前直连源为 ${fpDate}，图片日期为 ${imgDate}）` : '';

  // 按板块统计涨停家数
  const plateCounts = new Map();
  for (const s of ladder) {
    const pn = String(s.theme_name || s.plate_name || '').trim();
    if (!pn) continue;
    plateCounts.set(pn, (plateCounts.get(pn) || 0) + 1);
  }
  const themes = [...plateCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count, note: '' }));

  // 补齐财联社主线/风口逻辑
  const catalysts = [];
  for (const c of ml.chances || []) {
    if (c?.title) catalysts.push(`主线「${c.title}」：${String(c.desc || '').slice(0, 90)}`);
  }
  for (const w of (ml.winds || []).slice(0, 4)) {
    if (w?.title) catalysts.push(`风口「${w.title}」：${String(w.interpret || '').slice(0, 90)}`);
  }

  // 按连板高度倒序、涨停时间升序排列
  const sortedStocks = [...ladder]
    .sort((a, b) => (Number(b.height) || 1) - (Number(a.height) || 1) || String(a.time_label || '99:99').localeCompare(String(b.time_label || '99:99')))
    .slice(0, 35)
    .map((s) => {
      const h = Number(s.height) || 1;
      const reason = String(s.reason || s.theme_name || s.plate_name || '').trim().slice(0, 80);
      return {
        name: String(s.name || s.Name || '').trim(),
        board: h >= 2 ? `${h}连板${s.is_one_word ? '·一字' : ''}` : `首板${s.is_one_word ? '·一字' : ''}`,
        time: String(s.time_label || '--'),
        reason,
        is_leader: h >= 2,
      };
    })
    .filter((x) => x.name);

  const factsParts = [];
  if (em?.limit_up_count || ladder.length) factsParts.push(`涨停 ${em?.limit_up_count || ladder.length} 家`);
  if (em?.limit_down_count) factsParts.push(`跌停 ${em.limit_down_count} 家`);
  if (em?.up_ratio_str) factsParts.push(`封板率 ${em.up_ratio_str}`);
  if (perf?.continuous_limit_rate) factsParts.push(`连板晋级率 ${perf.continuous_limit_rate}`);
  if (em?.turnover_str) factsParts.push(`两市成交 ${em.turnover_str}`);

  const imageType = /连板/.test(title)
    ? '连板天梯对照'
    : /人气板块/.test(title)
      ? '人气板块对照'
      : /涨停分析/.test(title)
        ? '涨停梯队对照'
        : '免Key数据对照';

  const summary = isBoardChart
    ? `已通过免费直连数据源（开盘啦涨停天梯 + 财联社主线/原因）生成同日结构化对照表${dateHint}；无需配置 API Key，永久 $0，精准无 OCR 错字。`
    : `该配图可能为纯图文/汇总海报，以下提供最新涨停梯队与主线对照${dateHint}；如需直读图中独有文字，可另行配置免费档 GEMINI_API_KEY。`;

  return {
    url: imageUrl,
    title: String(title || '').trim().slice(0, 80),
    image_type: imageType,
    mode: 'data-mirror',
    summary,
    market_facts: factsParts.join(' · '),
    themes,
    stocks: sortedStocks,
    catalysts: catalysts.slice(0, 6),
    model: '免Key数据直连（免费版）',
    analyzed_at: new Date().toISOString(),
  };
}

export { createVisionOcrManager, isAllowedImageUrl, isOcrConfigured, buildFreeStructuredDigest };
