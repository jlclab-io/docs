---
title: Armbian on the TaishanPi 3M
sidebar_label: Armbian
description: What works on the JLCLab TaishanPi 3M under Armbian's vendor and edge kernels, screen detection, the EC20 4G module and known limits.
---

import {ArmbianBoard, ArmbianImages, ArmbianMaintainer, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 3M

Armbian supports the JLCLab TaishanPi 3M as a community board since
November 2026.

<ArmbianMaintainer slug="lckfb-taishanpi-3m" line />

<ArmbianBoard slug="lckfb-taishanpi-3m" />

## Download {#download}

Which desktop do you like? How to install the image:
[quick start](../getting-started/quick-start.md).

<ArmbianImages slug="lckfb-taishanpi-3m" />

## Tested on hardware {#what-works}

Results of one test on one board, made when Armbian added the board in
November 2026, with a Debian trixie GNOME image on the vendor kernel
(Linux 6.1) and the edge kernel (Linux 7.3) of that time.

| | vendor | edge |
|---|---|---|
| Ethernet, Wi-Fi, Bluetooth, USB, eMMC, microSD, RTC | yes | yes |
| HDMI | yes | yes |
| DisplayPort on USB-C, together with the DSI screen | yes, up to 1080p | yes, 2560 x 1440 at 60 Hz |
| 10.1 inch DSI screen and touch ([C41409463](../accessories.md#101-inch-mipi-dsi-touch-screen-800-x-1280)) | yes | yes |
| GPU (Panfrost) | yes | yes |
| Audio: headphones, onboard microphone | yes | yes |
| Headset microphone | no result | no |
| Fan | yes | yes |
| NPU | no result | yes (Rocket driver) |
| EC20 4G: data, calls, SMS | yes | yes |
| MIPI camera (IMX415) | yes | no: mainline has no RK3576 capture driver |

No results for: Ubuntu noble and resolute images, the two other screens, PCIe
and SATA cards in the mini PCIe slot, the headset microphone, the NPU on
vendor, and GNSS on the EC20.

The edge results come from an image with the board files copied in by
hand; a freshly built edge desktop image had not been flashed at the time.

## Device tree status in Armbian's kernels {#device-tree-status}

This table is a static analysis of the device tree each Armbian kernel
ships for this board: whether a feature's nodes are enabled and have an
in-tree driver. It is not a hardware test.

<DeviceTreeStatus slug="lckfb-taishanpi-3m" />

<CompareWithOthers slug="lckfb-taishanpi-3m" />

## NPU {#npu}

The NPU works on edge through charsiu, and on vendor through Rockchip's
RKNN and RKLLM: see [Using the NPU](../app-development/npu.md).

## Screen detection

A service, `lckfb-tspi-3m-screen`, probes the touch controller on I2C0 at
every boot and enables the overlay of the attached official screen:

| Touch controller found | Overlay |
|---|---|
| Goodix at `0x5d`, configured for 1200 x 1920 | `dsi-1200x1920-10-1inch` |
| Goodix at `0x5d`, other resolution | `dsi-c41409463` |
| Hynitron CST128 at `0x38` | `dsi-c42388916` |

When the result differs from the `dsi-*` entry of `overlays=` in
`/boot/armbianEnv.txt`, the service rewrites that entry and reboots once.
It reboots at most once for the same result, so a wrong detection cannot
cause a reboot loop. The overlays have the same names on both kernels.

To choose the overlay yourself, set `SCREEN_AUTODETECT=no` in
`/etc/default/lckfb-tspi-3m-screen` and edit `overlays=` in
`/boot/armbianEnv.txt`.

Plug the DSI ribbon cable only with the power off.

The service does nothing when the board was booted through
[UEFI firmware](../other-systems/uefi.md), where the firmware supplies the device tree.

## EC20 4G module

The mini PCIe slot is powered for an EC20 by default on the vendor kernel
(overlay `ec20-4g`); edge does it in the device tree. A PCIe or SATA card
in the slot needs the `pcie` or `sata` overlay instead.

- **Data:** through ModemManager, which the image installs.
- **Calls:** call audio runs over the module's USB audio function. A user
  service, `lckfb-tspi-3m-call-audio`, connects it to the speaker and
  microphone only while a call is active.
- **SMS and dialer:** GNOME images include GNOME Calls and Chatty.

Desktop images also install a font with Chinese, Japanese and Korean
glyphs, so text messages in those scripts display.

A SIM that supports only VoLTE fails calls for about half a minute after
the SIM is unlocked, until the module has registered with IMS.

## Audio

The image includes ALSA UCM profiles for the ES8388 codec on each kernel
and WirePlumber rules that name the four sound devices and make the
onboard codec the default output. Without the rules the default output
was DisplayPort.

## Bluetooth

On the vendor kernel the AP6256 Bluetooth runs through `hciattach`,
started by the `tspi3m-bluetooth` service. Edge uses the mainline serial
device driver.

## Camera

On the vendor kernel, images install `camera-engine-rkaiq-rk3576`
(Rockchip's 3A server), and desktop images also `rk-pw-camera`, so desktop
apps can use the ISP. GNOME images on vendor include GNOME Snapshot.

## Known limits

As listed when Armbian added the board (November 2026); newer reports are
on the [Armbian forum](https://forum.armbian.com/).

- DisplayPort on the vendor kernel tops out at 1080p while the DSI screen
  is in use. Edge does not have this limit.
- The 3.1 inch screen has no touch on edge: its CST128 controller has no
  driver enabled there.
- Ubuntu noble: the WirePlumber rules use the 0.5 format, which noble's
  WirePlumber 0.4.17 does not read.

## With the UEFI firmware

Armbian also runs on the TaishanPi 3M through the
[UEFI firmware](../other-systems/uefi.md), either with its own U-Boot started from the
firmware's boot menu, or through GRUB. The screen service and the edge
audio profile work on both kinds of boot.
