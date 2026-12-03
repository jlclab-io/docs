---
title: 更新 OpenClaw
sidebar_label: 更新
description: 在 TaishanPi 3M 上备份并通过安装脚本或 npm 更新 OpenClaw，以及更新后修复 Web 界面设置。
---

# 更新 OpenClaw {#updating-openclaw}

**适用于：** LCKFB Debian 12、Ubuntu 24 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：OpenClaw更新](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-update.html)

OpenClaw 更新频繁。本文更新 JLCLab TaishanPi 3M 上按[手动安装](./manual-installation.md)安装的 OpenClaw。

OpenClaw 官方更新文档：[docs.openclaw.ai/zh-CN/install/updating](https://docs.openclaw.ai/zh-CN/install/updating)。

## 更新前的准备 {#before-updating}

更新前请备份：

- 配置文件：`~/.openclaw/openclaw.json`
- 凭证信息：`~/.openclaw/credentials/`
- 工作区数据：`~/.openclaw/workspace`

## 推荐方式：重新运行安装程序（原地升级） {#rerun-the-installer}

安装程序会自动检测现有安装，执行原地升级，并在需要时运行 `openclaw doctor` 进行健康检查。

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

- 如果不想再次运行新手引导向导，可以加 `--no-onboard` 参数。
- 对于**全局安装**的用户，该脚本底层会执行 `npm install -g openclaw@latest`。

更新完成后会自动进入引导界面进行相关配置，也可以跳过。wiki 的选择：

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

## 全局安装更新（npm/pnpm） {#global-installation-with-npm-or-pnpm}

如果是通过 npm 或 pnpm 全局安装的，运行以下命令之一：

```bash
# 使用 npm
npm i -g openclaw@latest

# 或者使用 pnpm
pnpm add -g openclaw@latest
```

更新完成后，运行以下命令检查状态并重启网关：

```bash
openclaw doctor
openclaw gateway restart
openclaw health
```

## 让 OpenClaw 自己更新 {#update-through-openclaw}

可以对 OpenClaw 说："OpenClaw帮我更新到最新版本"，OpenClaw 会自动完成更新操作。

## 常见问题 {#troubleshooting}

### "use HTTPS or localhost secure context"，或 Web 界面无法访问、显示不正常 {#web-ui-after-update}

新版本的 OpenClaw 更新了相关设置，重新配置即可：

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
