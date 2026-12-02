---
title: Unitree Qmini robot on the TaishanPi 3M
sidebar_label: Overview
description: Build the open-source Unitree Qmini biped robot with the JLCLab TaishanPi 3M as its controller, following LCKFB's replica of the project.
---

# Unitree Qmini robot on the TaishanPi 3M

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Unitree Qmini robot, project overview](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/)

Unitree Qmini is a fully open-source, low-cost biped robot. Its mechanical
parts can be made entirely by 3D printing, and it is assembled in a modular
way from standard parts. It is aimed at hobbyists, teachers and researchers.

LCKFB rebuilt the robot with a JLCLab TaishanPi 3M as the main controller.
These pages follow that build, from the software environment on the
TaishanPi 3M to walking the robot with a Bluetooth gamepad.

![Qmini parts laid out before assembly](/img/taishanpi-3m/projects/qmini-parts.webp)

## Open-source resources

Official repositories:

- Qmini material repository: [https://github.com/unitreerobotics/Qmini](https://github.com/unitreerobotics/Qmini)
- Model training repository: [https://github.com/vsislab/RoboTamer4Qmini](https://github.com/vsislab/RoboTamer4Qmini)
- Software repository: [https://github.com/vsislab/RoboTamerSdk4Qmini](https://github.com/vsislab/RoboTamerSdk4Qmini)

What the Qmini repository provides:

- Hardware: the complete bill of materials (BOM), the electrical system block
  diagram and the [DIY guide](https://github.com/unitreerobotics/Qmini/blob/main/Qmini_DIY.pdf).
- Mechanical: [STEP files](https://github.com/unitreerobotics/Qmini/tree/main/STEP_file)
  of all mechanical parts and the assembly standard operating procedure (SOP).
- Software: the [URDF model](https://github.com/unitreerobotics/Qmini/blob/main/urdf/Qmini.urdf)
  and the core software stack, [RoboTamer4Qmini](https://github.com/vsislab/RoboTamer4Qmini.git).

## Parts

The whole mechanical structure can be 3D printed, with almost no custom
machining. Once the parts are printed, the robot is assembled from them,
Unitree **8010 motors** and a standard battery pack in **3 to 5 hours**.

Qmini uses **11 Unitree 8010 motors**:

- **10 motors** drive the main motion system.
- **1 motor**, in the neck, is reserved for custom extensions.

Unitree's reference controller is the **Raspberry Pi 4 Model B**; other
controllers can be used instead. In this build the controller is the
TaishanPi 3M.

## Steps

1. [Environment setup](environment-setup.md): build the SDKs and
   `RoboTamerSdk4Qmini` on the TaishanPi 3M.
2. [Motor ID setup](motor-id-change.md): give every motor its ID on its
   RS-485 chain.
3. [Robot assembly](robot-assembly.md): assembly notes, wiring and
   corrections to the official BOM.
4. [Bluetooth gamepad](bt-controller.md): pair the gamepad and check its
   button mapping.
5. [Hardware debugging](hardware-debug.md): serial ports, IMU, permissions,
   joint zeroing and an IMU test.
6. [Auto start](auto-start.md): start the control program at boot with
   systemd.
7. [Stance adjustment](stance-adjustment.md): set the standing pose.
8. [Robot operation](robot-operation.md): power-on sequence and gamepad
   controls.

## References

LCKFB used these pages as references for its replica of the project:

- Reference 1: [https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini)
- Reference 2: [https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC)
