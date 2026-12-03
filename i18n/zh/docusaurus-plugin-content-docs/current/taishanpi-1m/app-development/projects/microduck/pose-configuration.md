---
title: MicroDuck 姿态标定
sidebar_label: 姿态标定
description: 在标定网页中标定 MicroDuck 姿态传感器（IMU）的安装方向和静止偏置。
---

# MicroDuck 姿态标定 {#microduck-imu-calibration}

**适用于：** LCKFB MicroDuck 机器人镜像（Debian 12）；未在 Armbian 上测试 · **来源：** [LCKFB wiki：姿态标定](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration.html)

关节标定好（[舵机标定](./servo-configuration.md)）之后，这一步让机器人分清身体的前后、左右和倾斜方向。IMU 要先固定牢，标定过程中不要改变它的安装位置。标定在 JLCLab TaishanPi 1M 的标定台中进行。

## 检查 IMU {#check-the-imu}

目前仅适配 **BNO085 和 LSM6DSV16X** 两种 IMU，其他型号尚未适配。

先保存舵机标定，再点击左侧「IMU 标定」和「检查 IMU」。软件会检查连接的是哪一种型号，不用手动填写地址或总线。确认显示的型号与实物一致，并显示「数据正常」，再继续标定。

## 姿态方向标定 {#calibrate-the-orientation}

扶住机身。如果舵机还在上力，先点「全部松力矩」。下面移动的是**整个机器人躯干**，不是单独转头、摆腿，也不要把 IMU 拆下来转。

页面提供五种姿态采集。至少要采集「站直」，以及「前倾90°」或「左倾90°」中的一种；建议站直、前倾、左倾三种都采集，后倾和右倾也可以补充采集。

每摆好一种姿态，都保持静止至少 2 秒，再点击对应按钮：

| 实物怎么摆 | 点击哪个按钮 |
|---|---|
| 躯干竖直，机器人按之前标定的 HOME 位置站立 | 「采集站直」 |
| 整个躯干向前翻转 90°，机器人前方朝地面，呈躺下的效果。务必保持躯干平行于地面 | 「采集前倾90°」 |
| 从站直姿态向机器人自身左侧翻转 90°，身体左侧朝地面 | 「采集左倾90°」 |
| 从站直姿态向后翻转 90°，机器人后方朝地面 | 「采集后倾90°」 |
| 从站直姿态向机器人自身右侧翻转 90°，身体右侧朝地面 | 「采集右倾90°」 |

![MicroDuck 前倾 90°，前方朝地面](/img/taishanpi-1m/projects/microduck/pose-configuration-1.webp)

![MicroDuck 右倾 90°](/img/taishanpi-1m/projects/microduck/pose-configuration-2.webp)

![MicroDuck 后倾 90°](/img/taishanpi-1m/projects/microduck/pose-configuration-3.webp)

![MicroDuck 左倾 90°](/img/taishanpi-1m/projects/microduck/pose-configuration-4.webp)

![MicroDuck 站直（HOME 姿态）](/img/taishanpi-1m/projects/microduck/pose-configuration-5.webp)

托住机身，不要让头部、连杆或线材承重。这里的左、右都以机器人自身为准。

每次采集成功，页面会把该姿态加入「已采集」。如果提示仍在移动，保持不动再采一次；姿态摆错了，就摆正确后重新点同一个按钮。

## 采集静止偏置 {#capture-the-resting-offset}

1. 所需姿态采集好后，点「计算安装方向并预览」。如果提示姿态不合适，重新摆准并采集，再计算。
2. 把躯干摆回竖直，点击模型上方「跟随实物」，保持「身体跟随倾斜」勾选。轻轻前倾、后倾，再向左右倾斜，观察模型是否跟实物同向变化。躯干竖直时，侧倾和俯仰应接近 0°；大致即可，误差五六度也能接受。
3. 确认方向正确后，把机器人稳稳托住或支撑好，静止至少 2 秒，点击「采集静止偏置」。这一步记录传感器静止时的小偏差，采集时不要晃动。

:::tip
只点「看参考站姿」会显示固定模型，不能用来检查 IMU 跟随。相对航向也不是指南针方向，不用要求它朝正北或显示 0°。
:::

## 保存与备份 {#save-and-back-up}

点击底部「保存 IMU 及草稿」。保存后再摆动整机，确认模型仍与实物同向；竖直时不应显示明显倾斜。

然后打开「更多 → 导出标定」，保存新的 JSON 文件。这份备份包含舵机和 IMU 标定，只用于这一台机器人。IMU 更换或安装方向改变后，需要重新做本页的标定。
