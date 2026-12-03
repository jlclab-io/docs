---
title: YOLOv8 姿态估计
sidebar_label: YOLOv8 姿态
description: 在 x86 PC 上把 yolov8n-pose 模型转换为 RKNN，并在 TaishanPi 3M 的 NPU 上运行 Rockchip 的 rknn_yolov8_pose_demo 演示程序。
---

# YOLOv8 姿态估计 {#yolov8-pose}

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：YOLOv8-姿态模型](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/pose-model.html)

本页在 x86 PC 上把 Ultralytics 的 `yolov8n-pose.pt` 权重转换为 RKNN 模型，用 Rockchip [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo) 中对应的 C++ 演示程序编译，并在 JLCLab TaishanPi 3M 的 NPU 上运行。任务类型为姿态估计（为每个检测到的人输出 17 个人体关键点）。NPU 及其他运行时的介绍见[使用 NPU](../npu.md)。

:::tip
YOLO 模型名中的 `n`、`s`、`m`、`l`、`x` 表示模型规模（网络宽度和深度不同）：`n`（nano）最小、最快、精度相对低，适合端侧设备；其后依次是 `s`（small）、`m`（medium）、`l`（large）和 `x`（extra large），`x` 最大、最慢，精度通常最高。
:::

## 准备工作 {#requirements}

- 主机：Ubuntu 22.04（x86）。
- 开发板：TaishanPi 3M。
- 连接 PC 和开发板的 USB 数据线，用于 ADB 传输文件（[ADB](../../getting-started/interfaces/adb.md)）。

### 安装 miniforge3 {#install-miniforge3}

用 miniforge3 管理 Python 环境，避免同一台主机上不同工具链的环境互相干扰。

```bash
# 下载 miniforge3 安装脚本
wget -c https://mirrors.bfsu.edu.cn/github-release/conda-forge/miniforge/LatestRelease/Miniforge3-Linux-x86_64.sh

# 运行安装脚本
bash Miniforge3-Linux-x86_64.sh

# 1. 按 Enter 继续
# 2. 用向下箭头滚动阅读协议
# 3. 输入 yes
# 4. 提示 Proceed with initialization? 时输入 yes
```

最新的 `.sh` 文件名可在 [miniforge LatestRelease 目录](https://mirrors.bfsu.edu.cn/github-release/conda-forge/miniforge/LatestRelease/)查看。

初始化 `conda` 环境变量：

```bash
source ~/miniforge3/bin/activate
```

成功后，命令行前面会显示 `(base)`。

### 创建 RKNN-Toolkit2 环境 {#create-the-rknn-toolkit2-environment}

创建 `YOLOv8-RKNN-Toolkit2` 环境（推荐 Python 3.10），后面把 ONNX 模型转换为 RKNN 模型时使用。

```bash
# 创建环境
conda create -n YOLOv8-RKNN-Toolkit2 python=3.10

# 遇到 Proceed ([y]/n)? 输入 y
```

激活环境：

```bash
conda activate YOLOv8-RKNN-Toolkit2

# 激活后命令行前面会出现 (YOLOv8-RKNN-Toolkit2)
```

安装依赖：

```bash
# 安装 rknn-toolkit2
pip install rknn-toolkit2 -i https://mirrors.aliyun.com/pypi/simple

# 安装指定版本 onnx==1.18.0
pip install onnx==1.18.0 -i https://mirrors.aliyun.com/pypi/simple
```

退出环境：

```bash
conda deactivate
```

### 创建 YOLOv8 环境 {#create-the-yolov8-environment}

创建 `Tspi3-YOLOv8` 环境（推荐 Python 3.10）：

```bash
# 创建环境
conda create -n Tspi3-YOLOv8 python=3.10

# 遇到 Proceed ([y]/n)? 输入 y
```

激活环境：

```bash
conda activate Tspi3-YOLOv8

# 激活后命令行前面会出现 (Tspi3-YOLOv8)
```

安装 YOLOv8 所需的依赖：

```bash
pip install torch==2.1.2 torchvision==0.16.2 onnx==1.14.1 tqdm numpy opencv-python pillow matplotlib pyyaml requests scipy pandas seaborn ultralytics -i https://mirrors.aliyun.com/pypi/simple
```

:::tip
安装结束时可能出现下面的错误，可以不用管：

```text
ERROR: pip's dependency resolver does not currently take into account all the packages that are installed. This behaviour is the source of the following dependency conflicts.
onnx-ir 0.1.14 requires onnx>=1.16, but you have onnx 1.14.1 which is incompatible.
```
:::

测试：

```text
(Tspi3-YOLOv8) lipeng@host:~/workspace$ yolo -v
8.2.82
```

## 模型转换 {#convert-the-model}

分三步：

1. 下载 `.pt` 文件。
2. 使用 Rockchip 优化过的 YOLOv8 项目导出 ONNX 模型。
3. 使用 rknn-toolkit2 把 ONNX 模型转换为可以硬件加速的 RKNN 模型。

### 下载 .pt 文件 {#download-the-pt-file}

`.pt` 文件就是训练好的 YOLOv8 模型权重。没有它，即使有 YOLOv8 的代码也无法完成识别。Ultralytics 在 [ultralytics/assets releases](https://github.com/ultralytics/assets/releases/) 提供官方权重文件，下载需要的即可：

```bash
wget https://github.com/ultralytics/assets/releases/download/v8.3.0/yolov8n-pose.pt
```

### 导出 ONNX 模型 {#export-the-onnx-model}

Rockchip 修改的 [ultralytics_yolov8](https://github.com/airockchip/ultralytics_yolov8) 项目针对 RKNPU 做了适配：

- 修改输出结构，移除后处理结构（后处理结果对量化不友好）。
- DFL 结构在 NPU 上性能不佳，移到模型外部的后处理阶段，大部分情况下可以提升推理性能。
- 模型输出分支新增置信度的总和，用于后处理阶段加速阈值筛选。

详情：[RKOPT_README.zh-CN.md](https://github.com/airockchip/ultralytics_yolov8/blob/main/RKOPT_README.zh-CN.md)

继续使用 `Tspi3-YOLOv8` 环境：

```bash
conda activate Tspi3-YOLOv8
```

克隆项目：

```bash
git clone https://github.com/airockchip/ultralytics_yolov8.git
```

进入目录：

```bash
cd ultralytics_yolov8
```

把 `ultralytics_yolov8/ultralytics/cfg/default.yaml` 中的 `model` 改为刚下载的 `.pt` 文件的**绝对路径**（按自己的路径填写）：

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

把导出路径设置为当前目录：

```bash
export PYTHONPATH=./
```

运行脚本导出 ONNX 模型：

```bash
python ./ultralytics/engine/exporter.py
```

ONNX 模型的保存路径会在终端中显示。

### ONNX 转 RKNN {#convert-onnx-to-rknn}

退出 `Tspi3-YOLOv8` 环境，进入 `YOLOv8-RKNN-Toolkit2` 环境：

```bash
conda deactivate
conda activate YOLOv8-RKNN-Toolkit2
```

转换脚本在 [rknn_model_zoo](https://github.com/airockchip/rknn_model_zoo) 中。克隆项目：

```bash
git clone https://github.com/airockchip/rknn_model_zoo.git
```

进入 `rknn_model_zoo/examples/yolov8_pose/python` 目录：

```bash
cd rknn_model_zoo/examples/yolov8_pose/python
```

修改 `rknn_model_zoo/examples/yolov8_pose/python/convert.py`，关闭量化配置。绘制 pose 关键点需要 `float16` 类型的数据，这样可以阻止 RKNN 把输出量化为 `i8`：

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

运行 `rknn_model_zoo/examples/yolov8_pose/python/convert.py` 转换 RKNN 模型：

```bash
# 语法：python3 convert.py onnx_model_path [platform] [dtype] [output_rknn_path]
## platform choose from [rk3562, rk3566, rk3568, rk3576, rk3588, rv1126b]
## dtype choose from [i8] for [rk3562, rk3566, rk3568, rk3576, rk3588, rv1126b]

python convert.py /home/lipeng/workspace/yolov8/yolov8n-pose.onnx rk3576
```

- `dtype`：`rk3562`、`rk3566`、`rk3568`、`rk3576`、`rk3588`、`rv1126b` 选 `i8`。

执行成功后，会在 `rknn_model_zoo/examples/yolov8_pose/model` 目录下生成一个 `.rknn` 模型文件。

## 编译演示程序 {#build-the-demo}

rknn_model_zoo 中的演示程序用 C++ 编写，通过 `rknn_model_zoo/build-linux.sh` 和 `rknn_model_zoo/build-android.sh` 两个脚本编译示例代码（交叉编译器路径换成实际路径）。本页使用 Linux 脚本。

退出 conda 环境，命令行前面重新出现 `(base)` 即可：

```bash
conda deactivate
```

### 安装交叉编译器 {#install-the-cross-compiler}

演示程序在 PC 上编译、在 TaishanPi 3M 上运行，直接用 `apt` 安装 `aarch64-linux-gnu` 工具链：

```bash
sudo apt update && \
sudo apt install -y cmake make gcc-aarch64-linux-gnu g++-aarch64-linux-gnu
```

### 编译 {#build}

进入项目目录：

```bash
cd rknn_model_zoo/
```

给 `build-linux.sh` 加上运行权限：

```bash
sudo chmod +x ./build-linux.sh
```

运行编译脚本。参数说明：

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

对 RK3576 运行：

```bash
./build-linux.sh -t rk3576 -a aarch64 -d yolov8_pose
```

:::note
`-d` 的 demo name 要和 `rknn_model_zoo/examples` 中的目标文件夹名称一致，脚本依靠它选择要编译的演示程序。
:::

最终生成的 `install/` 目录如下：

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

## 板端运行 {#run-on-the-board}

### 传输文件 {#copy-the-files}

把 `rknn_model_zoo/install/rk3576_linux_aarch64/rknn_yolov8_pose_demo` 目录传到开发板上。推荐使用 ADB，TaishanPi 3M 默认开启 ADB（[ADB](../../getting-started/interfaces/adb.md)）；也可以用 microSD 卡、SSH 或 U 盘。

```bash
adb push rknn_model_zoo/install/rk3576_linux_aarch64/rknn_yolov8_pose_demo /home/lckfb/
```

### 运行演示程序 {#run-the-demo}

详细说明：[示例 README](https://github.com/airockchip/rknn_model_zoo/blob/main/examples/yolov8_pose/README.md)

在 TaishanPi 3M 的终端中进入 `rknn_yolov8_pose_demo/` 目录：

```bash
# 进入目录
cd rknn_yolov8_pose_demo/
```

设置动态库路径（当前目录下的 `./lib`）：

```bash
# 设置动态库路径（非常重要，否则会报错）
export LD_LIBRARY_PATH=./lib
```

给演示程序加上可执行权限：

```bash
sudo chmod +x rknn_yolov8_pose_demo
```

运行：

```bash
# 命令格式：./rknn_yolov8_pose_demo <RKNN模型路径> <图片路径>
sudo ./rknn_yolov8_pose_demo model/yolov8_pose.rknn model/bus.jpg
```

演示程序把识别结果保存为 `rknn_yolov8_pose_demo` 目录下的 `out.png`。LCKFB 的运行结果：

![演示程序在 bus.jpg 上绘制的姿态关键点和检测框](/img/taishanpi-3m/ai/yolov8-pose-result.webp)
