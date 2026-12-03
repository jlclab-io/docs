---
title: MicroDuck servo calibration
sidebar_label: Servo calibration
description: Record HOME, range and direction for each MicroDuck joint, then the reference stance, and back up the calibration.
---

# MicroDuck servo calibration

**Applies to:** the LCKFB MicroDuck robot image (Debian 12); not tested on Armbian · **Source:** [LCKFB wiki: Servo calibration](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/steering-configuration.html)

Even with identical parts, each servo ends up at a slightly different angle once its horn and links are mounted. The ID only tells the software which servo to drive; calibration tells it where each joint stands, which way it turns and how far it may go. This page runs on the JLCLab TaishanPi 1M calibration bench.

Three values are set per joint: **HOME sets the reference stance, direction makes the real joint turn the same way as in the trained model, and the lower and upper limits keep the joint from hitting the structure or pulling cables.** Every robot is calibrated for its own build; never copy another robot's data.

Continuing from [Servo ID assignment](./servo-ids.md), select "关节标定" (Joint calibration) in the calibration bench. Calibrate one servo, repeat for the other joints, and finish by checking the stance of the whole robot. The IDs do not need to be set again. The web interface is in Chinese; button names are translated, with the Chinese label in quotes.

:::warning
Support the robot before entering calibration: switching releases the torque. Before moving joints by hand, make sure the servo torque is off; do not force a joint that is powered.
:::

## Record HOME

HOME is the **center reference angle** of a joint, and the position it returns to and stands at by default. After the horn and links are mounted the real zero differs from the factory value, so HOME is recorded for each joint.

1. In the drop-down list on the right, choose the joint to calibrate, for example "右髋转向 · ID 10" (Right hip yaw, ID 10). Positions are on [Servo ID assignment](./servo-ids.md).
2. Click "看参考站姿" (Show reference stance) to see the angle of this joint in the model. Release the torque of the real joint and move it by hand to match. To move several joints together, hold the body and click "全部松力矩" (Release all torque) at the top.
3. Holding that angle, on the "准备" (Prepare) tab click in order: "清圈并清除旧范围" (Clear turns and old range), "设为中位" (Set as center), "记录当前位置为 HOME" (Record current position as HOME).
4. Click "保存当前关节" (Save current joint) at the bottom.

:::tip Only adjusting the stance?
Release the joint, move it to the new angle, click "记录当前位置为 HOME" and then "保存当前关节". No need to clear turns, clear the range or set the center again; the new HOME must lie inside the existing range.
:::

## Record the limits

1. Switch to the "范围" (Range) tab. With the joint torque off, turn it slowly by hand and watch the links, the shell and the cables to find a safe position at each end. Do not push to the mechanical stop; stop at any resistance.
2. Compare the position counts at the two ends: **the smaller is the lower limit, the larger the upper limit**. Move the joint to one end and click "记录当前位置" (Record current position) in that field; do the same for the other end.
3. Check that HOME lies between the limits, click "保存范围，核对方向 →" (Save range, check direction), check the dialog and save.

The values on the wiki screenshot belong to that robot; do not copy them. On a new robot, 0 to 4095 is only the uncalibrated range and does not mean the mounted joint can turn a full revolution.

## Record the direction

1. Open the "方向" (Direction) tab and click "看 3D 正方向（只动模型）" (Show positive direction in 3D, model only). Note which way the joint turns in the model.
2. Hold the robot, leave room around the joint, and click "实物前进一步 ＋" (Step real joint forward +). **This powers the real servo and turns it.** If it turns the same way as the model, keep the setting; if not, click "方向不一致，反转设置" (Direction differs, reverse) and try again.

The default step is 10 degrees. For joints with a small range such as the mouth, expand "方向数值 / 步长 / 速度" (Direction value / step / speed) and reduce the step first. After a step the servo keeps its torque; release the torque before moving it by hand.

With the direction confirmed, click "保存并下一关节 →" (Save and next joint) at the bottom to continue. To check the return position, after saving click "当前关节回 HOME 并保持力矩" (Return current joint to HOME and hold torque) and see whether it goes back to the expected angle.

## Record the reference stance

When all 15 servos are calibrated and saved:

1. Open "整机检查" (Whole robot check). Hold the robot and click "回参考站姿并保持力矩" (Return to reference stance and hold torque); all servos go to their calibrated HOME.
2. When they have arrived, click "记录整机参考站姿" (Record whole-robot reference stance).
3. Look at the robot from the front and from the side: the torso should be vertical, without leaning forward, backward or sideways.
4. If the torso is not straight, go back to "单关节标定" (Single joint calibration), select the servo to adjust, release its torque, set the angle, click "记录当前位置为 HOME" and "保存当前关节". Only HOME is adjusted; no need to clear turns, clear the range or set the center.
5. Return the whole robot to HOME again and check the torso. Repeat until the stance is right, then record the reference stance once more.

Finally, hold the robot, click "全部松力矩" and then "跟随实物" (Follow real robot). Move the joints gently and check that the model on the web page follows. The tilt of the whole body is shown only after the [IMU calibration](./pose-configuration.md).

## Back up the calibration

Open "更多" (More) at the bottom, click "保存全部草稿" (Save all drafts), then "导出标定" (Export calibration), and keep the downloaded JSON file. Keep one file per robot; data from one robot cannot be used on another.

After reflashing the same robot, use "导入标定" (Import calibration) to load the backup, check it, and click "保存全部草稿". Importing does not power the servos or move anything.
