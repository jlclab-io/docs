---
title: Qmini 电机 ID 设定
sidebar_label: 电机 ID 设定
description: 在电机接入 RS-485 链路之前，用 Unitree 电机调试助手为 Qmini 机器人的每个 8010 电机设定 ID。
---

# Qmini 电机 ID 设定

**适用于：** LCKFB Debian 12 镜像；ID 设定工具在 Windows 电脑上运行，未在 Armbian 上测试 · **来源：**[LCKFB wiki：电机ID设定](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change.html)

[Qmini 机器人](index.md)的电机分为几条链路，同一链路中的电机通过 RS-485 串联。程序要控制某一个电机，就需要为链路中的每个电机设定不同的 ID。电机出厂 ID 都是 0，ID 全部相同时程序无法分辨应该驱动哪个电机。

## 电机 ID {#motor-ids}

![按链路划分的 Qmini 电机 ID，以及 USB 转 4 路 485 模块的 CH1 至 CH4 通道](/img/taishanpi-3m/projects/qmini-motor-ids.webp)

图片来源：[https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini)。[https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC) 中也给出了相同的分配。

| RS-485 通道 | 电机与 ID |
|---|---|
| CH4 | 顶部一排：R-A：1，中间电机：2，L-A：0 |
| CH3 | R-B：1，L-B：0 |
| CH2 | 右腿：R-C：0，R-D：1，R-E：2 |
| CH1 | 左腿：L-C：0，L-D：1，L-E：2 |

这一步不需要 JLCLab TaishanPi 3M：每个电机都在电脑上单独设定。

## 电机准备 {#prepare-the-motor}

参考文档：[Unitree 电机 SDK 线路连接](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/line_connection)

:::danger
先把电机从关节上拆下。调试时电机如果突然转动，可能会使关节超出 3D 打印件的限位，非常危险。
:::

:::note
每次只把一个电机单独连接到电脑上进行设置，电机之间不能相连。
:::

![电机调试连接：电脑、模块 A 和 B、24 V 直流电源，以及连接单个电机的线缆 C 和 D](/img/taishanpi-3m/projects/qmini-motor-debug-wiring.webp)

图中的工具都可以在 [Unitree 官方旗舰店](https://detail.tmall.com/item.htm?id=679335252560&skuId=5045470746826)购买。

电机上电后灯光**闪烁**即可，准备完成后进行下一步。

![台面上的两个电机，接好 485 转接板，电机灯亮起](/img/taishanpi-3m/projects/qmini-motor-powered.webp)

## 电机调试工具 {#motor-debugging-tool}

### 下载工具 {#download-the-tool}

使用 Unitree 官方提供的工具更改电机 ID：[电机调试助手](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/Motor_debugging_assistant)。

### 打开并选择串口 {#open-the-tool-and-select-the-serial-port}

双击 `Unitree电机调试助手.exe` 打开软件，在下拉选择框中选择 **USB 转 485 模块**对应的串口并连接。

### 开始调试 {#start-debugging}

点击【**开始调试**】，电机调试助手将连接电机。连接成功后，可以看到【**发送频率**】的数值不断变化。

### 电机控制 {#motor-control}

测试电机转动是否正常：在右侧输入框内输入正确的【**电机ID**】和【**控制参数**】，上位机随即把控制指令发送给电机。

控制参数含义：

- **电机 ID**：电机的 ID，其中 15 为广播 ID，电机无返回。可通过电机调试助手查询或修改电机 ID。
- **电机模式**：0 为停止模式，1 为 FOC 模式，2 为标定模式。发送标定模式后 5 秒内不要给电机发送数据，所以在本工具中输入模式 2 后应立即断开串口。参见[电机模式说明](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/control_mode)。
- **通讯频率**：调试工具每秒向通讯总线发送指令的次数。

示例：选择串口（此处为 **COM17**，按实际情况选择），点击连接，输入**电机ID**（此处为 0，按实际情况输入），输入**电机模式 1（FOC 模式）**，输入**转子扭矩 0.08Nm**，可以看到电机以 **0.08Nm 的力矩输出**，转子不断加速。输入**转子扭矩 0Nm**，电机逐渐减速停止。

然后点击【**开启自动引导**】，再点击【**恢复电机模式**】，电机**灯光变为慢闪**，即可正常使用电机。

### 电机 ID 查询 {#query-the-motor-id}

如果不知道当前电机的 ID，可以在上位机中点击【**查询ID**】，可以多试几次。

:::warning
查询过电机 ID 后，无法直接调试。需要先点击【**开启自动引导**】，再点击【**恢复电机模式**】，电机**灯光变为慢闪**后即可正常使用电机。
:::

## 更改电机 ID {#change-the-motor-id}

例如需要把 ID 改为 `5`：在输入框中输入 `5`，点击【**修改ID**】，等待提示返回结果。

:::warning
修改 ID 一定要在查询 ID 之后进行。
:::

按此方法，把每个电机的 ID 改为[电机 ID](#motor-ids) 中标注的值。

下一步：[机器人装配](robot-assembly.md)。
