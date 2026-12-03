---
title: 使用 USB 摄像头进行 OpenCV 开发
sidebar_label: 概览
description: 在 TaishanPi 3M 上用 Python 和 OpenCV 进行 USB 摄像头开发，从环境搭建到 MPP 硬件编码。
---

# 使用 USB 摄像头进行 OpenCV 开发 {#opencv-with-a-usb-camera}

**适用于：** LCKFB Ubuntu 24 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：OpenCV 开发指南](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/)

本系列在 JLCLab TaishanPi 3M 上使用 **Python + OpenCV** 进行 USB 摄像头开发，从环境搭建到硬件加速逐步展开。建议按顺序阅读，每章都有完整可运行的代码。

## 适用系统 {#systems}

| 系统 | 桌面环境 | wiki 中的状态 |
|---|---|---|
| Ubuntu 24 Xubuntu | XFCE | 已验证 |
| Ubuntu 24 GNOME | GNOME | 适用 |

## 开发环境 {#environment}

| 项目 | 版本或信息 |
|---|---|
| Python | 3.12.3 |
| OpenCV | 4.13.0（计算机视觉库） |
| NumPy | 2.4.6（数值计算库，OpenCV 核心依赖） |
| 摄像头接口 | USB HOST（UVC 协议） |
| 硬件加速 | MPP（VPU 硬件编解码） |

## 实测性能 {#measured-performance}

:::note 测试环境
TaishanPi 3M，Ubuntu 24 Xubuntu，USB 摄像头（`/dev/video73`）。
:::

### 基础性能 {#basic-performance}

| 功能 | 分辨率 | 帧率 | 备注 |
|---|---|---|---|
| 摄像头预览（仅显示） | 640×480 | 24.9 fps | 推荐配置 |
| 摄像头预览（仅显示） | 1280×720 | 23.4 fps | 全屏实时显示 |
| 视频录制（不显示） | 1280×720 | 24.7 fps | 只录制，没有显示开销 |
| 视频录制 + 实时显示 | 1280×720 | 14.3 fps | 纯 OpenCV 方案，帧率减半 |
| 人脸检测（优化版） | 640×480 | 19.3 fps | Haar 级联分类器 |
| 图像处理四合一 | 640×480 | 26.2 fps | 同时显示 4 种算法 |

### 硬件加速效果 {#hardware-acceleration}

| 方案 | 文件大小（10 秒） | 帧率 | 说明 |
|---|---|---|---|
| OpenCV 软件编码 | 12.8 MB | 14.3 fps（边录边看） | CPU 承担全部工作，卡顿 |
| GStreamer + MPP 硬件编码 | **3.5 MB** | **25.0 fps**（边录边看） | 编码交给硬件 |

## 章节目录 {#chapters}

| 序号 | 文档 | 内容 |
|---|---|---|
| 1 | [环境搭建](./environment-setup.md) | Python 虚拟环境，安装与验证 OpenCV |
| 2 | [USB 摄像头识别与验证](./usb-camera-verification.md) | 设备识别、V4L2 工具、GStreamer 快速预览 |
| 3 | [基础图像采集](./base-video-capture.md) | 用 VideoCapture 打开摄像头、实时显示、保存图片 |
| 4 | [视频录制与回放](./recording-playback.md) | 用 VideoWriter 录制、编码格式选择、回放 |
| 5 | [图像处理入门](./base-image-processing.md) | 灰度、模糊、边缘检测、颜色空间 |
| 6 | [人脸检测](./application-facial-recognition.md) | Haar 级联分类器、实时人脸框选、性能调优 |
| 7 | [进阶技巧与问题排查](./advance-and-faq.md) | 多摄像头、分辨率设置、常见报错 |
| 8 | [硬件加速进阶](./advance-hardware-acceleration.md) | MPP 硬件编码、GStreamer 管线、实时处理 |

## 新手必读 {#read-this-first}

:::warning 最常见的三个问题
1. **通过 ADB/SSH 运行脚本没有画面：** 必须加 `DISPLAY=:0`，否则窗口无法显示。
2. **摄像头设备号不是 0：** RK3576 有 70 多个视频节点，USB 摄像头的编号通常较大（例如 73）。
3. **每次都要激活虚拟环境：** `source ~/opencv-env/bin/activate`，否则 `import cv2` 会报错。
:::
