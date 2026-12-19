---
title: Using the NPU
sidebar_label: NPU
description: Run models on the RK3566 NPU of the JLCLab TaishanPi 1M with Rockchip's RKNN runtime.
---

# Using the NPU

**Applies to:** Armbian with the vendor kernel

## Armbian (vendor kernel) {#armbian-vendor-kernel}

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

## RKNN MobileNetV3 example {#rknn-mobilenetv3}

**Applies to:** vendor Debian 10 image; not tested on Armbian · **Source:** [LCKFB wiki: RKNN_MobileNetV3 usage](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rknn-mobilenet-v3-use.html)

Contributed to the LCKFB wiki by 罗翊铭.

The wiki page links one repository: [tspi_-RKNN_MobileNetV3](https://github.com/MrHarsh10/tspi_-RKNN_MobileNetV3) (README in Chinese). It trains a MobileNetV3 image classifier with PyTorch on a PC, converts the model to RKNN with RKNN-Toolkit2 (`pt2rknn.py`) and runs it on the board with RKNN-Toolkit-Lite2 (`test.py`). Its README recommends the vendor Debian 10 image on the board and reports bugs with the Ubuntu image. It also reports a large accuracy loss with integer quantization, so `pt2rknn.py` builds without quantization.
