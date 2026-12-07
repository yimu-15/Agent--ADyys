<div align="center">

# ADyys

**面向 Windows 与 Android 的 AI 助手 —— 对话、模型切换、附件与图片任务**

[简体中文](README.md) · [English](README.en.md)

<img src="assets/adyys-cover.png" alt="ADyys：Windows 桌面端与 Android 移动端首页" width="100%" />

</div>

> 本仓库是 ADyys 的公开展示与阶段记录，收录项目说明、技术文档与少量代码节选，不包含完整私有工程源码，也未授予开源许可。详见 [版权说明](COPYRIGHT.md)。

## 项目简介

ADyys 是一个同时面向 Windows 桌面和 Android 移动端的 AI 助手项目。它围绕日常对话、模型与后端切换、附件处理、图片任务，以及部分 Research / Agent 工作流设计，并通过云后端提供账户认证与按用户隔离的数据服务。

本仓库用于对外说明项目当前已经做到什么、边界在哪里，以及下一步要验证什么。

## 平台状态

| 平台 | 当前状态 |
| --- | --- |
| **Windows 桌面端** | 已实现桌面对话、模型与后端切换、附件和图片任务，以及部分 Research / Agent 流程。正式签名与分发待完成。 |
| **Android 移动端** | 已完成对话、登录、会话与模型切换、附件和图片界面，具备本地调试版本；当前处于本地 Mock 联调阶段。非 Mock 真机端到端验收、正式签名与发布待完成。 |
| **云后端** | 认证、会话隔离、SSE 流式对话、附件、图片任务、额度与并发控制已有实现，并通过历史离线冒烟验证。生产云尚未部署。 |

更细的功能划分见 [功能状态](docs/feature-status.md)，验证范围与限制见 [验证摘要](docs/verification.md)。

## 技术亮点

- **[Agent 设计](docs/agent-design.md)**：桌面端 Agent 将目标拆分为子任务，记录步骤、运行状态与审批点；Cloud 对外接口采用独立的默认拒绝策略。
- **[模型与记忆](docs/model-and-memory.md)**：模型注册表统一解析对话引擎，按请求能力选择模型；长期记忆在用户明确要求时写入，并按当前用户标识限定检索范围。
- **[安全设计](docs/security-design.md)**：明确 Desktop 本地模式、Cloud 模式与 Android 联调三者的安全边界，以及用户资源隔离和额度约束。
- **[技术亮点与历史验证](docs/technical-highlights.md)**：说明流式响应与终态处理，并列出历史测试记录；同时提供 [Android SSE 代码节选](examples/README.md)。

## 项目文档

| 文档 | 内容 |
| --- | --- |
| [技术架构](docs/architecture.md) | Desktop、Android 与后端之间的逻辑关系 |
| [功能状态](docs/feature-status.md) | 各平台已实现与待完成的功能 |
| [验证摘要](docs/verification.md) | 历史验证项与当前限制 |
| [路线图](docs/roadmap.md) | 真机验收、云环境验收与发布准备 |
| [安全设计](docs/security-design.md) | 三层运行范围的安全边界 |
| [Agent 设计](docs/agent-design.md) | 任务运行、状态流转与审批 |
| [模型与记忆](docs/model-and-memory.md) | 模型能力路由与用户级记忆检索 |
| [技术亮点](docs/technical-highlights.md) | 流式响应、Agent 进度与历史测试记录 |
| [公开代码节选](examples/README.md) | Android SSE 帧解析函数 |
| [版权说明](COPYRIGHT.md) | 使用与转载约定 |

## 仓库结构

```text
.
├── README.md              # 中文首页（本文件）
├── README.en.md           # 英文首页
├── COPYRIGHT.md           # 版权说明
├── assets/                # 首页封面与真实产品截图
│   ├── adyys-cover.png    # Windows + Android 合并封面
│   ├── windows-home.png   # Windows 桌面首页截图
│   └── android-home.png   # Android 手机首页截图
├── docs/                  # 公开技术文档（重新整理）
└── examples/              # 公开代码节选
    ├── README.md
    └── parseSseFrame.ts
```

封面由两张真实产品截图合并制作：[Windows 桌面首页](assets/windows-home.png) · [Android 手机首页](assets/android-home.png)。

## 关于测试记录

文档中的测试数字来自 2026 年 10 月的 P6-FINAL 阶段记录，覆盖不同批次与范围。整理本仓库时未重新运行应用测试，生产云也尚未部署。请把这些数字理解为阶段性记录，而不是当前的发布验收结论。

## 版权

ADyys 项目方保留本仓库原创文档和展示素材的权利。本仓库用于公开展示，未授予开源许可。转载或再使用原创材料前请先取得权利方许可。第三方名称、商标及其他材料的权利归各自权利人。详见 [COPYRIGHT.md](COPYRIGHT.md)。
