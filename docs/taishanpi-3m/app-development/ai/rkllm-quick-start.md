---
title: RKLLM quick start
sidebar_label: RKLLM quick start
description: Run a pre-converted Qwen3-VL-2B model from Rockchip's model zoo on the NPU of the TaishanPi 3M with the RKLLM multimodal demo.
---

# RKLLM quick start {#rkllm-quick-start}

**Applies to:** vendor Debian 12 image, not tested on Armbian · **Source:** [LCKFB wiki: RKLLM quick start](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/rkllm-quick-start.html)

This page runs a pre-converted model from Rockchip's model zoo on the JLCLab TaishanPi 3M, to try the RKLLM multimodal demo without converting anything. To convert a model yourself, see [Qwen3-VL 2B and 4B deployment](qwen3-vl.md). Background on the NPU and the other runtimes: [Using the NPU](../npu.md).

## Download the model files {#download-the-model-files}

- **Download link:** https://console.box.lenovo.com/l/l0tXb8
- **Fetch code:** `rkllm`

From there, download:

- the **whole directory** `rkllm_model_zoo/quickstart/demo_Linux_aarch64/`
- **two files** from `rkllm_model_zoo/1.2.3/RK3576/Qwen3-VL-2B/`:
  - `qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm`
  - `qwen3-vl-2b_vision_rk3576.rknn`

## Copy the files to the board {#copy-the-files-to-the-board}

ADB is the suggested way. The TaishanPi 3M has ADB on by default; only the PC needs setting up ([ADB](../../getting-started/interfaces/adb.md)).

Create a directory for the files:

```bash
adb shell mkdir -p /home/lckfb/rkllm_demo
```

Push the downloaded demo directory to `/home/lckfb/rkllm_demo/` on the board:

```bash
# Push the whole demo_Linux_aarch64 directory to /home/lckfb/rkllm_demo/ on the board
adb push quickstart/demo_Linux_aarch64/ /home/lckfb/rkllm_demo/
```

Push the two model files, the `.rknn` and the `.rkllm`, to the same directory:

```bash
adb push 1.2.3/RK3576/Qwen3-VL-2B/qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm /home/lckfb/rkllm_demo/
adb push 1.2.3/RK3576/Qwen3-VL-2B/qwen3-vl-2b_vision_rk3576.rknn /home/lckfb/rkllm_demo/
```

On the board the files are then laid out like this:

```text
/home/lckfb/rkllm_demo/
├── demo_Linux_aarch64
│   ├── demo
│   ├── demo.jpg
│   ├── imgenc
│   └── lib
│       ├── librkllmrt.so
│       └── librknnrt.so
├── qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm
└── qwen3-vl-2b_vision_rk3576.rknn
```

## Run the model on the board {#run-the-model-on-the-board}

On the TaishanPi 3M terminal, enter `/home/lckfb/rkllm_demo/demo_Linux_aarch64/`:

```bash
# Enter the directory
cd /home/lckfb/rkllm_demo/demo_Linux_aarch64/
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

Run the demo. Usage: `./demo [image] [vision model] [language model] [max new tokens] [context length] [NPU cores] [special prompt tokens...]`.

:::note
The models are one directory up, hence `../`.
:::

```bash
./demo demo.jpg \
  ../qwen3-vl-2b_vision_rk3576.rknn \
  ../qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm \
  2048 4096 3 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

In the vendor's log this command also prints `E RKNN: ... rknn_set_core_mask: unavailable core mask found for current platform! max core mask = 3`; the demo still loads and runs.

The three strings `"<|vision_start|>"`, `"<|vision_end|>"` and `"<|image_pad|>"` are special placeholder tokens in the input of a vision or multimodal model:

- `"<|vision_start|>"` (visual start token): marks where the image content starts in the input sequence.
- `"<|vision_end|>"` (visual end token): marks where the image content ends.
- `"<|image_pad|>"` (image padding token): when several images are processed in a batch their patch or token lengths differ; this token pads them to the same length.

Together they tell the model where the image starts, where it ends, and what fills the unused space.

Once the model is loaded, the demo lists preset questions (for example `[0] <image>What is in the image?`); type a number or your own question. The terminal prints the model's description of `demo.jpg` or its answer. Open `demo.jpg` to compare.

## Performance {#performance}

LCKFB reports, for this command with `RKLLM_LOG_LEVEL=1` and the preset question about `demo.jpg`: prefill of 211 tokens at 82.86 tokens/s, generation of 347 tokens at 7.41 tokens/s, peak memory use 2.61 GB.
