---
title: Armbian on the TaishanPi 1M
sidebar_label: Armbian
description: Armbian kernels, boot loader and public test status for the JLCLab TaishanPi 1M.
---

import {ArmbianBoard, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 1M

Armbian supports the JLCLab TaishanPi 1M as a community board since June
2024.

<ArmbianBoard slug="lckfb-taishanpi" />

## Device tree status in Armbian's kernels {#device-tree-status}

This table is a static analysis of the device tree each Armbian kernel
ships for this board: whether a feature's nodes are enabled and have an
in-tree driver. It is not a hardware test.

<DeviceTreeStatus slug="lckfb-taishanpi" />

## Tested on hardware {#test-status}

Hardware tests reported in public Armbian pull requests:

| Test | vendor | current | edge |
|---|---|---|---|
| Image builds and the system starts | yes ([#6767](https://github.com/armbian/build/pull/6767), [#11066](https://github.com/armbian/build/pull/11066)) | yes ([#8428](https://github.com/armbian/build/pull/8428)) | yes ([#8428](https://github.com/armbian/build/pull/8428)) |

#11066 set the NPU supply (RK809 BUCK4) to 900 mV in U-Boot, because the
vendor kernel panicked when it powered the NPU with the supply left at
0.5 V; the board booted after that change.

Tested a feature? Report the result on the
[Armbian forum](https://forum.armbian.com/) or in an
[issue on this site](https://github.com/jlclab-io/docs/issues/new/choose).

## Known limits

None published. TODO(source needed): known issues on the current and edge
kernels.
