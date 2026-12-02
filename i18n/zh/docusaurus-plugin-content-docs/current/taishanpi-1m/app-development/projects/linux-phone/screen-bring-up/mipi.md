---
title: MIPI DSI 屏调试
sidebar_label: MIPI DSI 屏
description: 为 TaishanPi 1M 选择 31 Pin MIPI DSI 屏、背光电流限制、DSI 设备树以及瑞芯微初始化序列格式。
---

# MIPI DSI 屏调试 {#mipi-dsi-panel-bring-up}

适用于：LCKFB Linux SDK（内核设备树）。来源：LCKFB wiki [屏幕选型与调试](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) 中的 MIPI 部分。

智能手机和平板基本都用 MIPI DSI 接口的屏幕。协议很复杂，但芯片原厂的驱动已经实现了底层，点屏只需改设备树。MIPI 屏比 eDP、HDMI 都复杂：除了屏参，还要发送初始化序列。JLCLab TaishanPi 1M 板载一个 MIPI DSI 接口，位于板子背面，为 31 Pin 0.3 mm 间距的下接 FPC 座。

![TaishanPi 1M 背面，标出 DSI 接口](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-3.webp)

学习目标：掌握屏幕选型，掌握设备树中 MIPI 屏参数的调试。实例见 [MIPI 实例：10.1 寸 800x1280 屏](./mipi-panel-example.md)。

## 如何选择屏幕 {#choosing-a-panel}

### 资料 {#documentation}

和 eDP 一样，选有参考设备树、屏参、初始化序列，最好有卖家技术支持的屏。没有资料的二手屏很难点亮，主要原因是不知道初始化序列。

### 分辨率与尺寸 {#resolution-and-size}

RK3566 的 MIPI 接口最大支持 1920x1080@60Hz（见 `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`，在[下载中心](../../../../downloads.md)的 `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet` 下）。数据手册中 MIPI DSI TX 接口的要点：2 路 DSI，每路 4 条数据 lane，每条 lane 最高 2.5 Gbps，单 MIPI 最高 1920x1080@60Hz，双 MIPI 最高 2560x1440@60Hz，RGB 最高 8 bit。

### 引脚接口（重要） {#connector-pinout-important}

接口线序要和板子一致，否则需要自己画转接板。大多数 31 Pin MIPI 屏线序通用，但仍要确认引脚顺序、用正排线还是反排线，以及背光电流。详见[开源硬件页面](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)原理图第 22 页。

:::danger
接口不匹配有烧屏和烧开发板的风险。
:::

| 引脚 | 名称 | 描述 |
|---|---|---|
| 1 | MIPI_DSI_VCC_LED+ | LED 正极电源 |
| 2 | MIPI_DSI_VCC_LED+ | LED 正极电源 |
| 3 | MIPI_DSI_VCC_LED+ | LED 正极电源 |
| 4 | NC | 不连接 |
| 5 | MIPI_DSI_VCC_LED- | LED 负极电源 |
| 6 | MIPI_DSI_VCC_LED- | LED 负极电源 |
| 7 | MIPI_DSI_VCC_LED- | LED 负极电源 |
| 8 | MIPI_DSI_VCC_LED- | LED 负极电源 |
| 9 | GND | 地线 |
| 10 | GND | 地线 |
| 11 | MIPI_DSI_2P | MIPI 数据正极信号（2P） |
| 12 | MIPI_DSI_2N | MIPI 数据负极信号（2N） |
| 13 | GND | 地线 |
| 14 | MIPI_DSI_1P | MIPI 数据正极信号（1P） |
| 15 | MIPI_DSI_1N | MIPI 数据负极信号（1N） |
| 16 | GND | 地线 |
| 17 | MIPI_DSI_CLKP | MIPI 时钟正极信号（CLKP） |
| 18 | MIPI_DSI_CLKN | MIPI 时钟负极信号（CLKN） |
| 19 | GND | 地线 |
| 20 | MIPI_DSI_0P | MIPI 数据正极信号（0P） |
| 21 | MIPI_DSI_0N | MIPI 数据负极信号（0N） |
| 22 | GND | 地线 |
| 23 | MIPI_DSI_3P | MIPI 数据正极信号（3P） |
| 24 | MIPI_DSI_3N | MIPI 数据负极信号（3N） |
| 25 | GND | 地线 |
| 26 | NC | 不连接 |
| 27 | RESET | 复位引脚 3.3V |
| 28 | NC | 不连接 |
| 29 | VDDIO | 逻辑电源 3.3V |
| 30 | VDD | 逻辑电源 3.3V |
| 31 | VDD | 逻辑电源 3.3V |

### lanes {#lanes}

板子最高支持 4 lane 的 MIPI 屏：lane0 为 20、21 脚，lane1 为 14、15 脚，lane2 为 11、12 脚，lane3 为 23、24 脚。分辨率越高 lane 越多，小尺寸低分辨率屏只有一对差分也是正常的。lane 数在设备树中配置。

### 背光电路 {#backlight-circuit}

屏幕越大，里面串的背光 LED 越多，需要的电流也越大。如果板子的背光驱动电流超出屏幕额定值很多，会有背光发烫甚至烧背光的风险。

![MIPI 背光驱动：SY7201ABC 升压芯片及反馈电阻 R95、R96](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-4.webp)

- 通过 SY7201ABC（数据手册 `SY7201ABC数据手册.pdf`）实现背光控制和恒流输出。
- `PWM5_LCD_BL` 是芯片输出的 PWM 引脚，用来调节亮度。
- `MIPI_DSI_VCC_LED+` 和 `MIPI_DSI_VCC_LED-` 分别是 LED 正极和负极电源，要确定的就是这两点之间的电流。
- PWM 引脚为高电平时，输出电流由 FB 脚决定：IOUT = 0.2V / R，R = (R95 x R96) / (R95 + R96)，得出 IOUT = 0.2V / 1.8 ≈ 110 mA。

所以选屏时要确认屏幕背光允许的电流在 110 mA 以上，否则轻则屏幕发烫，重则烧屏。选 110 mA 是因为 8 寸 MIPI 屏（广告机最常用）普遍在 130 mA 左右。在屏幕数据手册中找 LED current；示例屏的典型电流是 140 mA，可以正常驱动。

## 选屏与转接板 {#panel-choice-and-adapter-boards}

MIPI 屏的玩法很多，各种形状、尺寸、接口都可以选，甚至可以驱动手机屏，或者用 MIPI 转其他接口。训练营用的是一块非标准 31 Pin 的 3.1 寸 MIPI 屏，需要自己画转接板（项目后续会讲）。本页和实例使用标准 31 Pin 屏，买回来直接接上调屏参就能点亮；纯新手建议先用标准屏。

其他小伙伴开源的 MIPI 转接板和调试项目：

- [https://oshwhub.com/fengmoxi/tai-shan-pai-3-1-cun-ping-mu-kuo-zhan-ban](https://oshwhub.com/fengmoxi/tai-shan-pai-3-1-cun-ping-mu-kuo-zhan-ban)
- [https://oshwhub.com/leefei/taishan-pie-6-inch-display-screen-adapter-board](https://oshwhub.com/leefei/taishan-pie-6-inch-display-screen-adapter-board)
- [https://oshwhub.com/fengmoxi/taishan-pie-6-inch-screen-adapter-board-moat-version](https://oshwhub.com/fengmoxi/taishan-pie-6-inch-screen-adapter-board-moat-version)
- [https://oshwhub.com/fengmoxi/taishan-pie-4-inch-86-screen-adapter-plate](https://oshwhub.com/fengmoxi/taishan-pie-4-inch-86-screen-adapter-plate)
- [https://oshwhub.com/erzhuzi/6cun-ping-mu-zhuan-jie-ban](https://oshwhub.com/erzhuzi/6cun-ping-mu-zhuan-jie-ban)
- [https://oshwhub.com/sakuraneko/tai-shan-pai-6-cun-ping-mu-zhuan-jie-ban](https://oshwhub.com/sakuraneko/tai-shan-pai-6-cun-ping-mu-zhuan-jie-ban)
- [https://oshwhub.com/okll/tspi-mipidsi-to-rgb-adapter](https://oshwhub.com/okll/tspi-mipidsi-to-rgb-adapter)

找屏：在淘宝或 1688 搜索[“MIPI接口31PIN”](https://s.taobao.com/search?q=MIPI%E6%8E%A5%E5%8F%A331PIN)，把板子原理图截图发给卖家，问是否支持并要资料。

## tspi-rk3566-dsi-v10.dtsi 设备树分析 {#tspi-rk3566-dsi-v10dtsi-explained}

MIPI 相关设备树为 `tspisdk/kernel/arch/arm64/boot/dts/rockchip/tspi-rk3566-dsi-v10.dtsi`。点一块屏大多数情况下要改的是第 49 行、73 行和 90 至 98 行（lane 数、初始化序列、屏参）。下面讲解整个设备树；新手可以直接跳到[实例](./mipi-panel-example.md)填参数。在用户设备树中打开 include 的方法见实例。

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

### 背光 {#backlight}

背光节点引用 PWM5 并打开 PWM5 控制器，面板节点关联背光节点，最终通过 PWM5 控制 MIPI 屏背光。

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

GPIO0_C4_d 可以复用为 PWM5（查数据手册，或看 `.tspi-rk3566-user-v10.dtb.dts.tmp` 中 pwm5 相关的 pinctrl）。它作为 `PWM5_LCD_BL` 接到背光驱动的使能脚。引脚名后的 `_d`、`_u` 表示未配置时的默认状态：下拉或上拉。如果不希望屏幕在未受控时被点亮，控制引脚的默认状态最好和背光驱动芯片 EN 脚的关闭状态一致；SY7201ABC 低电平关闭，所以选了以 `_d` 结尾且带 PWM 功能的 GPIO0_C4。

### 复位引脚 {#reset-pin}

这里初始化复位引脚的 GPIO 控制器，配置 MIPI 屏的复位引脚，并指定复位延时（一般能在屏幕数据手册中找到，容差通常很宽）。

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

复位引脚用普通 IO 即可。板子选的是 GPIO3_C1_d（`MIPI_DSI_RESET`），它的电源域是 VCC_3V3，输出高电平即 3.3V。因此 29 脚（VDDIO，逻辑电源）接到 3.3V：VDDIO 决定了屏幕期望的复位电平。有些屏幕手册上 29 脚写 1.8V，那是复位信号为 1.8V 的情况。

### 选择 MIPI 接口 {#selecting-the-dsi-interface}

RK3566 有 dsi0 和 dsi1 两个 MIPI 接口，板子只引出了 dsi1，所以打开所有 dsi1 相关节点，并把 dsi1 连接到 VP0。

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

### 配置 DSI1 速率 {#dsi-lane-rate}

可以指定速率，但一般注释掉，注释后驱动会自动计算：

```
&dsi1
        //rockchip,lane-rate = <480>; // DSI1通道速率
};
```

### 配置 lane 数 {#lane-count}

按屏幕的差分对数配置：4 对差分设为 4，2 对设为 2。10.1 寸示例屏有 4 对差分；项目后面用到的 3.1 寸 480x800 屏有 2 对。

```
&dsi1 {
    dsi1_panel: panel@0 {
        dsi,lanes  = <4>;
    };
};
```

### 初始化序列 {#init-sequence}

初始化序列用来配置屏幕驱动 IC 的显示方式、硬件支持等，任何一行或一个值不对都可能点不亮。理论上可以像写 STM32 寄存器一样根据驱动 IC 手册自己算，但要设的值太多，一般找屏厂要参考序列，屏厂大批量出货，早有成熟参数；出货量大的屏甚至能直接找到 RK3566 的序列。也有少数屏幕厂商会默认配置好，不需要再发初始化序列。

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

#### 序列格式 {#sequence-format}

瑞芯微的初始化序列格式如下。有些屏厂给的参考代码是其他格式，但内容一样，理解格式后就可以转换。

```
[包类型][发送延时][数据长度][MIPI屏初始化数据*n个]
例如：
39 00 06 FF 77 01 00 00 11
15 00 02 E0 00
05 00 01 28
```

#### 包类型 {#packet-types}

39、15、05 都是包类型。其他类型见 `Mipi-DSI-specification-v1-3.pdf` 第 60 页，最常见的是这三种。延伸阅读：[https://blog.csdn.net/u013606261/article/details/112535270](https://blog.csdn.net/u013606261/article/details/112535270)。

**0x39，DCS Long Write/write_LUT Command Packet。** 例如 `39 00 06 FF 77 01 00 00 11`：`39` 长写命令，`00` 无延时，`06` 后面跟 6 个字节，`FF 77 01 00 00 11` 是数据。

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   39       00              06                    FF 77 01 00 00 11
```

**0x15，DCS Short WRITE, 1 parameter。** 例如 `15 00 02 E0 00`：`15` 短写命令，`00` 无延时，`02` 两个字节（命令加 1 个参数），`E0 00` 是数据。

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   15       00              02                    E0 00
```

**0x05，DCS Short WRITE, no parameters。** 例如 `05 00 01 28`：`05` 短写命令，`00` 无延时，`01` 一个字节，`28` 是命令。

```
[DCS指令][发送延时][描述数据长度受DCS指令影响][MIPI屏初始化数据个数由前面的数据长度决定]
   05       00              01                    28
```

### timings {#timings}

`display-timings` 节点和 eDP 一样，见 [eDP 屏](./edp.md#panel-timings)。
