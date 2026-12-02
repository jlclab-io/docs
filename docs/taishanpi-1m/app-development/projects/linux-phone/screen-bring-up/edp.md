---
title: eDP panel bring-up
sidebar_label: eDP panels
description: Choosing and cabling a 30-pin eDP panel for the TaishanPi 1M and setting its timings in the device tree.
---

# eDP panel bring-up

Applies to: the LCKFB Linux SDK (kernel device tree). From the LCKFB wiki: [Screen selection and debugging](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html), eDP section.

eDP (embedded DisplayPort) is the interface most laptop panels use. Most eDP panels have similar parameters, but some still need their timings set, and a panel with wrong timings may not light up. The eDP connector of the JLCLab TaishanPi 1M is on the top of the board.

Goals: choose a panel, and set the eDP panel parameters in the device tree.

## Choosing a panel

### Documentation

Buy a panel with good documentation: a reference device tree, panel timings, touch driver. A seller who gives technical support is the best choice; one parameter from the seller can save days with the datasheet. Avoid second-hand panels with no documentation. eDP timings are fairly generic; MIPI panels much less so.

### Resolution and size

The RK3566 eDP interface supports up to 2560x1600 at 60 Hz (see `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`, in the [download center](../../../../downloads.md) under `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet`). A panel with a higher resolution will not light up. Size does not matter; common sizes are 11.6, 13.3 and 15.6 inch.

Datasheet summary of the eDP interface: 1 eDP 1.3 interface, up to 4 physical lanes of 2.7 Gbps, Panel Self Refresh (PSR), up to 2560x1600 at 60 Hz, RGB up to 10 bit.

### Connector pinout

The board uses a 30-pin 0.5 mm FPC connector. Most 30-pin eDP panels share this pin order, but check the panel's pin order, whether it needs a same-side or reverse cable, whether the panel supply matches, and whether the backlight supply voltage matches. See page 24 of the schematic on the [open-source hardware page](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban).

:::danger
A mismatched connector can destroy the panel or the board. If unsure, send this table to the seller and ask whether the panel works with it.
:::

| Pin | Name | Description | Note |
|---|---|---|---|
| 1 | CABC_ENIN | CABC input | Adaptive brightness control input, may be left unconnected |
| 2 | H_GND | High Speed Ground | |
| 3 | Lane1_N | Complement Signal Link Lane 1 | |
| 4 | Lane1_P | True Signal Link Lane 1 | |
| 5 | H_GND | High Speed Ground | |
| 6 | Lane0_N | Complement Signal Link Lane 0 | |
| 7 | Lane0_P | True Signal Link Lane 0 | |
| 8 | H_GND | High Speed Ground | |
| 9 | AUX_CH_P | True Signal Auxiliary Channel | |
| 10 | AUX_CH_N | Complement Signal Auxiliary Channel | |
| 11 | H_GND | High Speed Ground | |
| 12 | LCD_VCC | LCD logic power (3.3V) | |
| 13 | LCD_VCC | LCD logic power (3.3V) | |
| 14 | BIST | enable | Self-test enable |
| 15 | LCD_GND | LCD Ground | |
| 16 | LCD_GND | LCD Ground | |
| 17 | HPD | HPD signal pin | |
| 18 | BL_GND | Backlight ground | |
| 19 | BL_GND | Backlight ground | |
| 20 | BL_GND | Backlight ground | |
| 21 | BL_GND | Backlight ground | |
| 22 | BL_ENABLE | BL_PWR | Backlight power enable |
| 23 | PWM_DIM | System PWM signal input | Backlight PWM input |
| 24 | Hsync | Hsync | |
| 25 | NC | No Connection | |
| 26 | BL_PWR | Backlight | Backlight supply, typically 5 to 21 V; check the panel datasheet |
| 27 | BL_PWR | Backlight | Same as 26 |
| 28 | BL_PWR | Backlight | Same as 26 |
| 29 | BL_PWR | Backlight | Same as 26 |
| 30 | NC | No Connection | |
| 31-32 | FPC pads | | Mounting pads of the FPC connector, not signal pins |

Pin 1 (CABC_ENIN) is at the left of the connector on the PCB. Some vendors' footprints put pin 30 where pin 1 is expected, so the white dot of the footprint is not reliable; go by the pin functions.

## Example panel

Search Taobao or 1688 for "30pin EDP" and pick a panel with a pinout in the listing. The wiki tested [this 11.6 inch 1366x768 panel](https://detail.1688.com/offer/740130433415.html) (bought for testing only; no support or liability implied). Its resolution is within the 2560x1600 limit and its pinout and pin order match the board.

The seller's datasheet is `M116BE0049A-1366X768 EDP(TN).pdf`, in the [download center](../../../../downloads.md) under `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `EDP屏资料` -> `M116BE0049A-1366X768 EDP(TN).pdf`.

### Cable

Board and panel connect with a 30-pin 0.5 mm FFC cable (search "EDP屏线0.5MM 30P" if the seller does not include one). Cables come as same-side (contacts on the same face at both ends) and reverse (contacts on opposite faces).

:::danger
The wrong cable type can destroy the panel or the board.
:::

To choose: trace pin 1 and pin 30 from the board connector to the panel connector. If they line up straight, use a same-side cable; if they cross, use a reverse cable. This panel uses a same-side cable.

## Device tree

Enable the eDP include in the user device tree `linux/kernel/arch/arm64/boot/dts/tspi-rk3566-user-v10-linux.dts` and disable HDMI:

```
diff --git a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
index 97da688286b2..2c54798fcd2d 100755
--- a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
+++ b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
@@ -30,13 +30,13 @@
 #include "tspi-rk3566-core-v10.dtsi"

 //【开/关】EDP 显示屏幕配置，用户可以基于此复制自己的屏幕，注意EDP与MIPI屏幕互斥，因为共用了VOP如果需要同显自行修改
-// #include "tspi-rk3566-edp-v10.dtsi"
+#include "tspi-rk3566-edp-v10.dtsi"

 //【开/关】mipi 显示屏幕配置，用户可以基于此复制自己的屏幕，注意EDP与MIPI屏幕互斥，因为共用了VOP如果需要同显自行修改
 // #include "tspi-rk3566-dsi-v10.dtsi"

 //【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
-#include "tspi-rk3566-hdmi-v10.dtsi"
+// #include "tspi-rk3566-hdmi-v10.dtsi"

 //【开/关】摄像头 目前视频的是ov5659
 #include "tspi-rk3566-csi-v10.dtsi"
```

The comments note that eDP and MIPI are mutually exclusive in this configuration because they share a VOP; dual display needs your own changes.

### tspi-rk3566-edp-v10.dtsi explained

The eDP device tree is `tspisdk/kernel/arch/arm64/boot/dts/rockchip/tspi-rk3566-edp-v10.dtsi`. To light a panel, only the timing block (lines 13 to 21) has to change; the rest is explained for reference. Skip to [Panel timings](#panel-timings) if you only need the values. The comments are in Chinese: they mark the timing block, the PWM4 backlight, the enable pin, `force-hpd` (required because the board has no HPD detection), and the choice of VP0 for eDP.

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    //上节我们讲过的edp驱动通过这个来匹配设备树
                backlight = <&backlight>;   // 引用背光，在下面背光是一个PWM信号
                enable-gpios = <&gpio0 RK_PA6 GPIO_ACTIVE_HIGH>;  // 激活GPIO引脚
                enable-delay-ms = <120>;  // 开启延迟时间（毫秒）
                pinctrl-0 = <&edp_en_gpio>;  // 引脚控制器

                edp_disp_timings: display-timings {
                        native-mode = <&edp_timing0>;
                        /*开始：这一部分就是我们要调试的屏幕参数了*/
                        edp_timing0: edp_timing0 {
                                clock-frequency = <150000000>;  // 像素时钟频率
                                hactive = <1920>;  // 水平像素数
                                vactive = <1080>;  // 垂直像素数
                                hfront-porch = <150>;  // 水平前肩期
                                hsync-len = <5>;  // 水平同步长度
                                hback-porch = <5>;  // 水平后肩期
                                vfront-porch = <3>;  // 垂直前肩期
                                vsync-len = <1>;  // 垂直同步长度
                                vback-porch = <9>;  // 垂直后肩期
                                hsync-active = <0>;  // 水平同步有效状态
                                vsync-active = <0>;  // 垂直同步有效状态
                                de-active = <0>;  // DE有效状态
                                pixelclk-active = <0>;  // 像素时钟有效状态
                        };
                        /*结束：这一部分就是我们要调试的屏幕参数了*/
                };

                ports {
                        panel_in_edp: endpoint {
                                remote-endpoint = <&edp_out_panel>;  // 引用端点连接
                        };
                };
        };
        /*这是我们的背光*/
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm4 0 25000 0>;  // PWM参数设置
                brightness-levels = <  // 亮度级别
                        0 20 20 21 21 22 22 23
                        // 其他亮度级别
                        ...
                        254 255
                >;
                default-brightness-level = <200>;  // 默认亮度级别
        };
};

&pwm4 { //背光引脚使用的是PWM4
        status = "okay";  // PWM状态为正常
};

&pinctrl {
        edp {
                edp_en_gpio: edp-en-gpio { //这个是edp对应的使能引脚
                        rockchip,pins = <0 RK_PA6 RK_FUNC_GPIO &pcfg_pull_none>;  // GPIO设置
                };
        };
};

&edp {
        status = "okay";
        force-hpd;  // 强制HPD，这里非常重要哟，因为我们硬件上面是没有去做检测的所以要强制
        ports {
                edp_out: port@1 {
                        reg = <1>;
                        #address-cells = <1>;
                        #size-cells = <0>;
                        edp_out_panel: endpoint@0 {
                                reg = <0>;
                                remote-endpoint = <&panel_in_edp>;  // 远程端点连接
                        };
                };
        };
};

&edp_phy {
        status = "okay";  // EDP PHY状态为正常
};

&route_edp {
        status = "okay";  // EDP线路状态为正常
        //注意我们前面有讲到rk3566有两个vop，我们这里就是来链接vop的，你可以选择1或者0这里我们选择0
        connect = <&vp0_out_edp>;  // 连接设置
        // connect = <&vp1_out_edp>;
};
//注意我们前面有讲到rk3566有两个vop，我们这里就是来链接vop的，你可以选择1或者0这里我们选择0
&edp_in_vp0 {
        status = "okay";  // EDP输入VP0状态为正常
};
//注意我们前面有讲到rk3566有两个vop，我们这里就是来链接vop的，我们前面选择了vp0所以这里vp1就关掉
&edp_in_vp1 {
        status = "disabled";  // 禁用EDP输入VP1
};

&edp_panel {
        status = "okay";  // 打开edp面板，这个一定要打开哟如果用edp屏幕
};
```

#### Backlight

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    //上节我们讲过的edp驱动通过这个来匹配设备树
                backlight = <&backlight>;   // 引用背光，在下面背光是一个PWM信号
        /*这是我们的背光*/
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm4 0 25000 0>;  // PWM参数设置
                brightness-levels = <  // 亮度级别
                        0 20 20 21 21 22 22 23
                        // 其他亮度级别
                        ...
                        254 255
                        // 如果你在安卓里面调背光发现是反的可以把这个数组倒过来
                >;
                default-brightness-level = <200>;  // 默认亮度级别
        };
};

&pwm4 { //背光引脚使用的是PWM4
        status = "okay";  // PWM状态为正常
};
```

The backlight pin GPIO0_C3_d can be muxed to PWM4 (see the datasheet). If the backlight works backwards under Android, reverse the `brightness-levels` array.

#### Enable pin

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    //上节我们讲过的edp驱动通过这个来匹配设备树
                pinctrl-0 = <&edp_en_gpio>;  // 引脚控制器
                .......
};

&pinctrl {
        edp {
                edp_en_gpio: edp-en-gpio { //这个是edp对应的使能引脚
                        rockchip,pins = <0 RK_PA6 RK_FUNC_GPIO &pcfg_pull_none>;  // GPIO设置
                };
        };
};
.......
```

GPIO0_A6_d is a plain GPIO; its level switches the eDP panel on and off.

### Panel timings

The timing values come from one of three places:

- The panel maker or seller (most reliable).
- The panel datasheet (shown here).
- Guessing. eDP panels are tolerant, so this sometimes works once the hardware is known good.

Page 30 of the example panel's datasheet has an EDID table. Cheap panels sometimes come with a datasheet that has only a mechanical drawing; get the timings before buying such a panel. The EDID gives:

- Hor Active = 1366, Hor Blanking = 160
- Ver Active = 768, Ver Blanking = 22
- Hor Sync Offset = 48, H Sync Pulse Width = 32
- V sync Offset = 3 lines, V Sync Pulse Width = 6 lines
- Pixel clock 72.3 MHz

The wiki maps these to the device tree as: `clock-frequency` = 72.3 MHz, `hactive` = Hor Active, `vactive` = Ver Active, `hfront-porch` / `hsync-len` / `hback-porch` = Hor Sync Offset / H Sync Pulse Width / Hor Blanking, and `vfront-porch` / `vsync-len` / `vback-porch` = V sync Offset / V Sync Pulse Width / Ver Blanking. Override the timing node by reference:

```
/*************************************************
                11.6寸1366x768
**************************************************/
&edp_timing0 {
    clock-frequency = <72300000>;
    hactive = <1366>;
    vactive = <768>;
    hfront-porch = <48>;
    hsync-len = <32>;
    hback-porch = <160>;
    vfront-porch = <3>;
    vsync-len = <6>;
    vback-porch = <32>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <0>;
};
```

:::note
The wiki's mapping is not consistent with itself: it maps Ver Blanking (22) to `vback-porch` but sets `vback-porch = <32>`, and in EDID terms the blanking interval also includes the sync offset and pulse width. The values above are the ones the wiki published for this panel.
:::

### Patch

A ready patch is in the [download center](../../../../downloads.md): `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `EDP屏资料` -> `代码补丁` -> `edp.patch`. Making and applying patches is covered in [Linux commands](../linux-commands.md).

### Verify

Build only the kernel and flash only the kernel image, as described in [SDK build](../sdk-build.md). The panel should light up.

## Symptoms of wrong timings

Pixel clock too low causes flicker:

```
&edp_timing0 {
    clock-frequency = <7230000>;//72300000原来是这样，我们现在参数少了个0
    hactive = <1366>;
    vactive = <768>;
    hfront-porch = <80>;
    hsync-len = <5>;
    hback-porch = <160>;
    vfront-porch = <3>;
    vsync-len = <6>;
    vback-porch = <22>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <0>;
};
```

Pixel clock too high causes a garbled image. If a panel shows a garbled image for a long time, it can keep a ghost image for a while even after the parameters are corrected.

```
&edp_timing0 {
    clock-frequency = <99900000>;//72300000原来是这样，我们现在参数99900000
    hactive = <1366>;
    vactive = <768>;
    hfront-porch = <80>;
    hsync-len = <5>;
    hback-porch = <160>;
    vfront-porch = <3>;
    vsync-len = <6>;
    vback-porch = <22>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <0>;
};
```

Wrong resolution (the image is wrong):

```
&edp_timing0 {
    clock-frequency = <72300000>;
    hactive = <1920>;//正常1366
    vactive = <1080>;//正常768
    hfront-porch = <80>;
    hsync-len = <5>;
    hback-porch = <160>;
    vfront-porch = <3>;
    vsync-len = <6>;
    vback-porch = <22>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <0>;
};
```

Wrong HFP, HBP, VFP or VBP values also distort the image. Most other wrong parameters give a lit backlight with a black screen.
