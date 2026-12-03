---
title: Qwen3-VL 2B 与 4B 部署
sidebar_label: Qwen3-VL 2B 与 4B
description: 在 x86 PC 上用 RKNN-Toolkit2 和 RKLLM-Toolkit 转换 Qwen3-VL-2B 或 Qwen3-VL-4B 视觉语言模型，并在 TaishanPi 3M 的 NPU 上运行。
---

# Qwen3-VL 2B 与 4B 部署 {#qwen3-vl}

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：Qwen3-VL-2B全流程部署](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-2b-deploy.html)，[LCKFB wiki：Qwen3-VL-4B全流程部署](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-4b-deploy.html)

Qwen3-VL 是阿里巴巴 Qwen 团队于 2025 年 9 月 24 日发布的多模态视觉语言模型，2B 和 4B 是该系列中经过蒸馏或轻量化设计的小参数版本。本页在 x86 PC 上转换其中任意一个，并在 JLCLab TaishanPi 3M 的 NPU 上运行。两种规模的步骤相同，命令不同的地方分别给出。想先体验预转换好的模型，见 [RKLLM 快速上手](rkllm-quick-start.md)。NPU 及其他运行时的介绍见[使用 NPU](../npu.md)。

要使用 NPU 硬件加速，模型需要转换成两个文件：

- **`.rknn` 文件**：模型的**视觉编码器**（Visual Encoder）部分，负责把图像转换为特征向量。
- **`.rkllm` 文件**：模型的**大语言模型**（LLM）部分，负责理解图像特征并进行文本推理与生成。

转换需要两个 Rockchip 工具：

- **RKNN-Toolkit2**：把**视觉部分**转换为 NPU 可执行的 `.rknn` 格式。
- **RKLLM-Toolkit**：对**语言模型部分**进行量化和转换，生成 `.rkllm` 格式。

在开发板上运行模型还需要另一个 Rockchip 组件：

- **RKLLM-Runtime**：运行在开发板 Linux 系统上的推理引擎（C++ 库），负责加载上述两个模型文件，并通过 NPU 驱动进行推理。

## 流程 {#workflow}

在 PC（Ubuntu 22.04，x86）上，从 Hugging Face 或 ModelScope 下载原始模型后：

1. 视觉链路，使用 RKNN-Toolkit2：`export_vision.py` 从原始模型导出视觉部分的 `.onnx`，再由 `export_vision_rknn.py` 转换为 `.rknn`。
2. 语言链路，使用 RKLLM-Toolkit：`make_input_embeds_for_quantize.py` 生成量化数据集 `inputs.json`，再由 `export_rkllm.py` 量化并导出 `.rkllm`（例如 W8A8）。

把 `.rknn`、`.rkllm` 和 demo 传到开发板（ADB、SSH、microSD 卡或 U 盘）。开发板上由 RKLLM-Runtime（`librkllmrt.so` 加 NPU 驱动）加载 `.rknn`（视觉编码）和 `.rkllm`（文本推理），执行推理：图像转为特征，再生成文本。

## 准备工作 {#requirements}

- 主机：Ubuntu 22.04（x86）。
- 开发板：TaishanPi 3M。
- 连接 PC 和开发板的 USB 数据线，用于 ADB 传输文件（[ADB](../../getting-started/interfaces/adb.md)）。

### RKNN-LLM {#rknn-llm}

克隆 Rockchip 官方的开源仓库 [rknn-llm](https://github.com/airockchip/rknn-llm)：

```bash
git clone https://github.com/airockchip/rknn-llm.git
```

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

### 创建 RKLLM-Toolkit 环境 {#create-the-rkllm-toolkit-environment}

创建 `TaishanPi3-RKLLM-Toolkit` 环境（推荐 Python 3.10）：

```bash
# 创建环境
conda create -n TaishanPi3-RKLLM-Toolkit python=3.10

# 遇到 Proceed ([y]/n)? 输入 y
```

激活环境：

```bash
conda activate TaishanPi3-RKLLM-Toolkit
```

安装 RKLLM-Toolkit。`rknn-llm/rkllm-toolkit/packages/` 目录下按 Python 版本提供了几种 whl 文件：

1. `rkllm_toolkit-1.2.3-cp39-cp39-linux_x86_64.whl`
2. `rkllm_toolkit-1.2.3-cp310-cp310-linux_x86_64.whl`
3. `rkllm_toolkit-1.2.3-cp311-cp311-linux_x86_64.whl`
4. `rkllm_toolkit-1.2.3-cp312-cp312-linux_x86_64.whl`

这里的 Conda 环境使用 Python 3.10，所以选择带 `cp310-cp310` 的文件（Python 3.12 则用 `cp312-cp312`）：

```bash
# 使用阿里云镜像 https://mirrors.aliyun.com/pypi/simple
pip install rknn-llm/rkllm-toolkit/packages/rkllm_toolkit-1.2.3-cp310-cp310-linux_x86_64.whl -i https://mirrors.aliyun.com/pypi/simple
```

安装完成后退出 `TaishanPi3-RKLLM-Toolkit` 环境：

```bash
conda deactivate
```

### 创建 RKNN-Toolkit2 环境 {#create-the-rknn-toolkit2-environment}

创建 `TaishanPi3-RKNN-Toolkit2` 环境（推荐 Python 3.10）：

```bash
# 创建环境
conda create -n TaishanPi3-RKNN-Toolkit2 python=3.10

# 遇到 Proceed ([y]/n)? 输入 y
```

激活环境：

```bash
conda activate TaishanPi3-RKNN-Toolkit2
```

安装 RKNN-Toolkit2。根据 [multimodal demo README](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md) 的要求，版本至少为 2.3.2：

```bash
# 使用阿里云镜像 https://mirrors.aliyun.com/pypi/simple
pip install rknn-toolkit2 -i https://mirrors.aliyun.com/pypi/simple
```

安装完成后退出 `TaishanPi3-RKNN-Toolkit2` 环境：

```bash
conda deactivate
```

## 下载模型 {#download-the-model}

从 Hugging Face 或 ModelScope 下载 [Qwen3-VL-2B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct) 或 [Qwen3-VL-4B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct)。

1. 进入 `TaishanPi3-RKLLM-Toolkit` 环境：

   ```bash
   conda activate TaishanPi3-RKLLM-Toolkit
   ```

2. 安装 `git-lfs`：

   ```bash
   sudo apt update && sudo apt install git-lfs
   ```

3. 克隆模型。2B：

   ```bash
   git clone https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct

   # 或者使用国内的魔搭社区
   git clone https://www.modelscope.cn/Qwen/Qwen3-VL-2B-Instruct.git
   ```

   4B：

   ```bash
   git clone https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct

   # 或者使用国内的魔搭社区
   git clone https://www.modelscope.cn/Qwen/Qwen3-VL-4B-Instruct.git
   ```

## 模型转换 {#convert-the-model}

继续在 `TaishanPi3-RKLLM-Toolkit` 环境中操作，导出两个文件：

- LLM 部分（`.rkllm`）
- Vision 部分的 ONNX（`.onnx`）

进入 `rknn-llm/examples/multimodal_model_demo` 目录，避免 Python 脚本中的路径出错：

```bash
cd rknn-llm/examples/multimodal_model_demo
```

### 生成数据集文件 {#generate-the-dataset-file}

`rknn-llm/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py` 默认按 `qwen2_vl` 架构构建模型，而 Qwen3-VL 需要 `qwen3_vl` 架构。把脚本改为下面的内容，新版本同时兼容 Qwen2 和 Qwen3 的 API 差异：

```python
import torch
import os
import torchvision.transforms as T
from torchvision.transforms.functional import InterpolationMode
from PIL import Image
import json
import numpy as np
from tqdm import tqdm
from transformers import AutoModel, AutoTokenizer, AutoProcessor
import argparse

parser = argparse.ArgumentParser()
parser.add_argument('--path', type=str, default='Qwen/Qwen2-VL-2B-Instruct', help='model path', required=False)
args = parser.parse_args()

path = args.path

if "Qwen3" in path:
    from transformers import Qwen3VLForConditionalGeneration as ModelClass
else:
    from transformers import Qwen2VLForConditionalGeneration as ModelClass

model = ModelClass.from_pretrained(
    path, torch_dtype="auto", device_map="cpu",
    low_cpu_mem_usage=True,
    trust_remote_code=True).eval()

processor = AutoProcessor.from_pretrained(path)

datasets = json.load(open("data/datasets.json", 'r'))
for data in datasets:
    image_name = data["image"].split(".")[0]
    imgp = os.path.join(data["image_path"], data["image"])
    image = Image.open(imgp)

    conversation = [
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                },
                {"type": "text", "text": data["input"]},
            ],
        }
    ]
    text_prompt = processor.apply_chat_template(conversation, add_generation_prompt=True)
    inputs = processor(
        text=[text_prompt], images=[image], padding=True, return_tensors="pt"
    )
    inputs = inputs.to(model.device)
    inputs_embeds = model.get_input_embeddings()(inputs["input_ids"])
    pixel_values = inputs["pixel_values"].type(model.dtype)
    image_mask = inputs["input_ids"] == model.config.image_token_id
    image_embeds = model.visual(pixel_values, grid_thw=inputs["image_grid_thw"])
    if isinstance(image_embeds, tuple):
        image_embeds = image_embeds[0]
    image_embeds = image_embeds.to(inputs_embeds.device)
    inputs_embeds[image_mask] = image_embeds
    print("inputs_embeds", inputs_embeds.shape)
    os.makedirs("data/inputs_embeds/", exist_ok=True)
    np.save("data/inputs_embeds/{}".format(image_name), inputs_embeds.to(dtype=torch.float16).cpu().detach().numpy())

with open('data/inputs.json', 'w') as json_file:
    json_file.write('[\n')
    first = True
    for data in tqdm(datasets):
        input_embed = np.load(os.path.join("data/inputs_embeds", data["image"].split(".")[0]+'.npy'))
        target = data["target"]
        input_dict = {
            "input_embed": input_embed.tolist(),
            "target": target
        }
        if not first:
            json_file.write(',\n')
        else:
            first = False
        json.dump(input_dict, json_file)
    json_file.write('\n]')

print("Done")
```

差异如下：

```diff
diff --git a/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py b/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py
index 2229b9a..3ef824e 100644
--- a/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py
+++ b/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py
@@ -6,7 +6,7 @@ from PIL import Image
 import json
 import numpy as np
 from tqdm import tqdm
-from transformers import AutoModel, AutoTokenizer, AutoProcessor, Qwen2VLForConditionalGeneration
+from transformers import AutoModel, AutoTokenizer, AutoProcessor
 import argparse

 argparse = argparse.ArgumentParser()
@@ -14,7 +14,13 @@ argparse.add_argument('--path', type=str, default='Qwen/Qwen2-VL-2B-Instruct', h
 args = argparse.parse_args()

 path = args.path
-model = Qwen2VLForConditionalGeneration.from_pretrained(
+
+if "Qwen3" in path:
+    from transformers import Qwen3VLForConditionalGeneration as ModelClass
+else:
+    from transformers import Qwen2VLForConditionalGeneration as ModelClass
+
+model = ModelClass.from_pretrained(
     path, torch_dtype="auto", device_map="cpu",
     low_cpu_mem_usage=True,
     trust_remote_code=True).eval()
@@ -43,10 +49,13 @@ for data in datasets:
         text=[text_prompt], images=[image], padding=True, return_tensors="pt"
     )
     inputs = inputs.to(model.device)
-    inputs_embeds = model.model.embed_tokens(inputs["input_ids"])
-    pixel_values = inputs["pixel_values"].type(model.visual.get_dtype())
+    inputs_embeds = model.get_input_embeddings()(inputs["input_ids"])
+    pixel_values = inputs["pixel_values"].type(model.dtype)
     image_mask = inputs["input_ids"] == model.config.image_token_id
-    image_embeds = model.visual(pixel_values, grid_thw=inputs["image_grid_thw"]).to(inputs_embeds.device)
+    image_embeds = model.visual(pixel_values, grid_thw=inputs["image_grid_thw"])
+    if isinstance(image_embeds, tuple):
+        image_embeds = image_embeds[0]
+    image_embeds = image_embeds.to(inputs_embeds.device)
     inputs_embeds[image_mask] = image_embeds
     print("inputs_embeds", inputs_embeds.shape)
     os.makedirs("data/inputs_embeds/", exist_ok=True)
```

生成量化数据集。脚本读取 `data/datasets.json`，结合下载的模型生成 `data/inputs.json`。`--path` 使用**绝对路径**，指向克隆下来的模型目录。

2B：

```bash
python data/make_input_embeds_for_quantize.py \
    --path /home/lipeng/workspace/Qwen3-VL-2B-Instruct
```

4B：

```bash
python data/make_input_embeds_for_quantize.py \
    --path /home/lipeng/workspace/Qwen3-VL-4B-Instruct
```

### 导出 LLM 模型 {#export-the-llm}

2B：

```bash
python ./export/export_rkllm.py \
    --path /home/lipeng/workspace/Qwen3-VL-2B-Instruct \
    --target-platform rk3576 \
    --num_npu_core 2 \
    --quantized_dtype w8a8 \
    --device cpu
```

4B：

```bash
python ./export/export_rkllm.py \
    --path /home/lipeng/workspace/Qwen3-VL-4B-Instruct \
    --target-platform rk3576 \
    --num_npu_core 2 \
    --quantized_dtype w8a8 \
    --device cpu
```

- `--path`：**绝对路径**，指向克隆下来的模型目录，其中包含 `config.json`、`model.safetensors`、`tokenizer.json` 等文件。
- `--target-platform`：目标开发板的 SoC 型号。
- `--num_npu_core`：推理时使用的 NPU 核心数量。
- `--quantized_dtype`：量化精度类型。
  - **W8（Weights 8-bit）**：把模型权重从 FP16 压缩为 8 位整数，体积减半。
  - **A8（Activations 8-bit）**：计算过程中的激活值也用 8 位整数表示。
  - LCKFB 的 2B 教程认为 W8A8 相比 FP16 速度更快、内存占用更小，精度损失通常在可接受范围内。
- `--device`：PC 转换模型时使用的硬件。CPU 通常较慢，但最稳妥、兼容性最好。

导出后，当前目录下会生成一个 `rkllm/` 文件夹，存放导出的模型文件。

### 导出 ONNX {#export-onnx}

退出 `TaishanPi3-RKLLM-Toolkit` 环境，进入 `TaishanPi3-RKNN-Toolkit2` 环境：

```bash
conda deactivate
conda activate TaishanPi3-RKNN-Toolkit2
```

安装依赖（说明见 [README](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md)）：

```bash
# 安装 transformers 4.57.0
pip install transformers==4.57.0

# 安装 onnx 1.18.0
pip install onnx==1.18.0

# 安装系统依赖
sudo apt-get update && sudo apt-get install -y libgl1 libglib2.0-0 libsm6 libxext6
```

把 Vision 部分导出为 ONNX（`.onnx`）。2B：

```bash
python export/export_vision.py \
    --path=/home/lipeng/workspace/Qwen3-VL-2B-Instruct \
    --model_name=qwen3-vl \
    --height=448 \
    --width=448
```

4B：

```bash
python export/export_vision.py \
    --path=/home/lipeng/workspace/Qwen3-VL-4B-Instruct \
    --model_name=qwen3-vl \
    --height=448 \
    --width=448
```

会在当前目录的 `onnx` 文件夹（`rknn-llm/examples/multimodal_model_demo/onnx/`）中生成 `qwen3-vl_vision.onnx`。

### 转换 RKNN 模型 {#convert-to-rknn}

继续在 `TaishanPi3-RKNN-Toolkit2` 环境中，把刚导出的 `.onnx` 模型转换为 `.rknn` 格式的视觉模型：

```bash
python export/export_vision_rknn.py \
	--path=./onnx/qwen3-vl_vision.onnx \
	--model_name=qwen3-vl \
	--target-platform=rk3576 \
	--height=448 \
	--width=448
```

:::note
Qwen3-VL 系列模型的 `model_name` 直接使用 `qwen3-vl`。
:::

## 编译 demo（C++） {#build-the-demo}

Rockchip 官方的 [multimodal demo](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md) 用 C++ 编写，可以通过两个脚本编译（把交叉编译器路径换成实际路径）：

1. `rknn-llm/examples/multimodal_model_demo/deploy/build-linux.sh`
2. `rknn-llm/examples/multimodal_model_demo/deploy/build-android.sh`

编译后在 `deploy` 目录下生成 `install/demo_Linux_aarch64` 或 `install/demo_Android_aarch64`。

### 退出环境 {#leave-the-environment}

```bash
conda deactivate
```

命令行前面重新出现 `(base)` 即可。

### 安装交叉编译器 {#install-the-cross-compiler}

demo 在 PC 上编译、在 TaishanPi 3M 上运行，直接用 `apt` 安装 `aarch64-linux-gnu` 工具链：

```bash
sudo apt update && \
sudo apt install -y cmake make gcc-aarch64-linux-gnu g++-aarch64-linux-gnu
```

### 修改编译脚本 {#modify-the-build-script}

让编译脚本使用刚安装的交叉编译器。把 `rknn-llm/examples/multimodal_model_demo/deploy/build-linux.sh` 改为：

```bash
set -e
rm -rf build
mkdir build && cd build

cmake .. -DCMAKE_CXX_COMPILER=aarch64-linux-gnu-g++  \
        -DCMAKE_C_COMPILER=aarch64-linux-gnu-gcc \
        -DCMAKE_BUILD_TYPE=Release \
        -DCMAKE_SYSTEM_NAME=Linux \
        -DCMAKE_SYSTEM_PROCESSOR=aarch64 \

make -j8
make install
```

差异如下：

```diff
diff --git a/examples/multimodal_model_demo/deploy/build-linux.sh b/examples/multimodal_model_demo/deploy/build-linux.sh
index c75d9c5..1c9b6b0 100755
--- a/examples/multimodal_model_demo/deploy/build-linux.sh
+++ b/examples/multimodal_model_demo/deploy/build-linux.sh
@@ -2,9 +2,8 @@ set -e
 rm -rf build
 mkdir build && cd build

-GCC_COMPILER=~/opts/gcc-arm-10.2-2020.11-x86_64-aarch64-none-linux-gnu
-cmake .. -DCMAKE_CXX_COMPILER=${GCC_COMPILER}/bin/aarch64-none-linux-gnu-g++  \
-        -DCMAKE_C_COMPILER=${GCC_COMPILER}/bin/aarch64-none-linux-gnu-gcc \
+cmake .. -DCMAKE_CXX_COMPILER=aarch64-linux-gnu-g++  \
+        -DCMAKE_C_COMPILER=aarch64-linux-gnu-gcc \
         -DCMAKE_BUILD_TYPE=Release \
         -DCMAKE_SYSTEM_NAME=Linux \
         -DCMAKE_SYSTEM_PROCESSOR=aarch64 \
```

### 编译 {#build}

进入目录：

```bash
cd rknn-llm/examples/multimodal_model_demo/deploy
```

运行编译脚本：

```bash
./build-linux.sh
```

最终生成的 `install/` 目录如下：

```text
`-- demo_Linux_aarch64
    |-- demo # 最终可执行文件
    |-- demo.jpg # 多模态测试的图片
    |-- imgenc
    `-- lib # 所需要的一些依赖文件
        |-- librkllmrt.so
        `-- librknnrt.so

2 directories, 5 files
```

## 板端运行 {#run-on-the-board}

需要传到开发板上的文件（4B 模型把 `2b` 换成 `4b`）：

- `rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64`
- `rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-2b-instruct_w8a8_rk3576.rkllm`
- `rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn`

在开发板上创建一个目录存放这些文件。2B：

```bash
mkdir ~/qwen3-vl-2b-instruct
```

4B：

```bash
mkdir ~/qwen3-vl-4b-instruct
```

### 传输 install 文件夹 {#copy-the-install-folder}

推荐使用 ADB，TaishanPi 3M 默认开启 ADB（[ADB](../../getting-started/interfaces/adb.md)）；也可以用 microSD 卡、SSH 或 U 盘。

推送整个 `install/demo_Linux_aarch64` 目录。2B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64 /home/lckfb/qwen3-vl-2b-instruct/
```

4B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64 /home/lckfb/qwen3-vl-4b-instruct/
```

### 传输模型到板端 {#copy-the-models-to-the-board}

推送 `.rkllm` 模型。2B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-2b-instruct_w8a8_rk3576.rkllm /home/lckfb/qwen3-vl-2b-instruct/
```

4B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-4b-instruct_w8a8_rk3576.rkllm /home/lckfb/qwen3-vl-4b-instruct/
```

推送 `qwen3-vl_vision_rk3576.rknn` 模型。2B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn /home/lckfb/qwen3-vl-2b-instruct/
```

4B：

```bash
adb push rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn /home/lckfb/qwen3-vl-4b-instruct/
```

开发板上的目录结构如下（以 4B 为例；2B 的目录名为 `qwen3-vl-2b-instruct`，模型文件为 `qwen3-vl-2b-instruct_w8a8_rk3576.rkllm`）：

```text
qwen3-vl-4b-instruct/
├── demo_Linux_aarch64
│   ├── demo
│   ├── demo.jpg
│   ├── imgenc
│   └── lib
│       ├── librkllmrt.so
│       └── librknnrt.so
├── qwen3-vl-4b-instruct_w8a8_rk3576.rkllm
└── qwen3-vl_vision_rk3576.rknn

3 directories, 7 files
```

### 板端运行 {#run}

在 TaishanPi 3M 的终端中进入 `demo_Linux_aarch64/` 目录。2B：

```bash
# 进入目录
cd /home/lckfb/qwen3-vl-2b-instruct/demo_Linux_aarch64/
```

4B：

```bash
# 进入目录
cd /home/lckfb/qwen3-vl-4b-instruct/demo_Linux_aarch64/
```

设置动态库路径（当前目录下的 `./lib`）：

```bash
# 设置动态库路径（非常重要，否则会报错）
export LD_LIBRARY_PATH=./lib:$LD_LIBRARY_PATH
```

:::tip
如果想查看性能数据，再设置 `export RKLLM_LOG_LEVEL=1`。
:::

给 demo 加上可执行权限：

```bash
sudo chmod +x demo
```

运行 demo。用法：`./demo [图片] [视觉模型] [语言模型] [生成长度] [上下文长度] [NPU核心数] [特殊Prompt标记...]`。模型在上一级目录，所以用 `../`。

2B：

```bash
./demo demo.jpg \
  ../qwen3-vl_vision_rk3576.rknn \
  ../qwen3-vl-2b-instruct_w8a8_rk3576.rkllm \
  256 2048 2 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

4B：

```bash
./demo demo.jpg \
  ../qwen3-vl_vision_rk3576.rknn \
  ../qwen3-vl-4b-instruct_w8a8_rk3576.rkllm \
  2048 4096 2 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

`"<|vision_start|>"`、`"<|vision_end|>"`、`"<|image_pad|>"` 是视觉/多模态大模型输入中的特殊占位符（token）：

- `"<|vision_start|>"`：视觉片段开始标记（Visual Start Token），表示图片信息在输入序列中的起始位置。
- `"<|vision_end|>"`：视觉片段结束标记（Visual End Token），表示图片信息到此结束。
- `"<|image_pad|>"`：视觉内容补齐占位符（Image Padding Token）。多张图片批量推理时，图片的 patch/token 长度不一致，用它补齐到相同长度。

也就是告诉大模型图片内容从哪开始、到哪结束、没填满时用什么补齐。

模型加载成功后即可问答，终端会输出模型对 `demo.jpg` 的描述或回答。

### 性能 {#performance}

LCKFB 报告的 2B 模型数据（W8A8，使用上面的 2B 命令，`RKLLM_LOG_LEVEL=1`），提问让模型用 C 语言写 hello world 程序：预填充 15 个 token，32.21 tokens/s；生成 188 个 token，6.86 tokens/s；峰值内存 2.93 GB。4B 教程没有给出数据。
