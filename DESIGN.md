# 设计系统规范 · OpenBB 无边框锌灰量化终端 (OpenBB Borderless Zinc)

本文档记录 `quant_factor_tutorial` 主报告及全站子页统一落地的视觉设计系统（由 [report_theme.css](file:///c:/Users/mengk/Desktop/quant_factor_tutorial/src/report_theme.css) 与 [report_theme.py](file:///c:/Users/mengk/Desktop/quant_factor_tutorial/src/report_theme.py) 统一注入与无损维护）。

---

## 1. 设计理念与克制原则
- **架构风格**：参考 OpenBB Terminal 无边框锌灰（Borderless Zinc）终端风格，放弃传统厚重侧边框与高饱和霓虹光晕，以微弱亮度阶梯分层替代强线框。
- **信息优先**：盘后深度复盘与手机端快速扫描优先，所有数字指标采用等宽对齐（`tabular-nums` + `.report-num`），表头与数据行采用极细水平发丝线分割。
- **语义克制**：严格保留 A 股“**红涨绿跌**”交易直觉（`--rt-up` / `--rt-down`），仅用于涨跌幅、仓位风险警示与强弱状态；章节标题统一回归高对比中性文字。

---

## 2. 双模式色彩系统 (Dark / Light Tokens)

通过根属性 `html[data-report-theme="mainline"]` 与 `[data-color-mode="light"]` 动态切换，默认 `dark`，顶部一键切换并写入 `localStorage['qt_theme_mode']` 跨页面同步。

| 语义 Token | 深色终端模式 (`dark`，默认) | 浅色纸感模式 (`light`) | 用途说明 |
| :--- | :--- | :--- | :--- |
| `--rt-bg` | `#09090b` | `#f8fafc` | 页面主画布背景 |
| `--rt-surface` | `#111114` | `#ffffff` | 面板、卡片、表格及图表主体容器 |
| `--rt-card` | `#16161a` | `#ffffff` | 悬停或主结论强调卡片表层 |
| `--rt-well` | `#0d0d10` | `#f1f5f9` | 嵌套凹槽、代码块、按钮默认底色 |
| `--rt-soft` | `#1d1d22` | `#eef2f6` | 表头、奇偶斑马行底、折叠区及标签槽 |
| `--rt-hover` | `#27272e` | `#e2e8f0` | 行内及导航按钮悬停高亮态 |
| `--rt-border` | `rgba(255, 255, 255, 0.08)` | `rgba(15, 23, 42, 0.09)` | 1px 极细结构分割线 |
| `--rt-border-strong` | `rgba(255, 255, 255, 0.14)` | `rgba(15, 23, 42, 0.17)` | 激活态与强调卡片边框 |
| `--rt-text` | `#f4f4f5` | `#09090b` | 一级标题与核心正文 |
| `--rt-text-sec` | `#d4d4d8` | `#27272a` | 表格正文、正文说明文本 |
| `--rt-muted` | `#a1a1aa` | `#52525b` | 表头字段、元数据、辅助时间戳 |
| `--rt-link` | `#38bdf8` | `#0284c7` | 导航链接、活跃态与锚点标签 |
| `--rt-up` | `#f43f5e` | `#dc2626` | A股上涨、强势信号、高风险警告 |
| `--rt-down` | `#10b981` | `#059669` | A股下跌、降温信号 |
| `--rt-warn` | `#f59e0b` | `#b45309` | 中性防守、条件待确认、提示指标 |
| `--rt-wc-bg` | `#121216` | `#141418` | SVG 词云专用深色舞台（双模式常暗保证亮色词云对比度） |

---

## 3. 排版与字体阶梯
- **主字体栈 (`--rt-font-sans`)**：`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **等宽数值栈 (`--rt-font-mono`)**：`"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`
- **字号与层级**：
  - 报告主标题 (`h1`)：`clamp(22px, 2.3vw, 28px)`，`font-weight: 700`
  - 章节标题 (`h2`, `.section-title`)：`17px`，`font-weight: 650`，底部 1px 分割线（去除传统 4px 左侧红条与全红字体）
  - 三级卡标题 (`h3`)：`14.5px`，`font-weight: 600`
  - 数据表头 (`th`)：`11.5px`，`font-weight: 600`，uppercase + `0.03em` 字距
  - 表格正文字号 (`td`)：`12.5px`，默认启用 `font-variant-numeric: tabular-nums`

---

## 4. 关键组件与无损注入机制
1. **双模控制器 (`_theme_controller_script`)**
   - 在 `<head>` 末尾注入内联样式 `#mainline-report-theme` 与控制器脚本 `#mainline-theme-controller`，严格包裹在 `<!-- mainline-report-theme:start --> ... <!-- mainline-report-theme:end -->` 内。
   - 保持 `strip_report_theme()` 与 `apply_report_theme()` 的百分百无损与幂等特性。
   - 自动挂载分段式切换控件 `.qt-theme-switch`（优先停靠在 `.top-nav` / `.top-back` / `.topbar` / `.report-nav` / `.dashboard-header`，无顶栏时兜底右上角浮动停靠）。
   - 切换模式或展开折叠图区（`<details>` toggle 事件）时，通过 `echarts.getInstanceByDom` 动态更新全部图表的画布底色、坐标轴、网格线、Tooltip 与滑动条配色。
2. **表格与移动端响应 (`@media (max-width: 760px)`)**
   - `.table-scroll` 保留水平平滑滚动；`.top-nav` 在窄屏降为 2 列网格。
   - `.summary-grid`、`.dbd-grid`、`.dbd-headline` 与 `.bottom-subpage-grid` 在 `<= 760px` 自动退化为单列流式布局。
3. **打印适配 (`@media print`)**
   - 自动切换白底黑字、隐藏导航栏与切换控件，表格行与摘要卡片启用 `break-inside: avoid`。
4. **工艺底线约束**
   - 禁止在卡片、提示框与 KPI 块上使用 `> 1px` 的左右色条（`border-left` / `border-right`）及零偏移发光阴影（`box-shadow: 0 0 ...`）。
   - 词云舞台（`[data-wc-stage]` / `.wc-stage`）在浅色模式下锁定暗色画布 `#141418`，避免既有浅色 SVG 文字丢失对比度。
