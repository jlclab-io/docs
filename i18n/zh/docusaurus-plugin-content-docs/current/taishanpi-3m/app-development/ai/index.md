---
title: TaishanPi 3M 上的 AI 模型
sidebar_label: 概览
description: LCKFB 的教程：在 TaishanPi 3M 的 RK3576 NPU 上运行 Qwen3-VL 语言模型以及 YOLOv8、YOLO11 视觉模型。
---

# TaishanPi 3M 上的 AI 模型 {#ai-models}

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**LCKFB wiki 的 AI 教程，各页面分别注明。

这些教程使用 Rockchip 的 RKNN 和 RKLLM 工具链，在 JLCLab TaishanPi 3M 的 RK3576 NPU 上运行模型。模型在运行 Ubuntu 22.04 的 x86 PC 上转换，demo 也在 PC 上交叉编译，再通过 ADB 传到开发板。各内核下 NPU 的驱动方式、社区运行时 charsiu 以及 Rockchip 运行时的总体介绍，见[使用 NPU](../npu.md)。

## 语言与视觉语言模型 {#language-models}

| 页面 | 内容 |
|---|---|
| [RKLLM 快速上手](rkllm-quick-start.md) | 运行 Rockchip 模型库中预转换好的 Qwen3-VL-2B 模型，无需转换 |
| [Qwen3-VL 2B 与 4B 部署](qwen3-vl.md) | 用 RKNN-Toolkit2 和 RKLLM-Toolkit 转换 Qwen3-VL-2B 或 Qwen3-VL-4B，编译 demo 并运行 |

## YOLO 视觉模型 {#yolo-models}

每个页面把 Ultralytics 模型转换为 RKNN，并运行 Rockchip [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo) 中对应的 C++ 演示程序。

| 任务 | YOLOv8 | YOLO11 |
|---|---|---|
| 目标检测 | [YOLOv8 检测](yolov8-detection.md) | [YOLO11 检测](yolo11-detection.md) |
| 实例分割 | [YOLOv8 分割](yolov8-segmentation.md) | [YOLO11 分割](yolo11-segmentation.md) |
| 姿态估计 | [YOLOv8 姿态](yolov8-pose.md) | [YOLO11 姿态](yolo11-pose.md) |
| 旋转框检测（OBB） | [YOLOv8 OBB](yolov8-obb.md) | |
