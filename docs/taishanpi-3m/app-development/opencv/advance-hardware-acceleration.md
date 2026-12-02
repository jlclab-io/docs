---
title: Hardware-accelerated video encoding with MPP
sidebar_label: Hardware acceleration
description: Record USB camera video on the TaishanPi 3M with GStreamer and the MPP hardware H.264 encoder, so that the CPU stays free for OpenCV processing.
---

# Hardware-accelerated video encoding with MPP {#hardware-accelerated-video-encoding-with-mpp}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Hardware acceleration](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/advance-hardware-acceleration.html)

On the JLCLab TaishanPi 3M, video encoding can run on the RK3576 VPU instead of the CPU. The CPU then stays free for algorithms such as face detection, edge detection and object tracking, and real-time processing does not stutter.

## Why hardware acceleration {#why-hardware-acceleration}

By default OpenCV does everything on the CPU: decoding, processing, encoding and rendering. When several things run at once (for example face detection while recording), the CPU cannot keep up.

Hardware acceleration moves work to dedicated hardware so that the CPU can concentrate on the real-time algorithms.

| Use case | Without hardware acceleration | With hardware acceleration |
|---|---|---|
| Face detection with recording | CPU detects and encodes, frame rate drops sharply | VPU encodes, CPU only detects |
| Record and display | 14.3 fps, visible stutter | **25 fps**, full frame rate |
| Several video streams | CPU overloaded, many dropped frames | Hardware shares the work |

### Measured data {#measured-data}

| Metric | CPU only (OpenCV) | Hardware (MPP) | Change |
|---|---|---|---|
| Frame rate while recording and displaying | 14.3 fps | **25.0 fps** | +75% |
| File size per 10 s | 12.8 MB | **3.5 MB** | 70% smaller |
| CPU headroom for algorithms | Almost none | **Ample** | |

:::tip Summary
With hardware acceleration the CPU does not encode, so real-time processing keeps its frame rate and the files are smaller.
:::

## Check the MPP plugin {#check-the-mpp-plugin}

Make sure the MPP plugin is available (the factory image of the TaishanPi 3M has it preinstalled):

```bash
gst-inspect-1.0 mpph264enc 2>&1 | head -1
```

`Factory Details:` means it is available. If the output is `No such element`:

```bash
sudo apt install -y gstreamer1.0-rockchip
```

## Three use cases {#three-use-cases}

:::warning Replace the device number
Replace `/dev/video73` in the commands below with the real device. Find it with:

```bash
v4l2-ctl --list-devices | grep -A1 usb | grep /dev/video | head -1
```
:::

### Record only, no display {#record-only}

Record compact video in the background, with the CPU free for other work:

```bash
gst-launch-1.0 -q \
    v4l2src device=/dev/video73 num-buffers=250 \
    ! image/jpeg,width=1280,height=720,framerate=25/1 \
    ! jpegdec ! videoconvert \
    ! videorate ! video/x-raw,framerate=25/1 \
    ! mpph264enc ! h264parse ! mp4mux \
    ! filesink location=record.mp4
```

| Parameter | Meaning |
|---|---|
| `num-buffers=250` | Records 10 seconds (25 fps × 10 s) |
| Change to 750 | Records 30 seconds |
| Remove the parameter | Records until `Ctrl+C` |

### Record and display (recommended) {#record-and-display}

Show the live picture on the screen and record an H.264 file at the same time, **without dropping frames**:

```bash
DISPLAY=:0 gst-launch-1.0 \
    v4l2src device=/dev/video73 num-buffers=250 \
    ! image/jpeg,width=1280,height=720,framerate=25/1 \
    ! jpegdec ! videoconvert \
    ! tee name=t \
    t. ! queue ! videorate ! video/x-raw,framerate=25/1 \
       ! mpph264enc ! h264parse ! mp4mux \
       ! filesink location=record.mp4 \
    t. ! queue ! autovideosink sync=false
```

Result: **25 fps display and 3.5 MB per 10 s of recording**.

:::warning
Over ADB or SSH, add `DISPLAY=:0`, otherwise no picture is shown.
:::

### Continuous recording {#continuous-recording}

```bash
gst-launch-1.0 -q \
    v4l2src device=/dev/video73 \
    ! image/jpeg,width=1280,height=720,framerate=25/1 \
    ! jpegdec ! videoconvert \
    ! videorate ! video/x-raw,framerate=25/1 \
    ! mpph264enc ! h264parse ! mp4mux \
    ! filesink location=long_record.mp4
```

Press `Ctrl+C` to stop recording.

## Python wrapper {#python-wrapper}

```python
import subprocess
import time
import os

def hw_record(device="/dev/video73", duration=10, output="hw_record.mp4"):
    """Record H.264 video with the MPP hardware encoder"""
    num_buffers = duration * 25

    cmd = [
        'gst-launch-1.0', '-q',
        'v4l2src', f'device={device}', f'num-buffers={num_buffers}',
        '!', 'image/jpeg,width=1280,height=720,framerate=25/1',
        '!', 'jpegdec', '!', 'videoconvert',
        '!', 'videorate', '!', 'video/x-raw,framerate=25/1',
        '!', 'mpph264enc', '!', 'h264parse', '!', 'mp4mux',
        '!', 'filesink', f'location={output}'
    ]

    print(f"Recording {duration}s...")
    start = time.time()
    subprocess.run(cmd, capture_output=True, text=True, timeout=duration + 15)
    elapsed = time.time() - start

    if os.path.exists(output):
        size_mb = os.path.getsize(output) / (1024 * 1024)
        print(f"Done: {elapsed:.1f}s / {size_mb:.1f}MB")
    else:
        print("Recording failed")

if __name__ == "__main__":
    hw_record(duration=10)
```

Run it:

```bash
~/opencv-env/bin/python3 hw_record.py
```

## Measured comparison {#measured-comparison}

Test conditions: 1280×720, MJPG 25 fps, 10 s recording, stable value over several runs.

### Frame rate while recording and displaying {#frame-rate-comparison}

| Method | Frame rate | Experience |
|---|---|---|
| OpenCV imshow and VideoWriter (CPU only) | 14.3 fps | Visible stutter |
| GStreamer tee with MPP (hardware encoding) | **25.0 fps** | Full frame rate |

:::tip Why the frame rate improves
With OpenCV the CPU decodes, encodes and renders. With MPP the VPU does the encoding, the CPU load drops a lot and there is room for other real-time processing.
:::

### File size {#file-size-comparison}

| Method | File size | Compression | Note |
|---|---|---|---|
| OpenCV mp4v software encoding | 12.8 MB | 1.0x | Simplest, large files |
| GStreamer with MPP hardware encoding | 3.5 MB | **3.6x** | **Recommended** |
| GStreamer MPP, all hardware | 3.2 MB | **3.9x** | Slightly better, small difference |
| GStreamer tee (record and display) | 3.5 MB | **3.6x** | Display and recording together |

## How it works {#how-it-works}

```text
USB camera -> MJPG stream -> jpegdec (CPU decode) -> mpph264enc (VPU hardware encode) -> MP4 file
                                                  \-> CPU is free for your algorithms
```

| Element | Role |
|---|---|
| `jpegdec` | JPEG software decoding on the CPU, low cost |
| `mpph264enc` | H.264 encoding on the RK3576 VPU, the CPU is hardly involved |
| `videorate` | Fixes the frame rate metadata so that playback speed is correct |

### RK3576 hardware acceleration units {#rk3576-hardware-acceleration-units}

| Unit | Use | Library |
|---|---|---|
| VPU | H.264, H.265 and JPEG encode and decode | MPP (librockchip_mpp) |
| NPU | AI inference (face or object detection), see [Using the NPU](../npu.md) | RKNN (librknnrt) |
| RGA | Image scaling, rotation, format conversion | librga |

## Why not hardware encoding inside OpenCV {#why-not-inside-opencv}

`opencv-python` from pip is a generic prebuilt package and **does not include** the GStreamer backend. The everyday split:

- **OpenCV:** image processing, display, algorithms (face detection, edge detection and so on).
- **GStreamer with MPP:** efficient recording (hardware encoding, no CPU load).

Each does its own job and nothing has to be recompiled.

**If OpenCV must be built from source with GStreamer enabled:**

```bash
sudo apt install -y build-essential cmake git pkg-config \
    libgtk2.0-dev libavcodec-dev libavformat-dev libswscale-dev \
    libgstreamer1.0-dev libgstreamer-plugins-base1.0-dev \
    librockchip-mpp-dev

git clone https://github.com/opencv/opencv.git --branch 4.10.0 --depth 1
cd opencv && mkdir build && cd build

cmake -D CMAKE_BUILD_TYPE=RELEASE \
      -D CMAKE_INSTALL_PREFIX=/usr/local \
      -D WITH_GSTREAMER=ON \
      -D WITH_FFMPEG=ON \
      ..

make -j4  # about 30 to 60 minutes
sudo make install
```

## Troubleshooting {#troubleshooting}

### Recorded video plays too fast or too slow {#wrong-playback-speed}

The pipeline must contain `videorate ! video/x-raw,framerate=25/1`. All commands on this page include it.

### gst-launch-1.0 cannot find mpph264enc {#mpph264enc-not-found}

```bash
sudo apt install -y gstreamer1.0-rockchip
```

### Compression differs from this page {#compression-differs}

The compression depends on the picture content. Static scenes compress better than moving ones. 3.5x to 3.9x is the typical result in an office.

### OpenCV processing and GStreamer recording at the same time {#opencv-and-gstreamer-together}

Possible, but **one camera cannot be opened by two processes at the same time**. Suggested approach:

1. Use the GStreamer tee pipeline for display and recording ([Record and display](#record-and-display)).
2. Process the recorded video offline with OpenCV.

For most uses the tee command of [Record and display](#record-and-display) is enough.
