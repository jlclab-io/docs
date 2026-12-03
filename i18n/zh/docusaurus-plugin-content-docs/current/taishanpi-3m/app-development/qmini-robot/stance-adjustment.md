---
title: Qmini 站立姿态调整
sidebar_label: 站立姿态调整
description: 在 RoboTamerSdk4Qmini 配置文件中设置 Qmini 机器人的站立姿态。
---

# Qmini 站立姿态调整

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：站立姿态调整](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/stance-adjustment.html)

[Qmini 机器人](index.md)的站立位姿参数配置在 JLCLab TaishanPi 3M 上的 `~/RoboTamerSdk4Qmini/bin/config.yaml` 文件中，即 `#reference joint action` 下的 `ref_joint_act` 一行。下面的数值取自[参考文档中提到的一位博主](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC#share-IH8kdAQmGodZz0xjD8dcq9aZnme)，也可以自己调出一个站立稳定的姿态。能准确站立的前提是已经完成关节调零（见[关节调零](hardware-debug.md#zero-the-joints)）。

```yaml
ref_joint_act: [0.55, 0.25, -1.35, 1.2, -1.1, -0.55, -0.25, 1.35, -1.2, 1.1]
```

设置完成后，下次启动时按蓝牙手柄的站立按键，机器人就会调整到这个姿态，之后的各种操作都以此为基础。

下一步：[机器人操作](robot-operation.md)。
