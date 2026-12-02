---
title: "SSH"
sidebar_label: "SSH"
description: "Manage the SSH daemon, harden remote access and enable two-factor authentication (2FA) on Armbian single-board computers with armbian-config."
custom_edit_url: https://github.com/armbian/documentation/edit/main/docs/config/access.md
---

# SSH

:::info[From the Armbian documentation]

This page is taken from the [Armbian documentation](https://docs.armbian.com/config/access/), licensed [GPL-3.0](https://github.com/armbian/documentation/blob/main/LICENSE), and updated automatically.

:::

Manage SSH daemon options, enable 2FA

## Native

Disable root login

![Native](https://docs.armbian.com/images/ACC001.png)

Manage native SSH daemon allows you to configure SSH server settings such as login security, authentication methods, and connection restrictions. It also enables setting up Two-Factor Authentication (2FA) to further secure SSH access using time-based codes (TOTP), adding an extra layer of protection beyond passwords.

```bash title="Native"
armbian-config --cmd ACC001
```

```bash title="Enable root login"
armbian-config --cmd ACC002
```

```bash title="Disable password login"
armbian-config --cmd ACC003
```

```bash title="Enable password login"
armbian-config --cmd ACC004
```

```bash title="Disable Public key authentication login"
armbian-config --cmd ACC005
```

```bash title="Enable Public key authentication login"
armbian-config --cmd ACC006
```

```bash title="Disable OTP authentication"
armbian-config --cmd ACC007
```

```bash title="Enable OTP authentication"
armbian-config --cmd ACC008
```

```bash title="Generate new OTP authentication QR code"
armbian-config --cmd ACC009
```

```bash title="Show OTP authentication QR code"
armbian-config --cmd ACC010
```

```bash title="Disable last login banner"
armbian-config --cmd ACC011
```

```bash title="Enable last login banner"
armbian-config --cmd ACC012
```

## Containerised

Sandboxed & containerised SSH server

![Containerised](https://docs.armbian.com/images/SSH001.png)

Sandboxed & containerised SSH server allows ssh access without giving keys to the entire server. Giving ssh access via private key often means giving full access to the server. This container creates a limited and sandboxed environment that others can ssh into. The users only have access to the folders mapped and the processes running inside this container.

```bash title="Containerised"
armbian-config --cmd SSH001
```

**Access to SSH server**

- `ssh username@<your.IP> -p 2222`

**Directories**

- Install directory: `/armbian/openssh-server`
- Configuration directory: `/armbian/openssh-server/config`
- Shared storage directory: `USER_DEFINED`

**View logs**

```sh
docker logs -f openssh-server
```

```bash title="Remove sandboxed SSH server"
armbian-config --cmd SSH002
```

```bash title="Purge sandboxed SSH server with data folder"
armbian-config --cmd SSH003
```

_Generated from the Armbian documentation on 2026-12-02._
