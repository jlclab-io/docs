---
title: Loader and MaskROM mode on the TaishanPi 4M
sidebar_label: Loader and MaskROM mode
description: Put the JLCLab TaishanPi 4M into Rockchip Loader or MaskROM mode for flashing.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Loader and MaskROM mode

**Applies to:** any system · **Source:** [LCKFB wiki: finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)

<InterfaceLocator board="4m" side="front" n={[13, 20]} label="Buttons, OTG" />

RKDevTool writes images to the JLCLab TaishanPi 4M in Rockchip Loader
mode. To enter it:

1. Power the board and connect the USB-C port marked OTG to the PC with a
   data cable.
2. Press and hold the REC button.
3. Press the RST (reset) button once.
4. Release REC after about two seconds.

![The RST, REC, MSK and PWR buttons on the bottom edge](/img/taishanpi-4m/buttons.webp)

RKDevTool then reports a device in Loader mode.

If REC is held too long, the board enters MaskROM mode instead. LCKFB
notes that this does no harm: images can usually be flashed in MaskROM
mode as well.

## MaskROM mode with the MSK button {#maskrom-mode}

Use it when the board has no working Loader mode, for example with the UEFI
firmware or Armbian on the eMMC, or when nothing starts.

1. Power the board and connect the USB-C port marked OTG to the computer.
2. Hold the MSK button and press RST once.
3. Release MSK after about two seconds.

The computer then sees USB device `2207:350b`.
