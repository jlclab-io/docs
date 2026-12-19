---
title: Device tree options of the TaishanPi 4M
sidebar_label: Device tree options
description: Choose between 4G and mSATA on the mini PCIe slot, and between audio control and CAN, in the vendor SDK of the JLCLab TaishanPi 4M.
---

# Device tree options

**Applies to:** vendor Android 14 and Linux SDKs, not Armbian · **Source:** [LCKFB wiki: Android 14 mini PCIe EC20](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/PCie.html), [LCKFB wiki: Buildroot mini PCIe EC20](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/PCie.html), [LCKFB wiki: Debian 12 mini PCIe EC20](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/PCie.html), [LCKFB wiki: Buildroot mini PCIe mSATA](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/PCie-mSATA.html), [LCKFB wiki: Debian 12 mini PCIe mSATA](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/PCie-mSATA.html), [LCKFB wiki: Android 14 CAN and audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/can.html), [LCKFB wiki: Buildroot CAN and audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/can.html), [LCKFB wiki: Debian 12 CAN and audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/can.html)

Some functions of the JLCLab TaishanPi 4M share pins and are chosen in
`kernel-6.1\arch\arm64\boot\dts\rockchip\tspi-4m-usr.dtsi`, which the
main device tree `tspi-4m.dts` includes.

## Mini PCIe: 4G or mSATA

The mini PCIe slot works either as PCIe (the EC20 4G module or the mini
PCIe RTL8852BE Wi-Fi card) or as mSATA:

```c
#define mSATA_AND_PCIE 1
```

| Value | Slot works as |
|---|---|
| `1` | PCIe: EC20 4G module, RTL8852BE Wi-Fi card |
| `0` | mSATA |

The vendor's images default to PCIe, with the EC20 and the mini PCIe RTL8852BE.
The other files the EC20 and mSATA need are already in the SDK. After the
change, rebuild the kernel
([Android](./android-sdk.md#build-only-the-kernel),
[Linux](./linux-sdk.md#build-only-the-kernel)) and flash `boot.img`. Then
see [4G module](../getting-started/interfaces/4g.md) or
[mSATA SSD](../getting-started/interfaces/msata.md).

## CAN and audio

The board is short of GPIOs, so the audio output control pin is shared
with CAN1_RX:

```c
// 0: Enable audio output control
// 1: Enable CAN protocol
// Select one, audio control by default
#define Audio_AND_CAN_Control  0
```

Set it to `1` for CAN. The hardware must be switched as well: near the
audio connectors is a jumper with the positions AUTO (default audio
output) and MAN (audio output controlled by the GPIO). In CAN mode the
jumper must be in the AUTO position.

This change needs a full SDK build and a complete image
([Android](./android-sdk.md#build-the-image),
[Linux](./linux-sdk.md#build-an-image)).
