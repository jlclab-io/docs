---
title: TaishanPi 3M MaskROM and loader mode
sidebar_label: MaskROM and loader mode
description: How the JLCLab TaishanPi 3M boots, and how to enter MaskROM and loader mode for flashing and recovery.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MaskROM and loader mode

**Applies to:** any system · **Source:** [LCKFB wiki: flashing a full image](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html) (loader mode)

In MaskROM mode the JLCLab TaishanPi 3M waits for a computer on USB, which can
then write its eMMC, the storage chip on the board. The screen stays dark. The
mode is built into the chip, so it works whatever is on the eMMC.

<InterfaceLocator board="3m" side="front" n={[7, 9, 12, 13]} label="RESET, REC, PWR, OTG+DP" />

## How to enter MaskROM mode {#how-to-enter-maskrom-mode}

| On the eMMC | Take |
|---|---|
| The [UEFI firmware](../other-systems/uefi.md), 0.6.3 or later | [The RECOVERY key](#recovery-key) |
| An older UEFI firmware, screen and keyboard connected | [F4](#f4) |
| Anything else: the factory system, Armbian without the firmware, nothing, or you do not know | [The MSK pads](#msk-pads) |

### With the RECOVERY key {#recovery-key}

The key is marked `REC` on the board.

1. Unplug the power.
2. Connect the USB-C port marked `OTG+DP` to the computer.
3. Hold `REC` and plug the power supply into `PWR`.
4. Count to three and let go.

Does the board start as usual? Then you let go too early, or its firmware is
older than 0.6.3: use the MSK pads.

### With the MSK pads {#msk-pads}

This always works. You need metal tweezers.

<img className="board-photo" style={{maxWidth: '720px', margin: '0 0 1rem'}} src={require('@site/static/img/boards/taishanpi-3m-maskrom-pads.webp').default} alt="TaishanPi 3M: the two MSK pads under the RK3576 silkscreen, whole board on the left and a close-up on the right" />

1. Unplug the power.
2. Connect the USB-C port marked `OTG+DP` to the computer.
3. Touch both `MSK` pads, directly under the `RK3576` marking, with the
   tweezers at the same time.
4. Keep them there and plug the power supply into `PWR`. Let go after two
   seconds.

If Android or another system starts, the pads were not connected in time.
Unplug the power and try again.

### With F4 {#f4}

Press F4 while the UEFI firmware counts down on the screen. The board restarts
in MaskROM mode.

## Did it work?

- Maskrom Studio: the line at the top turns green.
- RKDevTool: it reports a MaskROM device.
- Any other tool: the computer has a USB device `2207:350e`.

Nothing there? [The computer does not see the board](../../troubleshooting.md#board-not-seen).

## Loader mode {#loader-mode}

Almost the same, for the vendor's system: the boot loader on the eMMC waits
for the computer. With the board powered and `OTG+DP` connected, hold `REC`,
press and release RESET, wait two seconds, then release `REC`. If you hold it
too long you are in MaskROM mode, which also works.

## Boot order

The board starts from its eMMC, then from USB, never from a microSD card. A
card starts only through a boot loader on the eMMC
([Getting started](./quick-start.md#how-the-board-boots)).
