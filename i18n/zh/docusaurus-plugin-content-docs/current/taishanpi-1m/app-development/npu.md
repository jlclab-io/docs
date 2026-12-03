---
title: 使用 NPU
sidebar_label: NPU
description: 用 Rockchip 的 RKNN 运行时在 JLCLab TaishanPi 1M 的 RK3566 NPU 上运行模型。
---

# 使用 NPU {#using-the-npu}

**适用于：** 使用 vendor 内核的 Armbian

## Armbian（vendor 内核） {#armbian-vendor-kernel}

RK3566 的 NPU 只能在 **vendor** 内核上通过 Rockchip 的 RKNPU 驱动使用。主线内核（current、edge）
不支持 NPU，所以 TaishanPi 3M 上用的主线 NPU 运行时 charsiu 在这里不适用。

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

**适用于：** LCKFB Debian 10 镜像；未在 Armbian 上测试 · **来源：** [LCKFB wiki：RKNN_MobileNetV3使用](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rknn-mobilenet-v3-use.html)

由 罗翊铭 贡献到 LCKFB wiki。

wiki 页面只链接了一个仓库：[tspi_-RKNN_MobileNetV3](https://github.com/MrHarsh10/tspi_-RKNN_MobileNetV3)（README 为中文）。它在 PC 上用 PyTorch 训练 MobileNetV3 图像分类模型，用 RKNN-Toolkit2 把模型转换为 RKNN（`pt2rknn.py`），再在板上用 RKNN-Toolkit-Lite2 运行（`test.py`）。README 建议板上使用 LCKFB 的 Debian 10 镜像，并称 Ubuntu 镜像有 bug；还称整型量化精度损失严重，所以 `pt2rknn.py` 不做量化。
