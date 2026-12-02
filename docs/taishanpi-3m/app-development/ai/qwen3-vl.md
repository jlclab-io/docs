---
title: Qwen3-VL 2B and 4B deployment
sidebar_label: Qwen3-VL 2B and 4B
description: Convert the Qwen3-VL-2B or Qwen3-VL-4B vision language model with RKNN-Toolkit2 and RKLLM-Toolkit on an x86 PC and run it on the NPU of the TaishanPi 3M.
---

# Qwen3-VL 2B and 4B deployment {#qwen3-vl}

**Applies to:** LCKFB vendor images (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Qwen3-VL-2B full deployment](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-2b-deploy.html), [LCKFB wiki: Qwen3-VL-4B full deployment](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-4b-deploy.html)

Qwen3-VL is a multimodal vision language model released by Alibaba's Qwen team on 24 September 2025. The 2B and 4B models are the small, lightweight members of the family. This page converts either one on an x86 PC and runs it on the NPU of the JLCLab TaishanPi 3M. The steps are the same for both sizes; where a command differs, both versions are given. To try a pre-converted model first, see [RKLLM quick start](rkllm-quick-start.md). Background on the NPU and the other runtimes: [Using the NPU](../npu.md).

To run on the NPU, the model is converted into two files:

- **`.rknn` file**: the **visual encoder**, which turns the image into feature vectors.
- **`.rkllm` file**: the **large language model (LLM)**, which reads the image features and generates the text.

Two Rockchip tools do the conversion:

- **RKNN-Toolkit2** converts the vision part to the `.rknn` format the NPU runs.
- **RKLLM-Toolkit** quantizes and converts the language model part to the `.rkllm` format.

On the board a third Rockchip component runs the model:

- **RKLLM-Runtime**, the inference engine (a C++ library) on the board's Linux system. It loads both model files and runs them on the NPU through the NPU driver.

## Workflow {#workflow}

On the PC (Ubuntu 22.04, x86), starting from the original model downloaded from Hugging Face or ModelScope:

1. Vision path, with RKNN-Toolkit2: `export_vision.py` exports the vision part to `.onnx`, then `export_vision_rknn.py` converts it to `.rknn`.
2. Language path, with RKLLM-Toolkit: `make_input_embeds_for_quantize.py` builds the quantization dataset `inputs.json`, then `export_rkllm.py` quantizes and exports the `.rkllm` file (for example W8A8).

The `.rknn` file, the `.rkllm` file and the demo are copied to the board (ADB, SSH, microSD card or USB drive). There RKLLM-Runtime (`librkllmrt.so` and the NPU driver) loads the `.rknn` file for image encoding and the `.rkllm` file for text inference, then turns the image into features and the features into generated text.

## Requirements {#requirements}

- Host PC: Ubuntu 22.04 (x86).
- Board: TaishanPi 3M.
- A USB data cable between the PC and the board for ADB ([ADB](../../getting-started/interfaces/adb.md)).

### RKNN-LLM {#rknn-llm}

Clone Rockchip's open source [rknn-llm](https://github.com/airockchip/rknn-llm) repository:

```bash
git clone https://github.com/airockchip/rknn-llm.git
```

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

### Create the RKLLM-Toolkit environment {#create-the-rkllm-toolkit-environment}

Create the `TaishanPi3-RKLLM-Toolkit` environment with Python 3.10:

```bash
# Create the environment
conda create -n TaishanPi3-RKLLM-Toolkit python=3.10

# At "Proceed ([y]/n)?" type y
```

Activate it:

```bash
conda activate TaishanPi3-RKLLM-Toolkit
```

Install RKLLM-Toolkit. `rknn-llm/rkllm-toolkit/packages/` has one wheel per Python version:

1. `rkllm_toolkit-1.2.3-cp39-cp39-linux_x86_64.whl`
2. `rkllm_toolkit-1.2.3-cp310-cp310-linux_x86_64.whl`
3. `rkllm_toolkit-1.2.3-cp311-cp311-linux_x86_64.whl`
4. `rkllm_toolkit-1.2.3-cp312-cp312-linux_x86_64.whl`

The environment uses Python 3.10, so pick the `cp310-cp310` file (with Python 3.12 it would be `cp312-cp312`):

```bash
# Uses the Aliyun mirror https://mirrors.aliyun.com/pypi/simple
pip install rknn-llm/rkllm-toolkit/packages/rkllm_toolkit-1.2.3-cp310-cp310-linux_x86_64.whl -i https://mirrors.aliyun.com/pypi/simple
```

Leave the `TaishanPi3-RKLLM-Toolkit` environment:

```bash
conda deactivate
```

### Create the RKNN-Toolkit2 environment {#create-the-rknn-toolkit2-environment}

Create the `TaishanPi3-RKNN-Toolkit2` environment with Python 3.10:

```bash
# Create the environment
conda create -n TaishanPi3-RKNN-Toolkit2 python=3.10

# At "Proceed ([y]/n)?" type y
```

Activate it:

```bash
conda activate TaishanPi3-RKNN-Toolkit2
```

Install RKNN-Toolkit2. The [multimodal demo README](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md) requires version 2.3.2 or later:

```bash
# Uses the Aliyun mirror https://mirrors.aliyun.com/pypi/simple
pip install rknn-toolkit2 -i https://mirrors.aliyun.com/pypi/simple
```

Leave the `TaishanPi3-RKNN-Toolkit2` environment:

```bash
conda deactivate
```

## Download the model {#download-the-model}

Download [Qwen3-VL-2B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct) or [Qwen3-VL-4B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct) from Hugging Face or ModelScope.

1. Enter the `TaishanPi3-RKLLM-Toolkit` environment:

   ```bash
   conda activate TaishanPi3-RKLLM-Toolkit
   ```

2. Install `git-lfs`:

   ```bash
   sudo apt update && sudo apt install git-lfs
   ```

3. Clone the model. For 2B:

   ```bash
   git clone https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct

   # or from ModelScope
   git clone https://www.modelscope.cn/Qwen/Qwen3-VL-2B-Instruct.git
   ```

   For 4B:

   ```bash
   git clone https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct

   # or from ModelScope
   git clone https://www.modelscope.cn/Qwen/Qwen3-VL-4B-Instruct.git
   ```

## Convert the model {#convert-the-model}

Stay in the `TaishanPi3-RKLLM-Toolkit` environment. Two files are exported here:

- the LLM part (`.rkllm`)
- the vision part as ONNX (`.onnx`)

Enter `rknn-llm/examples/multimodal_model_demo`, so that the paths inside the Python scripts resolve:

```bash
cd rknn-llm/examples/multimodal_model_demo
```

### Generate the dataset file {#generate-the-dataset-file}

The script `rknn-llm/examples/multimodal_model_demo/data/make_input_embeds_for_quantize.py` builds the model with the `qwen2_vl` architecture by default. Qwen3-VL needs `qwen3_vl`, so change the script as below. The new version handles the API differences of both Qwen2 and Qwen3.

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

The changes:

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

Generate the quantization dataset. The script reads `data/datasets.json`, combines it with the downloaded model and writes `data/inputs.json`. `--path` is the **absolute path** of the cloned model directory.

For 2B:

```bash
python data/make_input_embeds_for_quantize.py \
    --path /home/lipeng/workspace/Qwen3-VL-2B-Instruct
```

For 4B:

```bash
python data/make_input_embeds_for_quantize.py \
    --path /home/lipeng/workspace/Qwen3-VL-4B-Instruct
```

### Export the LLM {#export-the-llm}

For 2B:

```bash
python ./export/export_rkllm.py \
    --path /home/lipeng/workspace/Qwen3-VL-2B-Instruct \
    --target-platform rk3576 \
    --num_npu_core 2 \
    --quantized_dtype w8a8 \
    --device cpu
```

For 4B:

```bash
python ./export/export_rkllm.py \
    --path /home/lipeng/workspace/Qwen3-VL-4B-Instruct \
    --target-platform rk3576 \
    --num_npu_core 2 \
    --quantized_dtype w8a8 \
    --device cpu
```

- `--path`: the **absolute path** of the cloned model directory, which holds `config.json`, `model.safetensors`, `tokenizer.json` and the other files.
- `--target-platform`: the SoC of the target board.
- `--num_npu_core`: the number of NPU cores used for inference.
- `--quantized_dtype`: the quantization type.
  - **W8 (weights 8-bit)**: the weights are stored as 8-bit integers instead of FP16, which halves the size.
  - **A8 (activations 8-bit)**: the intermediate activations are also 8-bit integers during computation.
  - LCKFB's 2B guide describes W8A8 as faster than FP16 with lower memory use, usually with an acceptable accuracy loss.
- `--device`: the hardware the PC uses for the conversion. The CPU is usually slower but the safest and most compatible choice.

The exported model is written to a new `rkllm/` folder in the current directory.

### Export ONNX {#export-onnx}

Leave the `TaishanPi3-RKLLM-Toolkit` environment and enter `TaishanPi3-RKNN-Toolkit2`:

```bash
conda deactivate
conda activate TaishanPi3-RKNN-Toolkit2
```

Install the dependencies (details in the [README](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md)):

```bash
# Install transformers 4.57.0
pip install transformers==4.57.0

# Install onnx 1.18.0
pip install onnx==1.18.0

# Install the system dependencies
sudo apt-get update && sudo apt-get install -y libgl1 libglib2.0-0 libsm6 libxext6
```

Export the vision part to ONNX (`.onnx`). For 2B:

```bash
python export/export_vision.py \
    --path=/home/lipeng/workspace/Qwen3-VL-2B-Instruct \
    --model_name=qwen3-vl \
    --height=448 \
    --width=448
```

For 4B:

```bash
python export/export_vision.py \
    --path=/home/lipeng/workspace/Qwen3-VL-4B-Instruct \
    --model_name=qwen3-vl \
    --height=448 \
    --width=448
```

This writes `qwen3-vl_vision.onnx` to the `onnx` folder of the current directory (`rknn-llm/examples/multimodal_model_demo/onnx/`).

### Convert to RKNN {#convert-to-rknn}

Still in the `TaishanPi3-RKNN-Toolkit2` environment, convert the `.onnx` model to the `.rknn` vision model:

```bash
python export/export_vision_rknn.py \
	--path=./onnx/qwen3-vl_vision.onnx \
	--model_name=qwen3-vl \
	--target-platform=rk3576 \
	--height=448 \
	--width=448
```

:::note
For Qwen3-VL models, use `qwen3-vl` as `model_name`.
:::

## Build the demo (C++) {#build-the-demo}

Rockchip's [multimodal demo](https://github.com/airockchip/rknn-llm/blob/main/examples/multimodal_model_demo/README.md) is written in C++. Two scripts build it (set the cross compiler path to your own):

1. `rknn-llm/examples/multimodal_model_demo/deploy/build-linux.sh`
2. `rknn-llm/examples/multimodal_model_demo/deploy/build-android.sh`

They create `install/demo_Linux_aarch64` or `install/demo_Android_aarch64` in the `deploy` directory.

### Leave the environment {#leave-the-environment}

```bash
conda deactivate
```

The prompt shows `(base)` again.

### Install the cross compiler {#install-the-cross-compiler}

The demo is built on the PC and runs on the TaishanPi 3M, so install the `aarch64-linux-gnu` toolchain with `apt`:

```bash
sudo apt update && \
sudo apt install -y cmake make gcc-aarch64-linux-gnu g++-aarch64-linux-gnu
```

### Modify the build script {#modify-the-build-script}

Point the build script at the installed cross compiler. Change `rknn-llm/examples/multimodal_model_demo/deploy/build-linux.sh` to:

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

The changes:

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

### Build {#build}

Enter the directory:

```bash
cd rknn-llm/examples/multimodal_model_demo/deploy
```

Run the build script:

```bash
./build-linux.sh
```

The result in `install/`:

```text
`-- demo_Linux_aarch64
    |-- demo # the executable
    |-- demo.jpg # test image for the multimodal demo
    |-- imgenc
    `-- lib # runtime libraries
        |-- librkllmrt.so
        `-- librknnrt.so

2 directories, 5 files
```

## Run on the board {#run-on-the-board}

Copy these to the board (replace `2b` with `4b` for the 4B model):

- `rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64`
- `rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-2b-instruct_w8a8_rk3576.rkllm`
- `rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn`

On the board, create a directory for them. For 2B:

```bash
mkdir ~/qwen3-vl-2b-instruct
```

For 4B:

```bash
mkdir ~/qwen3-vl-4b-instruct
```

### Copy the install folder {#copy-the-install-folder}

ADB is the suggested way; the TaishanPi 3M has ADB on by default ([ADB](../../getting-started/interfaces/adb.md)). A microSD card, SSH or a USB drive also work.

Push the whole `install/demo_Linux_aarch64` directory. For 2B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64 /home/lckfb/qwen3-vl-2b-instruct/
```

For 4B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/deploy/install/demo_Linux_aarch64 /home/lckfb/qwen3-vl-4b-instruct/
```

### Copy the models to the board {#copy-the-models-to-the-board}

Push the `.rkllm` model. For 2B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-2b-instruct_w8a8_rk3576.rkllm /home/lckfb/qwen3-vl-2b-instruct/
```

For 4B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/rkllm/qwen3-vl-4b-instruct_w8a8_rk3576.rkllm /home/lckfb/qwen3-vl-4b-instruct/
```

Push the `qwen3-vl_vision_rk3576.rknn` model. For 2B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn /home/lckfb/qwen3-vl-2b-instruct/
```

For 4B:

```bash
adb push rknn-llm/examples/multimodal_model_demo/rknn/qwen3-vl_vision_rk3576.rknn /home/lckfb/qwen3-vl-4b-instruct/
```

The directory on the board then looks like this (4B shown; the 2B directory has `qwen3-vl-2b-instruct` and `qwen3-vl-2b-instruct_w8a8_rk3576.rkllm` instead):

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

### Run {#run}

On the TaishanPi 3M terminal, enter the `demo_Linux_aarch64/` directory. For 2B:

```bash
# Enter the directory
cd /home/lckfb/qwen3-vl-2b-instruct/demo_Linux_aarch64/
```

For 4B:

```bash
# Enter the directory
cd /home/lckfb/qwen3-vl-4b-instruct/demo_Linux_aarch64/
```

Set the library path to `./lib`:

```bash
# Set the library path (required, otherwise the demo fails)
export LD_LIBRARY_PATH=./lib:$LD_LIBRARY_PATH
```

:::tip
To print performance figures, also set `export RKLLM_LOG_LEVEL=1`.
:::

Make the demo executable:

```bash
sudo chmod +x demo
```

Run the demo. Usage: `./demo [image] [vision model] [language model] [max new tokens] [context length] [NPU cores] [special prompt tokens...]`. The models are one directory up, hence `../`.

For 2B:

```bash
./demo demo.jpg \
  ../qwen3-vl_vision_rk3576.rknn \
  ../qwen3-vl-2b-instruct_w8a8_rk3576.rkllm \
  256 2048 2 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

For 4B:

```bash
./demo demo.jpg \
  ../qwen3-vl_vision_rk3576.rknn \
  ../qwen3-vl-4b-instruct_w8a8_rk3576.rkllm \
  2048 4096 2 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

The three strings `"<|vision_start|>"`, `"<|vision_end|>"` and `"<|image_pad|>"` are special placeholder tokens in the input of a vision or multimodal model:

- `"<|vision_start|>"` (visual start token): marks where the image content starts in the input sequence.
- `"<|vision_end|>"` (visual end token): marks where the image content ends.
- `"<|image_pad|>"` (image padding token): when several images are processed in a batch their patch or token lengths differ; this token pads them to the same length.

Together they tell the model where the image starts, where it ends, and what fills the unused space.

Once the model is loaded, ask questions at the prompt. The terminal prints the model's description of `demo.jpg` or its answer.

### Performance {#performance}

LCKFB reports for the 2B model (W8A8, run with the 2B command above, `RKLLM_LOG_LEVEL=1`), for a text question asking for a C hello world program: prefill of 15 tokens at 32.21 tokens/s, generation of 188 tokens at 6.86 tokens/s, peak memory use 2.93 GB. The 4B guide gives no figures.
