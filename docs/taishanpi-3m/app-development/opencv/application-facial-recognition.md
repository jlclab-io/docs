---
title: Face detection with OpenCV
sidebar_label: Face detection
description: Live face detection on a USB camera with the OpenCV Haar cascade classifier on the TaishanPi 3M, with performance tuning.
---

# Face detection with OpenCV {#face-detection-with-opencv}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Face detection](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/application-facial-recognition.html)

This page uses the Haar cascade classifiers built into OpenCV for live face detection on a USB camera on the JLCLab TaishanPi 3M, and tunes the performance.

## Before you start {#before-you-start}

```bash
source ~/opencv-env/bin/activate
```

## Haar cascade classifiers {#haar-cascade-classifiers}

OpenCV ships several pretrained Haar cascade models; nothing extra is downloaded:

| Model file | Detects |
|---|---|
| `haarcascade_frontalface_default.xml` | Frontal faces |
| `haarcascade_eye.xml` | Eyes |
| `haarcascade_smile.xml` | Smiles |
| `haarcascade_upperbody.xml` | Upper body |

The model files are in the OpenCV installation directory; the code gets their path automatically.

## Basic face detection {#basic-face-detection}

```python
import cv2
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73

def main():
    # Load the face detection model
    cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    face_cascade = cv2.CascadeClassifier(cascade_path)

    cap = cv2.VideoCapture(DEVICE_INDEX)
    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    if not cap.isOpened():
        print("Error: Cannot open camera")
        return

    win = "Face Detection"
    cv2.namedWindow(win, cv2.WINDOW_NORMAL)
    cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

    print("Press 'q' to quit")

    import time
    frame_count = 0
    start_time = time.time()

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1

        # Convert to grayscale (Haar detection needs a grayscale image)
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        # Detect faces
        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.3,
            minNeighbors=5,
            minSize=(30, 30)
        )

        # Draw boxes
        for (x, y, w, h) in faces:
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)
            cv2.putText(frame, "Face", (x, y - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)

        # Show FPS and the number of faces
        elapsed = time.time() - start_time
        fps = frame_count / elapsed if elapsed > 0 else 0
        cv2.putText(frame, f"FPS: {fps:.1f} | Faces: {len(faces)}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)

        cv2.imshow(win, frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()
    print(f"Avg FPS: {fps:.1f}")

if __name__ == "__main__":
    main()
```

Run it:

```bash
DISPLAY=:0 ~/opencv-env/bin/python3 face_detect.py
```

## Performance tuning {#performance-tuning}

### detectMultiScale parameters {#detectmultiscale-parameters}

| Parameter | Effect | Suggested value |
|---|---|---|
| `scaleFactor` | Image scale step | Larger is faster but can miss faces; 1.2 to 1.5 |
| `minNeighbors` | Minimum number of neighbors | Larger gives fewer false detections; 4 to 6 |
| `minSize` | Smallest detection size | Filters out small false detections; (30,30) |

### Optimized version: smaller detection image and frame skipping {#optimized-version}

```python
import cv2
import time
import os

os.environ.setdefault('DISPLAY', ':0')

DEVICE_INDEX = 73
DETECT_SCALE = 0.5  # detect on a 50% image
SKIP_FRAMES = 2     # detect once every N frames

def main():
    cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    face_cascade = cv2.CascadeClassifier(cascade_path)

    cap = cv2.VideoCapture(DEVICE_INDEX)
    cap.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc('M', 'J', 'P', 'G'))
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    if not cap.isOpened():
        print("Error: Cannot open camera")
        return

    win = "Face Detection (Optimized)"
    cv2.namedWindow(win, cv2.WINDOW_NORMAL)
    cv2.setWindowProperty(win, cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

    frame_count = 0
    start_time = time.time()
    faces = []

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1

        # Detect once every N frames, reuse the last result in between
        if frame_count % SKIP_FRAMES == 0:
            small = cv2.resize(frame, None, fx=DETECT_SCALE, fy=DETECT_SCALE)
            gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
            faces = face_cascade.detectMultiScale(gray, 1.3, 5, minSize=(20, 20))

        # Draw boxes (scale the coordinates back)
        for (x, y, w, h) in faces:
            sx = int(x / DETECT_SCALE)
            sy = int(y / DETECT_SCALE)
            sw = int(w / DETECT_SCALE)
            sh = int(h / DETECT_SCALE)
            cv2.rectangle(frame, (sx, sy), (sx + sw, sy + sh), (0, 255, 0), 2)

        elapsed = time.time() - start_time
        fps = frame_count / elapsed if elapsed > 0 else 0
        cv2.putText(frame, f"FPS: {fps:.1f} | Faces: {len(faces)}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)

        cv2.imshow(win, frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()
    print(f"Optimized Avg FPS: {fps:.1f}")

if __name__ == "__main__":
    main()
```

The optimized version reaches **19.3 fps** at 640×480.

:::tip Faster still
For faster face detection or recognition, run the AI inference on the RK3576 **NPU** (RKNN); the wiki gives 4.4 ms per frame. See [Using the NPU](../npu.md).
:::
