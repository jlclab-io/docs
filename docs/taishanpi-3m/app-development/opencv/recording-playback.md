---
title: Video recording and playback with OpenCV
sidebar_label: Recording and playback
description: Record USB camera video with OpenCV VideoWriter on the TaishanPi 3M, choose a codec and play the file back.
---

# Video recording and playback with OpenCV {#video-recording-and-playback-with-opencv}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Video recording and playback](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/recording-playback.html)

This page records camera video with OpenCV `VideoWriter` on the JLCLab TaishanPi 3M, explains the codec choice and plays the file back.

## Before you start {#before-you-start}

```bash
source ~/opencv-env/bin/activate
```

## Basic recording {#basic-recording}

Save the camera picture to a video file with `cv2.VideoWriter`:

```python
import cv2
import time
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73
DURATION = 5  # recording length (seconds)
OUTPUT = "record.mp4"

cap = cv2.VideoCapture(DEVICE_INDEX)
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
cap.set(cv2.CAP_PROP_FPS, 25)

w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

# Create the VideoWriter
fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(OUTPUT, fourcc, 25.0, (w, h))

# Drop the first frames (let auto exposure settle)
for _ in range(5):
    cap.read()

frames = 0
start = time.time()
print(f"Recording {DURATION}s to {OUTPUT}...")

while time.time() - start < DURATION:
    ret, frame = cap.read()
    if not ret:
        break
    out.write(frame)
    frames += 1

elapsed = time.time() - start
out.release()
cap.release()

size_mb = os.path.getsize(OUTPUT) / (1024 * 1024)
print(f"Done: {frames} frames / {elapsed:.1f}s / {size_mb:.1f}MB")
```

## Codecs {#codecs}

| FourCC | Format | File extension | Note |
|---|---|---|---|
| `mp4v` | MPEG-4 | .mp4 | Widely compatible, CPU software encoding |
| `XVID` | MPEG-4 | .avi | Good compatibility |
| `MJPG` | Motion JPEG | .avi | Each frame compressed separately, larger files |

:::tip
OpenCV installed with pip supports only CPU software encoding. For hardware encoding (smaller files, no CPU load), see [Hardware acceleration](./advance-hardware-acceleration.md).
:::

## Record and display at the same time {#record-and-display-at-the-same-time}

Show the picture on the screen while recording:

```python
import cv2
import time
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73
DURATION = 10
OUTPUT = "record_display.mp4"

cap = cv2.VideoCapture(DEVICE_INDEX)
cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)

w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(OUTPUT, fourcc, 25.0, (w, h))

win = "Recording"
cv2.namedWindow(win, cv2.WINDOW_NORMAL)
cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

for _ in range(5):
    cap.read()

frames = 0
start = time.time()
print(f"Recording + Display for {DURATION}s... Press 'q' to stop early")

while time.time() - start < DURATION:
    ret, frame = cap.read()
    if not ret:
        break

    frames += 1
    elapsed = time.time() - start
    fps = frames / elapsed if elapsed > 0 else 0

    # Recording status overlay
    cv2.putText(frame, f"REC {elapsed:.1f}s | FPS: {fps:.1f}", (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)

    cv2.imshow(win, frame)
    out.write(frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

out.release()
cap.release()
cv2.destroyAllWindows()

size_mb = os.path.getsize(OUTPUT) / (1024 * 1024)
print(f"Saved: {OUTPUT} ({frames} frames, {size_mb:.1f}MB)")
```

:::warning Performance
OpenCV records and displays at about **14 fps** (1280×720), because the CPU does both the encoding and the rendering. For full frame rate recording with display, use the [hardware-accelerated GStreamer tee pipeline](./advance-hardware-acceleration.md#record-and-display).
:::

## Playback {#playback}

Play a recorded video file:

```python
import cv2
import os

os.environ.setdefault('DISPLAY', ':0')

VIDEO_FILE = "record.mp4"

cap = cv2.VideoCapture(VIDEO_FILE)
if not cap.isOpened():
    print(f"Error: Cannot open {VIDEO_FILE}")
    exit()

fps = cap.get(cv2.CAP_PROP_FPS)
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
print(f"Playing: {VIDEO_FILE} ({w}x{h}, {fps:.1f}fps, {total} frames)")

win = "Playback"
cv2.namedWindow(win, cv2.WINDOW_NORMAL)
cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

delay = int(1000 / fps) if fps > 0 else 33

while True:
    ret, frame = cap.read()
    if not ret:
        break

    cv2.imshow(win, frame)
    if cv2.waitKey(delay) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
print("Playback finished")
```

## VideoWriter quick reference {#videowriter-quick-reference}

| Parameter | Meaning |
|---|---|
| `filename` | Output file path |
| `fourcc` | Codec, created with `cv2.VideoWriter_fourcc(*'mp4v')` |
| `fps` | Frame rate (best equal to the camera's) |
| `frameSize` | Resolution tuple `(width, height)` |

```python
out = cv2.VideoWriter("output.mp4", cv2.VideoWriter_fourcc(*'mp4v'), 25.0, (1280, 720))
out.write(frame)   # write one frame
out.release()      # finish recording, close the file
```
