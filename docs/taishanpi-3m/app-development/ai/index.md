---
title: AI models on the TaishanPi 3M
sidebar_label: Overview
description: The vendor's guides for running Qwen3-VL language models and YOLOv8 and YOLO11 vision models on the RK3576 NPU of the TaishanPi 3M.
---

# AI models on the TaishanPi 3M {#ai-models}

**Applies to:** vendor Debian 12 image, not tested on Armbian · **Source:** the LCKFB wiki AI guides, each linked from its page below.

These guides run models on the RK3576 NPU of the JLCLab TaishanPi 3M with Rockchip's RKNN and RKLLM stack. Models are converted on an x86 PC running Ubuntu 22.04, the demo is cross-compiled there, and both are copied to the board over ADB. For how the NPU is driven on each kernel, the community runtime charsiu, and the Rockchip runtimes in general, see [Using the NPU](../npu.md).

## Language and vision language models {#language-models}

| Page | What it does |
|---|---|
| [RKLLM quick start](rkllm-quick-start.md) | Runs a pre-converted Qwen3-VL-2B model from Rockchip's model zoo; no conversion |
| [Qwen3-VL 2B and 4B deployment](qwen3-vl.md) | Converts Qwen3-VL-2B or Qwen3-VL-4B with RKNN-Toolkit2 and RKLLM-Toolkit, builds the demo and runs it |

## YOLO vision models {#yolo-models}

Each page converts an Ultralytics model to RKNN and runs the matching C++ demo from Rockchip's [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo).

| Task | YOLOv8 | YOLO11 |
|---|---|---|
| Object detection | [YOLOv8 detection](yolov8-detection.md) | [YOLO11 detection](yolo11-detection.md) |
| Instance segmentation | [YOLOv8 segmentation](yolov8-segmentation.md) | [YOLO11 segmentation](yolo11-segmentation.md) |
| Pose estimation | [YOLOv8 pose](yolov8-pose.md) | [YOLO11 pose](yolo11-pose.md) |
| Oriented bounding boxes | [YOLOv8 OBB](yolov8-obb.md) | |
