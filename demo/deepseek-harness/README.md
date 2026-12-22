# DeepSeek Harness 技术解析样例

这是 Research Report Studio Skill 的独立试运行产物，采用多页面纯静态 HTML 文档站形式，模仿 anghunk/deepseek-harness-docs 的书籍式阅读体验。

## 打开方式

直接打开 `index.html`。无需 Node.js、后端服务或构建步骤。

## 导航能力

- 顶部全局导航与上游仓库入口
- 左侧分组章节导航（移动端折叠）
- 右侧当前章节目录与滚动高亮
- 章节前后跳转、返回总览
- Ctrl/Cmd + K 本地全文搜索（索引内嵌，不依赖 fetch）
- 响应式布局与打印样式

## 内容范围

当前样例是基于官方 README 与架构文档的架构级解析，不是逐行源码审计。所有需要进一步固定 commit、核验函数和行号的部分均明确标注为待验证。

## 主要资料

- https://github.com/deepseek-ai/deepseek-harness
- https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md
- https://github.com/anghunk/deepseek-harness-docs
