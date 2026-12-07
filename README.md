# ADyys

[English](README.en.md)

![ADyys Windows 桌面首页与 Android 手机首页合并封面](assets/adyys-cover.png)

原图：[Windows 桌面首页](assets/windows-home.png) · [Android 手机首页](assets/android-home.png)

ADyys 是一个面向 Windows 和 Android 的 AI 助手项目，围绕对话、模型切换、附件和图片任务设计。这个仓库收录项目展示与阶段记录。

| 平台 | 当前状态 |
| --- | --- |
| Windows 桌面端 | 已实现桌面对话、模型与后端切换、附件和图片任务，以及部分 Research / Agent 流程。 |
| Android | 处于本地 Mock 联调阶段，已完成 Debug 构建。正式签名版本、非 Mock 真机端到端验收仍待完成。 |
| 云后端 | 已实现核心接口，完成历史离线冒烟验证。生产云尚未部署。 |

## 技术亮点

撰稿人：[yimu-15](https://github.com/yimu-15)

- [Agent 设计](docs/agent-design.md)介绍 Desktop 任务进度、运行状态和审批流程。
- [模型与记忆](docs/model-and-memory.md)介绍模型能力检查、离线路由和按用户检索记忆。
- [安全设计](docs/security-design.md)说明 Desktop 与 Cloud 的边界，以及 Android 本地 Mock 联调范围。
- [技术亮点与历史验证](docs/technical-highlights.md)说明流式响应及历史测试记录，并提供 [Android SSE 代码节选](examples/README.md)。

## 项目文档

- [技术架构](docs/architecture.md)
- [功能状态](docs/feature-status.md)
- [验证摘要](docs/verification.md)
- [路线图](docs/roadmap.md)
- [版权说明](COPYRIGHT.md)
