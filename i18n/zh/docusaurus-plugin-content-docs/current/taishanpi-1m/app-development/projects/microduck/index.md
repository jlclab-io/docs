---
title: MicroDuck 双足机器人
sidebar_label: MicroDuck 双足机器人
description: 以 TaishanPi 1M 为控制核心、复刻 XgoDuck 方案的桌面级鸭子造型双足机器人。
---

# MicroDuck 双足机器人 {#microduck-biped-robot}

**适用于：** LCKFB MicroDuck 机器人镜像（Debian 12）；未在 Armbian 上测试 · **来源：** [LCKFB wiki：项目介绍](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/)

本项目制作一只鸭子造型、约 25 厘米高的桌面级双足机器人，以 JLCLab TaishanPi 1M（Rockchip RK3566）作为控制核心。TaishanPi 1M 驱动 15 个串口舵机、读取姿态传感器，并运行强化学习训练得到的行走模型。教程复刻公开的 XgoDuck 方案：准备物料、完成组装、烧录配套镜像，再通过网页完成配置和标定，然后就可以操作机器人。

教程以快速复刻为目标，使用配套镜像和已训练好的动作模型，不涉及自行训练模型。

| 项目 | 说明 |
|---|---|
| 机器人 | 桌面级双足机器人，鸭子造型，整机约 25 厘米高 |
| 控制核心 | TaishanPi 1M（Rockchip RK3566） |
| 执行机构 | 15 个 HD-1910-C001 串口舵机 |
| 姿态传感器 | LSM6DSV16X，通过 I2C 接口连接 |
| 运动方式 | 强化学习训练的动作模型，在板端实时推理 |
| 板端软件 | Easyduck：主控、网页控制、手柄操作、标定、音效 |
| 复刻基础 | XgoDuck 公开方案 |
| 教程目标 | 从准备物料到装好并启动机器人 |

## 本教程的页面 {#pages-in-this-guide}

页面顺序与 LCKFB wiki 的章节一致。

1. [物料清单](./materials.md)
2. [系统烧录](./image.md)
3. [首次配置](./first-configuration.md)：Wi-Fi 与手柄
4. [舵机 ID 分配](./servo-ids.md)
5. [结构组装](./assembly.md)
6. [舵机标定](./servo-configuration.md)
7. [姿态标定](./pose-configuration.md)
8. [启动机器人](./start-robot.md)

## 背景 {#background}

### MicroDuck {#microduck}

[MicroDuck](https://github.com/pollen-robotics/microduck) 是 Pollen Robotics 开源的小型双足机器人项目。它有鸭子造型、双腿和可活动的头部，整机约 25 厘米高，通过 15 个舵机驱动关节。

它利用强化学习训练得到的动作模型控制运动：先在仿真中让机器人反复尝试，训练出根据身体状态计算关节目标的模型，再把模型放到实物机器人上运行。实际运动时，控制程序持续读取姿态和关节反馈，并更新舵机目标。

Pollen Robotics 分别公开了[板端运行软件 microduck](https://github.com/pollen-robotics/microduck) 和[仿真训练代码 microduck_rl](https://github.com/pollen-robotics/microduck_rl)。前者负责机器人上的控制与交互，后者负责训练动作模型并导出，供板端软件加载。复刻时使用已经训练好的模型，由开发板运行。

### XgoDuck {#xgoduck}

[XgoDuck（XGO-Duck）](https://github.com/LuwuDynamics/xgoduck_hardware) 是 Luwu Dynamics 基于 MicroDuck 改造的双足机器人方案。它保留了鸭子造型和 15 个舵机的关节布局，改用 3D 打印结构、飞特 1910 系列串口舵机、Arduino UNO Q 主控及配套扩展板。

改造还涉及机器人结构尺寸、质量与惯量，以及仿真中的舵机模型，因此 XgoDuck 提供了相互配套的结构、板端程序和训练代码：

| 仓库 | 主要内容 |
|---|---|
| [xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware) | 结构件、电子硬件、材料清单和组装说明 |
| [xgoduck_runtime_arduino](https://github.com/LuwuDynamics/xgoduck_runtime_arduino) | Arduino UNO Q 上的运行程序，以及网页设置与控制功能 |
| [xgoduck_rl](https://github.com/LuwuDynamics/xgoduck_rl) | 基于 microduck_rl 适配的仿真环境、动作训练和模型导出工具 |

这些仓库是本次复刻的直接参考。

### TaishanPi 1M 复刻 {#the-taishanpi-1m-replica}

本教程以 XgoDuck 为直接复刻基础，在 TaishanPi 1M 上完成硬件接口、运行环境和控制软件的适配：MicroDuck 原始项目，然后是 XgoDuck 改造方案，再到本教程的 TaishanPi 复刻。

教程参考 XgoDuck 的结构与 1910 舵机方案，以及配套的仿真训练和动作模型，将控制核心换为 TaishanPi 1M，搭配 15 个 HD-1910-C001 舵机和独立的 LSM6DSV16X 姿态传感器。TaishanPi 1M 通过串口与舵机通信，通过 I2C 读取姿态传感器，并运行机器人控制程序和动作模型。

板端软件整理为 Easyduck，包含机器人主控、网页控制、手柄操作、舵机与 IMU 标定、音效及部署工具。

| 对比项 | XgoDuck 参考方案 | 本教程的 TaishanPi 方案 |
|---|---|---|
| 控制核心 | Arduino UNO Q | TaishanPi 1M（RK3566） |
| 舵机 | 15 个飞特 1910 系列串口舵机 | 15 个 HD-1910-C001 舵机 |
| 姿态传感器 | 配套扩展板上的 QMI8658A | 独立的 LSM6DSV16X |
| 硬件通信 | UNO Q 的 Linux 与 STM32 配合处理 | TaishanPi 1M 通过串口和 I2C 直接连接外设 |
| 板端软件 | XgoDuck 的 UNO Q 运行程序 | 面向 TaishanPi 适配、整理的 Easyduck 软件 |

复刻成品的动图（坐下与起立、头部控制、捡东西、行走、站立与平衡）见 [LCKFB wiki 页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/)。

## 参考来源与许可 {#sources-and-licenses}

本教程是在以下项目的基础上完成的复刻实践：

| 项目 | 作者 | 授权情况 | 本教程的使用方式 |
|---|---|---|---|
| MicroDuck | Pollen Robotics | Apache-2.0 | 控制思路与动作模型的运行方式 |
| microduck_rl | Pollen Robotics | Apache-2.0 | 仿真训练代码与导出的动作模型 |
| XgoDuck | Luwu Dynamics | 公开仓库，未发布正式许可证 | 结构设计、装配流程与装配示意图 |

:::note
LCKFB 的这套教程由 LCKFB 团队独立编写，仅用于 TaishanPi 的技术教学与展示，与 Pollen Robotics、Luwu Dynamics 及 Arduino 无隶属关系，也不构成其背书。文中涉及的商标与产品名称归各自所有者。
:::

:::warning 关于商用
XgoDuck 仓库目前未发布正式许可证，其说明中写明个人与教育用途可复刻、商业使用需单独授权。如需在商业场景中复刻该机器人、分发结构文件或转载装配图片，请先联系 Luwu Dynamics（`hello@xgorobot.com`）取得书面许可。
:::

出于同样的原因，本站不转载 XgoDuck 的装配示意图，[结构组装](./assembly.md) 页面给出了链接。
