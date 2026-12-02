---
title: OpenClaw Feishu channel configuration
sidebar_label: Feishu channel
description: Create a Feishu bot app and connect it to OpenClaw on the TaishanPi 3M, so that OpenClaw can be used from Feishu chats.
---

# OpenClaw Feishu channel configuration {#openclaw-feishu-channel-configuration}

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: OpenClaw Feishu channel configuration](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-feishu-channel.html)

The Feishu channel connects OpenClaw to the Feishu chat platform. A message sent to the bot in Feishu reaches OpenClaw on the JLCLab TaishanPi 3M, OpenClaw carries out the request and replies in Feishu. This page assumes OpenClaw is installed ([Manual installation](./manual-installation.md)) and has a model ([Model API configuration](./model-api.md)).

OpenClaw's own Feishu instructions: [docs.openclaw.ai/zh-CN/channels/feishu](https://docs.openclaw.ai/zh-CN/channels/feishu).

The Feishu developer console is in Chinese. The steps below translate the menu names and give the original Chinese names in backticks.

## Create a Feishu app {#create-a-feishu-app}

1. Register and log in on the [Feishu open platform](https://open.feishu.cn) and open the [developer console](https://open.feishu.cn/app).
2. Create a new app.
3. Fill in the app information.

## Add a bot {#add-a-bot}

Select Add app capability (`添加应用能力`), Add by capability (`按能力添加`), Bot (`机器人`), Add (`添加`).

## Grant permissions {#grant-permissions}

On the permission management page, click Batch import/export permissions (`批量导入/导出权限`), choose Import permissions (`导入权限`), paste the list below into the text box and click Import permissions (`导入权限`):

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

## Create a first version {#create-a-first-version}

:::note
This version is changed later. A version has to be published before the event subscription can be configured.
:::

Fill in any values, save and publish.

## Add the channel to OpenClaw {#add-the-channel-to-openclaw}

On the bot's Credentials and basic info page (`凭证与基础信息`), copy the app credentials (`应用凭证`, the App ID and App Secret); they are needed below.

Open the OpenClaw configuration:

```bash
openclaw configure
```

With the **up and down arrow keys**, select `Local` and press Enter:

```text
◆  Where will the Gateway run?
│  ● Local (this machine) (Gateway reachable (ws://127.0.0.1:18789))
│  ○ Remote (info-only)
└
```

Move **down** to `Channels` and press Enter:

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

Move **down** to `Configure/link` and press Enter:

```text
◆  Channels
│  ● Configure/link (Add/update channels; disable unselected accounts)
│  ○ Remove channel config
└
```

Move **down** to `Feishu/Lark (飞书)` and press Enter:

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

Install the plugin from npm: move **down** to `Download from npm` and press Enter:

```text
◆  Install Feishu plugin?
│  ● Download from npm (@openclaw/feishu)
│  ○ Skip for now
└
```

Enter the `App ID` and `App Secret` of the Feishu app:

```text
◆  Enter Feishu App ID
│  cli_a90f*****89cd9
└

◆  Enter Feishu App Secret
│  DAViZXBY*****fMyCV*****nC3Y
└
```

Select the China site (`Feishu (feishu.cn) - China`) and press Enter:

```text
◆  Which Feishu domain?
│  ● Feishu (feishu.cn) - China
│  ○ Lark (larksuite.com) - International
└
```

Select the open group chat policy:

```text
◆  Group chat policy
│  ○ Allowlist - only respond in specific groups
│  ● Open - respond in all groups (requires mention)
│  ○ Disabled - don't respond in groups
└
```

Select `Finished` and press Enter:

```text
◆  Select a channel
....
│  ● Finished (Done)
└
```

With the left and right arrow keys select `Yes` and press Enter:

```text
◆  Configure DM access policies now? (default: pairing)
│  ● Yes / ○ No
└
```

Select `Pairing`:

```text
◆  Feishu DM policy
│  ● Pairing (recommended)
│  ○ Allowlist (specific users only)
│  ○ Open (public inbound DMs)
│  ○ Disabled (ignore DMs)
└
```

Finally select `Continue` and press Enter:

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

## Configure the event subscription {#configure-the-event-subscription}

On the Event subscription page (`事件订阅`) of the Feishu app:

1. Choose Receive events through a long connection (`使用长连接接收事件`, WebSocket mode).
2. Add the event `im.message.receive_v1` (receive messages).

:::warning
If the OpenClaw gateway is not running or the channel has not been added, saving the long connection setting fails.
:::

## Publish a new version {#publish-a-new-version}

On the Version management and release page (`版本管理与发布`):

1. Choose Create version (`创建版本`).
2. Fill in the version number and the description.
3. Scroll to the bottom, click Save (`保存`) and confirm the release.

Feishu then shows a notification; click Open app (`打开应用`) to open the chat with the bot.

## Pairing {#pairing}

In the chat, send any message. The bot replies with a pairing code and the command to approve it. Run that command on the board, with the pairing code from the reply:

```bash
openclaw pairing approve feishu <pairing-code>
```

![Terminal running openclaw pairing approve feishu and the Approved feishu sender result](/img/taishanpi-3m/app-development/openclaw-feishu-pairing-approve.webp)

## Test in Feishu {#test-in-feishu}

Send the bot a message in the chat. The wiki's test message asks who it is, which model it uses and what the name of the device it runs on is:

```text
你是谁？用的什么模型？检查下当前运行的设备名字是什么？
```
