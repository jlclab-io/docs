---
title: 在 TaishanPi 3M 上使用 OpenClaw
sidebar_label: 概览
description: LCKFB wiki 为在 TaishanPi 3M 上运行 OpenClaw AI 助手框架提供的资源，以及各配置文档的顺序。
---

# 在 TaishanPi 3M 上使用 OpenClaw {#openclaw-on-the-taishanpi-3m}

**适用于：** LCKFB Debian 12、Ubuntu 24 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：OpenClaw](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/)、[LCKFB wiki：OpenClaw 官方文档](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-docs.html)

OpenClaw 是一个开源的个人 AI 助手框架。通过聊天平台给 OpenClaw 发送一条消息，它会调用大模型分析意图，执行相应的操作，并通过同一平台反馈结果。它可以在所运行的机器上（这里是 JLCLab TaishanPi 3M）执行 Shell 命令、读写本地文件和运行脚本。

OpenClaw 官方资料：

- 官方网站：[https://openclaw.ai](https://openclaw.ai)
- GitHub 仓库：[https://github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)
- 文档（中文）：[https://docs.openclaw.ai/zh-CN](https://docs.openclaw.ai/zh-CN)
- Skills 仓库（ClawHub）：[https://clawhub.ai](https://clawhub.ai)

## wiki 提供的资源 {#what-the-wiki-provides}

wiki 使用 LCKFB 原生镜像加手动安装的方式：

1. 在 `系统镜像/` 目录中下载 Debian 12 或 Ubuntu 24 的 `.img` 镜像（见[下载](../../downloads.md)）。
2. 按成品镜像方式烧录到开发板（见[安装系统](../../getting-started/install-system.md#full-image)）。
3. 参考[手动安装](./manual-installation.md)安装 OpenClaw。

## 配置文档 {#setup-pages}

安装之后的 OpenClaw 配置无法省略。最基础的配置包括模型 API 和聊天通道：

| 步骤 | 文档 |
|---|---|
| 1 | [手动安装](./manual-installation.md) |
| 2 | [模型 API 配置](./model-api.md)（示例：MiniMax） |
| 3 | [飞书通道配置](./feishu-channel.md) |
| 以后 | [更新 OpenClaw](./update.md) |

这些文档之外的内容，wiki 推荐继续参考 OpenClaw 官方文档：[https://docs.openclaw.ai/zh-CN](https://docs.openclaw.ai/zh-CN)（支持切换为全中文阅读）。
