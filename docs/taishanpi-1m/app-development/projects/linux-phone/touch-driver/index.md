---
title: Touch driver
sidebar_label: Touch driver
description: Wire an I2C touch panel to the TaishanPi 1M, enable the Goodix gt9xx driver and describe the panel in the device tree.
---

# Touch driver

Applies to: the LCKFB Linux and Android SDKs (kernel). From the LCKFB wiki: [第六部分：触摸驱动](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html).

Part 6 of the [Linux phone project](../index.md). The earlier parts brought up HDMI, eDP and MIPI screens on the JLCLab TaishanPi 1M; this part adds touch input. A touch panel involves GPIO, interrupt, I2C and input drivers. Common controllers (Goodix, FocalTech) already have drivers in the kernel, so the goal here is to understand the framework and learn to configure and debug it.

This part is split into three pages:

1. This page: hardware, adapter board, enabling the gt9xx driver, device tree.
2. [Write a simulated touch driver](./write-a-driver.md): a minimal driver that reports random touches, and the input API it uses.
3. [GT9271 driver and debugging](./gt9271-driver.md): a driver that reads the real panel over I2C, plus `i2cdetect` and `getevent`.

Video (Chinese): [立创·泰山派RK3566 Linux开发板训练营第六课 (Bilibili)](https://www.bilibili.com/video/BV1qK421h72E/?spm_id_from=333.1350.jump_directly&vd_source=1ac9d6436bdaecdfe1708669fb8483d4)

## Learning goals

- Pin order of I2C touch panels.
- Draw and solder an adapter board for a different pin order.
- Read a touch panel datasheet: resolution, timing, I2C address, registers.
- Change the device tree for a touch panel.
- Enable and configure the driver in the kernel.
- Understand the touch driver framework well enough to change and debug it.
- Use a logic analyzer.

## Hardware

Touch panels can be I2C, SPI or USB. Most are I2C, so only I2C panels are covered. A USB touch panel needs no bring-up at all.

### Connection

The TaishanPi 1M brings the touch interface out on a 6-pin 0.5 mm FPC connector. Panels all use six wires, but vendors do not agree on the order or the connector. When the order differs, draw an adapter board (or, in volume, ask the panel vendor for a custom cable).

The touch connector is on the back of the board (red box):

![TaishanPi 1M back side with the TP connector marked](/img/taishanpi-1m/projects/linux-phone/touch-driver-1.webp)

The schematic page is "LCM_MIPI_DSI AND TP" (connector FPC3). PCB location and pad names:

![PCB view of the TP connector and its nets](/img/taishanpi-1m/projects/linux-phone/touch-driver-2.webp)

#### Pin order

| RK3566 | FPC pin | Function |
|---|---|---|
| GPIO1_A1_u | TP_RST | Touch reset |
| (none) | VCC_3V3 | 3.3 V supply |
| (none) | GND | Ground |
| GPIO1_A0_u | TP_INT_A | Touch interrupt |
| GPIO0_B4_u | I2C1_SDA_TP | I2C data |
| GPIO0_B3_u | I2C1_SCL_TP | I2C clock |

### Panel documents

The example is the 10.1 inch screen with touch assembly used in the screen part ([Screen bring-up](../screen-bring-up/index.md)). If you bought only the MIPI 31-pin screen, the wiki links a separately sold capacitive touch panel: [Taobao listing](https://item.taobao.com/item.htm?_u=6207tmorq657ad&id=658156073152&skuId=4746574024299&spm=a1z09.2.0.0.7f812e8d6LDdX7) (LCKFB bought it for testing only and gives no support for it).

All files are in the vendor cloud drive, see [Downloads](../../../../downloads.md). Path: `百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`触摸资料`->`屏幕资料`, containing:

- Datasheet: `电容触控芯片GT9271 (IC规格书)Datasheet_20140904（金鼎泰）.pdf`
- Reference driver: `GT9xx_Driver_for_Android_V2.4_2014112801.rar`
- Configuration file: `GT9271_Config_20220925_172459.cfg`
- Mechanical drawing (open with AutoCAD): `FH-101054-V5(6PIN) 全贴合工程图-1028(2)(1).dwg`, PDF version `FH-101054-V5(6PIN) 全贴合工程图-1028.pdf`

### Adapter board

The panel vendor supplies a cable with two different connectors: `6PIN，MOLEX 53261-0671 （1.25W-TO-B CONN）` on the panel side and `PH 2mm 1x6P` on the other end. So the adapter board uses a PH 2 mm 1x6P socket.

![Touch panel cable](/img/taishanpi-1m/projects/linux-phone/touch-driver-3.webp)

The panel pin order is printed on the panel FPC and in `FH-101054-V5(6PIN) 全贴合工程图-1028.pdf`:

![Pin order printed on the panel FPC: 1 VCC, 2 INT, 3 RST, 4 SCL, 5 SDA, 6 GND](/img/taishanpi-1m/projects/linux-phone/touch-driver-4.webp)

![Pin table from the drawing](/img/taishanpi-1m/projects/linux-phone/touch-driver-5.webp)

#### Drawing the board in JLCEDA Pro

The wiki walks through this with screenshots; the live video shows it best. Steps:

1. Open [JLCEDA Pro](https://pro.lceda.cn/editor), create a project and open the schematic.
2. Search parts with Shift+F: `C262262` (FPC 6Pin SMD, P=0.5mm, horizontal, bottom contact) for the TaishanPi side and `C157920` (PH 6Pin right angle, P=2mm) for the panel side.
3. Connect the two with net labels, matching the two pin orders. Run DRC (no errors, no warnings).
4. Update to PCB. Place the parts (Space rotates a selected part) and draw a board outline.
5. Route every ratsnest line except GND with single tracks.
6. Pour copper the size of the outline on the top and the bottom layer, net GND.
7. One GND pin may stay unconnected because the pin gap is below the rule; draw a short track out of it and drop a via (shortcut V while routing).
8. Optionally add silkscreen text with the pin order (select the silkscreen layer, T to place text).
9. Run DRC again, then order the PCB and the parts (order spares, e.g. 10, in case soldering fails).

To connect the adapter board to the TaishanPi 1M, the wiki uses a reverse-type FPC cable ([LCSC 3058237](https://item.szlcsc.com/3058237.html)). The wiki also links an FPC soldering video series on [Bilibili](https://space.bilibili.com/3493269579237436/channel/collectiondetail?sid=1345933). Finished setup:

![Adapter board connecting the 10.1 inch touch panel to the TaishanPi 1M](/img/taishanpi-1m/projects/linux-phone/touch-driver-6.webp)

#### Project file

How to open the project: [Open source hardware](../../../../hardware/open-source-hardware.md). Cloud drive path: `百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`转接板`->`泰山派10.1寸屏触摸转接板_2024-04-01.epro`.

## Touch driver

### Driver location

Android and Linux touch drivers are in `SDK/kernel/drivers/input/touchscreen`. The panel in this example uses the Goodix GT9271 (read from the IC marking or the vendor documents). The vendor's reference driver is `GT9xx_Driver_for_Android_V2.4_2014112801.rar`, but the kernel already supports this chip. Beginners should pick a Goodix panel because the driver is generic; other controllers can be ported later from the vendor's reference code.

The Goodix driver is in `SDK/kernel/drivers/input/touchscreen/gt9xx` and covers most gt9 parts (gt911, gt910, gt9271 and others). The files that matter are `gt9xx.c` (touch functions), `gt9xx.h` and the Makefile. `.cfg` and `gt9xx_cfg.h` are for multi-chip compatibility, `gt9xx_update.c` and `gt9xx_firmware.h` for firmware update, `goodix_tool.c` for debugging.

### Enabling the driver in the kernel

The SDK already builds gt9xx into the kernel; this section only shows how the configuration works. Start from the Makefile in `SDK/kernel/drivers/input/touchscreen/gt9xx`:

```
#SPDX-License-Identifier: GPL-2.0# 使用 GPL-2.0 许可证声明

#将 goodix_gt9xx.o 目标文件添加到编译选项 obj-y 中
obj-y += goodix_gt9xx.o

#将 gt9xx.o 目标文件添加到 goodix_gt9xx-y 目标列表中，用于编译链接
goodix_gt9xx-y += gt9xx.o

#将 gt9xx_update.o 目标文件也添加到 goodix_gt9xx-y 目标列表中，用于编译链接
goodix_gt9xx-y += gt9xx_update.o
```

`SDK/kernel/drivers/input/touchscreen/Makefile`:

```
#省略
obj-$(CONFIG_TOUCHSCREEN_GT9XX)     += gt9xx/
#省略
```

`CONFIG_TOUCHSCREEN_GT9XX` decides whether gt9xx is built: `y` (into the kernel), `m` (module) or `n` (off). Editing it by hand works for debugging but is not the right way. The `Kconfig` in the same directory makes the option available in menuconfig:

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

#### menuconfig

In the kernel directory:

```
make ARCH=arm64 menuconfig
```

Go to (arrow keys to move, Enter to open):

```

  │     -> Device Drivers                                                                                                            │
  │       -> Input device support                                                                                                    │
  │         -> Generic input layer (needed for keyboard, mouse, ...) (INPUT [=y])                                                    │
             -> Touchscreens (INPUT_TOUCHSCREEN [=y])
```

The gt9xx entry is set to built-in; `m`, `y` and `n` change it. The wiki sets it to `n` only as a demonstration. Do not change it: press Esc to leave. To save a change, move to Save, press Enter, confirm OK, and exit menuconfig.

Saving writes only `.config`, which the build script regenerates on every build, so the change is lost. This is why configuration changes "do not take effect". Generate a defconfig and copy it over the one the SDK uses:

```
make ARCH=arm64 savedefconfig
```

The SDK uses `rockchip_linux_defconfig`. Without git, back up the original first:

```
mv defconfig arch/arm64/configs/rockchip_linux_defconfig
```

To verify, delete `gt9xx.o` and rebuild the kernel ([SDK build](../sdk-build.md)); with the driver set to `n`, `gt9xx.o` is no longer produced.

### Device tree

The touch node goes into `SDK\kernel\arch\arm64\boot\dts\rockchip\tspi-rk3566-dsi-v10.dtsi`, adapted from `GT9xx_Driver_for_Android_V2.4_2014112801dtsi\goodix-gt9xx.dtsi`:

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

The parts of the node, step by step:

#### I2C1

```
//i2c1 节点追加
&i2c1 {
    status = "okay";
    /*加触摸*/
};
```

The schematic shows the touch interface on I2C1, with pull-ups on SDA and SCL already on the board.

#### Touch node

```
&i2c1 {
    status = "okay";
    ts@5d { //触摸子节点
        compatible = "goodix,gt9xx"; //这个非常重要，就是靠这个来匹配的驱动
    };
};
```

`compatible` is what matches the node to the driver. In `gt9xx.c`:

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

#### Address

```
&i2c1 {
    status = "okay";
    ts@5d { //触摸子节点
        compatible = "goodix,gt9xx";
        reg = <0x5d>; //触摸屏地址
    };
};
```

Several devices can share one I2C bus; the address selects one. Get it from the vendor's reference code (here 0x5d) or the datasheet. The datasheet gives 0xBA/0xBB: those are 8-bit addresses including the read/write bit. Shift right by one to get the 7-bit address 0x5D.

#### Parameters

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

`tp-size`, `max-x` and `max-y` are read by `gt9xx.c` and depend on the screen:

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

#### Interrupt pin

Polling the panel is inefficient. The panel drives its INT pin when touched, so the driver reads data only after an interrupt.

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

`gt9xx.c` reads `touch-gpio`:

```
//2711行
ts->irq_pin = of_get_named_gpio_flags(np, "touch-gpio", 0, (enum of_gpio_flags *)(&ts->irq_flags));
```

The interrupt pin is GPIO1_A0 in the schematic, so `&gpio1 RK_PA0`, triggered on low level (`IRQ_TYPE_LEVEL_LOW`).

#### Reset pin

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

`gt9xx.c` reads it with:

```
//2712行
ts->rst_pin = of_get_named_gpio_flags(np, "reset-gpio", 0, &rst_flags);
```

The reset pin is GPIO1_A1, so `gpio1 RK_PA1`, active low (`GPIO_ACTIVE_LOW`).

### Touch test

Patch: cloud drive path `百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`代码补丁`->`泰山派10.1寸触摸补丁.zip` ([Downloads](../../../../downloads.md)).

- Applying a patch: [Linux commands](../linux-commands.md).
- Building and flashing only the kernel: [SDK build](../sdk-build.md).

Next: [Write a simulated touch driver](./write-a-driver.md).
