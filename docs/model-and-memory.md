# 模型与记忆 / Models and memory

撰稿人 / Author：[yimu-15](https://github.com/yimu-15)

## 模型能力路由

后端通过模型注册表解析请求使用的引擎和模型。Desktop 离线模式选择本机引擎。请求带有图片时，后端检查视觉能力，并在引擎配置支持时选择视觉模型。缺少视觉能力或服务配置时，接口返回明确错误。Android 本地 Mock 联调走测试用引擎分支，无需调用模型供应商。

## 长期记忆

对话流程在用户明确要求保存时写入长期记忆。检索使用当前用户标识限定范围，按内容和标签的关键词匹配返回有限条目，作为对话背景提供给模型。会话历史与长对话的上下文摘要分别处理。

依据为 P6 开发副本中的模型注册表、对话入口与记忆存储模块。供应商配置、凭据、实际记忆数据和内部实现保留在私有工程。

## English

The backend resolves each chat request to an engine and model through the model registry. Desktop offline mode selects a local engine. Image input checks the engine’s vision capability and selects a vision model when configured. Missing capabilities or service configuration produce an explicit API error. Android local Mock integration uses a test engine without contacting a model provider.

Chat saves long-term memory on explicit user request. Retrieval is scoped to the current user and returns a limited set of keyword matches from content and tags as conversational context. Conversation history and context summaries are handled separately.
