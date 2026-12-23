---
title: TaishanPi 3M MaskROM and loader mode
sidebar_label: MaskROM and loader mode
description: How the JLCLab TaishanPi 3M boots, and how to enter MaskROM and loader mode for flashing and recovery.
---

# MaskROM and loader mode

**Applies to:** any system · **Source:** [LCKFB wiki: flashing a full image](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html) (loader mode)

How the JLCLab TaishanPi 3M boots, and the two USB modes used to write its eMMC.

## Boot order

The TaishanPi 3M's BootROM boots from the eMMC, then USB. It never boots
from the microSD card: a card starts only through a boot loader on the
eMMC that loads it ([Getting started](./quick-start.md)).

## How to enter MaskROM mode {#how-to-enter-maskrom-mode}

<img className="board-photo" style={{maxWidth: '720px', margin: '0 0 1rem'}} src={require('@site/static/img/boards/taishanpi-3m-maskrom-pads.webp').default} alt="TaishanPi 3M: the two MSK pads under the RK3576 silkscreen, whole board on the left and a close-up on the right" />

1. Power off.
2. Connect the USB-C port marked OTG+DP to the computer. The PWR port is
   power only.
3. Short the two `MSK` pads directly under the `RK3576` silkscreen, for
   example with tweezers.
4. Plug the power supply into PWR, hold the short for a second or two, then
   release. The screen stays dark: that is normal.
5. The computer should now see USB device `2207:350e`. Maskrom Studio shows a
   green line, RKDevTool a MaskROM device.

If Android starts instead, the pads were not shorted in time: power off and
try again. If the computer sees nothing:
[Troubleshooting](../../troubleshooting.md#board-not-seen).

MaskROM is in the SoC's ROM and cannot be overwritten, so a board can
always be written again from it.

Other ways in:

- Holding REC for too long in the loader mode sequence below also ends in
  MaskROM mode.
- A board that runs the [UEFI firmware](../other-systems/uefi.md) enters MaskROM when F4
  is pressed during its boot countdown.

## Loader mode {#loader-mode}

Over the same OTG+DP port: with the board powered and connected to a
computer, hold REC, press and release RESET, wait two seconds, then release
REC.

There is no power button: the board turns on when power is applied.
