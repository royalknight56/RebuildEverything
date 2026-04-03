# Hugesoft

Rebuilding Microsoft's core business capabilities with AI.

用 AI 重构微软（Microsoft）的核心业务能力。

## Vision / 愿景

Microsoft is one of the world's largest software companies, with businesses spanning operating systems, office suites, cloud computing, developer tools, and more.
Hugesoft aims to leverage AI to replicate and reimagine these core capabilities with the power of a small team or even an individual.

微软是全球最大的软件公司之一，业务涵盖操作系统、办公套件、云计算、开发工具等众多领域。
Hugesoft 旨在利用 AI 技术，以极小团队甚至个人的力量，复刻和再创造这些核心能力。

## Potential Directions / 潜在方向

- **Office Suite / 办公套件** — Documents, spreadsheets, presentations and other productivity tools / 文档、表格、演示文稿等生产力工具
- **Developer Tools / 开发工具** — IDE, code editor, version control / IDE、代码编辑器、版本管理
- **Cloud Services / 云服务** — Compute, storage, database and other IaaS offerings / 计算、存储、数据库等基础设施即服务
- **Operating System / 操作系统** — Desktop and server OS / 桌面与服务器操作系统
- **AI Services / AI 服务** — LLM integration, Copilot-style intelligent assistants / 大模型集成、Copilot 类智能助手

## Project Structure / 项目结构

| Project | Description | Port | Tech Stack |
|---------|-------------|------|------------|
| [word/](./word/) | Document editor (对标 Microsoft Word) | 3001 | Next.js 15 + React 19 + Tailwind CSS |
| [sheet/](./sheet/) | Spreadsheet editor (对标 Microsoft Excel) | 3002 | Next.js 15 + React 19 + Tailwind CSS |
| [slide/](./slide/) | Presentation editor (对标 Microsoft PowerPoint) | 3003 | Next.js 15 + React 19 + Tailwind CSS |

## Quick Start / 快速开始

```bash
# Word — 文档编辑器
cd word && npm install && npm run dev

# Sheet — 电子表格
cd sheet && npm install && npm run dev

# Slide — 演示文稿
cd slide && npm install && npm run dev
```
