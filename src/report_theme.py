"""Shared presentation for standalone reports, including offline HTML copies.

Only an owned root attribute and style block are changed. Business markup,
embedded JSON, scripts, dates and links are retained byte for byte.
"""
from functools import lru_cache, wraps
from pathlib import Path
import hashlib
import re

_START = '<!-- mainline-report-theme:start -->'
_END = '<!-- mainline-report-theme:end -->'
_BLOCK = re.compile(re.escape(_START) + r'.*?' + re.escape(_END), re.S)
_ROOT = re.compile(r'<html\b[^>]*>', re.I)
_ATTR = ' data-report-theme="mainline"'
_REVISION = re.compile(r' data-report-theme-revision="[a-f0-9]+"')
REPORT_DIRECTORIES = frozenset({
    'reports', 'dashboards', 'diagnostics', 'dragon', 'plan', 'pullback', 'zhao', 'chan',
    'baotuan', 'cb_baotuan', 'cb_resonance', 'crowding', 'crowding_plan', 'crowding_monitor',
    'crowding_opportunity', 'research', 'research_briefs', 'sub_tracks', 'trading_playbooks',
    'abnormal_lianban_study',
})
_SKIP_NAME = re.compile(r'backup|before|preview|(?:^|[_-])test(?:[_\-.]|$)|备份|预览', re.I)


@lru_cache(maxsize=1)
def theme_css():
    return Path(__file__).with_name('report_theme.css').read_text(encoding='utf-8')


def _revision_attr():
    return ' data-report-theme-revision="' + hashlib.sha256(theme_css().encode('utf-8')).hexdigest()[:16] + '"'


def strip_report_theme(document):
    """Remove only our presentation layer, for integrity comparisons."""
    document = _BLOCK.sub('', document)
    return _ROOT.sub(lambda m: _REVISION.sub('', m.group().replace(_ATTR, '')), document, count=1)


def _theme_controller_script():
    """返回可无损剥离的深浅色模式切换与 ECharts 自适应控制器脚本。"""
    return """(function(){
  var KEY='qt_theme_mode';
  function getMode(){
    try{
      var saved=localStorage.getItem(KEY);
      if(saved==='light'||saved==='dark') return saved;
    }catch(e){}
    return 'dark';
  }
  function setRootMode(mode){
    var m=(mode==='light')?'light':'dark';
    document.documentElement.setAttribute('data-color-mode',m);
    document.documentElement.style.colorScheme=m;
    return m;
  }
  function styleECharts(mode){
    if(typeof echarts==='undefined'||typeof echarts.getInstanceByDom!=='function') return;
    var isLight=(mode==='light');
    var bg=isLight?'#ffffff':'#111114';
    var txt=isLight?'#09090b':'#f4f4f5';
    var muted=isLight?'#52525b':'#a1a1aa';
    var axisLine=isLight?'rgba(15,23,42,0.16)':'rgba(255,255,255,0.12)';
    var splitLine=isLight?'rgba(15,23,42,0.08)':'rgba(255,255,255,0.06)';
    var tipBg=isLight?'rgba(255,255,255,0.97)':'rgba(17,17,20,0.96)';
    var zoomBg=isLight?'#f1f5f9':'#0d0d10';
    var nodes=document.querySelectorAll('[_echarts_instance_]');
    for(var i=0;i<nodes.length;i++){
      try{
        var inst=echarts.getInstanceByDom(nodes[i]);
        if(!inst||typeof inst.getOption!=='function') continue;
        var opt=inst.getOption()||{};
        var patch={backgroundColor:bg};
        if(opt.tooltip){
          patch.tooltip={backgroundColor:tipBg,borderColor:axisLine,textStyle:{color:txt}};
        }
        if(Array.isArray(opt.title)&&opt.title.length){
          patch.title=opt.title.map(function(){return {textStyle:{color:txt},subtextStyle:{color:muted}};});
        }
        if(Array.isArray(opt.legend)&&opt.legend.length){
          patch.legend=opt.legend.map(function(){return {textStyle:{color:muted},pageTextStyle:{color:muted}};});
        }
        if(Array.isArray(opt.xAxis)&&opt.xAxis.length){
          patch.xAxis=opt.xAxis.map(function(){return {axisLabel:{color:muted},nameTextStyle:{color:muted},axisLine:{lineStyle:{color:axisLine}},splitLine:{lineStyle:{color:splitLine}}};});
        }
        if(Array.isArray(opt.yAxis)&&opt.yAxis.length){
          patch.yAxis=opt.yAxis.map(function(){return {axisLabel:{color:muted},nameTextStyle:{color:muted},axisLine:{lineStyle:{color:axisLine}},splitLine:{lineStyle:{color:splitLine}}};});
        }
        if(Array.isArray(opt.dataZoom)&&opt.dataZoom.length){
          patch.dataZoom=opt.dataZoom.map(function(dz){
            return (dz&&dz.type==='slider')?{backgroundColor:zoomBg,borderColor:axisLine,textStyle:{color:muted}}:{};
          });
        }
        inst.setOption(patch);
      }catch(err){}
    }
  }
  function updateButtons(mode){
    var btns=document.querySelectorAll('.qt-theme-btn[data-mode]');
    for(var i=0;i<btns.length;i++){
      btns[i].setAttribute('aria-pressed',btns[i].getAttribute('data-mode')===mode?'true':'false');
    }
  }
  function applyMode(mode,persist){
    var m=setRootMode(mode);
    if(persist){try{localStorage.setItem(KEY,m);}catch(e){}}
    updateButtons(m);
    styleECharts(m);
  }
  function mountToggle(){
    if(document.querySelector('.qt-theme-switch')) return;
    var dock=document.querySelector('.top-nav')
      ||document.querySelector('.top-back')
      ||document.querySelector('.topbar')
      ||document.querySelector('.report-nav')
      ||document.querySelector('body > nav')
      ||document.querySelector('.dashboard-header')
      ||document.body;
    if(!dock) return;
    var sw=document.createElement('div');
    sw.className='qt-theme-switch'+(dock===document.body?' qt-theme-floating':'');
    sw.setAttribute('role','group');
    sw.setAttribute('aria-label','界面主题切换');
    sw.innerHTML='<button type="button" class="qt-theme-btn" data-mode="dark" aria-pressed="false">深色</button>'
      +'<button type="button" class="qt-theme-btn" data-mode="light" aria-pressed="false">浅色</button>';
    sw.addEventListener('click',function(ev){
      var b=ev.target&&ev.target.closest?ev.target.closest('.qt-theme-btn[data-mode]'):null;
      if(!b) return;
      applyMode(b.getAttribute('data-mode'),true);
    });
    dock.appendChild(sw);
    updateButtons(getMode());
  }
  var initMode=setRootMode(getMode());
  function initUI(){
    mountToggle();
    applyMode(getMode(),false);
    setTimeout(function(){styleECharts(getMode());},140);
    setTimeout(function(){styleECharts(getMode());},520);
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',initUI);
  }else{
    initUI();
  }
  window.addEventListener('load',function(){styleECharts(getMode());});
  document.addEventListener('toggle',function(){
    setTimeout(function(){styleECharts(getMode());},40);
  },true);
})();"""


def apply_report_theme(document):
    """Style a full document; fragments and empty renderer results pass through."""
    if not document or not _ROOT.search(document):
        return document
    # The review/plan composer owns its typography and its companion-page cascade.
    if 'data-report-layout="review-plan-v1"' in document:
        return document
    document = strip_report_theme(document)
    document = _ROOT.sub(lambda m: m.group()[:-1] + _ATTR + _revision_attr() + '>', document, count=1)
    block = (
        _START
        + '<style id="mainline-report-theme">' + theme_css() + '</style>'
        + '<script id="mainline-theme-controller">' + _theme_controller_script() + '</script>'
        + _END
    )
    head_end = re.search(r'</head\s*>', document, re.I)
    # Legacy standalone research files omit explicit head/body tags.
    position = head_end.start() if head_end else _ROOT.search(document).end()
    return document[:position] + block + document[position:]


def themed_report(renderer):
    """Apply the theme at a renderer boundary, leaving embedded fragments alone."""
    @wraps(renderer)
    def render(*args, **kwargs):
        return apply_report_theme(renderer(*args, **kwargs))
    return render


def report_paths(output_dir=None, site_dir=None):
    """Enumerate report pages only; mobile app assets and backups are excluded."""
    paths = set()
    if output_dir is not None:
        output = Path(output_dir)
        paths.update(output.glob('*.html'))
        for name in REPORT_DIRECTORIES:
            paths.update((output / name).rglob('*.html'))
    if site_dir is not None:
        site = Path(site_dir)
        paths.update(site.glob('*.html'))
        for name in REPORT_DIRECTORIES:
            paths.update((site / name).rglob('*.html'))
    roots = [Path(root) for root in (output_dir, site_dir) if root is not None]
    return sorted(p for p in paths if not any(
        _SKIP_NAME.search(part) for part in
        min((p.relative_to(root).parts for root in roots if p.is_relative_to(root)), key=len)
    ))


def restyle_reports(output_dir=None, site_dir=None):
    """Idempotently refresh existing report copies after local publishing."""
    changed = []
    for path in report_paths(output_dir, site_dir):
        # Unchanged archives can be large; check the root revision before reading them.
        with path.open('rb') as source:
            prefix = source.read(4096)
        if _revision_attr().encode('ascii') in prefix:
            continue
        original = path.read_bytes()
        document = original.decode('utf-8')
        updated = apply_report_theme(document).encode('utf-8')
        if updated != original:
            path.write_bytes(updated)
            changed.append(path)
    return changed
