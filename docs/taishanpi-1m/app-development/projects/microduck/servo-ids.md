---
title: MicroDuck servo ID assignment
sidebar_label: Servo ID assignment
description: Give each of the 15 MicroDuck servos its own bus ID from the calibration web page, one servo at a time.
---

# MicroDuck servo ID assignment

**Applies to:** the LCKFB MicroDuck robot image (Debian 12); not tested on Armbian · **Source:** [LCKFB wiki: ID assignment](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/id-assignment.html)

With the network set up ([First configuration](./first-configuration.md)), servo IDs are assigned from a web page. The ID is the address of a servo on the bus: the JLCLab TaishanPi 1M uses it to find the joint it controls.

New HD1910 servos all ship with ID `1`. With several servos of the same ID on the bus, they can answer a query at the same time and the replies collide. So the servos are numbered one by one first, and the full set is connected afterwards.

This page only matches IDs to mounting positions. The HOME position, direction and range of each joint are set later, in [Servo calibration](./servo-configuration.md).

The web interface is in Chinese. Button names below are translated, with the Chinese label in quotes.

## IDs and mounting positions

The robot has 15 servos in three groups: right leg, left leg, and neck and head. The joint names match the drop-down list of the ID assignment page.

| Group | Joint | ID |
|---|---|---|
| Right leg | Right hip yaw (右髋转向) | 10 |
| Right leg | Right hip roll (右髋侧摆) | 11 |
| Right leg | Right hip pitch (右髋前后) | 12 |
| Right leg | Right knee (右膝) | 13 |
| Right leg | Right ankle (右踝) | 14 |
| Left leg | Left hip yaw (左髋转向) | 20 |
| Left leg | Left hip roll (左髋侧摆) | 21 |
| Left leg | Left hip pitch (左髋前后) | 22 |
| Left leg | Left knee (左膝) | 23 |
| Left leg | Left ankle (左踝) | 24 |
| Neck and head | Neck pitch (颈俯仰) | 30 |
| Neck and head | Head pitch (头俯仰) | 31 |
| Neck and head | Head yaw (头转向) | 32 |
| Neck and head | Head roll (头侧摆) | 33 |
| Neck and head | Mouth (嘴部) | 34 |

Left and right are **the robot's own left and right**; when you face the robot, do not number by your own left and right. The ID map drawing (from XgoDuck) is in the [xgoduck_hardware repository](https://github.com/LuwuDynamics/xgoduck_hardware) and on the [LCKFB wiki page](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/id-assignment.html); see also [Assembly](./assembly.md).

## Connect and open the ID page

Put the robot on a stable surface or a stand, so it does not fall over when joints lose torque. Prepare the TaishanPi 1M, the servo bus and power connections, and one servo to number.

1. Open the connection settings page as in [First configuration](./first-configuration.md): with the Type-C cable connected, browse to `192.168.7.1`, user `lckfb`, password `lckfb`. If the PC and the TaishanPi 1M are on the same Wi-Fi, you can use the wireless IP instead and run the robot on battery without a cable.
2. Click "新机器人：分配舵机 ID ↗" (New robot: assign servo IDs).
3. Read the notice, make sure the robot is stable, and click "确认并进入 ID 设置" (Confirm and enter ID setup).
4. In the calibration bench, check that "分配舵机 ID" (Assign servo IDs) is selected on the left. This entry stops normal control and the gamepad service, and does not need all 15 servos online. Opening the page and scanning do not power the servos and do not change servo settings. If you are already in the calibration bench, click "分配舵机 ID" on the left directly; if there are unsaved calibration changes or a motion in progress, follow the page prompts first.

:::tip Numbered servos can stay connected
You do not need to disconnect all servos each time. **Servos that already have distinct IDs can stay on the bus; add only one servo with the factory ID at a time.** For example, a first servo already changed from ID 1 to ID 10 and a second still at ID 1 can be on the bus together, but never two servos with ID 1.
:::

## Scan and select the servo

Feetech 1910 servos all ship with ID `1`, and servos sharing an ID cannot be identified. So for the first assignment, connect one servo at a time; servos with different IDs can be connected together.

1. Make sure only the one servo to number is connected (on a first assignment) and that it is powered.
2. Click "扫描 ID 0～253" (Scan IDs 0 to 253) and wait for the scan to finish.
3. In the results, click the ID to change, for example "ID 1".
4. Check the torque state and raw position of the selected servo, and that there is no read error.

If numbered servos stay on the bus, several different IDs in the results are normal. Select the address of the newly added servo, not one already assigned.

To interrupt, click "停止扫描" (Stop scan); IDs already found are kept. For a first assignment, let the full scan finish before changing IDs.

:::warning One ID found does not mean one servo
The scan lists addresses that answer; it cannot reliably tell apart several servos on the same address. A single "ID 1" in the results does not prove there is only one ID 1 servo on the bus. Check the actual wiring. When unsure, disconnect the other unnumbered servos, keep only the current one, and scan again.
:::

## Identify the selected servo

If several servos are already mounted in the body, holding the current position helps to find which one is selected.

1. Support the robot, and make sure no cable is pinched and no part is blocked around the joints.
2. With a scan result selected, click "所选舵机上力保持当前位置" (Power selected servo and hold position).
3. Read and confirm the dialog, and wait for "已上力" (Powered).
4. Gently try to turn the joints to find the servo that holds its position. **Do not force it.**
5. Once you know the physical position, click "所选舵机松力矩" (Release torque of selected servo) and wait for "已断力" (Torque off).

This is only for identifying the servo; it does not need to return to HOME and its range is not tested here. Powering a servo produces holding torque, so this is not a read-only action.

If wiring a single servo already makes clear which one it is, confirm the torque-off state and go straight to changing the ID. If the page still shows the servo powered, click "所选舵机松力矩" first.

## Choose the position and write the ID

The example assigns a servo with ID `30` to the right hip yaw, target ID `10` (this robot had been configured before, so the starting ID is not `1`).

1. Check that "ID 30" is selected and its state is "已断力" (Torque off).
2. In the "安装关节 / 目标 ID" (Mounting joint / target ID) list, choose "右髋转向 · ID 10" (Right hip yaw, ID 10).
3. Check the wiring and make sure only one servo uses the selected ID.
4. Tick "我确认只有一只舵机使用当前选中的 ID（其他不同 ID 的舵机可保留连接）" (I confirm that only one servo uses the selected ID; servos with other IDs may stay connected).
5. Click "写入目标 ID 并核对" (Write target ID and verify), check the old and new ID in the dialog again, and confirm.
6. Wait for the result without cutting power or unplugging cables. After a successful write, scan again; the new ID `10` should appear.

:::warning The new ID is permanent
The ID is written to the servo's non-volatile memory and survives power-off. This changes only the ID; it does not set HOME, direction, range or the hardware center. To correct a wrong ID, repeat the same procedure. The target ID must not be used by another servo on the bus; do not pick another joint's ID just to continue.
:::

On success the page reports that the change from the old ID to the new ID was confirmed by read-back, that the servo stays torque-off, and that you should scan again before continuing. The program has checked that the new ID answers, the old ID no longer answers, the torque is off, and the memory lock is restored. The page then clears the selection and needs a new scan.

If an error appears, or the network drops during the write, do not assume the change failed and click again. The ID may already have changed: restore the connection, scan to find the actual address, then decide.

## Scan again and number the next servo

1. Click "扫描 ID 0～253" again.
2. Check that the new ID, for example "ID 10", appears; if no other servo was added, the old "ID 1" should be gone.
3. Optionally put a label with the ID on the servo or its mounting position, noting its joint (useful when debugging).
4. Cut servo power and connect the next servo to number; numbered servos with distinct IDs can stay connected.
5. Restore power, check you are still on the "分配舵机 ID" page, scan again, and repeat.

Number one leg, then the other leg, then the neck and head, and label each servo as you go, so IDs and positions do not get mixed up. A servo that already has the correct ID only needs its position checked; do not write it again.

## Connect all servos and check

When all IDs are assigned, cut servo power, connect all 15 servos as in the complete robot, restore power, and run a full scan on the ID page. It should find these 15 distinct IDs:

```
Right leg: 10, 11, 12, 13, 14
Left leg: 20, 21, 22, 23, 24
Neck, head and mouth: 30, 31, 32, 33, 34
```

Check that:

- The scan has exactly these 15 IDs, with no remaining factory ID or extra address.
- Each ID is at the right position, and left and right are not swapped.
- All servos are torque-off: select each to view its state, or click "全部松力矩" (Release all torque) at the top and wait for confirmation.
- The page shows no scan error, servo alarm or unknown state.

Fifteen distinct IDs in a scan still need to be checked against your numbering notes and the wiring, to be sure no extra servo with a duplicate ID is connected.

With the scan finished and all servos torque-off, click "关节标定" (Joint calibration) on the left and continue with [Servo calibration](./servo-configuration.md). Correct IDs only mean the bus addresses are assigned: the motion model cannot be started yet, and calibration data from another robot cannot be reused.

## Troubleshooting

**No servo found.** Check that the servo is powered and that you are looking for its actual ID. The page uses 1 Mbps. If a servo's baud rate was changed, set it back to the project's rate first; this page cannot change it. If a scan finds two or more servos with the same ID, that ID fails, and servos connected after it fail too.

**The scan stops, with a checksum error or a servo alarm.** Read the error, then check wiring, power and whether several servos share an ID. Do not treat the error as "no servo on this address" and write anyway; scan again after checking.

**"写入目标 ID 并核对" is greyed out.** Check in turn that the scan has stopped, a valid ID is selected, the servo is torque-off, and the single-servo box is ticked. Writing is also blocked when the connection is lost, the state is unknown or the scan had errors; restore communication and scan again.

**Target ID already in use.** Check whether this joint was already numbered, or another servo was given this ID earlier. Find that servo, check its position, and resolve the duplicate. Never give two servos the same ID.

**Not sure of the current ID after a write.** Scan again instead of retrying the write. If both old and new IDs answer, check for another servo with the old ID still on the bus; the page message alone does not tell which physical servo is which.

**Switching to joint calibration reports a powered servo.** Stop the scan, select the servo that is still powered and click "所选舵机松力矩", or use "全部松力矩" at the top for all servos found. Switch once the feedback is normal and all are torque-off.
