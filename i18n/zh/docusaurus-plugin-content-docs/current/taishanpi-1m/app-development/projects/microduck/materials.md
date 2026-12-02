---
title: MicroDuck 物料清单
sidebar_label: 物料清单
description: 用 TaishanPi 1M 制作 MicroDuck 机器人所需的零件、工具和打印结构件文件。
---

# MicroDuck 物料清单 {#microduck-bill-of-materials}

适用于：MicroDuck 机器人硬件。来源：LCKFB wiki [物料清单](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html)。

基于 JLCLab TaishanPi 1M 的 MicroDuck 机器人所需物料。购买链接沿用 LCKFB wiki 给出的链接。

## 采购清单 {#purchase-list}

| 物料名称 | 数量 | 采购地址 | 备注 |
|---|---|---|---|
| TaishanPi 1M 主控板（2+16G） | 1 块 | [TaishanPi 1M 2+16G](https://lckfb.com/project/detail/lckfb-tspi-rk3566-2g-16g-ie) | 必须 2+16G 及以上，否则后续烧录镜像无法成功。开发板与扩展板相连时需要一根音频线，用于连接扩展板的音频接口，该线材出厂已附带。 |
| HD-1910-C001 舵机 | 15 个 | [飞特 HD-1910-C001 舵机](https://item.taobao.com/item.htm?id=1093816590679)，备用：[飞特 HD-1910-C001 舵机](https://item.taobao.com/item.htm?id=1085270601844&skuId=6306141286250) | 自带连接线，每个舵机 1 根。 |
| TaishanPi 1M 扩展板 | 1 个 | [微型双足机器人 - EasyDuck（OSHWHub 项目）](https://oshwhub.com/li-chuang-kai-fa-ban/project_xyaqiktm) | 需根据工程文件自行打样。风扇固定：[R3080（50 个）黑色](https://detail.tmall.com/item.htm?id=779643857622)。风扇规格：[30 x 30 x 7 mm 5V](https://detail.tmall.com/item.htm?id=773958169153)。扩展板与 TaishanPi 1M 用 M3 x 10+6 规格铜柱连接。 |
| 7.4V 5C 输出 XH2.54 接口电池 | 1 块 | [7.4V（3400mAh）DC+XH2.54+充电器](https://item.taobao.com/item.htm?id=733234510026) | 也可选购不带 DC 充电口的电池，要求不小于 2500mAh、7.4V、5A 电流输出、XH2.54 接口。 |
| 全套结构件 | 1 套 | [全套结构件（外壳+螺丝+轴承）](https://item.taobao.com/item.htm?id=1085270601844) | 脚部要防滑，需为 TPU 材质。 |

![TaishanPi 1M 的 MicroDuck 扩展板，带电源、舵机、风扇、麦克风和喇叭接口](/img/taishanpi-1m/projects/microduck/materials-1.webp)

## 常用工具 {#tools-and-consumables}

- 十字螺丝刀，固定外壳。
- M3 铜柱，固定开发板与扩展板（M3 x 10+6 规格）。
- 双面胶，粘贴外壳嘴巴。
- 建议准备一些扎带，把散乱的线扎起来。

## 外壳结构 {#printed-structure}

XgoDuck 官方外壳开源地址：[github.com/LuwuDynamics/xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware)。

如果 GitHub 打不开，LCKFB 也在百度网盘分享了这些文件：文件夹【机器鸭】结构件，[https://pan.baidu.com/s/1Fbb6j9sK2B2b98iA9g3L3g](https://pan.baidu.com/s/1Fbb6j9sK2B2b98iA9g3L3g)，提取码 `LCKF`。

文件名包含以下装配信息：

| 文件名特征 | 含义 | 示例 |
|---|---|---|
| `2x_` | 打印两份 | `2x_shank.stl` |
| `4x_` | 打印四份 | `4x_tire.STL`、`4x_tire_axis.STL` |
| `left_` / `right_` | 左右侧分别提供文件 | `left_foot.stl`、`right_foot.stl` |
| `tpu` | 柔性零件（用 TPU 打印） | `2x_foot_bottom_tpu.stl`、`mouth_up_tpu.stl` |

## 装配零件 {#assembly-hardware}

| 序号 | 名称 | 数量 |
|---|---|---|
| 1 | M2 x 6 沉头平尾自攻螺丝 | 200 颗 |
| 2 | M2.3 x 8 圆头平尾自攻螺丝 | 6 颗 |
| 3 | M3 x 16 圆头机牙螺丝 | 4 颗 |
| 4 | 轴承，10 x 15 x 3 mm | 10 个 |
| 5 | 轴承，16 x 22 x 4 mm | 11 个 |

:::note
[装配步骤](./assembly.md) 中还用到 M2.3 x 4 自攻螺丝（第 13 步）和 M3 x 8 机丝螺丝（第 22 步），这两种不在本清单中。LCKFB wiki 没有说明原因，开始前请核对套件内容。
:::
