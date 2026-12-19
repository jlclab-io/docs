---
title: RKLLM on the TaishanPi 4M
sidebar_label: RKLLM quick start
description: Run a prebuilt Qwen3.5 vision language model with Rockchip RKLLM on the NPU of the JLCLab TaishanPi 4M.
---

# RKLLM quick start

**Applies to:** vendor Debian 12 images; Armbian has no configuration for this board · **Source:** [LCKFB wiki: RKLLM quick start](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/ai/rkllm-quick-start.html)

This runs a prebuilt model from Rockchip's RKLLM model zoo on the NPU of the
JLCLab TaishanPi 4M: the Qwen3.5-0.8B vision language model describes an
image.

## Download

From Rockchip's model zoo share
([console.box.lenovo.com](https://console.box.lenovo.com/l/l0tXb8),
password `rkllm`), download:

- the whole folder `Quickstart/demo_Linux_aarch64/` of `rkllm_model_zoo`;
- from `rkllm_model_zoo/<version>/RK3588/Qwen3.5-0.8B/`, the two files
  `Qwen3.5-0.8B_w8a8_rk3588.rkllm` and
  `Qwen3.5-0.8B_vision_rk3588.rknn`.

## Copy to the board

LCKFB copies the files over [ADB](../getting-started/interfaces/adb.md).
Replace `<user>` with the login user of the image (`lckfb` on the vendor's
Debian image):

```bash
adb shell mkdir -p /home/<user>/rkllm_demo
adb push demo_Linux_aarch64 /home/<user>/rkllm_demo
adb push Qwen3.5-0.8B/Qwen3.5-0.8B_vision_rk3588.rknn /home/<user>/rkllm_demo
adb push Qwen3.5-0.8B/Qwen3.5-0.8B_w8a8_rk3588.rkllm /home/<user>/rkllm_demo
```

## Run

On the board:

```bash
cd /home/<user>/rkllm_demo/demo_Linux_aarch64/
export LD_LIBRARY_PATH=./lib:$LD_LIBRARY_PATH
sudo chmod +x demo
```

The library path is required; without it the demo fails. For performance
figures, also set `export RKLLM_LOG_LEVEL=1`.

Usage:
`./demo [image] [vision model] [language model] [max new tokens] [context length] [NPU cores] [board] [special prompt tokens...]`.
The models are one directory up, hence `../`:

```bash
./demo demo.jpg \
  ../Qwen3.5-0.8B_vision_rk3588.rknn \
  ../Qwen3.5-0.8B_w8a8_rk3588.rkllm \
  2048 4096 3 rk3588 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

The last three arguments are the model's special tokens: where image data
starts, where it ends, and the padding token that brings image token
sequences to the same length.

When the demo is running, you can ask questions. It prints the model's
description of `demo.jpg`.
