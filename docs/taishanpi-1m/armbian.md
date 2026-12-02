---
title: Armbian on the TaishanPi 1M
sidebar_label: Armbian
description: Armbian kernels, boot loader and public test status for the JLCLab TaishanPi 1M.
---

import {ArmbianBoard, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 1M

Armbian supports the JLCLab TaishanPi 1M as a community board since June
2024.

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

Only the **vendor** kernel drives the RK3566 NPU, through Rockchip's RKNPU
driver. The mainline kernels (current, edge) have no NPU support, so
charsiu, the mainline NPU runtime used on the TaishanPi 3M, does not apply.

Rockchip's [RKNN-Toolkit2](https://github.com/airockchip/rknn-toolkit2)
lists the RK3566/RK3568 series as supported. Rockchip's LLM runtime,
[RKLLM](https://github.com/airockchip/rknn-llm), does not list the RK3566.

1. **Check the driver.** Rockchip's quick start queries the driver version
   with:

   ```bash
   dmesg | grep -i rknpu
   ```

2. **Install the runtime.** Copy `librknnrt.so` from
   `rknpu2/runtime/Linux/librknn_api/aarch64/` in rknn-toolkit2 to
   `/usr/lib` on the board.
3. **Run an example.** `rknpu2/examples/rknn_mobilenet_demo` in
   rknn-toolkit2 (target `RK3566_RK3568`), built on a PC with an aarch64
   cross compiler and copied to the board.

Models are converted on a PC with RKNN-Toolkit2; see Rockchip's
documentation in that repository.

## Known limits

None published. TODO(source needed): known issues on the current and edge
kernels.
