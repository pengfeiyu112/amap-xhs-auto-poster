# Amap x Xiaohongshu Auto-Poster (OpenClaw Skill)

![License](https://img.shields.io/badge/license-MIT-blue)

这是一份关于 **“使用 OpenClaw 实现高德地图内容自动化营销”** 的面试作业解决方案。

本项目实现了一个全自动化的 Agent Skill，能够每天自动策划、生成并发布 3 篇植入高德地图功能的小红书“爆款”笔记。

## 🚀 功能特性

1.  **智能选题 (Planner)**: 结合当下时间节点（如节假日、天气）与高德地图核心功能（如红绿灯倒计时、AR导航），自动生成差异化选题。
2.  **爆款内容生成 (Producer)**:
    *   **文案**: 基于 LLM 生成符合小红书调性（Emoji丰富、情绪化、标签化）的标题和正文。
    *   **视觉**: 模拟浏览器行为截取高德地图 Web 端实时界面，或调用 AI 绘图接口生成场景图。
3.  **自动化发布 (Publisher)**: 使用 OpenClaw 的 Browser Tool 模拟人工操作，完成图片上传、标签填写和发布动作。

## 📂 项目结构

```
amap-xhs-auto-poster/
├── SKILL.md             # OpenClaw 技能定义文件
├── src/
│   ├── index.js         # 主程序入口 (Orchestrator)
│   ├── planner.js       # 选题策划模块
│   ├── producer.js      # 内容生产模块 (LLM + Image)
│   └── publisher.js     # 发布执行模块 (Browser Automation)
├── package.json
└── README.md
```

## 🛠️ 技术方案

### 1. 核心流程 (Workflow)

整个任务被拆解为三个阶段的 Pipeline：

*   **Phase 1: Planning**
    *   Input: `Date`, `Weather`, `Trends`
    *   Process: Match Amap features (e.g., "Commute", "Travel", "Food") with trends.
    *   Output: 3 Topic Ideas.

*   **Phase 2: Production**
    *   Input: `Topic Idea`
    *   Process: 
        *   LLM generates copy (Title + Body + Tags).
        *   Browser captures screenshot of Amap specific feature or location.
    *   Output: `Article Object` { title, content, images[] }

*   **Phase 3: Publishing**
    *   Input: `Article Object`
    *   Process: Headless browser interaction with xiaohongshu.com creator center.
    *   Output: Published Link.

### 2. OpenClaw 集成

本仓库作为一个标准的 **OpenClaw Skill** 存在。安装后，可以通过自然语言指令触发：

> "帮我生成几篇关于高德地图的小红书笔记并发布"

或者通过 Cron Job 定时触发。

## 📦 安装与使用

1.  克隆本仓库到 OpenClaw 的 `skills` 目录（或工作区）。
2.  确保 OpenClaw 已配置 `browser` 和 `llm` 能力。
3.  在 OpenClaw 中运行：
    ```bash
    /load amap-xhs-auto-poster/SKILL.md
    ```

## ⚠️ 免责声明

本代码仅作为面试作业演示，展示 Agent 编排逻辑与浏览器自动化能力。实际生产环境中使用自动化脚本操作小红书可能触犯平台风控规则，请谨慎使用。
