---
title: 使用 NPU
sidebar_label: NPU
description: 用 Rockchip 的 RKNN 运行时在 JLCLab TaishanPi 1M 的 RK3566 NPU 上运行模型。
---

# 使用 NPU {#using-the-npu}

**适用于：** 使用 edge 或 vendor 内核的 Armbian

运行 `uname -r` 可以看到现在是哪个内核。两种内核用的软件不一样：

| 内核 | 软件 | 适合做什么 |
|---|---|---|
| edge | [charsiu](#edge-kernel) | 和小的语言模型聊天 |
| vendor | [瑞芯微的 RKNN](#armbian-vendor-kernel) | 处理图片：分类、检测 |
| current | 没有，NPU 不能用 | |

换内核的方法见[内核和 overlay](../../system-usage/kernels.md)。

## Armbian（edge 内核）：charsiu {#edge-kernel}

[charsiu](https://github.com/gahingwoo/charsiu) 需要 7.3.9 或更新的 edge 内核。在这颗芯片上，NPU 只负责读你的问题，
回答由 CPU 来写，所以速度比不上另外两块大一点的板子。

1. 看看 NPU 有没有打开：

   ```bash
   ls /dev/accel
   ```

   应该显示 `accel0`。没有的话，在 `/boot/armbianEnv.txt` 的 `overlays=` 那一行加上 `npu`（没有这一行就自己加），再重启。
2. 安装 charsiu，并允许你的用户使用 NPU：

   ```bash
   sudo apt update && sudo apt install charsiu
   sudo usermod -aG render $USER
   ```

   然后注销，重新登录。
3. 下载一个小模型，再检查一遍：

   ```bash
   charsiu pull qwen3-0.6b-q8
   charsiu doctor
   ```

   还缺什么，`doctor` 会说出来，并给出对应的命令。
4. 问它一句：

   ```bash
   charsiu "电容是做什么用的？"
   ```

   回答会一个词一个词地显示出来。

## Armbian（vendor 内核）：RKNN {#armbian-vendor-kernel}

Rockchip 的 [RKNN-Toolkit2](https://github.com/airockchip/rknn-toolkit2) 把 RK3566/RK3568 系列列为支持平台。
Rockchip 的大模型运行时 [RKLLM](https://github.com/airockchip/rknn-llm) 没有列出 RK3566。

1. **检查驱动。** Rockchip 快速入门文档用下面的命令查询驱动版本：

   ```bash
   dmesg | grep -i rknpu
   ```

2. **安装运行时。** 把 rknn-toolkit2 里 `rknpu2/runtime/Linux/librknn_api/aarch64/` 下的
   `librknnrt.so` 拷到板子的 `/usr/lib`。
3. **运行示例。** rknn-toolkit2 的 `rknpu2/examples/rknn_mobilenet_demo`（目标平台 `RK3566_RK3568`），
   在 PC 上用 aarch64 交叉编译器编译后拷到板子上。

模型在 PC 上用 RKNN-Toolkit2 转换，见该仓库里的 Rockchip 文档。

## RKNN MobileNetV3 示例 {#rknn-mobilenetv3}

**适用于：** 原厂 Debian 10 镜像；未在 Armbian 上测试 · **来源：** [LCKFB wiki：RKNN_MobileNetV3使用](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rknn-mobilenet-v3-use.html)

由 罗翊铭 贡献到 LCKFB wiki。

wiki 页面只链接了一个仓库：[tspi_-RKNN_MobileNetV3](https://github.com/MrHarsh10/tspi_-RKNN_MobileNetV3)（README 为中文）。它在 PC 上用 PyTorch 训练 MobileNetV3 图像分类模型，用 RKNN-Toolkit2 把模型转换为 RKNN（`pt2rknn.py`），再在板上用 RKNN-Toolkit-Lite2 运行（`test.py`）。README 建议板上使用原厂 Debian 10 镜像，并称 Ubuntu 镜像有 bug；还称整型量化精度损失严重，所以 `pt2rknn.py` 不做量化。
