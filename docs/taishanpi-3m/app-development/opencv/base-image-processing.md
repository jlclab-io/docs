---
title: Basic image processing with OpenCV
sidebar_label: Basic image processing
description: Apply grayscale, Gaussian blur, Canny edge detection and HSV conversion to the live USB camera picture on the TaishanPi 3M.
---

# Basic image processing with OpenCV {#basic-image-processing-with-opencv}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Introduction to image processing](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/base-image-processing.html)

This page applies basic image processing to the live camera picture on the JLCLab TaishanPi 3M: grayscale conversion, Gaussian blur, edge detection and color space conversion, with several results on the screen at once.

## Before you start {#before-you-start}

```bash
source ~/opencv-env/bin/activate
```

## Grayscale {#grayscale}

Convert the color picture to grayscale, the first step of many algorithms:

```python
gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
```

## Gaussian blur {#gaussian-blur}

Smooths the picture and removes noise:

```python
blur = cv2.GaussianBlur(frame, (15, 15), 0)
```

`(15, 15)` is the kernel size. Larger values blur more; the values must be odd.

## Canny edge detection {#canny-edge-detection}

Finds the edges in the picture:

```python
gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 50, 150)
```

`50` and `150` are the low and high thresholds that set the edge sensitivity.

## HSV color space {#hsv-color-space}

Convert BGR to HSV, which makes color detection easier:

```python
hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
```

## Four views at once {#four-views-at-once}

Show four results in one window:

```python
import cv2
import numpy as np
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73

def main():
    cap = cv2.VideoCapture(DEVICE_INDEX)
    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    if not cap.isOpened():
        print("Error: Cannot open camera")
        return

    win = "Image Processing"
    cv2.namedWindow(win, cv2.WINDOW_NORMAL)
    cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

    print("Press 'q' to quit")

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        h, w = frame.shape[:2]

        # Four kinds of processing
        original = frame.copy()
        blur = cv2.GaussianBlur(frame, (15, 15), 0)
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 50, 150)

        # Back to BGR so the images can be joined
        gray_bgr = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
        edges_bgr = cv2.cvtColor(edges, cv2.COLOR_GRAY2BGR)

        # Labels
        cv2.putText(original, "Original", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        cv2.putText(blur, "Gaussian Blur", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        cv2.putText(gray_bgr, "Grayscale", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        cv2.putText(edges_bgr, "Canny Edges", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)

        # 2x2 grid
        top = np.hstack([original, blur])
        bottom = np.hstack([gray_bgr, edges_bgr])
        combined = np.vstack([top, bottom])

        cv2.imshow(win, combined)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
```

Run it:

```bash
DISPLAY=:0 ~/opencv-env/bin/python3 image_processing.py
```

:::tip Measured performance
Four views at 640×480: **26.2 fps**, no stutter.
:::

## Common image processing functions {#common-image-processing-functions}

| Function | Purpose | Example |
|---|---|---|
| `cv2.cvtColor()` | Color space conversion | `cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)` |
| `cv2.GaussianBlur()` | Gaussian blur | `cv2.GaussianBlur(frame, (5,5), 0)` |
| `cv2.Canny()` | Edge detection | `cv2.Canny(gray, 50, 150)` |
| `cv2.threshold()` | Thresholding | `cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)` |
| `cv2.resize()` | Scaling | `cv2.resize(frame, (320, 240))` |
| `cv2.flip()` | Flipping | `cv2.flip(frame, 1)` flips horizontally |
| `cv2.rectangle()` | Draw a rectangle | `cv2.rectangle(frame, (x,y), (x+w,y+h), (0,255,0), 2)` |
| `np.hstack()` | Join horizontally | `np.hstack([img1, img2])` |
| `np.vstack()` | Join vertically | `np.vstack([top, bottom])` |
