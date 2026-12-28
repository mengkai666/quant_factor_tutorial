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

export { createVisionOcrManager, isAllowedImageUrl, isOcrConfigured };
