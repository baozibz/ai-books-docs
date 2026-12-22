# Research Report Studio

面向技术研究、源码解析、AI 工程洞察和可发布文档的中文 Skill。

## 能力

- 技术趋势、产品与工程实践调研
- GitHub 项目画像、架构拆解和源码调用链分析
- 有证据链的技术洞察报告与源码解析书籍
- Mermaid 架构图、时序图和状态图
- Markdown、单文件静态 HTML 报告、多页面静态 HTML 文档站的生成规范
- 顶部导航、分组章节侧栏、右侧页内目录、前后章切换和纯静态全文搜索
- 文档质量验收与 ZIP 交付检查

## 安装

将 `research-report-studio` 目录放入 Agent 支持的 skills 目录，并确保运行时会加载其中的 `SKILL.md`。

常见位置示例（以具体 Agent 的配置为准）：

- Claude Code：`.claude/skills/research-report-studio/SKILL.md`
- OpenCode：`.opencode/skills/research-report-studio/SKILL.md` 或用户级 skills 目录
- 通用 Agent：其配置指定的 skills 目录

## 使用示例

- “调研某开源 Agent 的架构和核心调用链，输出有源码证据的中文解析。”
- “研究 Harness 自动优化的工程实践，重点说明落地机制、收益和局限。”
- “把这份技术报告组织成可离线浏览的单文件 HTML，带自动目录和打印样式。”
- “将源码解析内容生成多页面静态 HTML 站点，包含顶部导航、左侧章节树、右侧本章目录、搜索和前后章导航。”
- “将多个章节整理成 VitePress 文档站，并检查导航和链接。”

## 目录

- `SKILL.md`：核心工作流与质量规范
- `references/`：参考项目分析与设计依据
- `templates/`：报告和章节模板
- `assets/`：HTML 文档基础样式与轻量脚本
- `templates/static-html-site/`：多页面静态 HTML 站点模板、导航结构和离线搜索规范
- `scripts/`：交付前检查脚本
- `examples/`：示例报告

## 原则

本 Skill 不依赖某个特定模型或 Agent 框架。网页检索、GitHub、浏览器和本地文件能力由宿主 Agent 提供。所有事实、源码路径、版本和行号均须核验，不允许为了完整性而编造。
