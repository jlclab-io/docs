---
title: MIPI DSI panel bring-up
sidebar_label: MIPI DSI panels
description: Choosing a 31-pin MIPI DSI panel for the TaishanPi 1M, the backlight current limit, the DSI device tree and the Rockchip init sequence format.
---

# MIPI DSI panel bring-up

Applies to: the LCKFB Linux SDK (kernel device tree). From the LCKFB wiki: [Screen selection and debugging](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html), MIPI section.

Most phones and tablets use MIPI DSI panels. The protocol is complex, but the SoC vendor's driver handles it; bringing up a panel is a device tree change. MIPI panels are harder than eDP or HDMI: besides the timings, the panel needs an init sequence. The JLCLab TaishanPi 1M has one MIPI DSI connector on the back of the board, a 31-pin 0.3 mm pitch FPC connector (contacts at the bottom).

![Back of the TaishanPi 1M with the DSI connector highlighted](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-3.webp)

Goals: choose a panel, and set the MIPI panel parameters in the device tree. A worked example follows in [MIPI example: 10.1 inch 800x1280 panel](./mipi-panel-example.md).

## Choosing a panel

### Documentation

As with eDP, buy a panel with a reference device tree, timings, an init sequence and ideally seller support. Second-hand panels without documentation are very hard to bring up, mostly because the init sequence is unknown.

### Resolution and size

The RK3566 MIPI interface supports up to 1920x1080 at 60 Hz (see `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`, in the [download center](../../../../downloads.md) under `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet`). Datasheet summary of the MIPI DSI TX interface: 2 channel DSI, 4 data lanes per channel, up to 2.5 Gbps per lane, up to 1920x1080 at 60 Hz for single MIPI and 2560x1440 at 60 Hz for dual MIPI, RGB up to 8 bit.

### Connector pinout (important)

The panel's pin order must match the board, or an adapter board is needed. Most 31-pin MIPI panels share this order, but check the pin order, whether the cable is same-side or reverse, and the backlight current. See page 22 of the schematic on the [open-source hardware page](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban).

:::danger
A mismatched connector can destroy the panel or the board.
:::

| Pin | Name | Description |
|---|---|---|
| 1 | MIPI_DSI_VCC_LED+ | Power supply for LED (anode) |
| 2 | MIPI_DSI_VCC_LED+ | Power supply for LED (anode) |
| 3 | MIPI_DSI_VCC_LED+ | Power supply for LED (anode) |
| 4 | NC | No connect |
| 5 | MIPI_DSI_VCC_LED- | Power supply for LED (cathode) |
| 6 | MIPI_DSI_VCC_LED- | Power supply for LED (cathode) |
| 7 | MIPI_DSI_VCC_LED- | Power supply for LED (cathode) |
| 8 | MIPI_DSI_VCC_LED- | Power supply for LED (cathode) |
| 9 | GND | Ground |
| 10 | GND | Ground |
| 11 | MIPI_DSI_2P | MIPI data positive (2P) |
| 12 | MIPI_DSI_2N | MIPI data negative (2N) |
| 13 | GND | Ground |
| 14 | MIPI_DSI_1P | MIPI data positive (1P) |
| 15 | MIPI_DSI_1N | MIPI data negative (1N) |
| 16 | GND | Ground |
| 17 | MIPI_DSI_CLKP | MIPI clock positive (CLKP) |
| 18 | MIPI_DSI_CLKN | MIPI clock negative (CLKN) |
| 19 | GND | Ground |
| 20 | MIPI_DSI_0P | MIPI data positive (0P) |
| 21 | MIPI_DSI_0N | MIPI data negative (0N) |
| 22 | GND | Ground |
| 23 | MIPI_DSI_3P | MIPI data positive (3P) |
| 24 | MIPI_DSI_3N | MIPI data negative (3N) |
| 25 | GND | Ground |
| 26 | NC | No connect |
| 27 | RESET | Reset pin, 3.3 V |
| 28 | NC | No connect |
| 29 | VDDIO | Logic power 3.3 V |
| 30 | VDD | Logic power 3.3 V |
| 31 | VDD | Logic power 3.3 V |

### Lanes

The board supports MIPI panels with up to 4 lanes: lane0 on pins 20/21, lane1 on 14/15, lane2 on 11/12, lane3 on 23/24. Higher resolution panels use more lanes; a small low-resolution panel with only one lane pair is normal. The lane count is set in the device tree.

### Backlight circuit

Larger panels have more backlight LEDs and need more current. If the board drives more current than the panel's backlight is rated for, the backlight gets hot or burns out.

![MIPI backlight driver: SY7201ABC boost converter with feedback resistors R95 and R96](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-4.webp)

- The SY7201ABC (datasheet `SY7201ABC数据手册.pdf`) provides backlight control and constant current.
- `PWM5_LCD_BL` is the SoC PWM output that sets the brightness.
- `MIPI_DSI_VCC_LED+` and `MIPI_DSI_VCC_LED-` are the LED anode and cathode supply; the current between them is what matters.
- With the PWM pin high, the output current is set by the FB pin: IOUT = 0.2 V / R, with R = (R95 x R96) / (R95 + R96), so IOUT = 0.2 V / 1.8 ohm, about 110 mA.

So pick a panel whose backlight is rated for at least 110 mA; with a lower rating the panel gets hot at best and burns at worst. 110 mA was chosen because 8 inch MIPI panels, the most common size for advertising displays, are typically around 130 mA. Check the "LED current" in the panel datasheet; the example panel's typical current is 140 mA, so it is safe.

## Panel choice and adapter boards

MIPI offers many shapes, sizes and connectors, including phone panels and MIPI-to-other-interface bridges. The training camp used a non-standard 31-pin 3.1 inch MIPI panel, which needs an adapter board (covered later in the project). This page and the example use a standard 31-pin panel that plugs in directly; complete beginners should start with a standard panel.

Community adapter boards and bring-up projects:

- [https://oshwhub.com/fengmoxi/tai-shan-pai-3-1-cun-ping-mu-kuo-zhan-ban](https://oshwhub.com/fengmoxi/tai-shan-pai-3-1-cun-ping-mu-kuo-zhan-ban)
- [https://oshwhub.com/leefei/taishan-pie-6-inch-display-screen-adapter-board](https://oshwhub.com/leefei/taishan-pie-6-inch-display-screen-adapter-board)
- [https://oshwhub.com/fengmoxi/taishan-pie-6-inch-screen-adapter-board-moat-version](https://oshwhub.com/fengmoxi/taishan-pie-6-inch-screen-adapter-board-moat-version)
- [https://oshwhub.com/fengmoxi/taishan-pie-4-inch-86-screen-adapter-plate](https://oshwhub.com/fengmoxi/taishan-pie-4-inch-86-screen-adapter-plate)
- [https://oshwhub.com/erzhuzi/6cun-ping-mu-zhuan-jie-ban](https://oshwhub.com/erzhuzi/6cun-ping-mu-zhuan-jie-ban)
- [https://oshwhub.com/sakuraneko/tai-shan-pai-6-cun-ping-mu-zhuan-jie-ban](https://oshwhub.com/sakuraneko/tai-shan-pai-6-cun-ping-mu-zhuan-jie-ban)
- [https://oshwhub.com/okll/tspi-mipidsi-to-rgb-adapter](https://oshwhub.com/okll/tspi-mipidsi-to-rgb-adapter)

To find a panel, search Taobao or 1688 for ["MIPI接口31PIN"](https://s.taobao.com/search?q=MIPI%E6%8E%A5%E5%8F%A331PIN), send the seller a screenshot of the board schematic, and ask whether it is compatible and for the documentation.

## tspi-rk3566-dsi-v10.dtsi explained

The MIPI device tree is `tspisdk/kernel/arch/arm64/boot/dts/rockchip/tspi-rk3566-dsi-v10.dtsi`. For most panels only lines 49, 73 and 90 to 98 change (lanes, init sequence, timings). The rest is explained below; skip to the [example](./mipi-panel-example.md) to fill in values directly. Enabling the include in the user device tree is shown in the example.

```
/ {
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm5 0 25000 0>;
                brightness-levels = <...>; // 亮度级别
                default-brightness-level = <255>; // 默认亮度级别
        };
};

&pwm5 {
        status = "okay"; // PWM控制器状态
};

&pinctrl {
        dsi1 {
                dsi1_rst_gpio: dsi1-rst-gpio {
                        rockchip,pins = <3 RK_PC1 RK_FUNC_GPIO &pcfg_pull_none>; // DSI1复位引脚配置
                };
        };
};
/*
 * video_phy1 需要在启用 dsi1 时启用
 */
&dsi1 {
        status = "okay"; // DSI1控制器状态
};
//注意我们前面有讲到rk3566有两个vop，我们这里就是来链接vop的，你可以选择1或者0这里我们选择0
&dsi1_in_vp0 {
        status = "okay"; // 0状态
};

&dsi1_in_vp1 {
        status = "disabled"; // DSI1输入虚拟通道1状态
};

&video_phy1 {
        status = "okay"; // 视频 PHY1状态
};

&route_dsi1 {
        status = "okay"; // 路由 DSI1状态
        connect = <&vp0_out_dsi1>; // 连接到 DSI1输入虚拟通道0
};

// 默认 8 寸 800x1280 分辨率
&dsi1 {
        status = "okay"; // DSI1控制器状态
        rockchip,lane-rate = <480>; // DSI1通道速率

        dsi1_panel: panel@0 {
                status = "okay"; // DSI1面板状态
                compatible = "simple-panel-dsi";

                reset-gpios = <&gpio3 RK_PC1 GPIO_ACTIVE_LOW>; // 复位GPIO引脚配置
                pinctrl-names = "default";
                pinctrl-0 = <&dsi1_rst_gpio>;

                reg = <0>;
                backlight = <&backlight>; // 关联背光控制节点

                reset-delay-ms = <10>;
                enable-delay-ms = <120>;
                prepare-delay-ms = <20>;
                unprepare-delay-ms = <20>;
                disable-delay-ms = <50>;

                dsi,flags = <(MIPI_DSI_MODE_VIDEO | MIPI_DSI_MODE_VIDEO_BURST |
                        MIPI_DSI_MODE_LPM | MIPI_DSI_MODE_EOT_PACKET)>; // DSI模式标志
                dsi,format = <MIPI_DSI_FMT_RGB888>; // DSI格式
                dsi,lanes  = <4>; // DSI通道数

                panel-init-sequence = [
                        15 00 02 E0 00
                        15 00 02 E1 93
                        //.............
                        05 fa 01 11
                        05 32 01 29
                ]; // 面板初始化序列

                panel-exit-sequence = [
                        05 00 01 28
                        05 00 01 10
                ]; // 面板退出序列

                disp_timings1: display-timings {
                        native-mode = <&dsi1_timing0>;

                        dsi1_timing0: timing0 {
                                clock-frequency = <66000000>; // 时钟频率
                                hactive = <800>; // 水平像素
                                vactive = <1280>; // 垂直像素
                                hfront-porch = <18>; // 水平前廊
                                hsync-len = <12>; // 水平同步长度
                                hback-porch = <18>; // 水平后廊
                                vfront-porch = <24>; // 垂直前廊
                                vsync-len = <4>; // 垂直同步长度
                                vback-porch = <12>; // 垂直后廊
                                hsync-active = <0>; // 水平同步极性激活
                                vsync-active = <0>; // 垂直同步极性激活
                                de-active = <0>; // 数据使能极性激活
                                pixelclk-active = <1>; // 像素时钟极性激活
                        };
                };

                ports {
                        #address-cells = <1>;
                        #size-cells = <0>;

                        port@0 {
                                reg = <0>;
                                panel_in_dsi1: endpoint {
                                        remote-endpoint = <&dsi1_out_panel>;
                                };
                        };
                };
        };

        ports {
                #address-cells = <1>;
                #size-cells = <0>;

                port@1 {
                        reg = <1>;
                        dsi1_out_panel: endpoint {
                                remote-endpoint = <&panel_in_dsi1>;
                        };
                };
        };
};
```

### Backlight

The backlight node uses PWM5 and enables the PWM5 controller; the panel node references the backlight node. The result: PWM5 controls the MIPI backlight.

```
/ {
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm5 0 25000 0>;
                brightness-levels = <...>; // 亮度级别
                default-brightness-level = <255>; // 默认亮度级别
        };
};
&pwm5 {
        status = "okay"; // PWM控制器状态
};
&dsi1 {
        //...........
        dsi1_panel: panel@0 {
                //...........
                backlight = <&backlight>; // 关联背光控制节点
                //...........
        };
        //...........
};
```

GPIO0_C4_d can be muxed to PWM5 (see the datasheet, or the pwm5 pinctrl in `.tspi-rk3566-user-v10.dtb.dts.tmp`). It is wired as `PWM5_LCD_BL` to the enable pin of the backlight driver. The `_d` and `_u` suffixes of a pin name give its default state when not configured: pull-down or pull-up. To keep the backlight off while the pin is not yet controlled, the default state should match the off state of the driver's EN pin; the SY7201ABC is off when EN is low, so a `_d` pin with a PWM function was chosen.

### Reset pin

This configures the reset GPIO, assigns it to the panel and sets the reset delay (the delay is in the panel datasheet; tolerances are usually wide).

```
&pinctrl {
        dsi1 {
                dsi1_rst_gpio: dsi1-rst-gpio {
                        rockchip,pins = <3 RK_PC1 RK_FUNC_GPIO &pcfg_pull_none>; // DSI1复位引脚配置
                };
        };
};
// 默认 8 寸 800x1280 分辨率
&dsi1 {
        dsi1_panel: panel@0 {
                reset-gpios = <&gpio3 RK_PC1 GPIO_ACTIVE_LOW>; // 复位GPIO引脚配置
                pinctrl-names = "default";
                pinctrl-0 = <&dsi1_rst_gpio>;
                reset-delay-ms = <10>;    //设置复位延时，这个一般可以在屏幕数据手册里面找到，一般容差都很宽
        };
};
```

Any plain GPIO works for reset. The board uses GPIO3_C1_d (`MIPI_DSI_RESET`), whose power domain is VCC_3V3, so its high level is 3.3 V. That is why pin 29 (VDDIO, logic power) is tied to 3.3 V: VDDIO sets the reset level the panel expects. Some panel datasheets list 1.8 V for pin 29; that applies when the reset signal is 1.8 V.

### Selecting the DSI interface

The RK3566 has two MIPI DSI interfaces, dsi0 and dsi1. The board only brings out dsi1, so all the dsi1 nodes are enabled and dsi1 is connected to VP0.

```
/*
 * video_phy1 需要在启用 dsi1 时启用
 */
&dsi1 {
        status = "okay"; // DSI1控制器状态
};
//注意我们前面有讲到rk3566有两个vop，我们这里就是来链接vop的，你可以选择1或者0这里我们选择0
//mipi接口也是有两个的我们这里选择dis1，链接到vp0
&dsi1_in_vp0 {
        status = "okay"; // 0状态
};

&dsi1_in_vp1 {
        status = "disabled"; // DSI1输入虚拟通道1状态
};

&video_phy1 {
        status = "okay"; // 视频 PHY1状态
};

&route_dsi1 {
        status = "okay"; // 路由 DSI1状态
        connect = <&vp0_out_dsi1>; // 连接到 DSI1输入虚拟通道0
};

// 默认 8 寸 800x1280 分辨率
&dsi1 {
};
```

### DSI lane rate

The lane rate can be fixed, but it is usually commented out so the driver computes it:

```
&dsi1
        //rockchip,lane-rate = <480>; // DSI1通道速率
};
```

### Lane count

Set it to the number of differential data pairs of the panel: 4 for a 4-pair panel, 2 for a 2-pair panel. The 10.1 inch example panel has 4 pairs; the 3.1 inch 480x800 panel used later in the project has 2.

```
&dsi1 {
    dsi1_panel: panel@0 {
        dsi,lanes  = <4>;
    };
};
```

### Init sequence

The init sequence configures the panel's driver IC (display mode, hardware options and so on). One wrong line or value can keep the panel dark. In principle the values could be worked out from the driver IC datasheet, like setting registers on an STM32, but there are too many of them; get a reference sequence from the panel maker, who ships the panel in volume and has working values. For popular panels an RK3566 sequence may already exist. A few panels come preconfigured and need no sequence.

```
&dsi1 {
    dsi1_panel: panel@0 {
        /*初始化序列*/
        panel-init-sequence = [
            15 00 02 E0 00
            15 00 02 E1 93
            /*...........*/
            05 fa 01 11
            05 32 01 29
        ];
        /*退出序列*/
        panel-exit-sequence = [
            05 00 01 28
            05 00 01 10
        ];
    };
};
```

#### Sequence format

Rockchip's format is below. Panel makers often supply reference code in other formats with the same content; once the format is clear, it can be converted.

```
[包类型][发送延时][数据长度][MIPI屏初始化数据*n个]
例如：
39 00 06 FF 77 01 00 00 11
15 00 02 E0 00
05 00 01 28
```

That is: `[packet type] [delay after sending, ms] [data length] [data bytes]`.

#### Packet types

39, 15 and 05 are packet (data type) codes. Others exist (see page 60 of `Mipi-DSI-specification-v1-3.pdf`); these three are the common ones. Further reading (Chinese): [https://blog.csdn.net/u013606261/article/details/112535270](https://blog.csdn.net/u013606261/article/details/112535270).

**0x39, DCS Long Write / write_LUT Command Packet.** Example `39 00 06 FF 77 01 00 00 11`: `39` long write, `00` no delay, `06` six data bytes follow, `FF 77 01 00 00 11` the data.

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   39       00              06                    FF 77 01 00 00 11
```

**0x15, DCS Short WRITE, 1 parameter.** Example `15 00 02 E0 00`: `15` short write, `00` no delay, `02` two bytes (command plus one parameter), `E0 00` the data.

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   15       00              02                    E0 00
```

**0x05, DCS Short WRITE, no parameters.** Example `05 00 01 28`: `05` short write, `00` no delay, `01` one byte, `28` the command.

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   05       00              01                    28
```

### Timings

The `display-timings` node works as for eDP; see [eDP panels](./edp.md#panel-timings).
