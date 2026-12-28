# 项目规则：中文交互与量化任务命名规范

## 1. 语言规范 (Language Policy)
- 本项目内所有 AI 交互、代码分析、研报编写、策略复盘及操作建议，一律使用**简体中文**输出。
- 代码中的业务逻辑注释、报错排查日志说明均需采用中文。

## 2. 对话与任务主题命名 (Conversation Title & Summary)
- 会话标题（Conversation Title）和任务摘要必须严格提炼为**简短中文短语**（例如：“因子特征工程优化”、“A股大盘与转债复盘”），避免生成英文标题。
- 自动化任务（Scheduled Tasks）、子代理任务（Subagents）与执行步骤一律使用中文描述。

## 3. 云端应用同步与发版规范 (Cloud App Sync Policy)
- **唯一代码真相源**：GitHub `origin/master` 为唯一真相源；每日行情数据仍走 `daily_run.yml` → `gh-pages` → Cloud Run 自动拉取，与代码提交解耦。
- **改前必拉**：每次在本项目修改代码前，AI 与开发者均应先执行 `bash tools/sync_cloud_app.sh pull`（或确认工作区干净后执行 `git pull --rebase origin master`），避免本地、远程开发机与 GitHub 分叉。
- **发版与推送前必检**：修改 `cloud_web_app/` 后，若变动前端源码需同步递增 `public/index.html` 与 `public/sw.js` 中的 `?v=...` 版本号及缓存名；执行 `bash tools/sync_cloud_app.sh check` 通过后再推送或发版。
- **统一带标签部署**：部署 `cloud_web_app/` 优先使用 `bash tools/sync_cloud_app.sh deploy`（自动写入 `git-sha` 标签到 Cloud Run 并阻止落后于 `origin/master` 的旧代码发版），上线验收后及时 `git commit && git push origin master`。
- **冲突处理**：若合并时 `cloud_web_app/public/app.bundle.js` 冲突，不要手动合并压缩产物，先解决 `src/app.js` 冲突后重新执行 `bun run build`。

