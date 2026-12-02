---
title: OpenCV with a USB camera
sidebar_label: Overview
description: Python and OpenCV development with a USB camera on the TaishanPi 3M, from environment setup to MPP hardware encoding.
---

# OpenCV with a USB camera {#opencv-with-a-usb-camera}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: OpenCV development guide](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/)

This series uses **Python and OpenCV** with a USB camera on the JLCLab TaishanPi 3M. It starts with the environment setup and ends with hardware-accelerated encoding. Read the chapters in order; each one has complete, runnable code.

## Systems {#systems}

| System | Desktop | Status in the wiki |
|---|---|---|
| Ubuntu 24 Xubuntu | XFCE | Verified |
| Ubuntu 24 GNOME | GNOME | Applicable |

## Environment {#environment}

| Item | Version or detail |
|---|---|
| Python | 3.12.3 |
| OpenCV | 4.13.0 (computer vision library) |
| NumPy | 2.4.6 (numerical library, core OpenCV dependency) |
| Camera interface | USB host (UVC) |
| Hardware acceleration | MPP (VPU hardware encode and decode) |

## Measured performance {#measured-performance}

:::note Test setup
TaishanPi 3M, Ubuntu 24 Xubuntu, USB camera at `/dev/video73`.
:::

### Basic performance {#basic-performance}

| Function | Resolution | Frame rate | Note |
|---|---|---|---|
| Camera preview (display only) | 640×480 | 24.9 fps | Recommended setting |
| Camera preview (display only) | 1280×720 | 23.4 fps | Full-screen live display |
| Recording (no display) | 1280×720 | 24.7 fps | Recording only, no display cost |
| Recording with live display | 1280×720 | 14.3 fps | OpenCV only, frame rate halves |
| Face detection (optimized) | 640×480 | 19.3 fps | Haar cascade classifier |
| Image processing, 4 in 1 | 640×480 | 26.2 fps | 4 algorithms shown at once |

### Hardware acceleration {#hardware-acceleration}

| Method | File size (10 s) | Frame rate | Note |
|---|---|---|---|
| OpenCV software encoding | 12.8 MB | 14.3 fps (record and display) | CPU does everything, stutters |
| GStreamer with MPP hardware encoding | **3.5 MB** | **25.0 fps** (record and display) | Hardware takes the encoding |

## Chapters {#chapters}

| No. | Page | Content |
|---|---|---|
| 1 | [Environment setup](./environment-setup.md) | Python virtual environment, installing and checking OpenCV |
| 2 | [USB camera detection](./usb-camera-verification.md) | Finding the device, V4L2 tools, quick GStreamer preview |
| 3 | [Basic video capture](./base-video-capture.md) | Opening the camera with VideoCapture, live display, saving pictures |
| 4 | [Recording and playback](./recording-playback.md) | Recording with VideoWriter, choosing a codec, playback |
| 5 | [Basic image processing](./base-image-processing.md) | Grayscale, blur, edge detection, color spaces |
| 6 | [Face detection](./application-facial-recognition.md) | Haar cascade classifier, live face boxes, tuning |
| 7 | [Advanced tips and FAQ](./advance-and-faq.md) | Several cameras, resolution settings, common errors |
| 8 | [Hardware acceleration](./advance-hardware-acceleration.md) | MPP hardware encoding, GStreamer pipelines, real-time processing |

## Read this first {#read-this-first}

:::warning The three most common problems
1. **No window when a script runs over ADB or SSH:** add `DISPLAY=:0`, otherwise the window cannot open.
2. **The camera is not device 0:** the RK3576 has more than 70 video nodes, so the USB camera number is usually large (for example 73).
3. **Activate the virtual environment every time:** `source ~/opencv-env/bin/activate`, otherwise `import cv2` fails.
:::
