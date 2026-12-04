# 两个参考项目的借鉴与本次落地

评估日期：2026-11-28。参考项目1是 `charliedream1/ai_quant_trade`，重点核对了本地的 Excel 看盘神器 V2 源码；参考项目2是 `shy3130/tickflow-stock-panel`，结合参考聊天和本次读取的策略引擎源码分析。参考聊天中 D 盘安装路径在本次环境中不存在，因此没有将旧聊天中的进程和服务状态当成当前状态。

## 对当前项目的判断

现有项目已经有主线/抱团研究、多源降级、策略资格校验、预测复盘、审计快照和移动端。因此现在最有价值的方向是把这些能力连接成可观察、可验证的使用流程。此前参考聊天中的“增加多源”“增加预测复盘”等建议需要按现状调整。

| 优先级 | 借鉴内容 | 当前基础 / 缺口 | 本次结果或后续实施条件 |
| --- | --- | --- | --- |
| P0 | TickFlow 的统一读取接口 | 数据已存在，但预案、关注池、来源状态和任务进度分散 | 已加入只读接口与统一快照 |
| P0 | 看盘神器的异常提醒 + TickFlow 的任务状态 | 刷新请求同步执行，没有统一任务互斥与状态记录 | 已加入后台刷新、步骤状态、跨进程锁和异常记录 |
| P0 | 数据可用性可视化 | 已有质量闸门，但移动端生成时间与质量检查日期容易混淆 | 已展示四个日期、质量检查结果、实际来源和时效核验 |
| P1 | TickFlow 的策略定义与验证工作流 | 已有 `strategy_qualification.py`、`prediction_review.py`，规则和回测结果尚需统一对接 | 已接入同日审计、规则指纹、证据有效期及撤销核验；真实样本外研究仍需补齐 |
| P1 | 看盘神器的个股条件预警 | 已有 entry_rule / defense_rule，但多数是自然语言条件 | 先将可计算条件结构化，明确数据时点、失效条件、冷却时间和去重键，再接入真实盘中事件；不能靠关键词解释成交易触发 |
| P2 | TickFlow 的分析查询层 | 当前 CSV/JSON 已有切片和缓存优化 | 先测量历史读取耗时与内存，再选择价格历史试点 Parquet/DuckDB；保持现有交换格式与审计口径 |

暂缓完整 React 重写、Excel COM 常驻、模型训练和自动执行生成策略。它们会增加依赖或运维成本，当前首要缺口仍是数据一致性、策略证据和日常使用闭环。

## 本次新增功能

在移动端“数据源与网络同步”设置中点击 **运行与数据状态**。

页面包含：

- 行情交易日、预案基准日、预案目标日、质量检查日期；单独显示数据包生成时间。
- 各数据模块实际来源、缺失项与备用源降级提示。
- 更新任务的开始/结束时间、步骤状态、失败/中断信息。
- 当前异常及发现、变更、恢复历史；同一异常不会每次轮询都追加，最多保留 200 条历史。
- 最近可用报告入口、关注池与已有观察/防守条件。
- 策略规则与验证证据：展示同日审计中的策略、规则版本与指纹、有效样本数、评估时间和有效期，指出规则变更、过期、撤销及缺失原因。
- 桌面/手机布局、明暗主题、静态/离线快照。

2026-11-28 检查到的真实问题：移动端预案基准日是 2026-11-27，而 `data/market_data_quality.json` 的检查日期是 2026-08-11；市场解读模块也未提供数据。本次将它们明确显示为异常，未将旧检查伪装成通过，也未修改研究结论。

## 使用方式

```powershell
# 只读现有文件、导出页面；不会请求行情
python tools/export_operations.py

# 立即提供已有页面，默认不启动全量采集
python tools/run_mobile_server.py

# 需要启动时更新数据才加此参数
python tools/run_mobile_server.py --refresh

# 每日批处理也会记录步骤，并与 HTTP 刷新共享任务锁
python tools/daily_auto_update.py
```

本地状态页路径：`/mobile_app/operations.html`。默认服务端口是 8088。静态部署和离线 App 展示导出快照；更新按钮仅在检测到本地服务时可用。离线入口由 `operations-data.js` 提供数据，避免 `file://` 下 fetch 受限。

`src/mobile_service.py` 和 `tools/sync_mobile_assets.py` 已接入页面导出。Android / Flutter 资源同步名单已包括新页面及快照。页面模板保存在 `src/operations_view.py`，不是只修改被忽略的 HTML 产物。

## 接口契约

| 接口 | 内容 |
| --- | --- |
| `GET /api/operations/latest` | 同一次读取的完整状态快照 |
| `GET /api/decision/latest` | 已生成的预案摘要 |
| `GET /api/quality/latest` | 检查结果、检查日期、交易日历时效 |
| `GET /api/focus-pool/latest` | 关注池与观察/防守条件，省略大量 K 线 |
| `GET /api/reports/latest` | 实际存在的最近一期报告 |
| `GET /api/jobs/current` | 当前或最近任务及步骤 |
| `GET /api/alerts/latest` | 当前异常与变化历史 |
| `GET /api/strategy-evidence/latest` | 同日审计中的规则、独立验证证据核验结果与原预案许可记录 |
| `POST /api/refresh` | 返回 202 和任务 ID，在后台开始更新；重复请求复用已有任务 |

旧的 `GET /api/refresh` 仍可用，但响应已改为 202 后台任务。新调用者应使用 POST 并轮询 `/api/jobs/current`，不能把 HTTP 202 当作数据更新完成。

完整快照契约为 `operations/v1`；子资源为 `operations-resource/v1`。`snapshot_id` 基于内容生成，`observed_at` 是本次读取时间。各子资源若在更新过程中分别读取，应核对 `snapshot_id`；需要一致读取时优先使用完整快照。

子资源的 `meta.quality_status` 与 `meta.report_freshness` 保留质量和时效状态，使用预案或关注池时也能看到它们。后台 HTTP 采集最长等待 15 分钟，超时会记录失败并释放任务锁。

## 口径和范围

- “来源可用”表示数据包提供了来源记录，不证明行情正确或实时。
- 质量检查只有 `ok=true`、无 critical 项、检查日期等于预案基准日时才显示通过。
- 时效依据覆盖当前日期的本地交易日历，沿用 16:00 收盘完成界限；日历覆盖不足时显示未知，不凭周一至周五猜节假日。
- 时间采用 Asia/Shanghai。生成时间不替代行情日期，周末不会自动被判断为新交易日。
- 告警属于数据与运行监控，不是新增交易信号；当前尚未实现个股价格条件提醒。
- 共享锁覆盖 HTTP 刷新和 `daily_auto_update.py`。直接运行其他历史脚本不在这把锁的范围内。
- 状态记录保存在 `output/runtime/`，刷新详细日志在 `output/runtime/refresh.log`，不经静态 HTTP 路由公开。
- 静态快照显示导出时的任务状态；发布过程中生成的快照可能记录“执行中”，不能将它当作当前运行状态。

## 2026-11-29：策略证据检查

状态页新增“策略规则与验证证据”，可直接打开 `operations.html#strategy-evidence`。

读取 `data/report_audit/<预案基准日>.json`，要求审计和上下文格式受支持、报告日与目标日一致，并验证内容指纹。只有保留了结构化触发、失效、仓位规则的策略才能计算规则指纹；不会借用其他日期的审计。审计摘要来自同日主线报告，并不代表移动端文字预案已与它逐项绑定。

读取 `data/strategy_validation.json`，复用现有 `assess_validation` 契约。每个策略以文件中最后一条记录为准；末条撤销或损坏不能退回旧的通过记录。有效期按该预案的基准日与目标日核验，报告是否已过时由页面上方的日历时效检查负责。详细验证格式见 [逐策略资格](strategy-qualification.md)。

页面把“证据核验结果”和“原预案许可记录”分别呈现。新补入的证据不会追认原预案许可；该只读视图不生成执行许可，也不计算盘中触发。公开快照只包含白名单元数据，不包含原始样本、收益明细、验证来源中的私有路径或证据引用中的访问令牌。

实际检查：2026-11-27 预案尚缺同日审计快照，验证文件也未提供；移动端的 3 个文字场景均标为“未绑定结构化规则”。本次没有补造审计、验证结论或回测样本。正常主线报告流程已有审计写出步骤；获得真实研究证据后，仍须通过原报告流程重新生成预案。

## 验证

`tests/test_operations.py` 覆盖日期错配、缺失/损坏文件、周末与收盘界限、日历覆盖不足、旧预案、告警去重与恢复、原子写失败保护、跨进程任务互斥、异常退出、HTTP 接口、静态路径边界及每日任务失败后短路。

2026-11-29 完成验证：下述相关回归 **70 项通过**。Edge 实测桌面及 390px 手机宽度、明暗主题、历史告警切换正常，无横向溢出。模拟 API 与 JSON 不可用后，页面仍通过随附脚本显示静态快照，并禁用更新按钮。浏览器测试工具禁止直接访问 `file://`，因此原生 APK 内的离线打开尚未实际验证；本次没有重新打包 APK、发布云端或运行全量行情采集。

```powershell
$env:QF_BLOCK_NETWORK='1'
python -m pytest tests/test_operations.py tests/test_app_pipeline.py tests/test_dingpan_service.py tests/test_crowding_optimizations.py::test_mobile_service_loads_monitor_tracks_and_offline_klines -q
```

策略证据新增后，相关回归合计 **276 项通过**（227 项策略/状态测试 + 49 项移动端集成测试）。`tests/test_strategy_evidence.py` 覆盖规则阈值变更、末条撤销优先、有效期与未来评估、缺失/损坏审计、内容指纹、日期错配、原许可不升级、公开数据脱敏和告警恢复。

Edge 验证真实缺失状态和隔离测试夹具中的通过/过期/撤销状态，桌面与 390px 手机、明暗主题及规则指纹展开均无横向溢出。模拟 API 和 JSON 同时返回 404 后，随附脚本仍展示真实缺失状态，并禁用更新按钮。测试夹具只保存在 `output/playwright/`，没有写入正式审计或验证文件。仍未重新打包 APK 或进行真机验证。

```powershell
$env:QF_BLOCK_NETWORK='1'
python -m pytest tests/test_strategy_evidence.py tests/test_operations.py tests/test_strategy_qualification.py tests/test_strategy_qualification_integration.py tests/test_strategy_provenance.py tests/test_phase_qualification_envelope.py -q
python -m pytest tests/test_app_pipeline.py tests/test_dingpan_service.py tests/test_crowding_optimizations.py::test_mobile_service_loads_monitor_tracks_and_offline_klines -q
```
