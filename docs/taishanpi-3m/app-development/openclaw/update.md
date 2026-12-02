---
title: Updating OpenClaw
sidebar_label: Update
description: Back up and update OpenClaw on the TaishanPi 3M with the install script or npm, and fix the web UI settings after an update.
---

# Updating OpenClaw {#updating-openclaw}

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: OpenClaw update](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-update.html)

OpenClaw releases new versions often. This page updates an OpenClaw installation on the JLCLab TaishanPi 3M that was set up as in [Manual installation](./manual-installation.md).

OpenClaw's own update instructions: [docs.openclaw.ai/zh-CN/install/updating](https://docs.openclaw.ai/zh-CN/install/updating).

## Before updating {#before-updating}

Back up:

- Configuration file: `~/.openclaw/openclaw.json`
- Credentials: `~/.openclaw/credentials/`
- Workspace data: `~/.openclaw/workspace`

## Recommended: rerun the installer (in-place upgrade) {#rerun-the-installer}

The installer detects the existing installation, upgrades it in place and runs `openclaw doctor` for a health check when needed.

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

- Add `--no-onboard` to skip the onboarding wizard.
- For a **global** installation, the script runs `npm install -g openclaw@latest`.

After the update the onboarding starts again; it can be answered or skipped. The wiki's answers:

```text
◇  Tighten permissions on ~/.openclaw to 700?
│  Yes

◇  Enable systemd lingering for lckfb?
│  Yes

◇  Enable bash shell completion for openclaw?
│  Yes

◇  Restart gateway service now?
│  Yes
```

## Global installation with npm or pnpm {#global-installation-with-npm-or-pnpm}

For an installation made globally with npm or pnpm, run one of:

```bash
# With npm
npm i -g openclaw@latest

# Or with pnpm
pnpm add -g openclaw@latest
```

Then check the state and restart the gateway:

```bash
openclaw doctor
openclaw gateway restart
openclaw health
```

## Update through OpenClaw {#update-through-openclaw}

OpenClaw can also update itself: ask it to update to the latest version (the wiki's message: "OpenClaw帮我更新到最新版本").

## Troubleshooting {#troubleshooting}

### "use HTTPS or localhost secure context", or the web UI does not open or looks wrong {#web-ui-after-update}

Newer OpenClaw versions changed these settings. Set them again:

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
