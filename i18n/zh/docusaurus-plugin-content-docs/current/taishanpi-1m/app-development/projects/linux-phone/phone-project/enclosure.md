---
title: 手机综合项目外壳与组装
sidebar_label: 外壳与组装
description: TaishanPi 1M 上 Linux 小手机项目的 3D 打印外壳和组装步骤。
---

# 手机综合项目外壳与组装 {#phone-project-enclosure-and-assembly}

适用于：Linux 小手机项目硬件。来源：LCKFB wiki [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)“外壳”部分。

Linux 小手机项目的外壳装下 JLCLab TaishanPi 1M、3.1 寸屏幕和扩展板（见[手机综合项目](./index.md)）。

## 模型文件 {#model-files}

外壳由顶壳和底壳两部分组成。模型已上传到嘉立创 3D 模型库，可直接下单：[jlc-3dp.cn 模型](https://www.jlc-3dp.cn/model/modelDetail/43a38eb6f0724145b1c57a5c4f0d1ded.html)。

两个外壳的 STL 和 STEP 文件（`顶壳.STL`、`顶壳.STEP`、`低壳.STL`、`低壳.STEP`）：[下载](../../../../downloads.md)，`百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `外观结构`。

预览模型可拖入在线预览平台 [viewer.forface3d.com/online](https://viewer.forface3d.com/online)。

## 3D 打印 {#3d-printing}

wiki 在嘉立创三维猴打印外壳（[下单页面](https://www.jlc-3dp.cn/swhorder/#/placeOrder)）：

1. 上传每个外壳的 `.STL` 或 `.STEP` 文件，等待预览出现。
2. 选择材料（[材料介绍](https://www.jlc-3dp.cn/material)）。TaishanPi 1M 满负荷时温度可达 60 到 70 °C，耐温高的材料（如尼龙 3201PA-F）可防止外壳变形。wiki 因为不满负荷运行，选了默认的树脂 LEDO 6060，表面处理为打磨粗磨。
3. 设置好两个外壳，阅读打印须知，填写收货和联系人信息后提交订单。

## 组装 {#assembly}

![物料：底壳、顶壳、带屏幕排线的扩展板、喇叭、TaishanPi 1M、螺丝和 FPC 排线](/img/taishanpi-1m/projects/linux-phone/phone-project-3.webp)

物料：

- 顶壳和底壳（3D 打印）
- 扩展板（自行设计打板，见[手机综合项目](./index.md)）
- 3.1 寸 MIPI 触摸屏
- TaishanPi 1M
- 0.3 间距 31PIN 同向 MIPI 屏排线
- 0.5 间距 6PIN 同向触摸屏排线
- 喇叭
- M2 x 12 螺丝

1. **屏幕与扩展板。** 把屏幕排线和触摸排线插入 FPC 座并扣紧，翻转屏幕用双面胶固定在扩展板上。折叠时动作轻一些，别扯断屏幕排线。

   ![屏幕连接到扩展板](/img/taishanpi-1m/projects/linux-phone/phone-project-4.webp)

2. **屏幕装入底壳。** 用喇叭座子判断屏幕与底壳的方向。完全装入后屏幕与外壳齐平，间隙很小。

   ![装入底壳的屏幕和扩展板，反面和正面](/img/taishanpi-1m/projects/linux-phone/phone-project-5.webp)

3. **连接 TaishanPi 1M。** 用 0.3 间距 31PIN MIPI 排线和 0.5 间距 6PIN 触摸排线连接 TaishanPi 1M 和扩展板，排线越短越好。

   ![TaishanPi 1M 与底壳中的扩展板相连](/img/taishanpi-1m/projects/linux-phone/phone-project-6.webp)

4. **TaishanPi 1M 装入底壳。** 折叠排线时折成圆角，不要像折纸一样压死：压死的排线信号差且容易断。

   ![装入底壳的 TaishanPi 1M](/img/taishanpi-1m/projects/linux-phone/phone-project-7.webp)

5. **喇叭。** 把喇叭装进顶壳的喇叭槽。喇叭默认不带插头，需要自己焊上，或者直接把喇叭焊到扩展板上。

   ![顶壳喇叭槽中的喇叭](/img/taishanpi-1m/projects/linux-phone/phone-project-8.webp)

6. **喇叭线。** 扶住顶壳，用镊子把喇叭线插入座子，确保外壳没有夹到线。

   ![插入座子的喇叭线](/img/taishanpi-1m/projects/linux-phone/phone-project-9.webp)

7. **螺丝。** 盖上顶壳，拧紧 M2 x 12 螺丝，拧到底即可，不要用力：外壳是塑料件，容易变形损坏。只需装 3 颗螺丝，第四个孔被屏幕排线挡住。

## 项目资料 {#project-files}

全部项目资料，包括首次硬件测试用的固件：[下载](../../../../downloads.md)，`百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料`。
