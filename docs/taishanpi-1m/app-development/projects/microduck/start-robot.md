---
title: Start the MicroDuck robot
sidebar_label: Start the robot
description: Drive the calibrated MicroDuck robot from a phone browser or a PS5 gamepad.
---

# Start the MicroDuck robot

Applies to: the LCKFB MicroDuck robot image (Debian 12) on the TaishanPi 1M. From the LCKFB wiki: [Start the robot](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/start-robot.html).

With [first configuration](./first-configuration.md), [servo calibration](./servo-configuration.md) and [IMU calibration](./pose-configuration.md) done, the robot can be driven from a web page or with a PS5 gamepad. The web interface is in Chinese; button names are translated, with the Chinese label in quotes.

## Web control

### Connect

Right after calibration: save the servo and IMU data, stop any calibration motion, and click "机器人控制" (Robot control) at the bottom. If the page reports that servos are still powered, hold the robot, confirm the torque release and switch.

For everyday use from a phone: first turn on the Wi-Fi network or phone hotspot that the robot has saved, then power the robot.

- With a router, the phone must use the same router.
- With a phone hotspot, the phone providing the hotspot can be used directly.

The first time, the robot must save the Wi-Fi name and password as in [First configuration](./first-configuration.md). Set the phone hotspot to that saved name and password and the robot connects to it automatically from then on.

:::warning
**The hotspot must use the 2.4 GHz band with WPA2-Personal security.**
:::

**Once connected, the robot reads out its IP address in Chinese, and at the end the web port "九五二七" (9527).** The address is read in four groups separated by "点" (dot) and a pause, for example:

```
网络已连接。地址。一七二，点，二零，点，一零，点，二。网页端口，九五二七。
```

(Network connected. Address 172.20.10.2. Web port 9527.) Enter in the **address bar** of the phone browser:

```
172.20.10.2:9527
```

Replace `172.20.10.2` with the IP you heard and keep `:9527`. If asked to log in, user name and password are both `lckfb`.

You can also try the fixed name `easyduck.local:9527`. Some phones or hotspots do not support this name; then use the IP that was read out. The IP can change on another network; use the latest announcement. Neither the announcement nor web control needs the internet.

### Drive

1. With the page open, check that it shows "机器人在线" (Robot online) and the IMU as "就绪" (Ready), then click "用网页控制" (Control from web). If it already shows "网页已接管，可以操作" (Web has control), do not click again.
2. Put the robot on a flat, non-slip floor, hold the body, and click "默认站姿" (Default stance). Check that the feet are flat, the torso is not visibly tilted and no joint is pressing on the structure, then slowly let go.
3. With the joystick centered, click "开启行走" (Start walking). When "行走已开启" (Walking on) appears, push the left joystick slightly to try forward, backward and turning. The default speed is 50%; adjust it once you are used to the controls.

**Release the left joystick to stop moving; to end walking, click "默认站姿".** Stop moving before sitting down, standing up or picking something up, and wait for the current action to finish before the next one.

### Notes

- Let the IP announcement finish before starting to walk. Starting to walk delays the announcement, and starting during an announcement cuts it off. The same address is not announced again; if you missed it, try the fixed name, or connect the robot to a PC over USB and look up the wireless IP at `http://192.168.7.1/`.
- `192.168.7.1` is the USB address; without the cable use the wireless IP. If the phone hotspot blocks devices from reaching each other, change the hotspot settings or use a router. Check that wireless control works before unplugging the cable. The hotspot must be 2.4 GHz.
- "默认站姿" powers the servos; "断力" (Torque off) removes all support, so hold the body before clicking it. The space bar on the PC web page also sends a torque-off request; do not use it as a pause key.
- When buttons are greyed out, check the current controller, the IMU state and the action messages. A greyed-out "用网页控制" can also mean this page already has control. To go back to the calibration bench, stop, hold the robot, and switch with "标定台" (Calibration bench) at the top.
- If the robot leans visibly, shakes, or a joint moves the wrong way, hold it, turn the torque off, and check it on the calibration bench. Low-battery protection locks the controls and does not unlock if the voltage recovers briefly: support the robot, shut it down normally and charge it, then start it again. The protection itself does not shut the system down.

## Gamepad control

### Connect

The first time you use a PS5 gamepad, pair it over Bluetooth as in [First configuration](./first-configuration.md). A paired gamepad connects automatically after you wake it with the PS button.

After power-on the gamepad has control by default.

If the web page had control, release the web joystick and click "交还手柄" (Return to gamepad). Release the gamepad's sticks, triggers and buttons, and wait until the page shows the gamepad as "已连接" (Connected) and the current controller as "手柄" (Gamepad).

A paired gamepad is not necessarily connected. If the page waits at "等待控制归零" (Waiting for controls to return to zero), release all sticks and buttons.

### Drive

Hold the robot, release all sticks, and press **Options** once to start walking, then push the sticks slightly. Press Options again to end walking and return to the default stance.

Button layout, from the wiki's labeled gamepad drawing:

| Control | Function |
|---|---|
| PS button | Turn on the gamepad |
| Options | Start or stop motion |
| Create, hold 3 s | Shut down |
| Left stick up / down | Forward / backward |
| Left stick left / right | Shift left / right |
| Right stick left / right | Turn left / right |
| D-pad down | Sit down / stand up |
| Triangle | Switch between head mode and motion mode |
| Cross | Pick something up |

Press Triangle for head mode: the robot stops moving and the two sticks control the head.

| Stick | Function |
|---|---|
| Left stick up / down | Head pitch |
| Left stick left / right | Look left / right |
| Right stick up / down | Neck pitch |
| Right stick left / right | Tilt the head |

### Notes

- **The gamepad and web joysticks work differently: on the gamepad, left stick left and right shifts sideways, and turning is on the right stick.** Releasing the sticks only stops moving; press Options again to end walking.
- Only one of web and gamepad has control at a time. To switch to the web, release the gamepad, then click "用网页控制". Release the sticks before switching to head mode as well.
- The PS button turns the torque off and holding Create shuts down; neither is a pause key. Before putting the robot away, stop it, support it and turn the torque off, then shut down; cut the power only after the system has shut down. If the wireless connection drops, support the robot first, then deal with the connection.
