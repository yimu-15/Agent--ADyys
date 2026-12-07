# 技术架构 / Architecture

[返回展示页](../README.md) · [English overview](../README.en.md)

```mermaid
flowchart LR
    Desktop["Windows · Electron + React + TypeScript"]
    Mobile["Android · Capacitor + React"]
    Local["本地后端 / Local backend"]
    API["FastAPI · API + SSE"]
    Mock["本地 Mock 模式 / Local mock mode"]
    Desktop --> Local
    Desktop -->|"云模式接口 / Cloud-mode API"| API
    Mobile -->|"本地联调 / Local integration"| API
    API --> Mock
```

图中展示开发阶段的逻辑关系。Android 当前通过本地联调验证 Mock 流程，生产云尚未部署。

- **Windows** 使用 Electron 承载桌面应用，React 和 TypeScript 实现界面。客户端支持切换本地和云模式后端。
- **Android** 使用 React 和 Capacitor，提供对话、会话和模型切换等移动端界面。当前阶段使用本地 Mock 联调。
- **后端** 使用 Python 和 FastAPI，提供认证、会话、模型请求、附件和图片任务接口。对话增量通过 Server-Sent Events（SSE）传输。多用户资源隔离和额度控制已在开发阶段实现。

## English

Electron hosts the Windows client, with React and TypeScript for the interface. The desktop client can switch between local and cloud-mode backends. The Android client uses React and Capacitor and is at the local Mock integration stage. The Python/FastAPI backend implements authentication, sessions, model requests, attachments, and image tasks, with SSE for incremental chat responses. The cloud-mode API is shown as a development interface. Production deployment is pending.
