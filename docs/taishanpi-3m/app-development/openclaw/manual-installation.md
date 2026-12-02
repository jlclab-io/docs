---
title: Installing OpenClaw manually
sidebar_label: Manual installation
description: Install OpenClaw with its install script on the LCKFB Ubuntu 24 image of the TaishanPi 3M, go through the onboarding and open the web UI from the LAN.
---

# Installing OpenClaw manually {#installing-openclaw-manually}

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24; the wiki's example uses Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: OpenClaw manual installation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-manual-installation.html)

This page installs OpenClaw on the JLCLab TaishanPi 3M with the official install script, goes through the onboarding and makes the web UI reachable from the LAN.

## What the wiki used {#what-the-wiki-used}

- Image: `TaishanPi-3M-RK3576_Ubuntu24-GNOME_AP6256.img`, from the system images folder `系统镜像/` (see [Downloads](../../downloads.md)).
- OpenClaw version in the example: `v2026.3.28 (f9b1079)`.

## Write the image {#write-the-image}

Write the downloaded image to the board as described in [Installing a system](../../getting-started/install-system.md#full-image).

## Run the install script {#run-the-install-script}

:::warning
1. The board needs Internet access for this step.
2. Run the installation over an SSH connection to the board, so that serial console data does not disturb the interactive prompts.
:::

:::note Mirrors for mainland China
If the official Node.js download cannot be reached from mainland China, install Node.js and npm from the npmmirror mirror first:
:::

```bash
NODE_VERSION=24.14.1
curl -#fL https://npmmirror.com/mirrors/node/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-arm64.tar.xz \
  -o /tmp/node.tar.xz && \
  sudo tar -xJ -C /usr/local --strip-components=1 -f /tmp/node.tar.xz
```

Output:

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

Run the OpenClaw install script. The `npm config set registry` part selects the npmmirror npm registry (a mirror for mainland China) to speed up the installation:

```bash
npm config set registry https://registry.npmmirror.com/ && \
  curl -fsSL https://openclaw.ai/install.sh | bash
```

Output:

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

After the installation the onboarding starts:

![OpenClaw onboarding security warning in the terminal](/img/taishanpi-3m/app-development/openclaw-onboarding-security.webp)

## Basic configuration {#basic-configuration}

The onboarding sets the minimum OpenClaw needs to run; everything else can be changed later.

:::tip Controls
Use the **arrow keys** to move, **Space** to select and **Enter** to confirm.
:::

### Accept the risk {#accept-the-risk}

Select `Yes` and press Enter.

```text
◆  I understand this is personal-by-default and shared/multi-user use requires lock-down. Continue?
│  ● Yes / ○ No
└
```

### Choose QuickStart {#choose-quickstart}

Select `QuickStart` and press Enter.

```text
◆  Onboarding mode
│  ● QuickStart (Configure details later via openclaw configure.)
│  ○ Manual
└
```

### Model {#model}

Skip the model for now; it is set up later in [Model API configuration](./model-api.md). Select `Skip for now` and press Enter.

```text
◆  Model/auth provider
.....
│  ● Skip for now
└
```

For the provider filter, select all providers:

```text
◆  Filter models by provider
│  ● All providers
.....
└
```

Keep the default model; it is changed in the detailed configuration later:

```text
◆  Default model
│  ● Keep current (default: anthropic/claude-opus-4-6)
......
└
```

### Channel {#channel}

:::note
In OpenClaw a channel connects the user to the assistant: it lets the user send messages to OpenClaw from a familiar chat platform.
:::

Skip the channel for now; it is set up later in [Feishu channel configuration](./feishu-channel.md). Select `Skip for now` and press Enter.

```text
◆  Select channel (QuickStart)
......
│  ● Skip for now (You can add channels later via `openclaw channels add`)
└
```

### Search provider {#search-provider}

Skip this for now with `Skip for now`; it can be added later by command.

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

### Skills {#skills}

Select `No`. OpenClaw can later set up its own skills when asked in a conversation:

```text
◆  Configure skills now? (recommended)
│  ○ Yes / ● No
└
```

### Hooks {#hooks}

Select **all** hooks with Space, then press **Enter**:

```text
◆  Enable hooks?
│  ◻ Skip for now
│  ◼ 🚀 boot-md (Run BOOT.md on gateway startup)
│  ◼ 📎 bootstrap-extra-files (Inject additional workspace bootstrap files via glob/path patterns)
│  ◼ 📝 command-logger (Log all command events to a centralized audit file)
│  ◼ 💾 session-memory (Save session context to memory when /new or /reset command is issued)
└
```

### Hatch {#hatch}

Select `Do this later` to skip opening a chat with the bot for now.

- `Hatch in TUI (recommended)`: chat in the terminal right away.
- `Open the Web UI`: open the web version in a browser.
- `Do this later`: leave now and do it later.

```text
◆  How do you want to hatch your bot?
│  ○ Hatch in TUI (recommended)
│  ○ Open the Web UI
│  ● Do this later
└
```

### Finish {#finish}

![OpenClaw onboarding complete message in the terminal](/img/taishanpi-3m/app-development/openclaw-onboarding-complete.webp)

## After the installation {#after-the-installation}

Load the environment variables once so that the `openclaw` command is found:

```bash
source ~/.bashrc
```

## Open the web UI {#open-the-web-ui}

To reach the OpenClaw web UI from the LAN, set these options (`openclaw help` lists all commands):

```bash
# 1. Set the network access mode to LAN
openclaw config set gateway.bind lan

# 2. Allow insecure HTTP access (without these, HTTP access is refused by default)
openclaw config set gateway.controlUi.allowInsecureAuth true
openclaw config set gateway.controlUi.dangerouslyDisableDeviceAuth true
openclaw config set gateway.controlUi.dangerouslyAllowHostHeaderOriginFallback true

# 3. Restart the OpenClaw gateway to apply the settings
openclaw gateway restart
```

![Terminal output of the openclaw config set and gateway restart commands](/img/taishanpi-3m/app-development/openclaw-gateway-lan-config.webp)

Show the web UI address (`Dashboard URL`):

```bash
openclaw dashboard --no-open
```

:::note
Without `--no-open` the command opens the default browser on the board. Once the address is shown, the command can be stopped with `Ctrl + C`.
:::

The address is usually `http://<board IP address>:18789/#token=<token>`. Open it in a browser to reach the OpenClaw web UI.

- `ifconfig` shows the board IP address. Replace `127.0.0.1` in the printed address with it to use the UI from the LAN.
- `<token>` is an access token that makes sure only authorized users reach the UI. It changes every time OpenClaw is installed or reset, so always use the latest one. The address printed by `openclaw dashboard` contains the current token.

```text
# Address before the change:
http://127.0.0.1:18789/#token=65e93827a9dc220819dca1324ef14fe4616ba3e94aa68d7c

# Address after the change:
http://192.168.137.60:18789/#token=65e93827a9dc220819dca1324ef14fe4616ba3e94aa68d7c
```

![Terminal output of openclaw dashboard and ifconfig, with the IP address to use](/img/taishanpi-3m/app-development/openclaw-dashboard-url.webp)

Next: [Model API configuration](./model-api.md).
