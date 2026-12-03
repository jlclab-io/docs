---
title: Qmini 机器人装配
sidebar_label: 机器人装配
description: 装配注意事项、电机和降压模块到 TaishanPi 3M 的接线，以及 Qmini 官方 BOM 勘误。
---

# Qmini 机器人装配

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：机器人装配](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-assembly.html)

本页介绍以 JLCLab TaishanPi 3M 为主控的 [Qmini 机器人](index.md)的装配。

## 说明 {#notes}

3D 打印件的装配，Unitree 官方文档已经有非常详细的说明：[Qmini DIY 指南](https://github.com/unitreerobotics/Qmini/blob/main/Qmini_DIY.pdf)。

装配过程中需要注意：

1. **3D 打印件的质量**：使用质量好的 3D 打印机和材料，保证零件的精度和强度。推荐使用[嘉立创 3D 打印服务](https://www.jlc-3dp.cn/)，或者用质量好的打印机和材料自行打印。
2. **电机安装**：安装电机时，确保电机轴与连接件对齐，避免运行时产生振动和噪音。使用合适的工具固定电机，确保安装牢固。
3. **电气连接**：连接电机和其他电子元件时，确保连接正确且牢固。使用合适的连接器和绝缘材料，避免短路和接触不良。

## 电机和 USB 转 4 路 485 模块接线 {#wiring-the-motors-and-the-usb-to-4-channel-rs-485-module}

USB 转 4 路 485 模块接到 TaishanPi 3M 的 USB 口上。模块的 CH1 至 CH4 每个通道驱动一条电机链路，见[电机 ID](motor-id-change.md#motor-ids)。

图片来源：[https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini) 和 [https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC)。

![按链路划分的 Qmini 电机 ID，以及 USB 转 4 路 485 模块的 CH1 至 CH4 通道](/img/taishanpi-3m/projects/qmini-motor-ids.webp)

## 降压模块接线 {#wiring-the-step-down-module}

此模块把电池的 `24V` 电压降到 `5V`，供 TaishanPi 3M 使用。模块输入端接电池，5 V 输出和 GND 接到 [40-pin 排针](../../hardware/index.md#40-pin-header)的一个 5 V 引脚和一个 GND 引脚。

## 官方物料勘误 {#corrections-to-the-official-bom}

官方物料清单（BOM）中有些物料缺失或不完整。来源：[https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC)

### IMU 型号错误 {#imu-model}

官方手册中的 `IMU` 型号有误，需要改为 `N100`：[购买链接](https://detail.tmall.com/item.htm?id=671044026458&skuId=6024130236899)。

### 平面滚针轴承数量错误 {#number-of-flat-needle-roller-bearings}

单台用量 `4` 个：[购买链接](https://detail.tmall.com/item.htm?id=895315998009&skuId=5914786691904)。wiki 中所示的商品规格为 `AXK0619+2AS`。

### 轴承描述有误 {#bearing-description}

官方描述有误：该轴承为普通轴承（内径 `6mm`，外径 `22mm`，厚 `7mm`），不是平面滚针轴承。

下一步：[蓝牙手柄](bt-controller.md)。
