---
title: 在 TaishanPi 3M 上安装 OpenCode
sidebar_label: OpenCode
description: 在 TaishanPi 3M 的 LCKFB Debian 12 镜像上安装 OpenCode AI 编程代理并进行首次测试。
---

# 在 TaishanPi 3M 上安装 OpenCode {#installing-opencode-on-the-taishanpi-3m}

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：OpenCode](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/)、[LCKFB wiki：OpenCode 安装](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/opencode-install.html)

[OpenCode](https://opencode.ai/zh) 是一个开源的 AI 编程代理，可以在终端中使用。LCKFB wiki 在 JLCLab TaishanPi 3M 的 Debian 12 镜像上安装它。

wiki 列出的板上应用场景：

- **代码与脚本生成：** 用自然语言描述需要实现的功能，OpenCode 生成相应的代码。
- **项目部署：** OpenCode 处理把项目部署到开发板过程中的各种细节。
- **板子调试：** OpenCode 分析错误日志，提供调试建议，甚至生成并执行修复方案。

OpenCode 官方文档：[opencode.ai/docs/zh-cn](https://opencode.ai/docs/zh-cn)。

## 准备 {#before-you-start}

先给 TaishanPi 3M 烧录 Debian 12 系统镜像（见[安装系统](../getting-started/install-system.md#full-image)）。

:::warning
操作之前，请确保 TaishanPi 3M 已经连上网络。
:::

## 安装 {#install}

使用官方安装脚本：

```bash
curl -fsSL https://opencode.ai/install | bash
```

安装完成后，**重启 SSH 终端**，然后验证安装：

```bash
opencode --version
```

## 打开 OpenCode 交互终端 {#open-the-opencode-terminal-interface}

:::warning
使用 `opencode` 交互终端时，建议**通过 SSH 连接到开发板**操作，**不要使用串口终端**。串口终端可能存在输入问题，导致 `opencode` 无法正常使用。
:::

打开交互终端：

```bash
opencode
```

在命令行输入 `exit` 退出交互终端。

## 测试 {#test}

使用 `opencode` 内置的免费模型进行测试。在 `opencode` 交互终端中输入：

```text
介绍一下你自己
```

## 更多用法 {#further-use}

官方文档提供了详细的使用教程。wiki 给出的终端界面文档地址：[https://opencode.ac.cn/docs/tui/](https://opencode.ac.cn/docs/tui/)。
