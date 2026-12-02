---
title: Getting started with the TaishanPi 1M
sidebar_label: Getting started
description: Write Armbian to a microSD card and boot the JLCLab TaishanPi 1M.
---

# Getting started with the TaishanPi 1M

Applies to: Armbian. For the LCKFB vendor images (Buildroot, Ubuntu,
Debian, Android), see [installing a system](./install-system.md).

This page takes a JLCLab TaishanPi 1M to a running Armbian system.

## What you need

- The board.
- A USB-C power supply, 5 V 3 A.
- A microSD card and a card reader.
- A screen with HDMI input and a micro HDMI cable or adapter.
- A USB keyboard. The board has no Ethernet port of its own; Ethernet
  needs an expansion board on the 39-pin connector.
- Optional: a 3.3 V USB-serial adapter for the
  [serial console](./interfaces/debug-uart.md) (1500000 baud, 8N1).

## Get the image

Download Armbian for the board from
[armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/).
Armbian still uses the board ID `lckfb-taishanpi`. Three kernel branches
are built: vendor, current and edge ([test status](../armbian/index.md)).

## Write the image to a microSD card

1. Install [balenaEtcher](https://etcher.balena.io/), or use any other
   image writer.
2. Choose the downloaded image file.
3. Choose the microSD card and write.

## First boot

1. Put the card in the microSD slot.
2. Connect the screen and keyboard, then the power supply.
3. On the first start Armbian asks for a root password, a user account
   and the time zone
   ([First boot and login](../../system-usage/first-boot.md)).

:::note Variants with eMMC
LCKFB documents microSD boot for the variants without eMMC.
TODO(source needed): whether a variant with a system on its eMMC boots
from the card, and how to install Armbian to the eMMC.
:::

## Next

- [Armbian on the TaishanPi 1M](../armbian/index.md).
- [System usage](/system-usage): armbian-config, networking, SSH,
  updates and kernels.
- [Hardware](../hardware/index.md): the 40-pin header.
- [FAQ](../faq.md).

## Learning path from the LCKFB wiki

LCKFB's own quick start
([wiki](https://wiki.lckfb.com/zh-hans/tspi-rk3566/quick-start/)) is a
project: the [Linux phone project](../app-development/projects/linux-phone/index.md),
which builds a small phone around the board. It works on the vendor SDK and
covers a build host, the SDK build, common Linux commands, the device tree,
eDP and MIPI screens, a touch driver, and the phone itself.
