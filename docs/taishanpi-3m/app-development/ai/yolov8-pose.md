---
title: YOLOv8 pose estimation
sidebar_label: YOLOv8 pose
description: Convert a yolov8n-pose model to RKNN on an x86 PC and run Rockchip's rknn_yolov8_pose_demo demo on the NPU of the TaishanPi 3M.
---

# YOLOv8 pose estimation {#yolov8-pose}

**Applies to:** LCKFB vendor images (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: YOLOv8 pose model](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/pose-model.html)

This page converts the Ultralytics `yolov8n-pose.pt` weights into an RKNN model on an x86 PC, builds the matching C++ demo from Rockchip's [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo), and runs it on the NPU of the JLCLab TaishanPi 3M. The task is pose estimation (17 body keypoints for each detected person). Background on the NPU and the other runtimes: [Using the NPU](../npu.md).

:::tip
In YOLO model names the letters `n`, `s`, `m`, `l`, `x` give the model size (network width and depth): `n` (nano) is the smallest and fastest with the lowest accuracy and suits edge devices, then `s` (small), `m` (medium), `l` (large), and `x` (extra large), the largest and slowest, usually the most accurate.
:::

## Requirements {#requirements}

- Host PC: Ubuntu 22.04 (x86).
- Board: TaishanPi 3M.
- A USB data cable between the PC and the board for ADB ([ADB](../../getting-started/interfaces/adb.md)).

### Install miniforge3 {#install-miniforge3}

miniforge3 keeps the Python environments of the two toolchains apart on one host.

```bash
# Download the miniforge3 installer
wget -c https://mirrors.bfsu.edu.cn/github-release/conda-forge/miniforge/LatestRelease/Miniforge3-Linux-x86_64.sh

# Run the installer
bash Miniforge3-Linux-x86_64.sh

# 1. Press Enter to continue
# 2. Scroll through the license with the down arrow
# 3. Type yes
# 4. At "Proceed with initialization?" type yes
```

The current `.sh` file name is listed in the [miniforge LatestRelease directory](https://mirrors.bfsu.edu.cn/github-release/conda-forge/miniforge/LatestRelease/).

Load the `conda` environment:

```bash
source ~/miniforge3/bin/activate
```

The prompt now starts with `(base)`.

### Create the RKNN-Toolkit2 environment {#create-the-rknn-toolkit2-environment}

Create the `YOLOv8-RKNN-Toolkit2` environment with Python 3.10. It is used later to convert the ONNX model to RKNN.

```bash
# Create the environment
conda create -n YOLOv8-RKNN-Toolkit2 python=3.10

# At "Proceed ([y]/n)?" type y
```

Activate it:

```bash
conda activate YOLOv8-RKNN-Toolkit2

# The prompt now starts with (YOLOv8-RKNN-Toolkit2)
```

Install the packages:

```bash
# Install rknn-toolkit2
pip install rknn-toolkit2 -i https://mirrors.aliyun.com/pypi/simple

# Install onnx 1.18.0
pip install onnx==1.18.0 -i https://mirrors.aliyun.com/pypi/simple
```

Leave the environment:

```bash
conda deactivate
```

### Create the YOLOv8 environment {#create-the-yolov8-environment}

Create the `Tspi3-YOLOv8` environment with Python 3.10:

```bash
# Create the environment
conda create -n Tspi3-YOLOv8 python=3.10

# At "Proceed ([y]/n)?" type y
```

Activate it:

```bash
conda activate Tspi3-YOLOv8

# The prompt now starts with (Tspi3-YOLOv8)
```

Install the packages for YOLOv8:

```bash
pip install torch==2.1.2 torchvision==0.16.2 onnx==1.14.1 tqdm numpy opencv-python pillow matplotlib pyyaml requests scipy pandas seaborn ultralytics -i https://mirrors.aliyun.com/pypi/simple
```

:::tip
The install can end with the error below. It can be ignored:

```text
ERROR: pip's dependency resolver does not currently take into account all the packages that are installed. This behaviour is the source of the following dependency conflicts.
onnx-ir 0.1.14 requires onnx>=1.16, but you have onnx 1.14.1 which is incompatible.
```
:::

Check the installation:

```text
(Tspi3-YOLOv8) lipeng@host:~/workspace$ yolo -v
8.2.82
```

## Convert the model {#convert-the-model}

Three steps:

1. Download the `.pt` file.
2. Export an ONNX model with Rockchip's optimized YOLOv8 project.
3. Convert the ONNX model to an RKNN model with rknn-toolkit2.

### Download the .pt file {#download-the-pt-file}

The `.pt` file holds the trained YOLOv8 weights. Without it the YOLOv8 code cannot detect anything. Ultralytics publishes the weights in [ultralytics/assets releases](https://github.com/ultralytics/assets/releases/); download the one you need:

```bash
wget https://github.com/ultralytics/assets/releases/download/v8.3.0/yolov8n-pose.pt
```

### Export the ONNX model {#export-the-onnx-model}

Rockchip's [ultralytics_yolov8](https://github.com/airockchip/ultralytics_yolov8) project adapts the model to the RKNPU:

- The output structure is changed and the post-processing is removed from the model (post-processing does not quantize well).
- The DFL structure performs poorly on the NPU, so it moves to the post-processing stage outside the model. In most cases this improves inference speed.
- A sum of the confidences is added to the output branches, to speed up threshold filtering in post-processing.

Details: [RKOPT_README.zh-CN.md](https://github.com/airockchip/ultralytics_yolov8/blob/main/RKOPT_README.zh-CN.md)

Stay in the `Tspi3-YOLOv8` environment:

```bash
conda activate Tspi3-YOLOv8
```

Clone the project:

```bash
git clone https://github.com/airockchip/ultralytics_yolov8.git
```

Enter it:

```bash
cd ultralytics_yolov8
```

In `ultralytics_yolov8/ultralytics/cfg/default.yaml`, set `model` to the **absolute path** of the `.pt` file you downloaded (use your own path):

```diff
(Tspi3-YOLOv8) lipeng@host:~/workspace/yolov8/ultralytics_yolov8$ git diff
diff --git a/ultralytics/cfg/default.yaml b/ultralytics/cfg/default.yaml
index 8a77a7a8..db14994a 100644
--- a/ultralytics/cfg/default.yaml
+++ b/ultralytics/cfg/default.yaml
@@ -5,7 +5,7 @@ task: detect # (str) YOLO task, i.e. detect, segment, classify, pose
 mode: train # (str) YOLO mode, i.e. train, val, predict, export, track, benchmark

 # Train settings -------------------------------------------------------------------------------------------------------
-model: yolov8n.pt # (str, optional) path to model file, i.e. yolov8n.pt, yolov8n.yaml
+model: /home/lipeng/workspace/yolov8/yolov8n-pose.pt # (str, optional) path to model file, i.e. yolov8n.pt, yolov8n.yaml
 data: # (str, optional) path to data file, i.e. coco8.yaml
 epochs: 100 # (int) number of epochs to train for
 time: # (float, optional) number of hours to train for, overrides epochs if supplied
```

Set the Python path to the current directory:

```bash
export PYTHONPATH=./
```

Export the ONNX model:

```bash
python ./ultralytics/engine/exporter.py
```

The terminal prints where the ONNX model was saved.

### Convert ONNX to RKNN {#convert-onnx-to-rknn}

Leave the `Tspi3-YOLOv8` environment and enter `YOLOv8-RKNN-Toolkit2`:

```bash
conda deactivate
conda activate YOLOv8-RKNN-Toolkit2
```

The conversion script is in [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo). Clone it:

```bash
git clone https://github.com/airockchip/rknn_model_zoo.git
```

Enter `rknn_model_zoo/examples/yolov8_pose/python`:

```bash
cd rknn_model_zoo/examples/yolov8_pose/python
```

In `rknn_model_zoo/examples/yolov8_pose/python/convert.py`, turn quantization off. Drawing the pose keypoints needs `float16` data; this stops RKNN from quantizing the output to `i8`:

```diff
(YOLOv8-RKNN-Toolkit2) lipeng@host:~/workspace/yolov8/rknn_model_zoo$ git diff
diff --git a/examples/yolov8_pose/python/convert.py b/examples/yolov8_pose/python/convert.py
index 3433324..4981e7c 100644
--- a/examples/yolov8_pose/python/convert.py
+++ b/examples/yolov8_pose/python/convert.py
@@ -3,7 +3,7 @@ from rknn.api import RKNN

 DATASET_PATH = '../../../datasets/COCO/coco_subset_20.txt'
 DEFAULT_RKNN_PATH = '../model/yolov8_pose.rknn'
-DEFAULT_QUANT = True
+DEFAULT_QUANT = False

 def parse_arg():
     if len(sys.argv) < 3:
```

Run `rknn_model_zoo/examples/yolov8_pose/python/convert.py` to convert the model:

```bash
# Syntax: python3 convert.py onnx_model_path [platform] [dtype] [output_rknn_path]
## platform choose from [rk3562, rk3566, rk3568, rk3576, rk3588, rv1126b]
## dtype choose from [i8] for [rk3562, rk3566, rk3568, rk3576, rk3588, rv1126b]

python convert.py /home/lipeng/workspace/yolov8/yolov8n-pose.onnx rk3576
```

- `dtype`: `i8` for `rk3562`, `rk3566`, `rk3568`, `rk3576`, `rk3588`, `rv1126b`.

On success a `.rknn` model file is written to `rknn_model_zoo/examples/yolov8_pose/model`.

## Build the demo {#build-the-demo}

The demo in rknn_model_zoo is written in C++. The scripts `rknn_model_zoo/build-linux.sh` and `rknn_model_zoo/build-android.sh` build the examples (set the cross compiler path to your own). This page uses the Linux one.

Leave the conda environment; the prompt shows `(base)` again:

```bash
conda deactivate
```

### Install the cross compiler {#install-the-cross-compiler}

The demo is built on the PC and runs on the TaishanPi 3M, so install the `aarch64-linux-gnu` toolchain with `apt`:

```bash
sudo apt update && \
sudo apt install -y cmake make gcc-aarch64-linux-gnu g++-aarch64-linux-gnu
```

### Build {#build}

Enter the project directory:

```bash
cd rknn_model_zoo/
```

Make `build-linux.sh` executable:

```bash
sudo chmod +x ./build-linux.sh
```

Run the build script. Its options:

```text
./build-linux.sh -t <target> -a <arch> -d <build_demo_name> [-b <build_type>] [-m] [-r] [-j]
    -t : target (rk356x/rk3576/rk3588/rv1106/rv1126b/rv1126/rk1808)
    -a : arch (aarch64/armhf)
    -d : demo name
    -b : build_type(Debug/Release)
    -m : enable address sanitizer, build_type need set to Debug
    -r : disable rga, use cpu resize image
    -j : disable libjpeg to avoid conflicts between libjpeg and opencv
```

For the RK3576:

```bash
./build-linux.sh -t rk3576 -a aarch64 -d yolov8_pose
```

:::note
The `-d` demo name must match the folder name under `rknn_model_zoo/examples`; it selects the demo to build.
:::

The result in `install/`:

```text
(base) lipeng@host:~/workspace/yolov8/rknn_model_zoo$ tree install/
install/
`-- rk3576_linux_aarch64
    `-- rknn_yolov8_pose_demo
        |-- lib
        |   |-- librga.so
        |   `-- librknnrt.so
        |-- model
        |   |-- bus.jpg
        |   |-- yolov8_pose.rknn
        |   `-- yolov8_pose_labels_list.txt
        `-- rknn_yolov8_pose_demo

4 directories, 6 files
```

## Run on the board {#run-on-the-board}

### Copy the files {#copy-the-files}

Copy the `rknn_model_zoo/install/rk3576_linux_aarch64/rknn_yolov8_pose_demo` directory to the board. ADB is the suggested way; the TaishanPi 3M has ADB on by default ([ADB](../../getting-started/interfaces/adb.md)). A microSD card, SSH or a USB drive also work.

```bash
adb push rknn_model_zoo/install/rk3576_linux_aarch64/rknn_yolov8_pose_demo /home/lckfb/
```

### Run the demo {#run-the-demo}

Details: [the example README](https://github.com/airockchip/rknn_model_zoo/blob/main/examples/yolov8_pose/README.md)

On the TaishanPi 3M terminal, enter `rknn_yolov8_pose_demo/`:

```bash
# Enter the directory
cd rknn_yolov8_pose_demo/
```

Set the library path to `./lib`:

```bash
# Set the library path (required, otherwise the demo fails)
export LD_LIBRARY_PATH=./lib
```

Make the demo executable:

```bash
sudo chmod +x rknn_yolov8_pose_demo
```

Run it:

```bash
# Usage: ./rknn_yolov8_pose_demo <rknn_model_path> <image_path>
sudo ./rknn_yolov8_pose_demo model/yolov8_pose.rknn model/bus.jpg
```

The demo writes the result to `out.png` in the `rknn_yolov8_pose_demo` directory. LCKFB's result:

![Pose keypoints and boxes drawn on bus.jpg by the demo](/img/taishanpi-3m/ai/yolov8-pose-result.webp)
