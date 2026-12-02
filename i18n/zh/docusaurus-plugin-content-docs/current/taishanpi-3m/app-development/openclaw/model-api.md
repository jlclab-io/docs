---
title: OpenClaw 模型 API 配置
sidebar_label: 模型 API
description: 将 TaishanPi 3M 上的 OpenClaw 接入大模型 API，以 MiniMax 为例。
---

# OpenClaw 模型 API 配置 {#openclaw-model-api-configuration}

**适用于：** LCKFB 厂商镜像（Debian 12、Ubuntu 24）。未在 Armbian 上公开测试。来源：[LCKFB wiki：OpenClaw模型API配置](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-model-api.html)

OpenClaw 通过模型 API 把收到的消息交给大模型处理。本文将 JLCLab TaishanPi 3M 上的 OpenClaw 接入一个模型提供商，前提是已按[手动安装](./manual-installation.md)装好 OpenClaw。

## 一般步骤 {#steps-in-general}

1. **选择模型提供商**，并注册账户。
2. **获取 API 密钥**：在提供商官网获取，OpenClaw 用它与大模型通信。
3. **配置 OpenClaw**：输入 API 密钥并选择模型。
4. **测试**：确认 OpenClaw 能正确调用大模型。

wiki 以 [MiniMax](https://www.minimaxi.com/) 为例，其他模型的对接方式类似。

## 示例：MiniMax {#example-minimax}

:::note
需要事先获取 MiniMax 的 API 密钥，并确保网络连接正常，OpenClaw 才能调用 MiniMax 模型。
:::

### 获取 MiniMax API 密钥 {#get-a-minimax-api-key}

1. 在 [MiniMax 开放平台](https://platform.minimaxi.com/)注册并登录，打开：

   ```text
   https://platform.minimaxi.com/user-center/basic-information
   ```

2. 进入密钥界面。
3. 点击创建，输入名字，得到一个 API 密钥（**一定要保存下来**）。

### 在 OpenClaw 中配置模型 {#configure-the-model-in-openclaw}

进入 OpenClaw 设置界面：

```bash
openclaw configure
```

用**上下键**选择本地（`Local`），回车：

```text
◆  Where will the Gateway run?
│  ● Local (this machine) (Gateway reachable (ws://127.0.0.1:18789))
│  ○ Remote (info-only)
└
```

![openclaw configure 询问网关运行位置](/img/taishanpi-3m/app-development/openclaw-configure-gateway.webp)

选择 `Model`，回车：

```text
◆  Select sections to configure
│  ○ Workspace
│  ● Model (Pick provider + credentials)
│  ○ Web tools
│  ○ Gateway
│  ○ Daemon
│  ○ Channels
│  ○ Skills
│  ○ Health check
│  ○ Continue
└
```

选择模型提供商，这里是 `MiniMax`，回车。如果是其他模型，就选择对应的提供商。

```text
◆  Model/auth provider
...
│  ● MiniMax (M2.5 (recommended))
...
└
```

选择 `MiniMax M2.5 (CN)`，回车。这一步选择模型版本，CN 项使用中国大陆的 API 端点（`api.minimaxi.com`）：

```text
◆  MiniMax auth method
│  ○ MiniMax OAuth # 选择此项将使用 OAuth 2.0 授权方式连接 MiniMax 服务。
│  ○ MiniMax M2.5 # 标准版本
│  ● MiniMax M2.5 (CN) (China endpoint (api.minimaxi.com)) # 国内 API 端点
│  ○ MiniMax M2.5 Lightning # 轻量级、响应更快的模型变体
│  ○ Back # 返回上一级菜单
└
```

输入之前获取的 API 密钥，回车确认：

```text
◆  Enter MiniMax China API key
│  sk-api-_3o3***************************skE_ZM
└
```

随后进入一个多选页面，直接**回车**，最后选择 `Continue` 退出配置。

模型 API 配置完成，OpenClaw 可以调用 MiniMax 模型了。

### 测试模型 API 配置 {#test-the-model}

打开 OpenClaw Web 界面的 Chat 页面（见[访问 Web 界面](./manual-installation.md#open-the-web-ui)），给 OpenClaw 发送一条消息：

```text
Hi，你什么模型？你能干什么？
```

下一步：[飞书通道配置](./feishu-channel.md)。
