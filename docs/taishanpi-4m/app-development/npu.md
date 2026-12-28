---
title: Using the NPU on the TaishanPi 4M
sidebar_label: NPU
description: Run a language model on the RK3588 NPU of the JLCLab TaishanPi 4M, with charsiu on Armbian or RKLLM on the vendor image.
---

# Using the NPU on the TaishanPi 4M

**Applies to:** Armbian with the edge kernel; for the vendor's Debian image see [RKLLM quick start](./rkllm.md)

| Your system | Take |
|---|---|
| Vendor Debian 12 image | [RKLLM quick start](./rkllm.md) |
| Armbian, edge kernel | charsiu, below |
| Armbian, vendor kernel | Rockchip's [RKLLM](https://github.com/airockchip/rknn-llm); no guide and no test result for this board |
| Windows | charsiu: [what it can do there](../other-systems/windows.md#npu) |

`uname -r` shows which kernel runs. To change it:
[Kernels and overlays](../../system-usage/kernels.md).

## Armbian: charsiu {#charsiu}

[charsiu](https://github.com/gahingwoo/charsiu) needs edge 7.3.9 or later.

1. Install it and allow your user to open the NPU:

   ```bash
   sudo apt update && sudo apt install charsiu
   sudo usermod -aG render $USER
   ```

   Log out and in again.
2. Fetch a small model and check the setup:

   ```bash
   charsiu pull qwen3-0.6b-q8
   charsiu doctor
   ```

   `doctor` names what is missing and the command that fixes it.
3. Ask something:

   ```bash
   charsiu "What is a capacitor?"
   ```

   An answer appears word by word.

Which charsiu version has run on this board, and how fast:
[charsiu's README](https://github.com/gahingwoo/charsiu#boards-and-kernels).
