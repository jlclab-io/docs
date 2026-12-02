---
title: Qmini motor ID setup
sidebar_label: Motor ID setup
description: Give each Unitree 8010 motor of the Qmini robot its ID with the Unitree motor debugging assistant before it joins an RS-485 chain.
---

# Qmini motor ID setup

**Applies to:** LCKFB vendor image (Debian 12); the ID tool runs on a Windows PC. Not tested on Armbian. Source: [LCKFB wiki: Motor ID setup](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change.html)

The motors of the [Qmini robot](index.md) are split into several chains.
The motors in a chain are connected in series over RS-485. For the program to
control one motor, each motor in a chain needs its own ID. Motors leave the
factory with ID 0, and with identical IDs the program cannot tell which motor
to move.

## Motor IDs

![Motor IDs of the Qmini robot by chain, and channels CH1 to CH4 of the USB to 4-channel RS-485 module](/img/taishanpi-3m/projects/qmini-motor-ids.webp)

Image source: [https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini).
The same assignment is shown in
[https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC).

| RS-485 channel | Motors and IDs |
|---|---|
| CH4 | top row: R-A: 1, middle motor: 2, L-A: 0 |
| CH3 | R-B: 1, L-B: 0 |
| CH2 | right leg: R-C: 0, R-D: 1, R-E: 2 |
| CH1 | left leg: L-C: 0, L-D: 1, L-E: 2 |

The JLCLab TaishanPi 3M is not involved in this step: each motor is set up
from a PC.

## Prepare the motor

Reference: [Unitree motor SDK, line connection](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/line_connection)

:::danger
Remove the motor from its joint first. If the motor starts moving during
debugging, it can drive the joint past the limits of the 3D-printed parts.
This is dangerous.
:::

:::note
Connect one motor at a time to the PC to set it up. Motors must not be
connected to each other during this step.
:::

![Motor debugging connection: PC, modules A and B, 24 V DC power and cables C and D to a single motor](/img/taishanpi-3m/projects/qmini-motor-debug-wiring.webp)

The tools in the diagram are sold by the
[Unitree official store](https://detail.tmall.com/item.htm?id=679335252560&skuId=5045470746826).

When the motor is powered, its light **blinks**. The motor is then ready for
the next step.

![Two motors on the bench with the RS-485 adapter connected and the motor light on](/img/taishanpi-3m/projects/qmini-motor-powered.webp)

## Motor debugging tool

### Download the tool

The motor ID is changed with the tool from Unitree:
[Motor debugging assistant](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/Motor_debugging_assistant).

### Open the tool and select the serial port

Double-click `Unitree电机调试助手.exe` to open it. In the drop-down list,
select the serial port of the **USB to RS-485 module** and connect.

### Start debugging

Click **Start debugging** (`开始调试`). The tool connects to the motor. When
the connection works, the **send frequency** value keeps changing.

### Motor control

Test that the motor turns correctly: enter the right **motor ID** and
**control parameters** in the input fields on the right. The tool sends the
command to the motor at once.

Control parameters:

- **Motor ID**: the ID of the motor. ID 15 is the broadcast ID; the motor does
  not reply to it. The ID can be queried or changed with the tool.
- **Motor mode**: 0 is stop mode, 1 is FOC mode, 2 is calibration mode. After
  sending calibration mode, send no data to the motor for 5 seconds, so after
  entering mode 2 in this tool, disconnect the serial port immediately. See
  [motor control modes](https://support.unitree.com/home/zh/Motor_SDK_Dev_Guide/control_mode).
- **Communication frequency**: the number of commands per second that the tool
  sends on the bus.

Example: select the serial port (here **COM17**; use the one on your PC),
click connect, enter the **motor ID** (here 0; use the actual ID), enter
**motor mode 1 (FOC mode)** and a **rotor torque of 0.08 Nm**. The motor
outputs a torque of **0.08 Nm** and the rotor keeps accelerating. Enter a
**rotor torque of 0 Nm** and the motor slows down and stops.

Then click **Enable auto guidance** (`开启自动引导`) and **Restore motor
mode** (`恢复电机模式`). The motor light changes to a **slow blink** and the
motor can be used normally.

### Query the motor ID

If the ID of the motor is unknown, click **Query ID** (`查询ID`). It can take a
few attempts.

:::warning
After querying the ID, the motor cannot be debugged directly. Click
**Enable auto guidance** (`开启自动引导`) and then **Restore motor mode**
(`恢复电机模式`). The motor light changes to a **slow blink** and the motor
can be used normally.
:::

## Change the motor ID

For example, to set the ID to `5`, enter `5` in the input field and click
**Change ID** (`修改ID`). Wait for the result message.

:::warning
Always query the ID before changing it.
:::

Set the ID of every motor this way, as listed in [Motor IDs](#motor-ids).

Next: [Robot assembly](robot-assembly.md).
