---
title: MicroDuck 结构组装
sidebar_label: 结构组装
description: MicroDuck 机器人的 24 个装配步骤及螺丝用量，对照 XgoDuck 装配示意图进行。
---

# MicroDuck 结构组装 {#microduck-assembly}

适用于：MicroDuck 机器人硬件。来源：LCKFB wiki [结构组装](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html)。

本章的装配步骤与示意图来自 XgoDuck 公开硬件文档 [github.com/LuwuDynamics/xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware)。示意图版权归 Luwu Dynamics 所有，该仓库未发布正式许可证，因此本站不转载。请对照 [LCKFB wiki 页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html) 或 XgoDuck 仓库中每一步的示意图进行装配。

步骤按舵机 ID 说明，请先了解各 ID 的位置，对照表见 [舵机 ID 分配](./servo-ids.md)。左右以机器人自身为准。

如无特别说明，下表中的“M2 x 6”指 M2 x 6 沉头自攻螺丝。

| 步骤 | 操作 | 螺丝 |
|---|---|---|
| 1. 副舵盘拆卸 | 保留 ID30、ID31 的副舵盘，ID10、ID20、ID32 可选拆卸，其余舵机拆除副舵盘，勿拆输出轴。副舵盘是旋转时感受不到力矩的舵盘；主舵盘旋转时能感受到力矩，也会有声音。 | 无 |
| 2. 底部舵机与连接板 | 按箭头方向走线，红圈孔位暂不安装螺丝。 | M2 x 6：6 颗 |
| 3. 底座支架安装 | | M2 x 6：4 颗 |
| 4. 侧支架与轴承安装 | | M2 x 6：8 颗 |
| 5. 腿部舵机连接 | 先连接线缆，再固定舵机。 | M2 x 6：4 颗 |
| 6. 腿部连接板固定 | | M2 x 6：8 颗 |
| 7. 左右腿舵机组合 | 注意左右方向，按图核对舵机编号与安装朝向。 | M2 x 6：8 颗 |
| 8. 腿部连杆安装 | | M2 x 6：4 颗 |
| 9. 脚部舵机连接 | 先连接 ID23 与 ID24 的线缆，再安装固定。 | M2 x 6：2 颗 |
| 10. 脚掌安装 | 区分左右脚，注意轴承尺寸与螺丝规格。 | 左图 M2 x 6：4 颗；右图 M2.3 x 8 平头自攻螺丝（未给出数量） |
| 11. 腿部上端支架安装 | | M2 x 6：4 颗 |
| 12. 腿部与底座连接 | 先连接线缆，再将腿部装到底座。 | M2 x 6：4 颗 |
| 13. 腿部侧板固定 | | M2.3 x 4 平头自攻螺丝：2 颗，另加舵机副舵盘自带螺丝 |
| 14. TPU 脚垫安装 | 注意 TPU 脚垫的安装方向。自攻螺丝穿过脚垫，从下往上安装。 | 左腿 M2 x 6：4 颗；右腿 M2 x 6：4 颗 |
| 15. ID32 舵机支架安装 | 先连接线缆，再安装支架。 | M2 x 6：4 颗 |
| 16. ID33 舵机支架安装 | 先连接底部线缆，再组装支架与轴承。 | M2 x 6：4 颗 |
| 17. ID32 与 ID33 连接 | | M2 x 6：4 颗 |
| 18. ID34 舵机与外壳安装 | 按图示完成走线。 | M2 x 6：4 颗 |
| 19. 外壳与支架固定 | | M2 x 6：左图 4 颗，右图 3 颗 |
| 20. 软垫粘贴 | 使用双面胶，在箭头所示位置固定软垫。 | 双面胶 |
| 21. ID30 与 ID31 安装 | 双面安装。 | M2 x 6：16 颗 |
| 22. 电池支架与电路板安装 | 见下方照片。 | M2 x 6：4 颗。PCB 左右两边用 M3 x 16 圆头机丝螺丝：2 颗。下方黄色箭头处用 M3 x 8 圆头机丝螺丝：2 颗 |
| 23. 上部支架安装 | | M2 x 6：4 颗 |
| 24. 上下组件连接 | 两面分别固定，螺丝数量按每面计算。 | M2 x 6：每面 4 颗 |

## 第 22 步照片 {#step-22-photos}

以下 TaishanPi 复刻机的照片来自 LCKFB wiki。

![电池支架：黄色箭头标出电池支架与机身的安装位置](/img/taishanpi-1m/projects/microduck/assembly-1.webp)

![TaishanPi 1M 与扩展板用铜柱装在机身上，俯视](/img/taishanpi-1m/projects/microduck/assembly-2.webp)

![从下方看电路板组件，箭头标出螺丝位置，黄色箭头为 M3 x 8 螺丝](/img/taishanpi-1m/projects/microduck/assembly-3.webp)

LCKFB wiki 上另有从左方、右方和顶部拍摄的电路板安装照片。

:::note
[物料清单](./materials.md) 中只列了 M2.3 x 8 圆头螺丝和 M3 x 16 机牙螺丝，而第 13 步和第 22 步还用到 M2.3 x 4 和 M3 x 8 螺丝。wiki 没有说明原因，请核对套件内容。
:::
