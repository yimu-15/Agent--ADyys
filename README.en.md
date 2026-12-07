# ADyys

[简体中文](README.md)

![ADyys showcase cover featuring the Windows and Android home screens](assets/adyys-cover.png)

Original screenshots: [Windows home screen](assets/windows-home.png) · [Android home screen](assets/android-home.png)

ADyys is an AI assistant project for Windows and Android, built around chat, model switching, attachments, and image tasks. This repository contains the public showcase and development status.

| Platform | Current stage |
| --- | --- |
| Windows desktop | Desktop chat, model and backend switching, attachments, image tasks, and selected Research and Agent workflows are implemented. |
| Android | Local integration with a mock backend. A debug build exists. Signed release builds and end-to-end device testing with a real provider remain pending. |
| Cloud backend | Core APIs are implemented and passed an earlier offline smoke check. Production cloud deployment is pending. |

## Technical highlights

Author: [yimu-15](https://github.com/yimu-15)

- [Agent design](docs/agent-design.md) covers Desktop task progress, run states, and approval points.
- [Models and memory](docs/model-and-memory.md) explains model capability checks, offline routing, and user-scoped retrieval.
- [Security design](docs/security-design.md) describes the Desktop and Cloud boundaries and Android local Mock integration.
- [Technical highlights and historical verification](docs/technical-highlights.md) explains streaming and the recorded test results. See the [Android SSE source excerpt](examples/README.md).

## Project documentation

- [Architecture](docs/architecture.md)
- [Feature status](docs/feature-status.md)
- [Verification summary](docs/verification.md)
- [Roadmap](docs/roadmap.md)
- [Copyright notice](COPYRIGHT.md)
