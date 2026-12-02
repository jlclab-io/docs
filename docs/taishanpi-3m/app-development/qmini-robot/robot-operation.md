---
title: Qmini robot operation
sidebar_label: Robot operation
description: Power-on sequence, zero calibration pose and Bluetooth gamepad controls of the Qmini robot.
---

# Qmini robot operation

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Robot operation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-operation.html)

This page describes how to start and drive the [Qmini robot](index.md) once
the JLCLab TaishanPi 3M runs the control program at boot (see
[Auto start](auto-start.md)).

## Power-on sequence

```text
┌───────────────────────────────────────────────────────────────┐
│                  Robot power-on sequence                      │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Power on the robot                                        │
│     └─ Keep the zero calibration pose                         │
│                                                               │
│  2. Switch on the gamepad, it pairs automatically             │
│     └─ Until the gamepad connects, the robot stays at zero    │
│     └─ When it connects, the robot enters fold mode           │
│        (motors without force)                                 │
│     └─ After it connects, the zero pose no longer needs       │
│        to be held                                             │
│                                                               │
│  3. Lift the robot by hand (legs half off the ground)         │
│                                                               │
│  4. Press [×] ────→ stand mode                                │
│     └─ The robot moves smoothly to the standing pose (~3 s)   │
│     └─ When done, put the robot on the ground                 │
│     └─ Check that it stands steadily before the next step     │
│                                                               │
│  5. Press [△] ────→ walk mode                                 │
│     └─ The robot switches slowly to walk mode                 │
│     └─ Check that it stands steadily before the next step     │
│                                                               │
│  6. While walking, use the sticks:                            │
│     └─ Left stick Y axis: forward / backward                  │
│     └─ Right stick X axis: turn left / turn right             │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

:::danger
If the program runs out of control and the robot becomes dangerous, press
`[×]` for an emergency stop.
:::

Pressing `[o]` exits the program; the robot can then no longer be
controlled.

## Zero calibration pose

Every time the joint motors are powered on, the robot enters a special state
in which it takes the current joint positions as the zero positions. The
robot must therefore be held in a fixed pose at power-on, the **zero
calibration pose**:

![Qmini zero calibration pose, seen from the front, back and side](/img/taishanpi-3m/projects/qmini-zero-pose.webp)

## First test

![Assembled Qmini robot standing during the first test](/img/taishanpi-3m/projects/qmini-standing.webp)

:::note
How well the robot walks depends closely on the assembly quality and the
accuracy of the zero calibration. If the robot walks unsteadily or leans to
one side, check the assembly and the zero calibration first before further
tuning.
:::
