---
title: OpenCV advanced tips and troubleshooting
sidebar_label: Advanced tips and FAQ
description: Several USB cameras, resolution switching, a script template and fixes for common OpenCV errors on the TaishanPi 3M.
---

# OpenCV advanced tips and troubleshooting {#opencv-advanced-tips-and-troubleshooting}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Advanced tips and troubleshooting](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/advance-and-faq.html)

This page covers several cameras, resolution switching and the common errors when using OpenCV on the JLCLab TaishanPi 3M.

## Several cameras {#several-cameras}

With more than one USB camera connected, open them at the same time:

```python
import cv2
import os

os.environ.setdefault('DISPLAY', ':0')

# Assume the two cameras are /dev/video73 and /dev/video75
cap1 = cv2.VideoCapture(73)
cap2 = cv2.VideoCapture(75)

while True:
    ret1, frame1 = cap1.read()
    ret2, frame2 = cap2.read()

    if ret1:
        cv2.imshow("Camera 1", frame1)
    if ret2:
        cv2.imshow("Camera 2", frame2)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap1.release()
cap2.release()
cv2.destroyAllWindows()
```

:::warning
One camera cannot be opened by two processes at the same time. The error `VIDIOC_STREAMON: Device or resource busy` means another program is using the camera.
:::

## Switching the resolution {#switching-the-resolution}

```python
import cv2

DEVICE_INDEX = 73

cap = cv2.VideoCapture(DEVICE_INDEX)
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))

# Common resolutions
resolutions = {
    '480p': (640, 480),
    '720p': (1280, 720),
    '1080p': (1920, 1080),
}

def set_resolution(cap, name):
    w, h = resolutions[name]
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, w)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, h)
    actual_w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    actual_h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"Set {name}: requested {w}x{h}, actual {actual_w}x{actual_h}")

set_resolution(cap, '720p')
cap.release()
```

:::tip
A value set with `cap.set()` does not always take effect; it depends on what the camera supports. Always check the actual value with `cap.get()` afterwards.
:::

## Script template {#script-template}

A suggested start for scripts. It sets DISPLAY and finds the device number:

```python
#!/usr/bin/env python3
import cv2
import os
import subprocess

# Set DISPLAY automatically (ADB/SSH case)
os.environ.setdefault('DISPLAY', ':0')

def find_usb_camera():
    """Find the USB camera device number"""
    try:
        result = subprocess.run(['v4l2-ctl', '--list-devices'],
                                capture_output=True, text=True, timeout=5)
        lines = result.stdout.split('\n')
        for i, line in enumerate(lines):
            if 'usb' in line.lower():
                for j in range(i + 1, len(lines)):
                    dl = lines[j].strip()
                    if dl.startswith('/dev/video'):
                        return int(dl.replace('/dev/video', ''))
                    if dl == '':
                        break
    except Exception:
        pass
    return None

# Get the device number
DEVICE = find_usb_camera()
if DEVICE is None:
    print("No USB camera found!")
    exit(1)

print(f"Using camera: /dev/video{DEVICE}")

# --- your code starts here ---
cap = cv2.VideoCapture(DEVICE)
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
# ...
```

## Troubleshooting {#troubleshooting}

### cv2.error: Cannot connect to X server {#cannot-connect-to-x-server}

**Cause:** the DISPLAY environment variable is not set.

**Fix:** add this at the top of the script:

```python
import os
os.environ.setdefault('DISPLAY', ':0')
```

or prefix the command:

```bash
DISPLAY=:0 ~/opencv-env/bin/python3 your_script.py
```

### VIDIOC_STREAMON: Device or resource busy {#device-or-resource-busy}

**Cause:** another program is using the camera.

**Fix:**

```bash
# Show which process uses the camera
fuser /dev/video73
# Kill that process
fuser -k /dev/video73
```

### Low frame rate (5 to 10 fps only) {#low-frame-rate}

**Possible causes:**

1. YUYV is used instead of MJPG.
2. The resolution is set too high.
3. The processing is too heavy.

**Fix:**

```python
# Make sure MJPG is used
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
# Lower the resolution
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
```

### imshow window not responding or frozen {#imshow-window-frozen}

**Cause:** the loop does not call `cv2.waitKey()`.

`waitKey()` does not only read keys, it also handles the window events. Without it the window freezes.

### ModuleNotFoundError: No module named 'cv2' {#no-module-named-cv2}

**Cause:** the virtual environment is not active.

**Fix:**

```bash
source ~/opencv-env/bin/activate
# or use the Python of the virtual environment directly
~/opencv-env/bin/python3 your_script.py
```

### Device number changed after replugging the camera {#device-number-changed}

The USB camera device number is not fixed and can change after the camera is unplugged and plugged in again. Find the current number with:

```bash
v4l2-ctl --list-devices | grep -A1 usb | grep /dev/video | head -1
```

or use the `find_usb_camera()` function above in the code.
