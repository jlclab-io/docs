---
title: Basic video capture with OpenCV
sidebar_label: Basic video capture
description: Open a USB camera with OpenCV on the TaishanPi 3M, show it full screen with an FPS overlay and save screenshots.
---

# Basic video capture with OpenCV {#basic-video-capture-with-opencv}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Basic image capture](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/base-video-capture.html)

This page opens a USB camera with Python and OpenCV on the JLCLab TaishanPi 3M, shows the live picture full screen with an FPS overlay and saves screenshots on a key press.

## Before you start {#before-you-start}

Complete [Environment setup](./environment-setup.md) and [USB camera detection](./usb-camera-verification.md) first.

```bash
source ~/opencv-env/bin/activate
```

:::warning
Replace `DEVICE_INDEX = 73` in the code on this page with the real device number.
:::

## Open the camera {#open-the-camera}

OpenCV controls the camera with `cv2.VideoCapture`, which takes the device index (the X in `/dev/videoX`):

```python
import cv2

DEVICE_INDEX = 73

cap = cv2.VideoCapture(DEVICE_INDEX)
if not cap.isOpened():
    print("Error: Cannot open camera")
    exit()

print("Camera opened successfully")
cap.release()
```

## Set camera parameters {#set-camera-parameters}

```python
import cv2

DEVICE_INDEX = 73

cap = cv2.VideoCapture(DEVICE_INDEX)

# Use MJPG (low bandwidth, high frame rate)
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
# Set the resolution
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
# Set the frame rate
cap.set(cv2.CAP_PROP_FPS, 25)

# Check the actual values (they may differ from the requested ones, depending on the hardware)
print(f"Resolution: {int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))}x{int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))}")
print(f"FPS: {cap.get(cv2.CAP_PROP_FPS)}")

cap.release()
```

## Core API notes {#core-api-notes}

:::tip Return values of cap.read()
`ret, frame = cap.read()` returns two values:
- **`ret`** (bool): whether the read succeeded. **Always check it.**
- **`frame`** (numpy.ndarray): the image data, shape `(height, width, 3)`, channel order **BGR**.
:::

:::tip waitKey
`cv2.waitKey(1) & 0xFF` is the usual idiom:
- `waitKey(1)`: waits 1 ms so that OpenCV can refresh the window. 0 waits forever.
- `& 0xFF`: keeps the low 8 bits so that the key comparison is correct on 64-bit systems.
:::

## Live full-screen display {#live-full-screen-display}

Show the camera picture full screen with an FPS overlay:

```python
import cv2
import time
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73

def main():
    cap = cv2.VideoCapture(DEVICE_INDEX)
    if not cap.isOpened():
        print("Error: Cannot open camera")
        return

    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
    cap.set(cv2.CAP_PROP_FPS, 25)

    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"Camera: {w}x{h} | Press 'q' to quit")

    # Full-screen window
    win = "USB Camera"
    cv2.namedWindow(win, cv2.WINDOW_NORMAL)
    cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

    frame_count = 0
    start_time = time.time()

    while True:
        ret, frame = cap.read()
        if not ret:
            print("Frame read failed")
            break

        frame_count += 1
        elapsed = time.time() - start_time
        fps = frame_count / elapsed if elapsed > 0 else 0

        # FPS overlay
        cv2.putText(frame, f"FPS: {fps:.1f}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        cv2.putText(frame, f"{w}x{h}", (w - 160, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 255), 2)

        cv2.imshow(win, frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()
    print(f"Total: {frame_count} frames, Avg FPS: {fps:.1f}")

if __name__ == "__main__":
    main()
```

Save it as `~/opencv-test/camera_preview.py` and run it:

```bash
# In a terminal on the desktop
python3 ~/opencv-test/camera_preview.py

# Remotely over ADB or SSH
DISPLAY=:0 ~/opencv-env/bin/python3 ~/opencv-test/camera_preview.py
```

## Screenshot on a key press {#screenshot-on-a-key-press}

The live preview with `s` to save a screenshot:

```python
import cv2
import time
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73

def main():
    cap = cv2.VideoCapture(DEVICE_INDEX)
    if not cap.isOpened():
        print("Error: Cannot open camera")
        return

    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)

    win = "Camera - Press 's' to save, 'q' to quit"
    cv2.namedWindow(win, cv2.WINDOW_NORMAL)
    cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

    print("Press 's' to save screenshot, 'q' to quit")

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        cv2.imshow(win, frame)

        key = cv2.waitKey(1) & 0xFF
        if key == ord('q'):
            break
        elif key == ord('s'):
            filename = f"capture_{int(time.time())}.jpg"
            cv2.imwrite(filename, frame)
            print(f"Saved: {filename}")

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
```

:::tip Where screenshots are saved
Files are saved in the current directory of the script. `.jpg` (lossy), `.png` (lossless) and `.bmp` (uncompressed) are supported.
:::

## API quick reference {#api-quick-reference}

| Function | Purpose | Example |
|---|---|---|
| `cv2.VideoCapture(index)` | Open the camera | `cap = cv2.VideoCapture(73)` |
| `cap.isOpened()` | Check that it opened | `if not cap.isOpened(): ...` |
| `cap.set(prop, value)` | Set a parameter | `cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)` |
| `cap.get(prop)` | Read a parameter | `w = cap.get(cv2.CAP_PROP_FRAME_WIDTH)` |
| `cap.read()` | Read one frame | `ret, frame = cap.read()` |
| `cap.release()` | Release the camera | `cap.release()` |
| `cv2.imshow(name, img)` | Show an image | `cv2.imshow("Camera", frame)` |
| `cv2.waitKey(ms)` | Wait for a key | `key = cv2.waitKey(1) & 0xFF` |
| `cv2.imwrite(path, img)` | Save an image | `cv2.imwrite("photo.jpg", frame)` |
| `cv2.destroyAllWindows()` | Close all windows | `cv2.destroyAllWindows()` |

## Troubleshooting {#troubleshooting}

### "cannot open display" {#cannot-open-display}

Over ADB or SSH, DISPLAY must be set. Add this at the top of the script:

```python
import os
os.environ.setdefault('DISPLAY', ':0')
```

### Large picture delay {#large-picture-delay}

1. Make sure MJPG is used, not YUYV.
2. Lower the resolution to 640×480.
3. Remove processing that is not needed.

### "Cannot open camera" {#cannot-open-camera}

The device number is wrong. Run `v4l2-ctl --list-devices | grep -A1 usb` to find the real device number.
