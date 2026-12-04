# 主线报告：复盘与预案

主报告只保留两个一级章节：

- 复盘：结论与证据、主线排序、题材验证、梯队与核心股、昨日预案对账。
- 预案：市场与风险条件、趋势约束、竞价观察、分时情景、条件候选与失效条件。

同目录配套页：

| 文件 | 内容 |
| --- | --- |
| `mainline_data_YYYY-MM-DD.html` | 全量板块、涨停和强势股梯队、主线走势、候选依据 |
| `mainline_structure_YYYY-MM-DD.html` | 长短周期、连板高度、情绪、指数共振与结构 |
| `mainline_research_YYYY-MM-DD.html` | 新闻出处、同日专项研究入口、补充观察 |

`src/mainline_report_layout.py` 在原渲染器完成发布门禁及文本处理后组合页面，不重新取行情或计算买卖结论。
主线按评级排序；候选保留原执行计划顺序。原模块仓位或计数不一致时显示待核对项，不产生新的统一数值。
主报告没有图表脚本；配套页使用随文件分发的 `echarts.min.js`，支持本地打开。

已有归档可离线重排：

```powershell
python tools/restructure_mainline_report.py output/site/reports/2026-11-27.html
```

该命令先将原报告保存在 `output/.report_layout_sources/` 对应路径，再写入主报告及配套页。
再次运行从原始备份重新组合；不会取新行情、修改历史业务日期或发布到远端。

日常生成调用 `write_report_pages`；站点发布与移动同步分别调用 `package_report_pages`、`copy_mobile_report`，配套页必须一起分发。
历史指标提取读取数据页中的 `report-history-extract` JSON，避免页面重排导致旧解析器退回默认指标。

验证：

```powershell
$env:QF_BLOCK_NETWORK='1'
python -m pytest tests/test_mainline_report_layout.py tests/test_publish_site.py tests/test_report_theme.py tests/test_report_rendering.py -q
```
