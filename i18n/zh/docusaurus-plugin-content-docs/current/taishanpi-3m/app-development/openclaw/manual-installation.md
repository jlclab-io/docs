---
title: 手动安装 OpenClaw
sidebar_label: 手动安装
description: 在 TaishanPi 3M 的 LCKFB Ubuntu 24 镜像上用安装脚本安装 OpenClaw，完成新手引导，并从局域网访问 Web 界面。
---

# 手动安装 OpenClaw {#installing-openclaw-manually}

**适用于：** LCKFB 厂商镜像（Debian 12、Ubuntu 24；wiki 示例使用 Ubuntu 24）。未在 Armbian 上公开测试。来源：[LCKFB wiki：OpenClaw手动安装教程](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-manual-installation.html)

本文在 JLCLab TaishanPi 3M 上用官方安装脚本安装 OpenClaw，完成新手引导，并让局域网可以访问 Web 界面。

## wiki 使用的环境 {#what-the-wiki-used}

- 镜像：`TaishanPi-3M-RK3576_Ubuntu24-GNOME_AP6256.img`，在 `系统镜像/` 目录中下载（见[下载](../../downloads.md)）。
- 演示的 OpenClaw 版本：`v2026.3.28 (f9b1079)`。

## 烧录镜像 {#write-the-image}

参考[安装系统](../../getting-started/install-system.md#full-image)将下载好的镜像烧录到开发板。

## 运行安装脚本 {#run-the-install-script}

:::warning
1. 此步骤需要开发板能访问互联网。
2. 推荐通过 SSH 连接到开发板执行安装命令，避免串口数据干扰安装过程中的交互。
:::

:::note 中国大陆镜像
如果在中国大陆连 Node.js 官方源都访问不了，可以先从 npmmirror 镜像安装 Node.js 和 npm：
:::

```bash
NODE_VERSION=24.14.1
curl -#fL https://npmmirror.com/mirrors/node/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-arm64.tar.xz \
  -o /tmp/node.tar.xz && \
  sudo tar -xJ -C /usr/local --strip-components=1 -f /tmp/node.tar.xz
```

输出：

```text
lckfb@localhost:~$ NODE_VERSION=24.14.1
curl -#fL https://npmmirror.com/mirrors/node/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-arm64.tar.xz \
  -o /tmp/node.tar.xz && \
  sudo tar -xJ -C /usr/local --strip-components=1 -f /tmp/node.tar.xz
################################### 100.0%
################################### 100.0%
lckfb@localhost:~$ node -v
v24.14.1
lckfb@localhost:~$ npm -v
11.11.0
```

执行 OpenClaw 安装脚本。其中 `npm config set registry` 指定使用 npmmirror 的 npm 镜像源（中国大陆镜像）来加速安装：

```bash
npm config set registry https://registry.npmmirror.com/ && \
  curl -fsSL https://openclaw.ai/install.sh | bash
```

输出：

```text
lckfb@localhost:~$ npm config set registry https://registry.npmmirror.com/ && \
  curl -fsSL https://openclaw.ai/install.sh | bash

  🦞 OpenClaw Installer
  I'll do the boring stuff while you dramatically stare at the logs like it's cinema.

✓ Detected: linux

Install plan
OS: linux
Install method: npm
Requested version: latest

[1/3] Preparing environment
✓ Node.js v24.14.1 found
· Active Node.js: v24.14.1 (/usr/local/bin/node)
· Active npm: 11.11.0 (/usr/local/bin/npm)

[2/3] Installing OpenClaw
✓ Git already installed
· Installing OpenClaw v2026.3.28

✓ OpenClaw npm package installed
✓ OpenClaw installed

[3/3] Finalizing setup

! PATH missing npm global bin dir: /home/lckfb/.npm-global/bin
  This can make openclaw show as "command not found" in new terminals.
  Fix (zsh: ~/.zshrc, bash: ~/.bashrc):
    export PATH="/home/lckfb/.npm-global/bin:$PATH"

🦞 OpenClaw installed successfully (OpenClaw 2026.3.28 (f9b1079))!
Finally unpacked. Now point me at your problems.
```

安装完成后会进入新手引导界面：

![终端中的 OpenClaw 新手引导安全提示](/img/taishanpi-3m/app-development/openclaw-onboarding-security.webp)

## 基础配置 {#basic-configuration}

在新手引导界面中进行一些基础配置，让 OpenClaw 能够正常使用，其他配置都可以以后再改。

:::tip 操作说明
用键盘**方向键**选择，**空格**选中，**回车**确认。
:::

### 同意风险 {#accept-the-risk}

选择 `Yes`，回车确认。

```text
◆  I understand this is personal-by-default and shared/multi-user use requires lock-down. Continue?
│  ● Yes / ○ No
└
```

### 选择快速开始 {#choose-quickstart}

选择 `QuickStart`，回车确认。

```text
◆  Onboarding mode
│  ● QuickStart (Configure details later via openclaw configure.)
│  ○ Manual
└
```

### 选择模型 {#model}

这里先跳过模型配置，之后通过[模型 API 配置](./model-api.md)进行配置。选择 `Skip for now`，回车确认。

```text
◆  Model/auth provider
.....
│  ● Skip for now
└
```

模型供应商选择所有供应商：

```text
◆  Filter models by provider
│  ● All providers
.....
└
```

默认模型保持不动，后面的详细配置里会修改：

```text
◆  Default model
│  ● Keep current (default: anthropic/claude-opus-4-6)
......
└
```

### 通道配置 {#channel}

:::note
在 OpenClaw 中，通道（Channel）是连接用户与 AI 助手的桥梁，配置通道后用户可以通过熟悉的通讯平台与 OpenClaw 交互（发送消息）。
:::

这里先跳过，之后通过[飞书通道配置](./feishu-channel.md)进行配置。选择 `Skip for now`，回车确认。

```text
◆  Select channel (QuickStart)
......
│  ● Skip for now (You can add channels later via `openclaw channels add`)
└
```

### 配置搜索提供商 {#search-provider}

暂时跳过，选择 `Skip for now`，以后可以通过命令添加。

```text
◆  Search provider
│  ○ Brave Search
│  ○ DuckDuckGo Search (experimental)
│  ○ Exa Search
│  ○ Firecrawl Search
│  ○ Gemini (Google Search)
│  ○ Grok (xAI)
│  ○ Kimi (Moonshot)
│  ○ Perplexity Search
│  ○ Tavily Search
│  ● Skip for now (Configure later with openclaw configure --section web)
└
```

### 配置 Skills {#skills}

选择 `No` 跳过。之后可以在对话中让 OpenClaw 自己配置 Skills：

```text
◆  Configure skills now? (recommended)
│  ○ Yes / ● No
└
```

### hook 配置 {#hooks}

用空格**全部选中**，然后**回车**确认：

```text
◆  Enable hooks?
│  ◻ Skip for now
│  ◼ 🚀 boot-md (Run BOOT.md on gateway startup)
│  ◼ 📎 bootstrap-extra-files (Inject additional workspace bootstrap files via glob/path patterns)
│  ◼ 📝 command-logger (Log all command events to a centralized audit file)
│  ◼ 💾 session-memory (Save session context to memory when /new or /reset command is issued)
└
```

### hatch 配置 {#hatch}

选择 `Do this later` 跳过此配置，先不打开和机器人的聊天框。

- `Hatch in TUI (recommended)`：直接在终端里开聊。
- `Open the Web UI`：打开浏览器网页版。
- `Do this later`：先退出，以后再说。

```text
◆  How do you want to hatch your bot?
│  ○ Hatch in TUI (recommended)
│  ○ Open the Web UI
│  ● Do this later
└
```

### 完成安装 {#finish}

![终端中的 OpenClaw 新手引导完成信息](/img/taishanpi-3m/app-development/openclaw-onboarding-complete.webp)

## 后续配置 {#after-the-installation}

首次需要运行 `source ~/.bashrc` 加载环境变量，才能使用 `openclaw` 命令：

```bash
source ~/.bashrc
```

## 访问 Web 界面 {#open-the-web-ui}

要在局域网内访问 OpenClaw 的 Web 界面，需要设置以下配置参数（`openclaw help` 可以查看命令说明）：

```bash
# 1. 设定网络访问模式为 LAN
openclaw config set gateway.bind lan

# 2. 设定HTTP访问降级为 true，允许不安全的HTTP访问（如果不设置这个参数，默认是禁止HTTP访问的）
openclaw config set gateway.controlUi.allowInsecureAuth true
openclaw config set gateway.controlUi.dangerouslyDisableDeviceAuth true
openclaw config set gateway.controlUi.dangerouslyAllowHostHeaderOriginFallback true

# 3. 重启 OpenClaw gateway 使配置生效
openclaw gateway restart
```

![openclaw config set 与 gateway restart 命令的终端输出](/img/taishanpi-3m/app-development/openclaw-gateway-lan-config.webp)

查看 Web 界面访问地址（`Dashboard URL`）：

```bash
openclaw dashboard --no-open
```

:::note
不加 `--no-open` 时，这个命令会打开开发板上的默认浏览器。看到地址之后，可以用 `Ctrl + C` 终止命令。
:::

访问地址一般是 `http://<开发板IP地址>:18789/#token=<token>`，在浏览器中打开即可访问 OpenClaw 的 Web 界面。

- 用 `ifconfig` 命令查看开发板 IP 地址，替换掉原地址中的 `127.0.0.1`，就可以在局域网内访问。
- `<token>` 是访问令牌，用于确保只有授权用户才能访问 Web 界面。每次安装或重置 OpenClaw 后令牌都会变化，需要使用最新的令牌。`openclaw dashboard` 输出的地址包含当前令牌。

```text
# 替换之前的地址：
http://127.0.0.1:18789/#token=65e93827a9dc220819dca1324ef14fe4616ba3e94aa68d7c

# 替换之后的地址：
http://192.168.137.60:18789/#token=65e93827a9dc220819dca1324ef14fe4616ba3e94aa68d7c
```

![openclaw dashboard 与 ifconfig 的终端输出，标出了要使用的 IP 地址](/img/taishanpi-3m/app-development/openclaw-dashboard-url.webp)

下一步：[模型 API 配置](./model-api.md)。
