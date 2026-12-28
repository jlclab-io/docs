---
title: 在 TaishanPi 4M 上使用 NPU
sidebar_label: NPU
description: 在 JLCLab TaishanPi 4M 的 RK3588 NPU 上运行语言模型：Armbian 用 charsiu，原厂镜像用 RKLLM。
---

# 在 TaishanPi 4M 上使用 NPU {#using-the-npu-on-the-taishanpi-4m}

**适用于：** 使用 edge 内核的 Armbian；原厂 Debian 镜像见 [RKLLM 快速上手](./rkllm.md)

| 你的系统 | 用什么 |
|---|---|
| 原厂 Debian 12 镜像 | [RKLLM 快速上手](./rkllm.md) |
| Armbian，edge 内核 | charsiu，见下文 |
| Armbian，vendor 内核 | 瑞芯微的 [RKLLM](https://github.com/airockchip/rknn-llm)；这块板还没有教程和测试结果 |
| Windows | charsiu，见 [Windows 下的 NPU](../other-systems/windows.md#npu) |

运行 `uname -r` 可以看到现在是哪个内核。换内核的方法见[内核和 overlay](../../system-usage/kernels.md)。

## Armbian：charsiu {#charsiu}

[charsiu](https://github.com/gahingwoo/charsiu) 需要 7.3.9 或更新的 edge 内核。

1. 安装，并允许你的用户使用 NPU：

   ```bash
   sudo apt update && sudo apt install charsiu
   sudo usermod -aG render $USER
   ```

   然后注销，重新登录。
2. 下载一个小模型，再检查一遍：

   ```bash
   charsiu pull qwen3-0.6b-q8
   charsiu doctor
   ```

   还缺什么，`doctor` 会说出来，并给出对应的命令。
3. 问它一句：

   ```bash
   charsiu "电容是做什么用的？"
   ```

   回答会一个词一个词地显示出来。

哪个版本的 charsiu 在这块板上跑过、速度如何，见 [charsiu 的 README](https://github.com/gahingwoo/charsiu#boards-and-kernels)（英文）。
