# MiMoCode Desktop

<p align="center">
  <strong>基于 AI 驱动的现代化开源编程助手桌面版</strong>
</p>

<p align="center">
  融合了 <strong>OpenCode</strong> 的精致桌面交互框架，与 <strong>MiMo-Code</strong> 强大的跨会话长文本记忆与 CLI 优化功能。
</p>

---
<img width="1601" height="1038" alt="ScreenShot_2026-06-17_180037_852" src="https://github.com/user-attachments/assets/6ba9e95c-f74c-4b67-855b-1973091ac24d" />

## 📌 项目简介

**MiMoCode Desktop** 是一个专门为开发者打造的开源 AI 编程助手桌面客户端。

我们发现，原版的 **OpenCode Desktop** 拥有非常优秀的 GUI 交互，而小米开源的 **MiMo-Code** 则在 CLI 终端端对长文本记忆（基于 SQLite FTS5）、持久化任务追踪和子智能体协作（Spec → Plan → Build）上做出了极佳的优化。

本项目将两者完美结合，将 MiMo-Code 的深度优化功能、多模式切换以及限时免费的 MiMo AI 顺畅接入到精美的桌面端，为您带来无缝的"视觉化"智能编程体验。

## ✨ 功能特性

- 🎨 **现代化桌面交互**：继承自 OpenCode 的精致 GUI 界面，操作直观。
- 🤖 **内置 MiMo AI 服务**：无缝调用 MiMo-V2.5 强悍的 100 万上下文模型，限时免密通道。
- 🧠 **持久化记忆系统**：引入 MiMo-Code 的四层记忆架构（项目 MEMORY.md、会话检查点、草稿、任务进度），告别智能体长会话"失忆"问题。
- 📋 **Compose 任务追踪模式**：支持 需求分析(Specs) → 方案规划(Plans) → 代码构建(Build) → 测试报告(Report) 的完整自动化闭环。
- 🌲 **Sub-Agent 子智能体系统**：自动分发复杂任务给子智能体执行，保障主干代码逻辑正确。
- 💭 **经验蒸馏（Dream/Distill）**：会话结束后自动总结蒸馏经验，让智能助手随着您的项目共同成长。
- 🌍 **全中文支持**：对中英文界面和本地化提示词进行了深度优化。

## 🎨 Logo 设计寓意

<img width="512" height="512" alt="512x512" src="https://github.com/user-attachments/assets/85354d4a-347b-41e4-bfab-67ebf257ab8d" />

本项目的 Logo 采用了独特的 3D 双色拼接实体设计：
- **左半边（银白色）**：传承自 OpenCode 经典的精细蓝图与高光质感。
- **右半边（小米橙 #FF6700）**：融入小米开源 MiMo 标志性的活力橙。
- 中间的 **3D 拼接凹槽** 象征着两款优秀开源项目的完美融合与技术拼装。

## 🛠️ 技术栈

| 模块 | 技术实现 | 来源归属 |
|:---|:---|:---|
| **桌面客户端框架** | Electron + SolidJS | 基于 OpenCode 桌面端架构 |
| **样式与UI系统** | Tailwind CSS | 基于 OpenCode UI 系统 |
| **本地伴随式服务** | Hono (Sidecar) + Bun | 桌面端通信层 |
| **智能体核心逻辑** | MiMo-Code Engine | 结合 SQLite FTS5 本地检索 |
| **记忆与数据库** | SQLite | 跨会话数据持久化 |

## 🚀 安装与运行

### 1. 环境准备
项目推荐使用 [Bun](https://bun.sh/) 进行依赖管理和运行：
- 请确保已安装 Bun。

### 2. 本地开发与构建
 bash
# 1. 克隆仓库
git clone https://github.com/WaySeeker-up/mimocode-desktop.git
cd mimocode-desktop

# 2. 安装项目依赖
bun install

# 3. 复制并配置文件模板
cp .env.example .env
# 打开 .env 文件并配置您的 LLM API key（或直接使用内置免密通道）

# 4. 启动开发模式
bun dev

# 5. 打包为各系统客户端
bun package:win  # 打包 Windows 安装包
bun package:mac  # 打包 macOS 安装包
bun package:linux # 打包 Linux 安装包
`

## 🤝 开源致谢与版权声明

本项目为二次开发衍生作品，核心技术与框架离不开以下优秀开源项目的贡献：

- [OpenCode](https://github.com/anomalyco/opencode) (anomalyco 著) — 贡献了极为出色的桌面端应用架构与前端 SolidJS UI 交互。
- [MiMo-Code](https://github.com/XiaomiMiMo/MiMo-Code) (Xiaomi MiMo 著) — 贡献了行业领先的 AI Agent 长期记忆、任务闭环管理与智能体底座。

本项目严格遵守 MIT 开源许可证。关于原项目的完整版权声明，请参阅 [LICENSE](./LICENSE) 文件。
