---
title: Armbian on the TaishanPi 1M
sidebar_label: Armbian
description: Armbian kernels, boot loader and public test status for the JLCLab TaishanPi 1M.
---

import {ArmbianBoard, ArmbianImages, ArmbianMaintainer, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 1M

**Applies to:** Armbian

Armbian supports the JLCLab TaishanPi 1M as a community board. Installing it: [quick start](../getting-started/quick-start.md).
Using it (first login, armbian-config, networking, SSH, updates):
[System usage](/system-usage).

<ArmbianMaintainer slug="lckfb-taishanpi" line />

<ArmbianBoard slug="lckfb-taishanpi" />

## Download {#download}

Which desktop do you like?

<ArmbianImages slug="lckfb-taishanpi" />

## Device tree status in Armbian's kernels {#device-tree-status}

This table is a static analysis of the device tree each Armbian kernel
ships for this board: whether a feature's nodes are enabled and have an
in-tree driver. It is not a hardware test.

<DeviceTreeStatus slug="lckfb-taishanpi" />

<CompareWithOthers slug="lckfb-taishanpi" />

The table may not show the NPU on the vendor kernel, whose device tree
describes it under a different node.

## Tested on hardware {#test-status}

Which kernel to take, from tests on one board when Armbian added these parts
in December 2026:

| | vendor | current | edge |
|---|---|---|---|
| 3.1 inch screen ([C42388916](../accessories.md#screens)): picture, touch, brightness | yes | no overlay | yes |
| The screen is found by itself | no result | no overlay | yes |
| 10.1 inch screen | no overlay | no overlay | no overlay |
| Speaker and microphone connectors | yes | no result | yes |
| NPU | with Rockchip's RKNN | no | yes ([charsiu](../app-development/npu.md#edge-kernel)) |
| Expansion board: Ethernet chip and USB hub are found | no result | no result | yes |

Sources: [screen, sound and expansion board](https://github.com/armbian/build/pull/11803),
[NPU](https://github.com/armbian/build/pull/11860),
[Ethernet in use](https://github.com/gahingwoo/quartz64_uefi/releases/tag/v2.3-tspi1m.3).

Tested a feature? Report the result on the
[Armbian forum](https://forum.armbian.com/) or in an
[issue on this site](https://github.com/jlclab-io/docs/issues/new/choose).

## Screens {#screens}

The 3.1 inch screen, on edge or vendor:

1. Power off. Never plug the ribbon with the power on.
2. Connect the 31-pin ribbon and the 6-pin touch cable on the back of the
   board ([where, with photo](../getting-started/interfaces/mipi-dsi.md)).
3. Power on. On edge, Armbian finds the screen, turns its overlay on and
   restarts once. The picture shows after that restart.

No picture? Choose the overlay by hand:

1. Set `SCREEN_AUTODETECT=no` in `/etc/default/lckfb-tspi-1m-screen`.
2. Add `dsi-c42388916` to the line `overlays=` in `/boot/armbianEnv.txt`.
3. Restart.

GNOME images also have Phosh, a phone desktop for this small screen. Choose
it on the login screen.

## Using the NPU {#using-the-npu}

Works on edge and vendor, not on current:
[Using the NPU](../app-development/npu.md).

## Known limits

- The 10.1 inch screen has no Armbian overlay for this board.
- The NPU does not work on the current kernel.
- Changing the kernel later: [Kernels and overlays](../../system-usage/kernels.md).
