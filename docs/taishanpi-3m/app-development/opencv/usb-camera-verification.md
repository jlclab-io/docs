---
title: USB camera detection and check
sidebar_label: USB camera detection
description: Check that the TaishanPi 3M detects a USB camera, find its video node and preview it with GStreamer.
---

# USB camera detection and check {#usb-camera-detection-and-check}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: USB camera detection and verification](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/usb-camera-verification.html)

This page checks that the JLCLab TaishanPi 3M has detected the USB camera, finds the right device node and previews the camera from the command line.

## Plug in the camera {#plug-in-the-camera}

Plug the USB camera into any **USB host** port of the board.

:::tip
The TaishanPi 3M has 3 USB 2.0 ports and 1 USB 3.0 port (blue). A USB camera is usually a USB 2.0 device and also works in the 3.0 port. See [USB host](../../getting-started/interfaces/usb-host.md).
:::

## Check the detection {#check-the-detection}

After plugging in the camera, read the kernel log:

```bash
dmesg | grep -i "usb\|uvc" | tail -20
```

Example output when the camera is detected:

```text
[  xxx] usb 1-1: new high-speed USB device number X using xhci-hcd
[  xxx] usb 1-1: New USB device found, idVendor=xxxx, idProduct=xxxx
[  xxx] usb 1-1: Product: Integrated Camera
[  xxx] uvcvideo: Found UVC 1.00 device Integrated Camera
```

:::warning
If there is no `uvcvideo` line at all, the camera was not detected. Check the connection or try another USB port.
:::

## Find the camera device number {#find-the-camera-device-number}

:::danger Important
The RK3576 has several built-in video units (ISP, VPSS and others) that create **more than 70** `/dev/video*` nodes. The USB camera usually has a large number (for example 73).
:::

### One command (recommended) {#one-command}

```bash
v4l2-ctl --list-devices | grep -A1 usb | grep /dev/video | head -1
```

If the output is `/dev/video73`, the device number is **73**.

### Full v4l2-ctl list {#full-v4l2-ctl-list}

Install the tools first if they are missing:

```bash
sudo apt install -y v4l-utils
```

List all video devices:

```bash
v4l2-ctl --list-devices
```

Example output:

```text
rkisp_mainpath (platform:rkisp-vir0):
        /dev/video33
        /dev/video34
        ...

Integrated Camera: Integrated C (usb-xhci-hcd.0.auto-1.1):
        /dev/video73
        /dev/video74
        /dev/media9
```

| Marker | Meaning |
|---|---|
| `(platform:rkisp-xxx)` | RK3576 built-in ISP node, **not a camera** |
| `(usb-xhci-hcd.x.auto-x.x)` | **USB camera** |
| First `/dev/videoX` | Video capture node (use this one) |
| Second `/dev/videoX` | Metadata node (ignore) |

## Formats supported by the camera {#formats-supported-by-the-camera}

```bash
v4l2-ctl -d /dev/video73 --list-formats-ext
```

Example output:

```text
[0]: 'MJPG' (Motion-JPEG, compressed)
        Size: Discrete 1280x720
                Interval: Discrete 0.040s (25.000 fps)
        Size: Discrete 640x480
                Interval: Discrete 0.033s (30.000 fps)
[1]: 'YUYV' (YUYV 4:2:2)
        Size: Discrete 640x480
                Interval: Discrete 0.033s (30.000 fps)
```

:::tip Which format to use
- **MJPG:** compressed, low bandwidth, high frame rate. **Recommended.**
- **YUYV:** raw, high bandwidth. On USB 2.0 the frame rate at high resolutions is very low.
:::

## Quick GStreamer preview {#quick-gstreamer-preview}

One command shows the camera picture on the screen, no code needed:

```bash
DISPLAY=:0 gst-launch-1.0 \
    v4l2src device=/dev/video73 \
    ! image/jpeg,width=1280,height=720,framerate=25/1 \
    ! jpegdec ! videoconvert \
    ! autovideosink sync=false
```

A window with the live picture opens. Press `Ctrl+C` to quit.

:::warning When running over ADB or SSH
Put `DISPLAY=:0` in front of the command, otherwise it fails with `cannot open display`.
:::

## Detection script {#detection-script}

Create a script that finds the USB camera. Later chapters use it:

```bash
mkdir -p ~/opencv-test
cat > ~/opencv-test/find_camera.py << 'EOF'
#!/usr/bin/env python3
"""Find the USB camera device number"""
import subprocess

def find_usb_camera():
    try:
        result = subprocess.run(['v4l2-ctl', '--list-devices'],
                                capture_output=True, text=True, timeout=5)
        lines = result.stdout.split('\n')
        for i, line in enumerate(lines):
            if 'usb' in line.lower():
                for j in range(i + 1, len(lines)):
                    dl = lines[j].strip()
                    if dl.startswith('/dev/video'):
                        return dl
                    if dl == '':
                        break
    except Exception:
        pass
    return None

if __name__ == "__main__":
    device = find_usb_camera()
    if device:
        index = int(device.replace('/dev/video', ''))
        print(f"USB Camera: {device} (index={index})")
    else:
        print("No USB camera found. Check connection.")
EOF
chmod +x ~/opencv-test/find_camera.py
```

Run it:

```bash
~/opencv-env/bin/python3 ~/opencv-test/find_camera.py
```

## Result {#result}

At the end of this page:

1. The GStreamer command shows the camera picture.
2. The device number is known (for example 73).

:::tip
In all later chapters, replace `DEVICE_INDEX = 73` with the real device number.
:::
