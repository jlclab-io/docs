---
title: Loader and MaskROM mode on the TaishanPi 4M
sidebar_label: Loader and MaskROM mode
description: Put the JLCLab TaishanPi 4M into Rockchip Loader or MaskROM mode for flashing.
---

# Loader and MaskROM mode

**Applies to:** the board; used by the LCKFB flashing tools. **Source:**
LCKFB wiki,
[finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html).

RKDevTool writes images to the JLCLab TaishanPi 4M in Rockchip Loader
mode. To enter it:

1. Power the board and connect the USB-C port marked OTG to the PC with a
   data cable.
2. Press and hold the REC button.
3. Press the RST (reset) button once.
4. Release REC after about two seconds.

RKDevTool then reports a device in Loader mode.

If REC is held too long, the board enters MaskROM mode instead. LCKFB
notes that this does no harm: images can usually be flashed in MaskROM
mode as well.

The board also has an MSK button.
TODO(source needed): when to use the MSK button.
