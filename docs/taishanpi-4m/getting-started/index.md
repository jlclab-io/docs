---
title: Getting started with the TaishanPi 4M
sidebar_label: Quick start
description: What is in the box of the JLCLab TaishanPi 4M, what else to buy, the first power-on, and which system to install.
---

# Getting started with the TaishanPi 4M

**Applies to:** any system · **Source:** [LCKFB wiki: finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)

This page takes a new JLCLab TaishanPi 4M to a running system. Words you do
not know: [Words used on these pages](../../glossary.md).

## What you need

In the box: the board, a cooling fan, a thermal pad, a jumper cap and five
small cables for the CAN and ADC connectors. There is **no** power supply and
no Wi-Fi card in it.

Buy or have at hand:

- A 12 V power supply with a 5.5 x 2.5 mm DC plug, at least 3 A. The board
  does not run from USB-C.
- A screen with HDMI input, and an HDMI cable.
- A USB keyboard and a mouse.
- A network cable, or a [Wi-Fi card](../accessories.md#wi-fi-and-bluetooth-cards):
  the board has no Wi-Fi or Bluetooth of its own. The M.2 E-key cards need no
  special image.
- A USB-C cable that carries data, for the port marked OTG.
- A computer. [Which one](../../boards.md#which-computer) depends on the
  system you want.
- Optional: a USB-serial adapter for the
  [serial console](./interfaces/serial-console.md) (1500000 baud).

Part numbers: [Where to buy](../where-to-buy.md).

## First power-on {#first-power-on}

1. With the power off, plug the fan into the fan connector, number 9 on the
   [board photo](../hardware/index.md#front-and-rear-views). It gives 5 V
   unless you change it, so use the fan from the box.
   TODO(source needed): how the fan and the thermal pad are mounted.
2. Connect the screen to one of the two HDMI **outputs** (TX1 or TX0,
   [photo](./interfaces/hdmi-out.md)). The third HDMI port is an input and
   never shows a picture.
3. Connect the 12 V supply. The power LED lights.

If the eMMC already holds a system, it starts and shows on the screen. If the
screen stays dark, go on: install a system. No LED at all: check the supply
and its plug.

## Choose a system {#steps}

| You want | Guide | Computer |
|---|---|---|
| Android, Debian, Ubuntu or Buildroot from LCKFB, the vendor's guides fit these | [Install a vendor image](./install-system.md) | Windows PC |
| Armbian | [Armbian](../armbian/index.md#install) | Windows PC to empty the eMMC, any to write the card |
| Windows 11 (work in progress) | [UEFI firmware and Windows](../other-systems/uefi.md) | Linux or macOS |

Nothing starts any more? The board can always be written again:
[MaskROM mode](./maskrom.md#maskrom-mode),
[Troubleshooting](../../troubleshooting.md#does-not-start).

## Use the hardware {#use-the-hardware}

| | Vendor images | Armbian |
|---|---|---|
| Wi-Fi, Bluetooth | [Card and commands](./interfaces/wifi-bluetooth.md) | [What works](../armbian/index.md#tested-on-hardware) |
| MIPI DSI screens | [One image per screen](./interfaces/mipi-dsi.md) | [Found at the start](../armbian/index.md#screens) |
| NPU | [RKLLM](../app-development/rkllm.md) | [charsiu](../app-development/npu.md) |

## Next

- [Interfaces](./interfaces/hdmi-out.md): how each interface is used on
  the vendor images.
- [Vendor images](../other-systems/index.md): which images exist and how
  they differ.
- [Hardware](../hardware/index.md).
- [FAQ](../faq.md).
