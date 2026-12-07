# 技术亮点 / Technical highlights

撰稿人 / Author：[yimu-15](https://github.com/yimu-15)

- **面向能力的模型选择。** 注册表统一解析对话引擎，区分 Desktop 离线路径和图片输入的视觉能力要求。[模型与记忆](model-and-memory.md)
- **流式响应。** Android 聊天使用 SSE 增量呈现结果。客户端流读取使用增量 UTF-8 解码，支持多行数据，跟踪显式终态，并在缺少终态时报告中断。[公开代码节选](../examples/README.md)
- **可查看的 Agent 进度。** Desktop Agent 展示子任务、运行进度与审批状态，Cloud 对外接口采用独立的默认拒绝策略。[Agent 设计](agent-design.md) · [安全设计](security-design.md)

## 历史验证 / Historical verification

| 范围 / Scope | 记录 / Record |
| --- | --- |
| Cloud 后端 / Cloud backend | B4.2 unittest 记录执行 467 项，其中 2 项跳过，退出码为 0。/ The B4.2 unittest run recorded 467 tests with 2 skipped and exit code 0. |
| Android P6-FINAL | 交接记录列出 B3.5-C 的 Vitest 结果为 137 项通过、26 个测试文件。/ The P6-FINAL handoff reports 137 Vitest passes across 26 files for B3.5-C. |
| Android UX2 | B3.5 UX2 交付与测试矩阵记录了 153 项单元及组件测试通过。同一发布基线的对应关系尚未核实。/ The B3.5 UX2 delivery and test matrix report 153 passing unit and component tests. A shared release baseline has not been verified. |

上述为 2026 年 10 月阶段记录。此次展示更新未复跑应用测试。Android 当前为本地 Mock 联调，生产云尚未部署。参见[验证摘要](verification.md)。

The model registry selects a configured engine based on the request context and required capabilities. Android uses SSE for incremental chat output, including explicit terminal events and interruption reporting. Desktop Agent surfaces tasks, progress, and approval status, while Cloud applies its own deny-by-default rules. The figures above are historical records from October 2026. Application tests were not rerun for this showcase update. Android remains at local Mock integration and the production cloud has not been deployed.
