---
title: MaskROM and Loader mode on the TaishanPi 1M
sidebar_label: MaskROM and Loader mode
description: Put the JLCLab TaishanPi 1M into Loader or MaskROM mode to write firmware over USB-C, or to recover a board that no longer boots.
---

# MaskROM and Loader mode

**Applies to:** any system · **Source:** [LCKFB wiki: image flashing guide](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html), [FAQ](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)

The JLCLab TaishanPi 1M takes firmware over its USB-C port in two modes.
Both need the Rockchip USB driver and a flashing tool on the PC; see
[installing a system](./install-system.md).

## Loader mode

Used for normal updates, while the boot loader on the eMMC still works.

1. Connect the board to the PC with a USB-C cable that carries data.
2. Hold the REC button, press and release RST, and keep REC held.
3. Release REC once the flashing tool reports a Loader device.

## MaskROM mode

Used to recover a board whose boot loader is broken.

1. Disconnect the USB-C cable so the board has no power.
2. Short the two contact points next to the micro HDMI port, marked GND
   and MSK, with tweezers.
3. Reconnect the USB-C cable while keeping them shorted.
4. Release once the flashing tool reports a MaskROM device, then write the
   image as in Loader mode.

![MaskROM contacts GND and MSK next to the micro HDMI port](/img/taishanpi-1m/getting-started/maskrom-pads.webp)

## Booting from microSD

LCKFB documents booting from a microSD card for the board variants without
eMMC, and writing an update card that copies an image to the eMMC; see
[installing a system](./install-system.md#microsd-card). On variants
with eMMC the board boots the eMMC before the card.

## When the download fails

The LCKFB FAQ lists two common causes when the tool cannot download the
boot loader:

- The DDR or eMMC chip was replaced: it is badly soldered or not a model
  in the supported list.
- The board stopped accepting images after a self-built image was written:
  write an update card for the eMMC from microSD
  ([installing a system](./install-system.md#update-the-emmc-from-a-microsd-card)).

LCKFB has fitted some boards with a different DDR chip. Images built with
the older SDK then fail to write in MaskROM mode; the fix is to repack the
image with a newer `MiniLoaderAll.bin`:
[updating MiniLoaderAll.bin](../low-level-dev/miniloader-update.md).
