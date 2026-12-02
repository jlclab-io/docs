---
title: Armbian on the TaishanPi 1M
sidebar_label: Armbian
description: Armbian kernels, boot loader and public test status for the JLCLab TaishanPi 1M.
---

# Armbian on the TaishanPi 1M

Armbian supports the JLCLab TaishanPi 1M as a community board since June
2024.

| | |
|---|---|
| Board ID | `lckfb-taishanpi` |
| Downloads | [armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/) |
| Kernels | vendor, current, edge |
| Boot loader | mainline U-Boot v2025.04, `lckfb-tspi-rk3566_defconfig` |
| Device tree | `rockchip/rk3566-lckfb-tspi.dtb` |
| Board config | [`config/boards/lckfb-taishanpi.csc`](https://github.com/armbian/build/blob/main/config/boards/lckfb-taishanpi.csc), no maintainer listed |

The board config has no maintainer, so nobody has signed up to test new
Armbian releases on this board.

## Test status

Only results published in Armbian's pull requests count here. Everything
without public evidence is "not tested".

| Feature | vendor | current | edge |
|---|---|---|---|
| Image builds and the system starts | yes ([#6767](https://github.com/armbian/build/pull/6767), [#11066](https://github.com/armbian/build/pull/11066)) | yes ([#8428](https://github.com/armbian/build/pull/8428)) | yes ([#8428](https://github.com/armbian/build/pull/8428)) |
| HDMI | not tested | not tested | not tested |
| eDP, MIPI DSI, touch | not tested | not tested | not tested |
| microSD, eMMC | not tested | not tested | not tested |
| USB | not tested | not tested | not tested |
| Wi-Fi, Bluetooth | not tested | not tested | not tested |
| Audio | not tested | not tested | not tested |
| GPU | not tested | not tested | not tested |
| NPU | not tested | not tested | not tested |
| MIPI camera | not tested | not tested | not tested |
| 39-pin expansion (Ethernet, USB 3.0, SATA) | not tested | not tested | not tested |
| 40-pin header | not tested | not tested | not tested |

#8428 reports that current and edge images compile and start. #11066 set
the NPU supply (RK809 BUCK4) to 900 mV in U-Boot, because the vendor kernel
panicked when it powered the NPU with the supply left at 0.5 V; the board
booted after that change.

If you test a feature, report it to Armbian, and to
[this site](https://github.com/jlclab-io/docs/issues/new/choose) so the
table can be updated.

## Known limits

None published. TODO(source needed): known issues on the current and edge
kernels.
