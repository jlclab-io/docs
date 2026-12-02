---
title: OpenClaw 飞书通道配置
sidebar_label: 飞书通道
description: 创建飞书机器人应用并接入 TaishanPi 3M 上的 OpenClaw，从飞书聊天中使用 OpenClaw。
---

# OpenClaw 飞书通道配置 {#openclaw-feishu-channel-configuration}

**适用于：** LCKFB 厂商镜像（Debian 12、Ubuntu 24）。未在 Armbian 上公开测试。来源：[LCKFB wiki：OpenClaw飞书通道配置](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-feishu-channel.html)

飞书通道把 OpenClaw 接入飞书平台。在飞书中给机器人发送消息，消息会到达 JLCLab TaishanPi 3M 上的 OpenClaw，OpenClaw 执行相应操作后在飞书中回复。本文假定已经安装好 OpenClaw（[手动安装](./manual-installation.md)）并配置了模型（[模型 API 配置](./model-api.md)）。

OpenClaw 官方的飞书文档：[docs.openclaw.ai/zh-CN/channels/feishu](https://docs.openclaw.ai/zh-CN/channels/feishu)。

## 创建飞书应用 {#create-a-feishu-app}

1. 进入[飞书开放平台](https://open.feishu.cn)，注册并登录账户，进入[开发者后台](https://open.feishu.cn/app)。
2. 创建一个新的应用。
3. 填写相关的信息。

## 添加机器人 {#add-a-bot}

选择 `添加应用能力`，`按能力添加`，`机器人`，`添加`。

## 授予权限 {#grant-permissions}

在权限管理页面，点击 `批量导入/导出权限`，选择 `导入权限`，将以下权限列表粘贴到文本框中，然后点击 `导入权限`：

```json
{
	"scopes": {
		"tenant": [
			"aily:file:read",
			"aily:file:write",
			"application:application.app_message_stats.overview:readonly",
			"application:application:self_manage",
			"application:bot.menu:write",
			"cardkit:card:write",
			"contact:user.employee_id:readonly",
			"corehr:file:download",
			"docs:document.content:read",
			"event:ip_list",
			"im:chat",
			"im:chat.access_event.bot_p2p_chat:read",
			"im:chat.members:bot_access",
			"im:message",
			"im:message.group_at_msg:readonly",
			"im:message.group_msg",
			"im:message.p2p_msg:readonly",
			"im:message:readonly",
			"im:message:send_as_bot",
			"im:resource",
			"sheets:spreadsheet",
			"wiki:wiki:readonly"
		],
		"user": ["aily:file:read", "aily:file:write", "im:chat.access_event.bot_p2p_chat:read"]
	}
}
```

## 创建初始版本 {#create-a-first-version}

:::note
这个版本之后会修改。需要先发布一个版本，才能配置事件订阅。
:::

随意填写，保存并发布。

## 为 OpenClaw 添加通道 {#add-the-channel-to-openclaw}

进入飞书机器人的 `凭证与基础信息` 页面，复制 `应用凭证`（App ID 和 App Secret），后面会用到。

进入 OpenClaw 设置界面：

```bash
openclaw configure
```

用**方向键上下**选择本地（`Local`），回车：

```text
◆  Where will the Gateway run?
│  ● Local (this machine) (Gateway reachable (ws://127.0.0.1:18789))
│  ○ Remote (info-only)
└
```

**方向键向下**选择 `Channels`，回车：

```text
◆  Select sections to configure
│  ○ Workspace
│  ○ Model
│  ○ Web tools
│  ○ Gateway
│  ○ Daemon
│  ● Channels (Link WhatsApp/Telegram/etc and defaults)
│  ○ Skills
│  ○ Health check
│  ○ Continue
└
```

**方向键向下**选择 `Configure/link`，回车：

```text
◆  Channels
│  ● Configure/link (Add/update channels; disable unselected accounts)
│  ○ Remove channel config
└
```

**方向键向下**选择 `Feishu/Lark (飞书)`，回车：

```text
◆  Select a channel
│  ○ Telegram (Bot API)
│  ○ WhatsApp (QR link)
│  ○ Discord (Bot API)
│  ○ IRC (Server + Nick)
│  ○ Google Chat (Chat API)
│  ○ Slack (Socket Mode)
│  ○ Signal (signal-cli)
│  ○ iMessage (imsg)
│  ● Feishu/Lark (飞书) (plugin · install)
│  ○ Nostr (NIP-04 DMs)
│  ○ Microsoft Teams (Bot Framework)
│  ○ Mattermost (plugin)
│  ○ Nextcloud Talk (self-hosted)
│  ○ Matrix (plugin)
│  ○ BlueBubbles (macOS app)
│  ○ LINE (Messaging API)
│  ○ Zalo (Bot API)
│  ○ Zalo (Personal Account)
│  ○ Synology Chat (Webhook)
│  ○ Tlon (Urbit)
│  ○ Finished
└
```

安装方式选择 npm 安装，**方向键向下**选择 `Download from npm`，回车：

```text
◆  Install Feishu plugin?
│  ● Download from npm (@openclaw/feishu)
│  ○ Skip for now
└
```

输入飞书应用的 `App ID` 和 `App Secret`：

```text
◆  Enter Feishu App ID
│  cli_a90f*****89cd9
└

◆  Enter Feishu App Secret
│  DAViZXBY*****fMyCV*****nC3Y
└
```

选择中国站点（`Feishu (feishu.cn) - China`），回车：

```text
◆  Which Feishu domain?
│  ● Feishu (feishu.cn) - China
│  ○ Lark (larksuite.com) - International
└
```

群聊策略选择开放：

```text
◆  Group chat policy
│  ○ Allowlist - only respond in specific groups
│  ● Open - respond in all groups (requires mention)
│  ○ Disabled - don't respond in groups
└
```

选择 `Finished`，回车：

```text
◆  Select a channel
....
│  ● Finished (Done)
└
```

用方向键左右选择 `Yes`，回车：

```text
◆  Configure DM access policies now? (default: pairing)
│  ● Yes / ○ No
└
```

选择 `Pairing`：

```text
◆  Feishu DM policy
│  ● Pairing (recommended)
│  ○ Allowlist (specific users only)
│  ○ Open (public inbound DMs)
│  ○ Disabled (ignore DMs)
└
```

最后选择 `Continue`，回车：

```text
◆  Select sections to configure
│  ○ Workspace
│  ○ Model
│  ○ Web tools
│  ○ Gateway
│  ○ Daemon
│  ○ Channels
│  ○ Skills
│  ○ Health check
│  ● Continue (Done)
└
```

## 配置事件订阅 {#configure-the-event-subscription}

在飞书应用的 `事件订阅` 页面：

1. 选择 `使用长连接接收事件`（WebSocket 模式）。
2. 添加事件：`im.message.receive_v1`（接收消息）。

:::warning
如果 OpenClaw 网关未启动或通道未添加，长连接设置会保存失败。
:::

## 发布新版本 {#publish-a-new-version}

在 `版本管理与发布` 页面：

1. 选择 `创建版本`。
2. 填写版本号和说明。
3. 将页面拉到最下方，点击 `保存`，确认发布。

飞书会收到一个提醒，点击 `打开应用` 即可进入与机器人的聊天界面。

## 配对 {#pairing}

在聊天界面发送任意一条消息，机器人会回复一个配对码和批准配对的命令。在开发板上手动运行这个命令，配对码以机器人回复的为准：

```bash
openclaw pairing approve feishu <pairing-code>
```

![终端中运行 openclaw pairing approve feishu 并显示 Approved feishu sender](/img/taishanpi-3m/app-development/openclaw-feishu-pairing-approve.webp)

## 飞书测试 {#test-in-feishu}

在聊天界面给机器人发送一条消息进行测试：

```text
你是谁？用的什么模型？检查下当前运行的设备名字是什么？
```
