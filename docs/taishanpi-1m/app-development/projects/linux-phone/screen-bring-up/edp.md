---
title: eDP panel bring-up
sidebar_label: eDP panels
description: Choosing and cabling a 30-pin eDP panel for the TaishanPi 1M and setting its timings in the device tree.
---

# eDP panel bring-up

**Applies to:** vendor Linux SDK (kernel device tree) · **Source:** [LCKFB wiki: Screen selection and debugging](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html)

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

 // [on/off] eDP display config; copy it for your own panel. eDP and MIPI are mutually exclusive because they share a VOP; change this yourself for dual display
-// #include "tspi-rk3566-edp-v10.dtsi"
+#include "tspi-rk3566-edp-v10.dtsi"

 // [on/off] MIPI display config; copy it for your own panel. eDP and MIPI are mutually exclusive because they share a VOP; change this yourself for dual display
 // #include "tspi-rk3566-dsi-v10.dtsi"

 // [on/off] HDMI display config; its contents rarely need changes. Comment it out if HDMI is not needed
-#include "tspi-rk3566-hdmi-v10.dtsi"
+// #include "tspi-rk3566-hdmi-v10.dtsi"

 // [on/off] camera
 #include "tspi-rk3566-csi-v10.dtsi"
```

The comments note that eDP and MIPI are mutually exclusive in this configuration because they share a VOP; dual display needs your own changes.

### tspi-rk3566-edp-v10.dtsi explained

The eDP device tree is `tspisdk/kernel/arch/arm64/boot/dts/rockchip/tspi-rk3566-edp-v10.dtsi`. To light a panel, only the timing block (lines 13 to 21) has to change; the rest is explained for reference. Skip to [Panel timings](#panel-timings) if you only need the values. The comments are in Chinese: they mark the timing block, the PWM4 backlight, the enable pin, `force-hpd` (required because the board has no HPD detection), and the choice of VP0 for eDP.

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    // the eDP driver matches the device tree by this
                backlight = <&backlight>;   // reference to the backlight; below, the backlight is a PWM signal
                enable-gpios = <&gpio0 RK_PA6 GPIO_ACTIVE_HIGH>;  // enable GPIO pin
                enable-delay-ms = <120>;  // enable delay (ms)
                pinctrl-0 = <&edp_en_gpio>;  // pin controller

                edp_disp_timings: display-timings {
                        native-mode = <&edp_timing0>;
                        /* start: these are the panel timings to tune */
                        edp_timing0: edp_timing0 {
                                clock-frequency = <150000000>;  // pixel clock
                                hactive = <1920>;  // horizontal pixels
                                vactive = <1080>;  // vertical pixels
                                hfront-porch = <150>;  // horizontal front porch
                                hsync-len = <5>;  // hsync length
                                hback-porch = <5>;  // horizontal back porch
                                vfront-porch = <3>;  // vertical front porch
                                vsync-len = <1>;  // vsync length
                                vback-porch = <9>;  // vertical back porch
                                hsync-active = <0>;  // hsync active level
                                vsync-active = <0>;  // vsync active level
                                de-active = <0>;  // DE active level
                                pixelclk-active = <0>;  // pixel clock active level
                        };
                        /* end: these are the panel timings to tune */
                };

                ports {
                        panel_in_edp: endpoint {
                                remote-endpoint = <&edp_out_panel>;  // endpoint reference
                        };
                };
        };
        /* the backlight */
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm4 0 25000 0>;  // PWM settings
                brightness-levels = <  // brightness levels
                        0 20 20 21 21 22 22 23
                        // other brightness levels
                        ...
                        254 255
                >;
                default-brightness-level = <200>;  // default brightness level
        };
};

&pwm4 { // the backlight pin uses PWM4
        status = "okay";  // PWM enabled
};

&pinctrl {
        edp {
                edp_en_gpio: edp-en-gpio { // eDP enable pin
                        rockchip,pins = <0 RK_PA6 RK_FUNC_GPIO &pcfg_pull_none>;  // GPIO setting
                };
        };
};

&edp {
        status = "okay";
        force-hpd;  // force HPD; important, because the hardware has no hot-plug detection
        ports {
                edp_out: port@1 {
                        reg = <1>;
                        #address-cells = <1>;
                        #size-cells = <0>;
                        edp_out_panel: endpoint@0 {
                                reg = <0>;
                                remote-endpoint = <&panel_in_edp>;  // remote endpoint
                        };
                };
        };
};

&edp_phy {
        status = "okay";  // eDP PHY enabled
};

&route_edp {
        status = "okay";  // eDP route enabled
        // the RK3566 has two VOP ports; this connects one. Either 0 or 1 works; 0 is used here
        connect = <&vp0_out_edp>;  // connection
        // connect = <&vp1_out_edp>;
};
// the RK3566 has two VOP ports; this connects one. Either 0 or 1 works; 0 is used here
&edp_in_vp0 {
        status = "okay";  // eDP input from VP0 enabled
};
// the RK3566 has two VOP ports; vp0 was chosen above, so vp1 is disabled here
&edp_in_vp1 {
        status = "disabled";  // eDP input from VP1 disabled
};

&edp_panel {
        status = "okay";  // enable the eDP panel; required when an eDP panel is used
};
```

#### Backlight

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    // the eDP driver matches the device tree by this
                backlight = <&backlight>;   // reference to the backlight; below, the backlight is a PWM signal
        /* the backlight */
        backlight: backlight {
                compatible = "pwm-backlight";
                pwms = <&pwm4 0 25000 0>;  // PWM settings
                brightness-levels = <  // brightness levels
                        0 20 20 21 21 22 22 23
                        // other brightness levels
                        ...
                        254 255
                        // if the backlight is inverted in Android, reverse this array
                >;
                default-brightness-level = <200>;  // default brightness level
        };
};

&pwm4 { // the backlight pin uses PWM4
        status = "okay";  // PWM enabled
};
```

The backlight pin GPIO0_C3_d can be muxed to PWM4 (see the datasheet). If the backlight works backwards under Android, reverse the `brightness-levels` array.

#### Enable pin

```
/ {
        edp_panel: edp-panel {
                compatible = "simple-panel";    // the eDP driver matches the device tree by this
                pinctrl-0 = <&edp_en_gpio>;  // pin controller
                .......
};

&pinctrl {
        edp {
                edp_en_gpio: edp-en-gpio { // eDP enable pin
                        rockchip,pins = <0 RK_PA6 RK_FUNC_GPIO &pcfg_pull_none>;  // GPIO setting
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
- Ver Active = 768
- Hor Sync Offset = 48, H Sync Pulse Width = 32
- V sync Offset = 3 lines, V Sync Pulse Width = 6 lines
- Pixel clock 72.3 MHz

The wiki maps these to the device tree as: `clock-frequency` = 72.3 MHz, `hactive` = Hor Active, `vactive` = Ver Active, `hfront-porch` / `hsync-len` / `hback-porch` = Hor Sync Offset / H Sync Pulse Width / Hor Blanking, and `vfront-porch` / `vsync-len` = V sync Offset / V Sync Pulse Width. Override the timing node by reference:

```
/*************************************************
                11.6 inch 1366x768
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

### Patch

A ready patch is in the [download center](../../../../downloads.md): `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `EDP屏资料` -> `代码补丁` -> `edp.patch`. Making and applying patches is covered in [Linux commands](../linux-commands.md).

### Verify

Build only the kernel and flash only the kernel image, as described in [SDK build](../sdk-build.md). The panel should light up.

## Symptoms of wrong timings

Pixel clock too low causes flicker:

```
&edp_timing0 {
    clock-frequency = <7230000>;// originally 72300000; one zero is missing now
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
    clock-frequency = <99900000>;// originally 72300000; now 99900000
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
    hactive = <1920>;// normally 1366
    vactive = <1080>;// normally 768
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
