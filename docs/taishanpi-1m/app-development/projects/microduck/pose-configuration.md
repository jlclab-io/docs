---
title: MicroDuck IMU calibration
sidebar_label: IMU calibration
description: Calibrate the mounting direction and resting offset of the MicroDuck IMU from the calibration web page.
---

# MicroDuck IMU calibration

**Applies to:** the LCKFB MicroDuck robot image (Debian 12); not tested on Armbian · **Source:** [LCKFB wiki: Pose calibration](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration.html)

After the joints are calibrated ([Servo calibration](./servo-configuration.md)), this step teaches the robot its front and back, left and right, and tilt. Mount the IMU firmly first and do not change its position during calibration. The calibration runs on the JLCLab TaishanPi 1M calibration bench; button names are translated, with the Chinese label in quotes.

## Check the IMU

Only two IMUs are supported: **BNO085 and LSM6DSV16X**. Other models are not supported yet.

Save the servo calibration first, then click "IMU 标定" (IMU calibration) on the left and "检查 IMU" (Check IMU). The software detects which of the two models is connected; no address or bus needs to be entered. Check that the model shown matches the hardware and that the page shows "数据正常" (Data OK) before you continue.

## Calibrate the orientation

Hold the body. If the servos are still powered, click "全部松力矩" (Release all torque) first. In the poses below you move the **whole torso of the robot**, not just the head or a leg, and you do not remove the IMU to turn it.

The page offers five poses. Capture at least "站直" (upright) and one of "前倾90°" (tilted forward 90 degrees) or "左倾90°" (tilted left 90 degrees); capturing upright, forward and left is recommended, and backward and right can be added.

Hold each pose still for at least 2 seconds, then click its button:

| Pose | Button |
|---|---|
| Torso vertical, robot standing at the HOME position calibrated before | "采集站直" (Capture upright) |
| Whole torso turned 90 degrees forward, the front of the robot facing the ground, as if lying down. Keep the torso parallel to the ground | "采集前倾90°" (Capture forward 90 degrees) |
| From upright, turned 90 degrees to the robot's own left, its left side facing the ground | "采集左倾90°" (Capture left 90 degrees) |
| From upright, turned 90 degrees backward, the back of the robot facing the ground | "采集后倾90°" (Capture backward 90 degrees) |
| From upright, turned 90 degrees to the robot's own right, its right side facing the ground | "采集右倾90°" (Capture right 90 degrees) |

![MicroDuck tilted forward 90 degrees, front facing the ground](/img/taishanpi-1m/projects/microduck/pose-configuration-1.webp)

![MicroDuck tilted right 90 degrees](/img/taishanpi-1m/projects/microduck/pose-configuration-2.webp)

![MicroDuck tilted backward 90 degrees](/img/taishanpi-1m/projects/microduck/pose-configuration-3.webp)

![MicroDuck tilted left 90 degrees](/img/taishanpi-1m/projects/microduck/pose-configuration-4.webp)

![MicroDuck standing upright in its HOME stance](/img/taishanpi-1m/projects/microduck/pose-configuration-5.webp)

Support the body; do not let the head, the links or the cables carry the weight. Left and right are the robot's own.

Each successful capture adds the pose to "已采集" (Captured). If the page reports that the robot is still moving, hold still and capture again; if the pose was wrong, correct it and click the same button again.

## Capture the resting offset

1. With the required poses captured, click "计算安装方向并预览" (Compute mounting direction and preview). If the page says the poses are unsuitable, set them up again, capture and compute.
2. Put the torso back to vertical, click "跟随实物" (Follow real robot) above the model, and keep "身体跟随倾斜" (Body follows tilt) ticked. Tilt the robot gently forward, backward, left and right, and check that the model tilts the same way. With the torso vertical, roll and pitch should be close to 0 degrees; a rough match is enough, an error of five or six degrees is acceptable.
3. With the direction confirmed, support the robot firmly, keep it still for at least 2 seconds, and click "采集静止偏置" (Capture resting offset). This records the small offset of the sensor at rest; do not move the robot while it captures.

:::tip
"看参考站姿" (Show reference stance) shows a fixed model and cannot be used to check that the IMU is followed. The relative heading is not a compass heading; it does not need to point north or read 0 degrees.
:::

## Save and back up

Click "保存 IMU 及草稿" (Save IMU and drafts) at the bottom. After saving, move the whole robot again and check that the model still follows in the same direction; upright, it should show no visible tilt.

Then open "更多" (More), "导出标定" (Export calibration), and keep the new JSON file. This backup holds the servo and IMU calibration and applies to this robot only. If the IMU is replaced or its mounting direction changes, repeat this calibration.
