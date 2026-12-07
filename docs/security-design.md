# 安全设计 / Security design

撰稿人 / Author：[yimu-15](https://github.com/yimu-15)

| 运行范围 | 安全边界 |
| --- | --- |
| Desktop 本地模式 | 本地后端承接桌面工具和选定的 Agent / Research 流程。工具权限检查和用户批准约束需要授权的操作。Desktop 切换到 Cloud 模式后，所用接口受 Cloud 策略限制。 |
| Cloud 模式 | 对外 API 按允许范围开放，其他 API 默认拒绝。Desktop Agent 与高风险 Research 执行接口关闭。认证后按用户归属隔离会话、附件及图片任务，平台托管推理有用户级和全局额度及并发约束。 |
| Android | 当前采用开发环境的本地 Mock 后端联调。非 Mock 真机端到端验收、发布签名与分发待完成。 |

生产云尚未部署。以上边界依据 P6-FINAL 交接、安全矩阵和对应后端源码。托管密钥、HTTPS、目标环境、图片存储与备份恢复仍需完成部署验收。参见[验证摘要](verification.md)和[路线图](roadmap.md)。

## English

- **Desktop local mode.** The local backend handles desktop tools and selected Agent and Research workflows. Tool permissions and user approval govern operations that require authorization. Switching Desktop to Cloud mode applies the Cloud API policy.
- **Cloud mode.** APIs are allowlisted and denied by default. Desktop Agent execution and high-risk Research execution are disabled. Authenticated sessions, attachments, and image tasks are scoped to their owners. Managed inference applies per-user and global quota and concurrency controls.
- **Android.** Integration uses a local Mock backend. Real-provider end-to-end device verification, release signing, and distribution remain pending.

The production cloud has not been deployed. Managed secrets, HTTPS, the target environment, image storage, and recovery remain subject to deployment validation.
