---
title: RKLLM 快速上手
sidebar_label: RKLLM 快速上手
description: 用 RKLLM 多模态 demo，在 TaishanPi 3M 的 NPU 上运行 Rockchip 模型库中预转换好的 Qwen3-VL-2B 模型。
---

# RKLLM 快速上手 {#rkllm-quick-start}

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：RKLLM快速上手](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/rkllm-quick-start.html)

本页直接使用 Rockchip 官方模型库（Model Zoo）中预转换好的模型，在 JLCLab TaishanPi 3M 上运行，不需要自己转换就能体验 RKLLM 多模态 demo。如需自己转换模型，见 [Qwen3-VL 2B 与 4B 部署](qwen3-vl.md)。NPU 及其他运行时的介绍见[使用 NPU](../npu.md)。

## 下载模型资源 {#download-the-model-files}

- **官方下载地址：** https://console.box.lenovo.com/l/l0tXb8
- **提取密码：** `rkllm`

进入后下载：

- **整个目录** `rkllm_model_zoo/quickstart/demo_Linux_aarch64/`
- `rkllm_model_zoo/1.2.3/RK3576/Qwen3-VL-2B/` 目录下的**两个文件**：
  - `qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm`
  - `qwen3-vl-2b_vision_rk3576.rknn`

## 向开发板推送文件 {#copy-the-files-to-the-board}

推荐使用 ADB。TaishanPi 3M 默认开启 ADB，只需在电脑端配置（[ADB](../../getting-started/interfaces/adb.md)）。

创建一个目录存放推送的文件：

```bash
adb shell mkdir -p /home/lckfb/rkllm_demo
```

把下载的 demo 目录推送到开发板的 `/home/lckfb/rkllm_demo/` 下：

```bash
# 推送 demo_Linux_aarch64 整个目录到板子的 /home/lckfb/rkllm_demo/ 下
adb push quickstart/demo_Linux_aarch64/ /home/lckfb/rkllm_demo/
```

把两个模型文件（`.rknn` 和 `.rkllm`）推送到同一目录：

```bash
adb push 1.2.3/RK3576/Qwen3-VL-2B/qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm /home/lckfb/rkllm_demo/
adb push 1.2.3/RK3576/Qwen3-VL-2B/qwen3-vl-2b_vision_rk3576.rknn /home/lckfb/rkllm_demo/
```

开发板上最终的文件结构：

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

## 板端运行模型 {#run-the-model-on-the-board}

在 TaishanPi 3M 的终端中进入 `/home/lckfb/rkllm_demo/demo_Linux_aarch64/` 目录：

```bash
# 进入目录
cd /home/lckfb/rkllm_demo/demo_Linux_aarch64/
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

运行 demo。用法：`./demo [图片] [视觉模型] [语言模型] [生成长度] [上下文长度] [NPU核心数] [特殊Prompt标记...]`。

:::note
模型在上一级目录，所以用 `../`。
:::

```bash
./demo demo.jpg \
  ../qwen3-vl-2b_vision_rk3576.rknn \
  ../qwen3-vl-2b-instruct_w4a16_g128_rk3576.rkllm \
  2048 4096 3 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

在 LCKFB 的日志中，这条命令还会打印 `E RKNN: ... rknn_set_core_mask: unavailable core mask found for current platform! max core mask = 3`，demo 仍能正常加载和运行。

`"<|vision_start|>"`、`"<|vision_end|>"`、`"<|image_pad|>"` 是视觉/多模态大模型输入中的特殊占位符（token）：

- `"<|vision_start|>"`：视觉片段开始标记（Visual Start Token），表示图片信息在输入序列中的起始位置。
- `"<|vision_end|>"`：视觉片段结束标记（Visual End Token），表示图片信息到此结束。
- `"<|image_pad|>"`：视觉内容补齐占位符（Image Padding Token）。多张图片批量推理时，图片的 patch/token 长度不一致，用它补齐到相同长度。

也就是告诉大模型图片内容从哪开始、到哪结束、没填满时用什么补齐。

模型加载成功后，demo 会列出预设问题（例如 `[0] <image>What is in the image?`），输入序号或自己的问题即可。终端会输出模型对 `demo.jpg` 的描述或回答，可以打开 `demo.jpg` 对照。

## 性能 {#performance}

LCKFB 报告的数据（上面的命令，`RKLLM_LOG_LEVEL=1`，询问 `demo.jpg` 内容的预设问题）：预填充 211 个 token，82.86 tokens/s；生成 347 个 token，7.41 tokens/s；峰值内存 2.61 GB。
