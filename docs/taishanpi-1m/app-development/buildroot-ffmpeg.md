---
title: Add FFmpeg to the Buildroot image
sidebar_label: FFmpeg on Buildroot
description: Cross-compile x264 and Rockchip's FFmpeg fork and install them on the TaishanPi 1M Buildroot image.
---

# Add FFmpeg to the Buildroot image

**Applies to:** LCKFB Buildroot image, Ubuntu 18.04.6 build host; not tested on Armbian, Debian or Ubuntu · **Source:** [LCKFB wiki: Adding FFmpeg to Buildroot](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/buildroot-add-ffmpeg.html)

## 1. Flash the image {#flash-the-image}

Flash a Buildroot image from the LCKFB cloud drive (see [Downloads](../downloads.md)); the wiki uses the Buildroot HDMI image. See [Install a system](../getting-started/install-system.md) for flashing.

## 2. Set up the cross compiler {#set-up-the-cross-compiler}

Install the cross compiler as in [Qt5: install the cross compiler](./qt5.md#install-the-cross-compiler). Then run:

```
aarch64-linux-gnu-gcc -v
```

Note the toolchain path in the output (`/opt/gcc-aarch64-linux-gnu/bin` with that guide); the build scripts below need it.

## 3. Cross-compile {#cross-compile}

### Download the x264 source {#download-the-x264-source}

Download from [https://www.videolan.org/developers/x264.html](https://www.videolan.org/developers/x264.html), or (recommended) clone it:

```
git clone https://code.videolan.org/videolan/x264.git
```

### Cross-compile x264 {#cross-compile-x264}

```
cd x264/
```

Create a folder for the installed files:

```
mkdir x264build
```

Create and edit a build script:

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

Content of `autoConfig.sh`, without the wiki's progress messages and error checks. `TOOLCHAIN_DIR` is the toolchain path noted in step 2:

```
#!/bin/bash

# Install location of x264
PREFIX="./x264build"

# Cross compiler bin path, see aarch64-linux-gnu-gcc -v
TOOLCHAIN_DIR="/opt/gcc-aarch64-linux-gnu/bin"

# Toolchain prefix
TOOLCHAIN="$TOOLCHAIN_DIR/aarch64-linux-gnu-"

./configure \
  --prefix=$PREFIX \
  --disable-asm \
  --enable-shared \
  --enable-static \
  --host=aarch64-linux-gnu \
  --cross-prefix=$TOOLCHAIN \
  --enable-pic

make -j$(nproc)
make install
make clean
```

Save and close the file. Make the script executable and run it:

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

The installed files are in `x264/x264build`. Get its absolute path and note it; the FFmpeg build needs it. It differs on every machine:

```
pwd
```

### Download Rockchip's FFmpeg source {#download-rockchips-ffmpeg-source}

Go back to the parent directory of `x264` and clone ffmpeg-rockchip:

```
git clone https://github.com/nyanmisaka/ffmpeg-rockchip.git
```

### Cross-compile FFmpeg {#cross-compile-ffmpeg}

```
cd ffmpeg-rockchip
```

Create a folder for the installed files:

```
mkdir ffmpeg_rk_build
```

Create and edit a build script:

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

Content of `autoConfig.sh`, again without progress messages and error checks. Set `X264_BUILD_DIR` to the path printed by `pwd` above; it is different on every machine:

```
# Install location
PREFIX="./ffmpeg_rk_build"

# Absolute path of the x264 install directory
X264_BUILD_DIR="/home/lipeng/share/TaiShanPai/x264/x264build"

X264_INCLUDE_DIR="$X264_BUILD_DIR/include"
X264_LIB_DIR="$X264_BUILD_DIR/lib"

export PKG_CONFIG_PATH=$X264_LIB_DIR/pkgconfig:$PKG_CONFIG_PATH

./configure \
        --prefix=$PREFIX \
        --enable-shared \
        --disable-static \
        --enable-cross-compile \
        --arch=arm64 \
        --disable-stripping \
        --target-os=linux \
        --cc=aarch64-linux-gnu-gcc \
        --enable-libx264 \
        --extra-cflags=-I$X264_INCLUDE_DIR \
        --extra-ldflags=-L$X264_LIB_DIR \
        --pkg-config-flags="--static" \
        --extra-libs="-lpthread -lm" \
        --enable-gpl \
        --enable-pic \
        --enable-nonfree \
        --enable-pthreads

make -j$(nproc)
make install
make clean
```

Save, make it executable and run it:

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

The installed files are in `ffmpeg_rk_build`:

```
cd ./ffmpeg_rk_build/
```

## 4. Copy x264 and FFmpeg to the board {#copy-to-the-board}

Use any transfer method; the wiki uses a USB drive.

- Copy everything in **/x264/x264build/bin** to **/usr/bin/** on the board.
- Copy everything in **/x264/x264build/lib** to **/usr/lib/** on the board.
- Copy everything in **/ffmpeg-rockchip/ffmpeg_rk_build/bin** to **/usr/bin/** on the board.
- Copy everything in **/ffmpeg-rockchip/ffmpeg_rk_build/lib** to **/usr/lib/** on the board.

## 5. Test {#test}

### x264 {#x264}

```
x264 --help
```

### FFmpeg {#ffmpeg}

Show the version:

```
ffmpeg -version
```

### Record a video {#record-a-video}

Software encoding is slow, so the format is limited. This records 5 seconds:

```
ffmpeg -f v4l2 -i /dev/video0 -vf scale=960:540 -c:v libx264 -preset ultrafast -tune zerolatency -crf 30 -b:v 50k -r 15 -t 5 output.mp4
```

- `-f v4l2`: read the input with Video for Linux 2.
- `-i /dev/video0`: the input device, usually a USB or on-board camera.
- `-vf scale=960:540`: scale the video to 960 x 540.
- `-c:v libx264`: encode with libx264 (H.264).
- `-preset ultrafast`: fastest encoding, lower compression efficiency.
- `-tune zerolatency`: tune for low latency.
- `-crf 30`: constant rate factor; lower is better quality and larger files. 30 trades quality for size and encoding time.
- `-b:v 50k`: maximum average video bit rate, 50 kbit/s.
- `-r 15`: 15 frames per second.
- `-t 5`: 5 seconds long.
- `output.mp4`: the output file.

`output.mp4` plays on a PC. With a screen on the board (HDMI in the wiki), play it on the board:

```
gst-launch-1.0 filesrc location=output.mp4 ! decodebin ! autovideosink
```
