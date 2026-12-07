# Agent 设计 / Agent design

撰稿人 / Author：[yimu-15](https://github.com/yimu-15)

## Desktop 任务运行

Desktop Agent 将目标拆成子任务，记录步骤、执行进度和结果。后端运行时管理运行中、暂停、等待批准、完成、失败与取消等状态。执行过程检查暂停与取消信号，对需要批准的步骤先进入等待状态，再按用户决定继续或跳过。工具注册表集中描述工具参数和权限级别，工具执行受权限检查约束。

Cloud API 通过默认拒绝的路由策略限制能力。Desktop 的 Agent 执行接口及 Research 执行类接口在 Cloud 模式下关闭。部分 Research 资料接口在开发阶段有独立的允许范围。参见[安全设计](security-design.md)。

核对依据为 P6 开发副本中的 Agent 运行时和工具注册表，以及 P6-FINAL 交接记录。本页描述已查阅的实现范围，完整状态转换、工具处理函数和权限规则留在私有工程。

## English

The Desktop Agent breaks a goal into subtasks and records steps, progress, and outcomes. Its backend tracks running, paused, waiting-for-approval, completed, failed, and cancelled states. Execution checks for pause and cancellation. Steps that require approval wait for a user decision before proceeding or being skipped. The tool registry describes parameters and permission levels, and tool execution passes through permission checks.

Cloud uses a deny-by-default policy. Desktop Agent execution and Research execution routes are disabled in Cloud mode. See the [security design](security-design.md).
