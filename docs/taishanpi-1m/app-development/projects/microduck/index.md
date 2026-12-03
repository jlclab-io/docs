---
title: MicroDuck biped robot
sidebar_label: MicroDuck biped robot
description: A desk-sized two-legged duck robot replicated from the XgoDuck design, controlled by the TaishanPi 1M.
---

# MicroDuck biped robot

**Applies to:** the LCKFB MicroDuck robot image (Debian 12); not tested on Armbian · **Source:** [LCKFB wiki: Project introduction](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/)

This project builds a desk-sized two-legged robot, about 25 cm tall and shaped like a duck, with the JLCLab TaishanPi 1M (Rockchip RK3566) as its controller. The TaishanPi 1M drives 15 serial bus servos, reads an IMU, and runs a walking model trained with reinforcement learning. The guide replicates the open XgoDuck design: you buy the parts, assemble the robot, flash the prepared image, configure and calibrate the robot from a web page, and then drive it.

The guide aims at a quick replica. It uses the prepared image and an already trained motion model; training your own model is not covered.

| Item | Details |
|---|---|
| Robot | Desk-sized biped robot, duck shaped, about 25 cm tall |
| Controller | TaishanPi 1M (Rockchip RK3566) |
| Actuators | 15 HD-1910-C001 serial bus servos |
| IMU | LSM6DSV16X, connected over I2C |
| Motion | A motion model trained with reinforcement learning, run on the board in real time |
| Board software | Easyduck: robot control, web control, gamepad control, calibration, sound effects |
| Design base | The public XgoDuck design |
| Goal of the guide | From buying parts to a robot that is assembled and running |

## Pages in this guide

The pages follow the order of the LCKFB wiki chapters.

1. [Bill of materials](./materials.md)
2. [Flash the system image](./image.md)
3. [First configuration](./first-configuration.md): Wi-Fi and gamepad
4. [Servo ID assignment](./servo-ids.md)
5. [Assembly](./assembly.md)
6. [Servo calibration](./servo-configuration.md)
7. [IMU calibration](./pose-configuration.md)
8. [Start the robot](./start-robot.md)

## Background

### MicroDuck

[MicroDuck](https://github.com/pollen-robotics/microduck) is an open-source small biped robot by Pollen Robotics. It is duck shaped, with two legs and a movable head, about 25 cm tall, and its joints are driven by 15 servos.

Its motion is controlled by a model trained with reinforcement learning. The robot first learns in simulation, by trial and error, a model that computes joint targets from the state of the body; the model is then run on the real robot. While the robot moves, the control program keeps reading the orientation and the joint feedback and updates the servo targets.

Pollen Robotics publishes the [on-board software, microduck](https://github.com/pollen-robotics/microduck), and the [simulation and training code, microduck_rl](https://github.com/pollen-robotics/microduck_rl). The first handles control and interaction on the robot; the second trains the motion model and exports it for the on-board software to load. The replica uses an already trained model, run by the board.

### XgoDuck

[XgoDuck (XGO-Duck)](https://github.com/LuwuDynamics/xgoduck_hardware) is a biped robot design by Luwu Dynamics based on MicroDuck. It keeps the duck shape and the layout of 15 servo joints, and changes to a 3D printed structure, Feetech 1910 series serial bus servos, an Arduino UNO Q controller and a matching expansion board.

The changes also affect the dimensions, mass and inertia of the robot and the servo model used in simulation, so XgoDuck publishes a matching set of structure, on-board program and training code:

| Repository | Contents |
|---|---|
| [xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware) | Structural parts, electronics, bill of materials and assembly instructions |
| [xgoduck_runtime_arduino](https://github.com/LuwuDynamics/xgoduck_runtime_arduino) | The program that runs on the Arduino UNO Q, with web setup and control |
| [xgoduck_rl](https://github.com/LuwuDynamics/xgoduck_rl) | Simulation environment, motion training and model export, adapted from microduck_rl |

These repositories are the direct reference for this replica.

### The TaishanPi 1M replica

The guide uses XgoDuck as its direct base and adapts the hardware interfaces, the runtime environment and the control software to the TaishanPi 1M: MicroDuck (original project), then XgoDuck (modified design), then this TaishanPi replica.

It follows the XgoDuck structure, its 1910 servo choice, and its simulation training and motion model, and replaces the controller with a TaishanPi 1M, used with 15 HD-1910-C001 servos and a separate LSM6DSV16X IMU. The TaishanPi 1M talks to the servos over a UART, reads the IMU over I2C, and runs the robot control program and the motion model.

The board software is packaged as Easyduck: robot control, web control, gamepad control, servo and IMU calibration, sound effects and deployment tools.

| | XgoDuck reference design | This TaishanPi design |
|---|---|---|
| Controller | Arduino UNO Q | TaishanPi 1M (RK3566) |
| Servos | 15 Feetech 1910 series serial bus servos | 15 HD-1910-C001 servos |
| IMU | QMI8658A on the matching expansion board | Separate LSM6DSV16X |
| Hardware communication | Linux and the STM32 on the UNO Q share the work | The TaishanPi 1M connects to the peripherals directly over UART and I2C |
| Board software | XgoDuck runtime for the UNO Q | Easyduck, adapted for the TaishanPi |

Videos of the finished replica (sitting down and standing up, head control, picking things up, walking, standing and balancing) are on the [LCKFB wiki page](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/).

## Sources and licenses

The guide is a replica built on these projects:

| Project | Author | License | Used for |
|---|---|---|---|
| MicroDuck | Pollen Robotics | Apache-2.0 | Control approach and how the motion model is run |
| microduck_rl | Pollen Robotics | Apache-2.0 | Simulation training code and the exported motion model |
| XgoDuck | Luwu Dynamics | Public repository, no formal license published | Structural design, assembly sequence and assembly drawings |

:::note
The LCKFB guide is written independently by the LCKFB team for teaching and demonstrating the TaishanPi. It is not affiliated with or endorsed by Pollen Robotics, Luwu Dynamics or Arduino. Trademarks and product names belong to their owners.
:::

:::warning Commercial use
The XgoDuck repository has no formal license. Its notes allow replicas for personal and educational use and require separate permission for commercial use. To replicate the robot commercially, distribute the structure files or republish the assembly drawings, get written permission from Luwu Dynamics (`hello@xgorobot.com`) first.
:::

For the same reason this site does not copy the XgoDuck assembly drawings; the [Assembly](./assembly.md) page links them.
