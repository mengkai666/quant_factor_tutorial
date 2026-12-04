# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- A股短线、主线轮动及转债联动量化投研操盘者（包含 `zhao` 专属持仓追踪与每日盘后复盘/明日预案工作流），主要在桌面端进行盘后深度复盘，并兼顾手机端离线/在线快速回看。

## Product Purpose

在每个交易日收盘后，将全市场涨停梯队、市场情绪周期、主线与细分板块强度、指数阶段共振、缠论结构、高标生死信号以及可转债强赎防雷监控，整合为“结论先行、依据可核验、操盘指令明确”的量化投研决策终端（主报告 + 独立专题子页集群）。

## Positioning

纯本地 Python 计算并导出零构建依赖的自包含 HTML 投研终端，严格区分收盘已验证事实与条件触发边界，支持离线完整归档、历史逐日回溯与可审计数据源留痕，而非联网依赖外部 SaaS 的黑盒看盘界面。

## Operating Context

- 主报告 [主线强度追踪.html](output/主线强度追踪.html) 与站点归档页（`output/site/`）通过统一的 [report_theme.py](src/report_theme.py) / [report_theme.css](src/report_theme.css) 进行全站样式注入与主题治理。
- 高频工作流为盘后扫描决策看板与昨日复盘对账，顺次核验主线情绪与热点梯队，最后审阅底部集成的外置子页实战结论并跳转完整专项 K 线/全表子页。

## Capabilities and Constraints

- 零前端构建链（纯 Python 生成自包含 HTML + 内联 CSS/JS + ECharts 可视化），禁止引入 Node/React/Tailwind 运行时编译依赖。
- 严格遵循 A 股视觉语义：上涨/强势/进攻为红暖色，下跌/转弱/防守为绿冷色，禁止反转涨跌配色。
- 必须保持 `strip_report_theme` 报告完整性剥离逻辑、`data-report-theme="mainline"`、`data-report-theme-revision` 及既有页面锚点/选择器兼容性。
- 本轮视觉重塑方向（用户已确认）：采用 **OpenBB Terminal 现代无边框锌灰量化终端风（OpenBB Borderless Zinc）**，覆盖主报告、导航、底部结论与全部独立子页，并在页内提供深色/浅色一键切换（默认深色）。
