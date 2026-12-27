// 近一年 A 股龙虎榜机构、北向、一线游资、外资/QFII、量化与散户常用席位映射表
// 说明：已适配国泰君安与海通合并后的「国泰海通」最新名称，同时兼容历史名称。
// 游资席位标签基于市场公开报道整理，仅供复盘归类参考，不构成唯一身份认定。

export const SEAT_CATEGORY_META = {
  inst: { label: '机构', cls: 'lhb-cat-inst' },
  north: { label: '北向', cls: 'lhb-cat-north' },
  youzi: { label: '游资', cls: 'lhb-cat-youzi' },
  foreign: { label: '外资', cls: 'lhb-cat-foreign' },
  quant: { label: '量化', cls: 'lhb-cat-quant' },
  retail: { label: '散户', cls: 'lhb-cat-retail' },
};

export const SEAT_RULES = [
  // ── 机构与北向 ──
  {
    id: 'inst',
    label: '机构',
    category: 'inst',
    priority: 1,
    tagNote: '机构专用席位合计',
    match: ['机构专用'],
  },
  {
    id: 'north',
    label: '北向资金',
    category: 'north',
    priority: 2,
    tagNote: '沪股通 / 深股通专用通道',
    match: ['沪股通', '深股通'],
  },

  // ── 近一年核心活跃一线游资 ──
  {
    id: 'zhangmengzhu',
    label: '章盟主',
    category: 'youzi',
    priority: 10,
    tagNote: '国泰海通上海江苏路 / 杭州延安路 / 海阳西路等（偏好大票主升与格局）',
    match: ['长宁区江苏路', '上海江苏路', '杭州延安路', '海阳西路', '杭州体育场路'],
  },
  {
    id: 'zuoshouxinyi',
    label: '作手新一',
    category: 'youzi',
    priority: 11,
    tagNote: '国泰海通南京太平南路（偏好情绪龙头与二波接力）',
    match: ['南京太平南路'],
  },
  {
    id: 'fangxinxia',
    label: '方新侠',
    category: 'youzi',
    priority: 12,
    tagNote: '中信证券西安朱雀大街（大资金容量趋势+龙头锁仓）',
    match: ['西安朱雀大街'],
  },
  {
    id: 'chenxiaoqun',
    label: '陈小群',
    category: 'youzi',
    priority: 13,
    tagNote: '中国银河大连黄河路 / 金马路 / 人民路（95后新生代接力标杆）',
    match: ['大连黄河路', '大连金马路', '大连人民路', '大连五五路'],
  },
  {
    id: 'hujialou',
    label: '呼家楼',
    category: 'youzi',
    priority: 14,
    tagNote: '中信建投北京朝外大街 / 广发北京建外大街（大格局高位主导）',
    match: ['北京朝外大街', '北京建外大街', '北京东城'],
  },
  {
    id: 'xiaoxianpai',
    label: '消闲派',
    category: 'youzi',
    priority: 15,
    tagNote: '国泰海通/德邦宜昌沿江大道、咸宁大道（连板接力与套利）',
    match: ['宜昌沿江大道', '咸宁大道'],
  },
  {
    id: 'chaoguyangjia',
    label: '炒股养家',
    category: 'youzi',
    priority: 16,
    tagNote: '华鑫上海宛平南路 / 茅台路 / 红宝石路（情绪周期鼻祖）',
    match: ['宛平南路', '茅台路', '红宝石路'],
  },
  {
    id: 'sangtianlu',
    label: '宁波桑田路',
    category: 'youzi',
    priority: 17,
    tagNote: '国盛证券宁波桑田路（多路活跃短线资金聚合）',
    match: ['宁波桑田路'],
  },
  {
    id: 'zhongshandonglu',
    label: '中山东路',
    category: 'youzi',
    priority: 18,
    tagNote: '国泰海通上海松江区中山东路（近年高频活跃核心席位）',
    match: ['中山东路'],
  },
  {
    id: 'xinzhalu',
    label: '静安新闸路',
    category: 'youzi',
    priority: 19,
    tagNote: '国泰海通上海静安区新闸路（2025百强跃升黑马席位）',
    match: ['新闸路'],
  },
  {
    id: 'sanyayingbinlu',
    label: '三亚迎宾路',
    category: 'youzi',
    priority: 20,
    tagNote: '国泰海通三亚迎宾路（近年高频大额主封席位）',
    match: ['三亚迎宾路'],
  },
  {
    id: 'anzhenmen',
    label: '北京安贞门',
    category: 'youzi',
    priority: 21,
    tagNote: '国泰海通北京安贞门（近期活跃题材主封席位）',
    match: ['安贞门'],
  },
  {
    id: 'shangtanglu',
    label: '上塘路',
    category: 'youzi',
    priority: 22,
    tagNote: '财通证券杭州上塘路（超短隔日兑现风格）',
    match: ['上塘路'],
  },
  {
    id: 'liuyizhonglu',
    label: '六一中路',
    category: 'youzi',
    priority: 23,
    tagNote: '招商福州六一中路 / 华泰天津东丽（擅长强承接锁仓）',
    match: ['六一中路', '东丽开发区'],
  },
  {
    id: 'maolaoban',
    label: '毛老板',
    category: 'youzi',
    priority: 24,
    tagNote: '国泰海通北京国贸 / 中信上海溧阳路等',
    match: ['北京国贸', '上海溧阳路'],
  },
  {
    id: 'foshan',
    label: '佛山系',
    category: 'youzi',
    priority: 25,
    tagNote: '光大佛山绿景路 / 长江武汉武珞路等（偏好超跌与首板套利）',
    match: ['佛山绿景路', '武汉武珞路', '佛山南海', '佛山第一分公司', '佛山顺德'],
  },
  {
    id: 'yitianlu',
    label: '益田路荣超',
    category: 'youzi',
    priority: 26,
    tagNote: '华泰深圳益田路荣超商务中心（老牌一线游资聚集地）',
    match: ['益田路荣超'],
  },
  {
    id: 'xiaoyu',
    label: '小鳄鱼',
    category: 'youzi',
    priority: 27,
    tagNote: '南京证券南京大钟亭等（趋势波段+主线核心）',
    match: ['南京大钟亭'],
  },
  {
    id: 'zhaolaoge',
    label: '赵老哥',
    category: 'youzi',
    priority: 28,
    tagNote: '中国银河绍兴 / 浙商绍兴解放北路',
    match: ['绍兴解放北路', '银河证券绍兴'],
  },
  {
    id: 'liushah',
    label: '深南中路',
    category: 'youzi',
    priority: 29,
    tagNote: '中信深圳深南中路中信大厦 / 南京证券深圳深南中路',
    match: ['深南中路'],
  },
  {
    id: 'changsha',
    label: '长沙湘江',
    category: 'youzi',
    priority: 30,
    tagNote: '华泰证券长沙湘江中路（高频人气游资席位）',
    match: ['长沙湘江中路'],
  },
  {
    id: 'hualin_bj',
    label: '华林北分',
    category: 'youzi',
    priority: 31,
    tagNote: '华林证券北京分公司（2025年异军突起活跃游资席位）',
    match: ['华林证券股份有限公司北京分公司', '华林证券北京分公司'],
  },
  {
    id: 'wudingshanghai',
    label: '上海武定路',
    category: 'youzi',
    priority: 32,
    tagNote: '华泰证券上海武定路（老牌科技主线活跃席位）',
    match: ['上海武定路'],
  },
  {
    id: 'tian_tong',
    label: '宁波天童',
    category: 'youzi',
    priority: 33,
    tagNote: '国盛证券宁波天童南路（百强跃升活跃席位）',
    match: ['天童南路'],
  },

  // ── 外资 / QFII 通道 ──
  {
    id: 'qfii_foreign',
    label: '外资/QFII',
    category: 'foreign',
    priority: 40,
    tagNote: '高盛世纪大道 / 瑞银花园石桥路 / 摩根大通银城中路等',
    match: ['高盛(中国)', '瑞银证券', '摩根大通'],
  },

  // ── 量化高频常用席位 ──
  {
    id: 'quant_kaiyuan',
    label: '开源量化',
    category: 'quant',
    priority: 50,
    tagNote: '开源证券西安西大街 / 西安太华路 / 江苏分公司（量化打板主力）',
    match: ['西安西大街', '西安太华路', '开源证券股份有限公司江苏分公司', '开源证券江苏分公司'],
  },
  {
    id: 'quant_huaxin',
    label: '华鑫量化',
    category: 'quant',
    priority: 51,
    tagNote: '华鑫证券上海分公司 / 瑞平路 / 莲花路 / 苏州等量化通道',
    match: ['华鑫证券'],
  },
  {
    id: 'quant_zhongguancun',
    label: '中关村量化',
    category: 'quant',
    priority: 52,
    tagNote: '中国银河北京中关村大街 / 国泰海通北京中关村南大街',
    match: ['中关村大街', '中关村南大街'],
  },
  {
    id: 'quant_hq',
    label: '量化/总部',
    category: 'quant',
    priority: 53,
    tagNote: '国泰海通总部 / 中信上海分公司 / 中金上海分公司 / 东证银城中路等',
    match: [
      '国泰海通证券股份有限公司总部',
      '中信证券股份有限公司上海分公司',
      '中国国际金融股份有限公司上海分公司',
      '上海浦东新区银城中路',
      '常熟东南大道',
      '东方证券股份有限公司东方资财',
      '国泰海通证券股份有限公司上海分公司',
    ],
  },

  // ── 互联网 / 散户大本营 ──
  {
    id: 'guoxin_internet',
    label: '浙江互联网',
    category: 'retail',
    priority: 70,
    tagNote: '国信证券浙江互联网分公司（高流量散户与量化聚合）',
    match: ['浙江互联网'],
  },
  {
    id: 'lasa',
    label: '拉萨天团',
    category: 'retail',
    priority: 80,
    tagNote: '东方财富证券拉萨系 / 昌都两江大道（散户情绪风向标）',
    match: ['拉萨', '昌都两江大道'],
  },
];

// 根据东财营业部全名匹配席位分组（未命中则返回 null）
export function classifySeat(deptName) {
  const name = String(deptName || '').trim();
  if (!name) return null;
  // 排除纯聚合统计项（如"中小投资者" / "自然人"）
  if (name === '中小投资者' || name === '自然人') return null;

  for (const rule of SEAT_RULES) {
    if (rule.match.some((kw) => name.includes(kw))) {
      return {
        id: rule.id,
        label: rule.label,
        category: rule.category,
        priority: rule.priority,
        tagNote: rule.tagNote,
      };
    }
  }
  return null;
}
