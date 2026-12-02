---
title: Armbian on the TaishanPi 1M
sidebar_label: Armbian
description: Armbian kernels, boot loader and public test status for the JLCLab TaishanPi 1M.
---

import {ArmbianBoard, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 1M

Armbian supports the JLCLab TaishanPi 1M as a community board since June
2024. Installing it: [quick start](../getting-started/quick-start.md).
Using it (first login, armbian-config, networking, SSH, updates):
[System usage](/system-usage).

<ArmbianBoard slug="lckfb-taishanpi" />

## Device tree status in Armbian's kernels {#device-tree-status}

This table is a static analysis of the device tree each Armbian kernel
ships for this board: whether a feature's nodes are enabled and have an
in-tree driver. It is not a hardware test.

<DeviceTreeStatus slug="lckfb-taishanpi" />

<CompareWithOthers slug="lckfb-taishanpi" />

NPU: works with the vendor kernel through Rockchip's RKNPU driver; the
vendor device tree describes it under a different node, which is why the
table cannot show it. Mainline (current, edge) has no NPU support for the
RK3566.

## Tested on hardware {#test-status}

Hardware tests reported publicly to Armbian:

| Test | vendor | current | edge |
|---|---|---|---|
| Image builds and the system starts | yes | yes | yes |

Armbian's U-Boot raises the NPU supply (RK809 BUCK4) to 900 mV. Left at
0.5 V, the vendor kernel panicked when it powered the NPU.

Tested a feature? Report the result on the
[Armbian forum](https://forum.armbian.com/) or in an
[issue on this site](https://github.com/jlclab-io/docs/issues/new/choose).

## Using the NPU {#using-the-npu}

Only the vendor kernel drives the RK3566 NPU. See [Using the NPU](../app-development/npu.md).

## Known limits

None published. TODO(source needed): known issues on the current and edge
kernels.
