---
title: 手机综合项目与扩展板硬件
sidebar_label: 手机综合项目
description: Linux 小手机项目的硬件：TaishanPi 1M 的 3.1 寸屏幕扩展板，从电路到焊接调试。
---

# 手机综合项目与扩展板硬件 {#phone-project-and-expansion-board-hardware}

适用于：扩展板硬件，以及 LCKFB Android 11 和 Linux SDK。来源：LCKFB wiki [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)。

Linux 小手机项目的最后一部分把前面所学内容组合起来，用 JLCLab TaishanPi 1M、一块 3.1 寸 MIPI 触摸屏和一块扩展板做成一台桌面小手机。成品尺寸 82 x 50 x 17 mm。内容包括硬件设计、焊接调试、驱动编写、系统定制和外壳。

![放在桌上显示时钟的成品手机](/img/taishanpi-1m/projects/linux-phone/phone-project-1.webp)

![横屏和竖屏两台成品手机](/img/taishanpi-1m/projects/linux-phone/phone-project-2.webp)

本页讲硬件，其余内容分为：

- [驱动](./drivers.md)：GP7101 背光驱动和屏幕参数。
- [触摸驱动与 logo](./touch.md)：触摸驱动和开机 logo。
- [Android 定制](./android.md)：系统信息、时区、屏幕密度、预装应用、屏幕旋转、开机动画。
- [外壳与组装](./enclosure.md)：3D 打印外壳和组装步骤。

开源地址：[oshwhub.com/li-chuang-kai-fa-ban/tai-shan-pai-pang-niu-shou-ji-kuo-zhan-ban](https://oshwhub.com/li-chuang-kai-fa-ban/tai-shan-pai-pang-niu-shou-ji-kuo-zhan-ban)

离线资料：[下载](../../../../downloads.md)，百度网盘 `百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料`。

## 视频 {#video}

[【Linux手机硬件设计】立创·泰山派RK3566 Linux开发板训练营第七课](https://www.bilibili.com/video/BV1Br421378c/)（Bilibili，硬件设计课）。

## 电路 {#circuit}

硬件由 TaishanPi 1M 和一块屏幕扩展板组成。扩展板包括接口转换、背光和音频三部分。

### 接口转换 {#interface-conversion}

3.1 寸屏幕的 MIPI 和触摸接口与 TaishanPi 1M 的 MIPI 和触摸接口不一致，所以由扩展板转接信号。

:::warning
原理图中每个 FPC 接口的线序正反要根据 FPC 封装和实际插接情况确定，切勿画反。
:::

屏幕：[3.1 寸屏幕（淘宝）](https://item.taobao.com/item.htm?id=602291522189)。数据手册 `D310T9362V1 SPEC.pdf`：[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `数据手册` > `3.1寸屏幕资料` > `D310T9362V1 SPEC->D310T9362V1 SPEC.pdf`。

- **屏幕 MIPI 接口：** 480 x 800，MIPI DSI，24 针排线，其中 4、5、9 脚为空。
- **TaishanPi 1M MIPI 接口：** 标准 31 针；扩展板上删去了未用的引脚，同名网络直接接到屏幕 FPC。例外是背光引脚 `MIPI_DSI_VCC_LED+` 和 `MIPI_DSI_VCC_LED-`：它们来自 TaishanPi 1M 板载背光驱动，输出约 110 mA，而 3.1 寸屏幕背光最大只能承受 25 mA，不能直接接到屏幕 FPC。
- **屏幕触摸接口：** 通过 I2C 与 TaishanPi 1M 通信，另有触摸复位脚和触摸中断脚。
- **TaishanPi 1M 触摸接口：** 同名网络接到屏幕触摸 FPC。

### 背光 {#backlight}

背光电路由背光选择、扩展板板载背光驱动和背光调节三部分组成。

**背光选择。** 4 个 0 欧电阻选择背光来源。贴 R103 和 R104（不贴 R105 和 R106）由 TaishanPi 1M 供电；贴 R105 和 R106（不贴 R103 和 R104）由扩展板板载驱动供电。TaishanPi 1M 的背光驱动 IOUT = 0.2 V / R，R = (R95 x R96) / (R95 + R96)，约 0.2 V / 1.8 欧 = 110 mA。屏幕最大 25 mA，实测用 TaishanPi 1M 背光供电时屏幕非常烫。因此默认贴 R105 和 R106，不贴 R103 和 R104。

**板载背光驱动。** 由 LED 驱动器 SY7201ABC（[数据手册](https://atta.szlcsc.com/upload/public/pdf/source/20160903/1472896628181.pdf)）提供恒流。

- L15、D7、C255 与 SY7201ABC 组成 BOOST 升压电路。
- R99、R100 为采样电阻：IOUT = 0.2 V / R。两个电阻并联是为了更精确地匹配阻值；R99 为 NC，所以 IOUT = 0.2 V / 10 欧 = 20 mA。
- R102、R101 为 PWM 脚的上下拉电阻，默认贴 R101（下拉）。Linux 加载背光驱动之前该 IO 状态不确定，由它们决定此时背光开还是关。

**背光调节。** TaishanPi 1M 没有 PWM 引脚引到扩展板，但触摸接口引出了 I2C1。GP7101 是一颗 I2C 转 PWM 芯片，与触摸共同挂在 I2C1 上，用来产生 PWM。

### 音频 {#audio}

- **喇叭：** 两个弹簧顶针（POGO PIN）连接 TaishanPi 1M 的 `SPKP` 和 `SPKN`，功放由 TaishanPi 1M 上的 RK809-5 实现。
- **麦克风：** 一个弹簧顶针连接 TaishanPi 1M 的 `MIC`，麦克风电路在 TaishanPi 1M 上。

## 原理图与 PCB 设计 {#schematic-and-pcb-design}

wiki 在嘉立创 EDA 专业版（[pro.lceda.cn/editor](https://pro.lceda.cn/editor)）中完成设计。以下保留设计参数，不再复制编辑器截图。

### 原理图 {#schematic}

1. 创建工程（wiki 中名为 `【泰山派RK3566】胖妞手机扩展板设计`）。先在 `Schematic1` 图页画原理图，再在 `PCB1` 画 PCB。
2. 从常用库、顶部放置菜单（Shift+F）或底部库面板（S）放置器件，按 BOM `泰山派RK3566胖妞手机扩展板物料BOM.xlsx` 中的器件编号搜索：[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `物流BOM` > `泰山派RK3566胖妞手机扩展板物料BOM.xlsx`。
3. 连线；同名网络标签可代替导线。用矩形框和文字标出各电路模块，再执行“设计”>“检查 DRC”。

### 板框 {#board-outline}

扩展板要与 TaishanPi 1M、屏幕、喇叭和外壳配合，所以先定板框。现成的结构文件为 `胖妞手机3.1寸扩展板结构图.dxf`：[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `结构文件` > `胖妞手机3.1寸扩展板结构图.dxf`。

1. 原理图转 PCB。
2. 在 PCB 界面（不是原理图界面）选择“文件”>“导入”>“DXF”，选择该文件，按默认参数导入。
3. 把结构移到原点。导入后默认在顶层走线层：在属性面板把板框改为板框层，其余改为文档层，然后全选并锁定。

### 叠层与阻抗 {#stack-up-and-impedance}

扩展板上有 MIPI DSI 高速信号，但这块小屏速率不高。出于教学目的，设计采用带阻抗控制的四层叠层；实际打样用免费两层工艺，测试正常。

- 单端走线：50 欧 ±10%；本板没有重要的单端信号，可放宽。重点是 MIPI DSI 差分对。
- 顶层和底层走线，内部两层都设为 GND 作参考。用[嘉立创阻抗计算器](https://tools.jlc.com/jlcTools/#/impedanceCalculateNew)算得：单端 6.16 mil，MIPI 差分 4.88 mil，线间距 8 mil。

### 设计规则 {#design-rules}

| 规则 | 值 |
|---|---|
| 线到线距离 | 8 mil |
| 默认（单端）线宽 | 6.16 mil |
| `pwr` 线宽，用于所有电源网络（电流仅几十毫安） | 15 mil |
| 差分对 | 线宽 4.9 mil，间距 8 mil，长度误差 10 mil |
| 过孔 | 默认规则；只用一种过孔尺寸，生产时一个钻头即可 |

规则需要应用到网络才生效：所有电源网络应用 `pwr` 规则，其他用默认。差分对：在网络类中按住 Ctrl 选中两条网络，右键新建差分对；在差分对管理器中用同样方法建好三对，然后应用。

### 布局 {#layout}

1. 按功能抓模块：在原理图中框选一个电路模块，右键“布局传递”（“设计”菜单），PCB 中会选中对应器件，把它们放在一起。
2. 摆放并锁定由结构决定的器件（接插件、定位孔）。
3. 按飞线指引模块化布局，尽量让飞线短而平直。布局时可隐藏 GND 飞线（最后用铺铜连接）和位号。

### 走线 {#routing}

wiki 列出的常用规范：

- 线宽满足电流和散热；线与线、线与焊盘保持足够间距；高速线遵循 3W 原则。
- 高速线阻抗与驱动端和接收端匹配，必要时加端接电阻。
- 避免急转弯和 90 度走线。
- 少用过孔、用小过孔；走线保持平直；两层板优先表层走线。
- 敏感信号包地。
- 数字与模拟、高速与低速信号分区。
- 差分对：间距一致（通常为线宽的两倍）、等长、对称（不要只在一条线上打过孔）。
- 高速线和时钟线用蛇形线等长。
- 高速线远离板边；板边至少 20 mil（或两倍线宽）内不走线。

MIPI 线用差分对布线，每对包地，用差分对长度调节走蛇形线，把误差控制在范围内。重新显示 GND 飞线，放置 GND 铺铜区域，剩余飞线用过孔或调整走线解决。

### 整理 {#finishing}

1. “工具”>“泪滴”，然后重新铺铜（修改走线后用 Shift+B 重建铺铜）。
2. 重新显示位号，整理丝印。
3. 检查 DRC。wiki 的设计最终有 13 个错误，由封装引起（焊盘到挖槽距离小于 6 mil），已人为忽略。

## PCB 打样 {#ordering-the-pcb}

1. 在 PCB 编辑器中导出：BOM（采购和 SMT 用）、Gerber（PCB 生产用）、坐标文件（SMT 用）。导出 Gerber 前会提示先检查 DRC。
2. 把 Gerber 上传到嘉立创下单平台，或在编辑器中点“PCB 下单”直接跳转。嘉立创账号与嘉立创 EDA 账号通用。wiki 使用 [jlc.com/newOrder/#/collectCoupons](https://www.jlc.com/newOrder/#/collectCoupons) 的免费打样券。
3. wiki 中的参数：FR-4，5 片，2 层（四层设计因速率低可直接做两层），工业/消费类产品，不需要确认生产稿，拼板款数 1、单片出货，板厚 1.6 mm，阻焊颜色任选（绿色交期最快），个性化服务和交期默认，如不需要则不选 SMT 和钢网。
4. 如果用券前金额超过券面额，说明选了非默认工艺，改回默认即可。

## 焊接 {#soldering}

视频：[【Linux手机焊接调试】立创·泰山派RK3566 Linux开发板训练营第九课](https://www.bilibili.com/video/BV19i421y7Hv/)（Bilibili）。

工具：电烙铁（或焊台）、焊锡丝、锡膏、镊子、吸锡带、助焊剂、高温海绵、吸锡器、松香、洗板水、热风枪。电烙铁和焊锡丝是必备的。建议用无铅焊锡。高温海绵先用水浸湿再拧干使用。嘉立创 EDA 专业版有焊接辅助工具（“工具”>“焊接辅助工具”），可以 3D 显示每个器件的位置；焊接顺序从矮到高。

:::danger
原理图中标为 NC 的器件不要贴。

- 背光选择电阻两组都贴，会把扩展板背光电源和 TaishanPi 1M 电源连在一起，轻则损坏背光电路，重则烧坏开发板。
- PWM 上下拉电阻只贴一个。
- FB 反馈电阻只贴一个。两个 10 欧都贴，电流为 40 mA，超过屏幕背光额定值，屏幕会发烫。
:::

第一次上电前：

1. **目检**连锡、虚焊、锡珠、短路。比如 `I2C_DSI_VCC_LED+` 短到某个 GPIO，只测电源网络是发现不了的。最好再检查一遍原理图和 PCB：FPC 线序画反、网络错位、网络名不对都是新手常见错误。
2. **测短路**：万用表蜂鸣档测 `VCC_3V3` 与 `GND`、`I2C_DSI_VCC_LED+` 与 `I2C_DSI_VCC_LED-`、`MIPI_DSI_VCC_LED+` 与 `MIPI_DSI_VCC_LED-`，都不短路才能上电。
3. **断路**一般表现为点不亮，可用蜂鸣档测整条线路是否导通，GPIO 也可以测对地阻值。
4. **测试**：给 TaishanPi 1M 烧录固件，断电后接上扩展板。首次测试用项目资料里提供的固件（见[外壳与组装](./enclosure.md#project-files)），以免把硬件问题和自己编译的固件问题混在一起。正常时屏幕点亮、进入系统、可以触摸。如果用提供的固件也不正常，回到上面的步骤检查。
