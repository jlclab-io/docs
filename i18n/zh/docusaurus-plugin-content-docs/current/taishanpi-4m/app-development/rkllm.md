---
title: 在 TaishanPi 4M 上运行 RKLLM
sidebar_label: RKLLM 快速上手
description: 在 JLCLab TaishanPi 4M 的 NPU 上用 Rockchip RKLLM 运行预转换的 Qwen3.5 视觉语言模型。
---

# RKLLM 快速上手 {#rkllm-quick-start}

**适用于：** 原厂 Debian 12 镜像；Armbian 见[使用 NPU](./npu.md) · **来源：** [LCKFB wiki：RKLLM 快速上手](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/ai/rkllm-quick-start.html)

本页在 JLCLab TaishanPi 4M 的 NPU 上运行 Rockchip RKLLM Model Zoo 里的预转换模型：让 Qwen3.5-0.8B 视觉语言模型描述一张图片。

## 下载 {#download}

从 Rockchip 的 Model Zoo 分享（[console.box.lenovo.com](https://console.box.lenovo.com/l/l0tXb8)，提取密码 `rkllm`）下载：

- `rkllm_model_zoo` 里的整个 `Quickstart/demo_Linux_aarch64/` 目录；
- `rkllm_model_zoo/<version>/RK3588/Qwen3.5-0.8B/` 下的两个文件：`Qwen3.5-0.8B_w8a8_rk3588.rkllm` 和 `Qwen3.5-0.8B_vision_rk3588.rknn`。

## 推送到开发板 {#copy-to-the-board}

LCKFB 用 [ADB](../getting-started/interfaces/adb.md) 推送。把 `<user>` 换成镜像的登录用户（原厂 Debian 镜像上是 `lckfb`）：

```bash
adb shell mkdir -p /home/<user>/rkllm_demo
adb push demo_Linux_aarch64 /home/<user>/rkllm_demo
adb push Qwen3.5-0.8B/Qwen3.5-0.8B_vision_rk3588.rknn /home/<user>/rkllm_demo
adb push Qwen3.5-0.8B/Qwen3.5-0.8B_w8a8_rk3588.rkllm /home/<user>/rkllm_demo
```

## 运行 {#run}

在开发板上：

```bash
cd /home/<user>/rkllm_demo/demo_Linux_aarch64/
export LD_LIBRARY_PATH=./lib:$LD_LIBRARY_PATH
sudo chmod +x demo
```

动态库路径必须设置，否则 demo 会报错。想看性能数据，再加上 `export RKLLM_LOG_LEVEL=1`。

用法：
`./demo [图片] [视觉模型] [语言模型] [生成长度] [上下文长度] [NPU核心数] [开发板型号] [特殊Prompt标记...]`。
模型在上一级目录，所以用 `../`：

```bash
./demo demo.jpg \
  ../Qwen3.5-0.8B_vision_rk3588.rknn \
  ../Qwen3.5-0.8B_w8a8_rk3588.rkllm \
  2048 4096 3 rk3588 "<|vision_start|>" "<|vision_end|>" "<|image_pad|>"
```

最后三个参数是模型的特殊占位符：图片内容从哪里开始、到哪里结束，以及把多张图片的 token 长度补齐用的填充符。

运行起来后可以进行问答，终端会输出模型对 `demo.jpg` 的描述。
