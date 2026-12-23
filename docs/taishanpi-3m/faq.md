---
title: TaishanPi 3M FAQ
sidebar_label: FAQ
description: Common questions about the JLCLab TaishanPi 3M under Armbian.
---

# TaishanPi 3M FAQ

Faults and what to do: [Troubleshooting](../troubleshooting.md).

Common questions about running Armbian on the JLCLab TaishanPi 3M.

## The board ignores the microSD card

The BootROM never boots from the microSD card. A card starts only through
a boot loader on the eMMC, such as the UEFI firmware. Do not erase the
eMMC to make the card boot: the board then does not boot at all. See
[how the board boots](./getting-started/quick-start.md#how-the-board-boots).

## Vendor or edge kernel?

Vendor if you need the MIPI camera. Edge if you want DisplayPort above
1080p together with the DSI screen, or charsiu on the NPU. The full comparison is on the
[Armbian page](./armbian/index.md#what-works).

## The board rebooted by itself on the first boot

With an official DSI screen attached, Armbian enables the screen's overlay
and reboots once. See [screen detection](./armbian/index.md#screen-detection).

## The board reboots at random, or Wi-Fi and Bluetooth do not start

The vendor's first suggestion is the power supply: disconnect extra
peripherals and try a 5 V / 3 A adapter that can hold its voltage under
load, such as the official one
([accessories](./accessories.md#power-and-cooling)).

## Serial console settings

1500000 baud, 8N1 ([hardware](./hardware/index.md#serial-console)).

## Entering MaskROM mode

Short the two `MSK` pads under the `RK3576` silkscreen while powering on,
with the OTG+DP port connected to the computer
([MaskROM and loader mode](./getting-started/maskrom.md)).

## Calls on the EC20 fail for half a minute after boot

That happens with a SIM that supports only VoLTE: calls work once the
module has registered with IMS ([EC20](./armbian/index.md#ec20-4g-module)).

## Is there a power button?

No. The board starts when power is applied. RESET resets the board.

## Does Windows run on it?

Through the community [UEFI firmware](./other-systems/uefi.md#windows-on-arm), Windows 11
23H2 at most. [Steps](./other-systems/uefi.md#windows-on-arm).
