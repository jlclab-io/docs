---
title: OpenClaw model API configuration
sidebar_label: Model API
description: Connect OpenClaw on the TaishanPi 3M to a large language model API, with MiniMax as the example.
---

# OpenClaw model API configuration {#openclaw-model-api-configuration}

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: OpenClaw model API configuration](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-model-api.html)

OpenClaw sends the messages it receives to a large language model through a model API. This page connects OpenClaw on the JLCLab TaishanPi 3M to a model provider. It assumes OpenClaw is installed as in [Manual installation](./manual-installation.md).

## Steps in general {#steps-in-general}

1. **Choose a model provider** and register an account with it.
2. **Get an API key** from the provider's website. OpenClaw uses it to talk to the model.
3. **Configure OpenClaw:** enter the API key and choose the model.
4. **Test** that OpenClaw can call the model.

The wiki uses [MiniMax](https://www.minimaxi.com/) as the example; other providers are connected the same way.

## Example: MiniMax {#example-minimax}

:::note
Get a MiniMax API key first, and make sure the board has network access so that OpenClaw can reach MiniMax.
:::

### Get a MiniMax API key {#get-a-minimax-api-key}

1. Register and log in on the [MiniMax open platform](https://platform.minimaxi.com/), then open:

   ```text
   https://platform.minimaxi.com/user-center/basic-information
   ```

2. Go to the API key page.
3. Create a key and give it a name. The API key is shown; **save it**.

### Configure the model in OpenClaw {#configure-the-model-in-openclaw}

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

![openclaw configure asking where the gateway runs](/img/taishanpi-3m/app-development/openclaw-configure-gateway.webp)

Select `Model` and press Enter:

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

Select the provider, here `MiniMax`, and press Enter. For another model, select its provider instead.

```text
◆  Model/auth provider
...
│  ● MiniMax (M2.5 (recommended))
...
└
```

Select `MiniMax M2.5 (CN)` and press Enter. This chooses the model version; the CN entry uses the endpoint for mainland China (`api.minimaxi.com`). The comments in the list below were added by the wiki:

```text
◆  MiniMax auth method
│  ○ MiniMax OAuth # connect to MiniMax with OAuth 2.0
│  ○ MiniMax M2.5 # standard version
│  ● MiniMax M2.5 (CN) (China endpoint (api.minimaxi.com)) # API endpoint for mainland China
│  ○ MiniMax M2.5 Lightning # lighter, faster model variant
│  ○ Back # back to the previous menu
└
```

Enter the API key from the step above and press Enter:

```text
◆  Enter MiniMax China API key
│  sk-api-_3o3***************************skE_ZM
└
```

A multi-select page follows: press **Enter**, then select `Continue` to leave the configuration.

The model API is now configured and OpenClaw can use the MiniMax model.

### Test the model {#test-the-model}

Open the Chat page of the OpenClaw web UI (see [Open the web UI](./manual-installation.md#open-the-web-ui)) and send a message. The wiki's test message asks which model it is and what it can do:

```text
Hi，你什么模型？你能干什么？
```

Next: [Feishu channel configuration](./feishu-channel.md).
