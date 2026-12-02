---
title: 触摸驱动
sidebar_label: 触摸驱动
description: 把 I2C 触摸屏接到 TaishanPi 1M，启用汇顶 gt9xx 驱动，并在设备树中描述触摸屏。
---

# 触摸驱动 {#touch-driver}

适用于：LCKFB Linux 与 Android SDK（内核）。来源：LCKFB wiki [第六部分：触摸驱动](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html)。

[Linux 小手机项目](../index.md)第六部分。前面几部分已经在 JLCLab TaishanPi 1M 上点亮了 HDMI、eDP 和 MIPI 屏幕，这一部分加上触摸输入。触摸涉及 GPIO、中断、I2C 和 input 驱动。常用的触摸芯片（汇顶、敦泰）在内核里已有驱动，所以这里的目标是理解框架，学会配置和调试。

本部分分为三页：

1. 本页：硬件、转接板、启用 gt9xx 驱动、设备树。
2. [编写模拟触摸驱动](./write-a-driver.md)：一个随机上报触摸点的最小驱动，以及它用到的 input 接口。
3. [GT9271 驱动与调试](./gt9271-driver.md)：通过 I2C 读取真实触摸屏的驱动，以及 `i2cdetect` 和 `getevent`。

视频：[立创·泰山派RK3566 Linux开发板训练营第六课（Bilibili）](https://www.bilibili.com/video/BV1qK421h72E/?spm_id_from=333.1350.jump_directly&vd_source=1ac9d6436bdaecdfe1708669fb8483d4)

## 学习目标 {#learning-goals}

- 了解 I2C 触摸屏的引脚线序。
- 为不同线序绘制并焊接转接板。
- 看懂触摸屏手册：分辨率、时序、I2C 地址、寄存器。
- 掌握触摸的设备树修改方法。
- 在内核中打开并配置驱动。
- 理解触摸驱动的大体框架，做到会修改、会调试。
- 使用逻辑分析仪。

## 硬件 {#hardware}

触摸屏有 I2C、SPI、USB 等类型，大部分是 I2C，所以这里只讲 I2C 触摸屏。USB 触摸屏无需调试。

### 连接方式 {#connection}

TaishanPi 1M 通过 6P 0.5 mm FPC 座引出触摸接口。触摸屏都是 6 根线，但各厂家的线序和座子并不统一。线序不同时需要画一块转接板（量大也可以找屏厂定制排线）。

触摸座位于板子背面（红框处）：

![TaishanPi 1M 背面，标出 TP 座](/img/taishanpi-1m/projects/linux-phone/touch-driver-1.webp)

原理图页为 "LCM_MIPI_DSI AND TP"（连接器 FPC3）。PCB 位置及焊盘网络：

![TP 座的 PCB 视图及网络](/img/taishanpi-1m/projects/linux-phone/touch-driver-2.webp)

#### 线序 {#pin-order}

| RK3566 | FPC 引脚 | 功能 |
|---|---|---|
| GPIO1_A1_u | TP_RST | 触摸复位 |
| （无） | VCC_3V3 | 3.3 V 电源 |
| （无） | GND | 地 |
| GPIO1_A0_u | TP_INT_A | 触摸中断 |
| GPIO0_B4_u | I2C1_SDA_TP | I2C 数据线 |
| GPIO0_B3_u | I2C1_SCL_TP | I2C 时钟线 |

### 屏幕资料 {#panel-documents}

示例使用屏幕部分（[屏幕调试](../screen-bring-up/index.md)）中带触摸总成的 10.1 寸屏。如果只买了 MIPI 31pin 屏，wiki 给出了单独销售的电容触摸屏链接：[淘宝商品](https://item.taobao.com/item.htm?_u=6207tmorq657ad&id=658156073152&skuId=4746574024299&spm=a1z09.2.0.0.7f812e8d6LDdX7)（LCKFB 仅采购测试，不负责售后）。

所有文件都在厂家网盘中，见[下载](../../../../downloads.md)。路径：`百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`触摸资料`->`屏幕资料`，包含：

- 数据手册：`电容触控芯片GT9271 (IC规格书)Datasheet_20140904（金鼎泰）.pdf`
- 参考驱动：`GT9xx_Driver_for_Android_V2.4_2014112801.rar`
- 配置文件：`GT9271_Config_20220925_172459.cfg`
- 工程图（用 AutoCAD 打开）：`FH-101054-V5(6PIN) 全贴合工程图-1028(2)(1).dwg`，PDF 版 `FH-101054-V5(6PIN) 全贴合工程图-1028.pdf`

### 转接板 {#adapter-board}

屏厂附带的排线两头座子不同：接屏一端为 `6PIN，MOLEX 53261-0671 （1.25W-TO-B CONN）`，另一端为 `PH 2mm 1x6P`。所以转接板使用 PH 2 mm 1x6P 座子。

![触摸屏排线](/img/taishanpi-1m/projects/linux-phone/touch-driver-3.webp)

触摸屏线序印在触摸屏排线上，`FH-101054-V5(6PIN) 全贴合工程图-1028.pdf` 中也有说明：

![触摸屏排线上的线序：1 VCC、2 INT、3 RST、4 SCL、5 SDA、6 GND](/img/taishanpi-1m/projects/linux-phone/touch-driver-4.webp)

![工程图中的引脚表](/img/taishanpi-1m/projects/linux-phone/touch-driver-5.webp)

#### 用嘉立创 EDA 专业版画转接板 {#drawing-the-board-in-jlceda-pro}

wiki 用截图逐步演示，直播视频里看得最清楚。步骤：

1. 打开[嘉立创 EDA 专业版](https://pro.lceda.cn/editor)，新建工程并打开原理图。
2. 用 Shift+F 搜索器件：TaishanPi 一侧用 `C262262`（FPC 6Pin SMD，P=0.5mm，卧贴，下接），触摸屏一侧用 `C157920`（PH 6Pin 弯插，P=2mm）。
3. 按两边的线序用网络标签连接，检查 DRC（无错误、无警告）。
4. 更新到 PCB。摆放器件（选中后按空格旋转），放置板框。
5. 除 GND 外，用单路布线连通所有飞线。
6. 放置与板框同样大小的铺铜，网络设为 GND，先铺顶层再铺底层。
7. 可能剩一个 GND 引脚未连上，因为引脚间隙小于规则铺不进去；从该引脚拉一根线出来打过孔（走线时按 V 放置过孔）。
8. 可以加丝印标注线序（选择丝印层，按 T 放置文字）。
9. 再次检查 DRC，然后下单 PCB 和元器件（多买几个备用，例如 10 个，以防焊坏）。

转接板与 TaishanPi 1M 之间，wiki 使用反向 FPC 排线（[立创商城 3058237](https://item.szlcsc.com/3058237.html)）。wiki 还链接了 FPC 焊接视频合集（[Bilibili](https://space.bilibili.com/3493269579237436/channel/collectiondetail?sid=1345933)）。完成效果：

![转接板连接 10.1 寸触摸屏与 TaishanPi 1M](/img/taishanpi-1m/projects/linux-phone/touch-driver-6.webp)

#### 工程文件 {#project-file}

工程打开方法见[开源硬件](../../../../hardware/open-source-hardware.md)。网盘路径：`百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`转接板`->`泰山派10.1寸屏触摸转接板_2024-04-01.epro`。

## 触摸驱动 {#touch-driver-1}

### 驱动位置 {#driver-location}

Android 和 Linux 的触摸驱动都位于 `SDK/kernel/drivers/input/touchscreen`。示例触摸屏使用汇顶 GT9271（可从芯片丝印或屏厂资料得知）。厂家提供的参考驱动为 `GT9xx_Driver_for_Android_V2.4_2014112801.rar`，但内核已经支持这颗芯片。新手建议选汇顶触摸，驱动通用；熟悉以后可以根据厂家参考代码移植其他芯片。

汇顶驱动位于 `SDK/kernel/drivers/input/touchscreen/gt9xx`，兼容大多数 gt9 系列（gt911、gt910、gt9271 等）。主要关注 `gt9xx.c`（触摸功能实现）、`gt9xx.h` 和 Makefile。`.cfg` 和 `gt9xx_cfg.h` 用于多芯片兼容，`gt9xx_update.c` 和 `gt9xx_firmware.h` 用于固件更新，`goodix_tool.c` 用于调试。

### 驱动配置进内核 {#enabling-the-driver-in-the-kernel}

SDK 默认已把 gt9xx 编进内核，本节只是演示配置流程。从 `SDK/kernel/drivers/input/touchscreen/gt9xx` 下的 Makefile 开始：

```
#SPDX-License-Identifier: GPL-2.0# 使用 GPL-2.0 许可证声明

#将 goodix_gt9xx.o 目标文件添加到编译选项 obj-y 中
obj-y += goodix_gt9xx.o

#将 gt9xx.o 目标文件添加到 goodix_gt9xx-y 目标列表中，用于编译链接
goodix_gt9xx-y += gt9xx.o

#将 gt9xx_update.o 目标文件也添加到 goodix_gt9xx-y 目标列表中，用于编译链接
goodix_gt9xx-y += gt9xx_update.o
```

`SDK/kernel/drivers/input/touchscreen/Makefile`：

```
#省略
obj-$(CONFIG_TOUCHSCREEN_GT9XX)     += gt9xx/
#省略
```

`CONFIG_TOUCHSCREEN_GT9XX` 决定是否编译 gt9xx：`y`（编进内核）、`m`（模块）、`n`（不编译）。直接改它适合调试阶段，但不是正确做法。同目录下的 `Kconfig` 让这个选项出现在 menuconfig 中：

```
config TOUCHSCREEN_GT9XX
    tristate "Goodix gt9xx support for rockchip platform"
    depends on I2C && ARCH_ROCKCHIP
    help
      Say Y here if you have a touchscreen interface using the gt9xx
      on Rockchip platform, and your board-specific initialization
      code includes that in its table of IIC devices.
      If unsure, say N.
```

#### menuconfig {#menuconfig}

在 kernel 目录下运行：

```
make ARCH=arm64 menuconfig
```

依次进入（上下键移动，回车进入）：

```

  │     -> Device Drivers                                                                                                            │
  │       -> Input device support                                                                                                    │
  │         -> Generic input layer (needed for keyboard, mouse, ...) (INPUT [=y])                                                    │
             -> Touchscreens (INPUT_TOUCHSCREEN [=y])
```

gt9xx 默认编进内核，可用 `m`、`y`、`n` 修改。wiki 把它改成 `n` 只是演示，你不要改，按 Esc 退出即可。如需保存：移动到 Save 回车，确认 OK，然后退出 menuconfig。

保存只写入 `.config`，而每次编译脚本都会重新生成 `.config`，修改会被覆盖，这就是常见的“配置没生效”。正确做法是生成 defconfig 并覆盖 SDK 使用的那个：

```
make ARCH=arm64 savedefconfig
```

SDK 使用 `rockchip_linux_defconfig`。没有 git 管理的话先备份原文件：

```
mv defconfig arch/arm64/configs/rockchip_linux_defconfig
```

验证：删除 `gt9xx.o` 后重新编译内核（[SDK 编译](../sdk-build.md)），驱动设为 `n` 时不再生成 `gt9xx.o`。

### 配置设备树 {#device-tree}

触摸节点加在 `SDK\kernel\arch\arm64\boot\dts\rockchip\tspi-rk3566-dsi-v10.dtsi` 中，参考 `GT9xx_Driver_for_Android_V2.4_2014112801dtsi\goodix-gt9xx.dtsi` 修改而来：

```
&i2c1 {
    status = "okay";
    ts@5d {
        compatible = "goodix,gt9xx";
        reg = <0x5d>;
        tp-size = <89>;
        max-x = <1280>;
        max-y = <800>;
        touch-gpio = <&gpio1 RK_PA0 IRQ_TYPE_LEVEL_LOW>;
        reset-gpio = <&gpio1 RK_PA1 GPIO_ACTIVE_LOW>;
    };
};
```

下面逐项说明。

#### I2C1 {#i2c1}

```
//i2c1 节点追加
&i2c1 {
    status = "okay";
    /*加触摸*/
};
```

原理图显示触摸接口接在 I2C1 上，板上已对 SDA 和 SCL 做了上拉。

#### 触摸节点 {#touch-node}

```
&i2c1 {
    status = "okay";
    ts@5d { //触摸子节点
        compatible = "goodix,gt9xx"; //这个非常重要，就是靠这个来匹配的驱动
    };
};
```

`compatible` 用于匹配驱动。`gt9xx.c` 中：

```
static struct of_device_id goodix_ts_dt_ids[] = {
    { .compatible = "goodix,gt9xx" },
    { }
};

static struct i2c_driver goodix_ts_driver = {
    .probe      = goodix_ts_probe,
    .remove     = goodix_ts_remove,
    .id_table   = goodix_ts_id,
    .driver = {
        .name     = GTP_I2C_NAME,
     .of_match_table = of_match_ptr(goodix_ts_dt_ids),
    },
};
```

#### 地址 {#address}

```
&i2c1 {
    status = "okay";
    ts@5d { //触摸子节点
        compatible = "goodix,gt9xx";
        reg = <0x5d>; //触摸屏地址
    };
};
```

一条 I2C 总线上可以挂多个设备，靠地址区分。地址可以从厂家参考代码（这里是 0x5d）或数据手册得到。手册写的是 0xBA/0xBB，这是包含读写位的 8 位地址，右移一位就是 7 位地址 0x5D。

#### 参数 {#parameters}

```
&i2c1 {
    status = "okay";
    ts@5d {
        compatible = "goodix,gt9xx";
        reg = <0x5d>;
        tp-size = <89>; //触摸大小
        max-x = <1280>; //屏幕最大值
        max-y = <800>;  //屏幕最小值
     };
};
```

`tp-size`、`max-x`、`max-y` 由 `gt9xx.c` 读取，取值随屏幕而定：

```
    //2649行
    /**************删减***************/
    if (of_property_read_u32(np, "tp-size", &val)) {
        dev_err(&client->dev, "no max-x defined\n");
        return -EINVAL;
    }
    //2715行
    if (of_property_read_u32(np, "max-x", &val)) {
        dev_err(&client->dev, "no max-x defined\n");
        return -EINVAL;
    }
      //2720行
     /**************删减***************/
    //ts->abs_x_max = val;
    if (of_property_read_u32(np, "max-y", &val)) {
        dev_err(&client->dev, "no max-y defined\n");
        return -EINVAL;
    }
     /**************删减***************/
```

#### 中断引脚 {#interrupt-pin}

轮询读取效率很低。触摸屏被按下时 INT 脚会输出中断信号，驱动在中断到来后再读取数据。

```
&i2c1 {
    status = "okay";
    ts@5d {
        compatible = "goodix,gt9xx";
        reg = <0x5d>;
        tp-size = <89>;
        max-x = <1280>;
        max-y = <800>;
        //中断引脚
        touch-gpio = <&gpio1 RK_PA0 IRQ_TYPE_LEVEL_LOW>;
     };
};
```

`gt9xx.c` 读取 `touch-gpio`：

```
//2711行
ts->irq_pin = of_get_named_gpio_flags(np, "touch-gpio", 0, (enum of_gpio_flags *)(&ts->irq_flags));
```

原理图中中断脚为 GPIO1_A0，对应 `&gpio1 RK_PA0`，低电平触发（`IRQ_TYPE_LEVEL_LOW`）。

#### 复位引脚 {#reset-pin}

```
&i2c1 {
    status = "okay";
    ts@5d {
        compatible = "goodix,gt9xx";
        reg = <0x5d>;
        tp-size = <89>;
        max-x = <1280>;
        max-y = <800>;
        touch-gpio = <&gpio1 RK_PA0 IRQ_TYPE_LEVEL_LOW>;
        //复位引脚
        reset-gpio = <&gpio1 RK_PA1 GPIO_ACTIVE_LOW>;
    };
};
```

`gt9xx.c` 中读取：

```
//2712行
ts->rst_pin = of_get_named_gpio_flags(np, "reset-gpio", 0, &rst_flags);
```

复位脚为 GPIO1_A1，对应 `gpio1 RK_PA1`，低电平有效（`GPIO_ACTIVE_LOW`）。

### 触摸测试 {#touch-test}

补丁：网盘路径 `百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`代码补丁`->`泰山派10.1寸触摸补丁.zip`（见[下载](../../../../downloads.md)）。

- 打补丁：[Linux 常用命令](../linux-commands.md)。
- 单独编译和烧录内核：[SDK 编译](../sdk-build.md)。

下一页：[编写模拟触摸驱动](./write-a-driver.md)。
