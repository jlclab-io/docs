---
title: Qmini stance adjustment
sidebar_label: Stance adjustment
description: Set the standing pose of the Qmini robot in the RoboTamerSdk4Qmini configuration file.
---

# Qmini stance adjustment

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Stance adjustment](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/stance-adjustment.html)

The standing pose of the [Qmini robot](index.md) is set in
`~/RoboTamerSdk4Qmini/bin/config.yaml` on the JLCLab TaishanPi 3M, in the
`ref_joint_act` line under `#reference joint action`. The values below are
those of a blogger cited in the
[reference document](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC#share-IH8kdAQmGodZz0xjD8dcq9aZnme).
A different stable standing pose can be used instead. The robot stands
correctly only if the joints were zeroed first (see
[Zero the joints](hardware-debug.md#zero-the-joints)).

```yaml
ref_joint_act: [0.55, 0.25, -1.35, 1.2, -1.1, -0.55, -0.25, 1.35, -1.2, 1.1]
```

On the next start, press the stand button of the Bluetooth gamepad and the
robot moves to this pose. All other operations start from it.

Next: [Robot operation](robot-operation.md).
