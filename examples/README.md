# 公开代码节选 / Public source excerpt

撰稿人 / Author：[yimu-15](https://github.com/yimu-15)

[`parseSseFrame.ts`](parseSseFrame.ts) 摘自 P6 开发副本的 Android 模块 `android-client/src/lib/sse/parseSse.ts`。公开版仅为原 `parseFrame` 函数加上 `export`，供独立导入。

该函数接收已经切分好的 ADyys SSE 帧，提取事件名，并用换行符合并多行 `data`。它可以编译后独立调用，无第三方依赖。文件本身没有命令行入口。分帧、跨分块的 UTF-8 解码、传输、JSON 解析和聊天终态管理均由应用的其他代码负责。

The excerpt comes from the Android module `android-client/src/lib/sse/parseSse.ts`. The only change is an `export` on the original `parseFrame` function. It extracts the event name and joins data lines from a pre-split ADyys SSE frame. It can be compiled and called on its own, with no third-party dependencies or CLI entry point. Stream framing, UTF-8 decoding across chunks, transport, JSON decoding, and chat terminal-state handling belong to the surrounding application.

[版权说明 / Copyright notice](../COPYRIGHT.md)
