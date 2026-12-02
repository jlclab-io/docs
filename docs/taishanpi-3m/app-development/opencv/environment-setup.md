---
title: OpenCV environment setup
sidebar_label: Environment setup
description: Create a Python virtual environment on the TaishanPi 3M and install OpenCV and NumPy in it.
---

# OpenCV environment setup {#opencv-environment-setup}

**Applies to:** LCKFB vendor images (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Environment setup](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/environment-setup.html)

This page sets up a Python and OpenCV development environment on the JLCLab TaishanPi 3M. At the end there is a virtual environment that runs OpenCV programs.

## Why a virtual environment {#why-a-virtual-environment}

Ubuntu 24.04 follows [PEP 668](https://peps.python.org/pep-0668/), which **forbids installing system-wide Python packages with pip**. A plain `pip install` fails with:

```text
error: externally-managed-environment
```

OpenCV and its dependencies therefore go into a **Python virtual environment (venv)**, which leaves the system Python packages alone.

## Create the virtual environment {#create-the-virtual-environment}

:::warning
The apt sources of the TaishanPi 3M Ubuntu 24 image do **not** have the `python3.12-venv` package. Create the virtual environment this way:
:::

```bash
# 1. Create the virtual environment (without pip)
python3 -m venv --without-pip ~/opencv-env

# 2. Install pip by hand
curl -sS https://bootstrap.pypa.io/get-pip.py -o /tmp/get-pip.py
~/opencv-env/bin/python3 /tmp/get-pip.py

# 3. Activate the virtual environment
source ~/opencv-env/bin/activate
```

When the environment is active, the prompt starts with `(opencv-env)`:

```text
(opencv-env) root@localhost:~#
```

:::tip No network on the board
See [Offline installation](#offline-installation) below to push the packages over ADB.
:::

## Install OpenCV {#install-opencv}

Install with pip inside the virtual environment:

```bash
pip install opencv-python numpy -i https://mirrors.aliyun.com/pypi/simple
```

| Part | Meaning |
|---|---|
| `opencv-python` | Full OpenCV, including the GUI display functions (`cv2.imshow`) |
| `numpy` | Core OpenCV dependency, used for the matrix operations on image data |
| `-i ...aliyun...` | Alibaba Cloud PyPI mirror, a faster download for mainland China |

The download is about 50 MB (prebuilt aarch64 wheels, nothing is compiled on the board).

## Check the installation {#check-the-installation}

```bash
python3 -c "import cv2; print('OpenCV version:', cv2.__version__)"
python3 -c "import numpy; print('NumPy version:', numpy.__version__)"
```

Expected output:

```text
OpenCV version: 4.13.0
NumPy version: 2.4.6
```

:::tip Qt font warning
A script that opens a window may print the warning below. It **does not affect anything** and can be ignored:

```text
QFontDatabase: Cannot find font directory .../cv2/qt/fonts.
Note that Qt no longer ships fonts.
```
:::

## Before each session {#before-each-session}

Every new terminal needs the virtual environment activated first:

```bash
source ~/opencv-env/bin/activate
```

To leave the virtual environment:

```bash
deactivate
```

### Shortcut alias {#shortcut-alias}

```bash
echo 'alias cv="source ~/opencv-env/bin/activate"' >> ~/.bashrc
source ~/.bashrc
```

After this, `cv` activates the environment.

### Start script {#start-script}

```bash
cat > ~/start_opencv.sh << 'SCRIPT'
#!/bin/bash
source ~/opencv-env/bin/activate
echo "OpenCV environment activated (version: $(python3 -c 'import cv2;print(cv2.__version__)'))"
echo "Camera: $(v4l2-ctl --list-devices 2>/dev/null | grep -A1 usb | grep /dev/video | head -1)"
SCRIPT
chmod +x ~/start_opencv.sh
```

Run `source ~/start_opencv.sh` to start the development environment in one step.

## Offline installation {#offline-installation}

If the board has no network, download the files on a PC and push them over [ADB](../../getting-started/interfaces/adb.md).

**On the PC:**

```bash
# Download get-pip.py
curl -sS https://bootstrap.pypa.io/get-pip.py -o get-pip.py

# Download the wheels (note the aarch64 platform)
pip download opencv-python numpy \
    --platform manylinux_2_28_aarch64 \
    --only-binary=:all: -d ./wheels

# Push to the board
adb push get-pip.py /tmp/get-pip.py
adb push ./wheels /tmp/wheels
```

**On the board:**

```bash
# Create the virtual environment
python3 -m venv --without-pip ~/opencv-env

# Install pip
~/opencv-env/bin/python3 /tmp/get-pip.py

# Activate the environment and install OpenCV
source ~/opencv-env/bin/activate
pip install /tmp/wheels/*.whl
```

## Troubleshooting {#troubleshooting}

### python3 -m venv fails with "returned non-zero exit status 1" {#venv-fails-with-exit-status-1}

The ensurepip module is missing. Work around it with `--without-pip`:

```bash
python3 -m venv --without-pip ~/opencv-env
```

Then install pip by hand as shown above.

### import cv2 fails with "libGL.so.1: cannot open shared object file" {#import-cv2-fails-with-libgl}

Install the OpenGL library:

```bash
sudo apt install -y libgl1
```

:::tip
If apt has no network, `opencv-python-headless` can replace `opencv-python`, but then `cv2.imshow()` cannot show windows.
:::

### "No space left on device" during installation {#no-space-left-on-device}

The board storage is full. Check the disk usage with `df -h`, remove files that are not needed and try again.
