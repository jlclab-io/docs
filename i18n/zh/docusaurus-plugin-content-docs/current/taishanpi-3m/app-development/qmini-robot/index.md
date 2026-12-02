---
title: 在 TaishanPi 3M 上搭建 Unitree Qmini 机器人
sidebar_label: 项目说明
description: 参照 LCKFB 的复刻过程，以 JLCLab TaishanPi 3M 作为主控，搭建开源的 Unitree Qmini 双足机器人。
---

# 在 TaishanPi 3M 上搭建 Unitree Qmini 机器人

**适用于：** LCKFB 厂商镜像（Debian 12）。未在 Armbian 上公开测试。来源：[LCKFB wiki：宇树 Qmini 机器人项目说明](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/)

Unitree（宇树）Qmini 是一款完全开源、成本低廉的双足机器人。机械结构可以完全通过 3D 打印制造，并以模块化的方式用标准零件组装。它面向爱好者、教育工作者和研究人员。

LCKFB 以 JLCLab TaishanPi 3M 作为主控复刻了这款机器人。本组页面按照这次复刻的过程编写，从 TaishanPi 3M 上的软件环境，到用蓝牙手柄控制机器人行走。

![组装前摆放的 Qmini 零件](/img/taishanpi-3m/projects/qmini-parts.webp)

## 开源资料 {#open-source-resources}

官方仓库：

- Qmini 资料仓库：[https://github.com/unitreerobotics/Qmini](https://github.com/unitreerobotics/Qmini)
- 模型训练仓库：[https://github.com/vsislab/RoboTamer4Qmini](https://github.com/vsislab/RoboTamer4Qmini)
- 软件仓库：[https://github.com/vsislab/RoboTamerSdk4Qmini](https://github.com/vsislab/RoboTamerSdk4Qmini)

Qmini 仓库提供的内容：

- 硬件：完整的物料清单（BOM）、电气系统框图和 [DIY 指南](https://github.com/unitreerobotics/Qmini/blob/main/Qmini_DIY.pdf)。
- 机械结构：全部机械结构的 [STEP 文件](https://github.com/unitreerobotics/Qmini/tree/main/STEP_file)，以及装配标准操作程序（SOP）。
- 软件：[URDF 模型](https://github.com/unitreerobotics/Qmini/blob/main/urdf/Qmini.urdf) 和核心软件栈 [RoboTamer4Qmini](https://github.com/vsislab/RoboTamer4Qmini.git)。

## 零件 {#parts}

整个机械结构都可以 3D 打印，几乎不需要定制加工。零件打印完成后，配合 Unitree **8010 电机**和标准电池组，可以在 **3 到 5 小时**内组装完成。

Qmini 使用 **11 个 Unitree 8010 电机**：

- **10 个电机**驱动机器人的主要运动系统。
- **1 个电机**位于颈部，保留用于自定义扩展。

Unitree 的参考主控是 **Raspberry Pi 4 Model B**，也可以换用其他主控。本项目的主控是 TaishanPi 3M。

## 步骤 {#steps}

1. [环境搭建](environment-setup.md)：在 TaishanPi 3M 上编译各个 SDK 和 `RoboTamerSdk4Qmini`。
2. [电机 ID 设定](motor-id-change.md)：为 RS-485 链路上的每个电机设定 ID。
3. [机器人装配](robot-assembly.md)：装配注意事项、接线和官方 BOM 勘误。
4. [蓝牙手柄](bt-controller.md)：配对手柄并检查按键映射。
5. [硬件调试](hardware-debug.md)：串口、IMU、权限、关节调零和 IMU 测试。
6. [程序自启动](auto-start.md)：用 systemd 在开机时启动控制程序。
7. [站立姿态调整](stance-adjustment.md)：设置站立姿态。
8. [机器人操作](robot-operation.md)：上电流程和手柄操作。

## 参考资料 {#references}

LCKFB 复刻本项目时参考了以下页面：

- 参考文档 1：[https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini)
- 参考文档 2：[https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC)
