---
title: "MIPI example: 10.1 inch 800x1280 panel"
sidebar_label: MIPI example panel
description: Bringing up a standard 31-pin 10.1 inch 800x1280 MIPI DSI panel (ILI9881C) on the TaishanPi 1M, including converting the vendor init sequence to the Rockchip format.
---

# MIPI example: 10.1 inch 800x1280 panel

**Applies to:** vendor Linux SDK (kernel device tree), Android patches also provided · **Source:** [LCKFB wiki: Screen selection and debugging](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html)

This page brings up a standard 31-pin MIPI panel on the JLCLab TaishanPi 1M. Read [MIPI DSI panels](./mipi.md) first for the pinout, the backlight current limit and the init sequence format.

## The panel

The wiki tested [this panel from Taobao](https://item.taobao.com/item.htm?id=658156073152&skuId=4746574024299) (bought for testing only; no support or liability implied): CC10128007-31C, a 10.1 inch 800x1280 TFT with 4 MIPI lanes and an ILI9881C driver IC.

Seller's documents, in the [download center](../../../../downloads.md) under `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `MIPI屏资料` -> `屏幕资料`:

- `Spec CC10128007-31C..pdf` (panel datasheet)
- `ILI9881C-MIIPI-DataSheet.pdf` (driver IC datasheet)

Reference init sequence from the seller. The first lines are the seller's timing macros; the rest is the register list in the seller's format:

```
//params->dsi.LANE_NUM= LCM_THREE_LANE;// change the code: enable //{0x00,1,{0x00}},//3L under PAGE4

JDEVB_RSOX(800);
JDEVB_RSOY(1280);
JDEVB_VS(6);
JDEVB_VBP(16);
JDEVB_VFP(15);
JDEVB_HS(8);//4
JDEVB_HBP(48);//4
JDEVB_HFP(52);
JDEVB_DSILANE(4);//DSI Lane

//--------------------------------//
{0xFF,3,{0x98,0x81,0x03}},//PAGE3
{0x01,1,{0x00}},
{0x02,1,{0x00}},
{0x03,1,{0x53}},
{0x04,1,{0x53}},
{0x05,1,{0x13}},
{0x06,1,{0x04}},
{0x07,1,{0x02}},
{0x08,1,{0x02}},
{0x09,1,{0x00}},
{0x0a,1,{0x00}},
{0x0b,1,{0x00}},
{0x0c,1,{0x00}},
{0x0d,1,{0x00}},
{0x0e,1,{0x00}},
{0x0f,1,{0x00}},
{0x10,1,{0x00}},
{0x11,1,{0x00}},
{0x12,1,{0x00}},
{0x13,1,{0x00}},
{0x14,1,{0x00}},
{0x15,1,{0x00}},
{0x16,1,{0x00}},
{0x17,1,{0x00}},
{0x18,1,{0x00}},
{0x19,1,{0x00}},
{0x1a,1,{0x00}},
{0x1b,1,{0x00}},
{0x1c,1,{0x00}},
{0x1d,1,{0x00}},
{0x1e,1,{0xc0}},
{0x1f,1,{0x00}},
{0x20,1,{0x02}},
{0x21,1,{0x09}},
{0x22,1,{0x00}},
{0x23,1,{0x00}},
{0x24,1,{0x00}},
{0x25,1,{0x00}},
{0x26,1,{0x00}},
{0x27,1,{0x00}},
{0x28,1,{0x55}},
{0x29,1,{0x03}},
{0x2a,1,{0x00}},
{0x2b,1,{0x00}},
{0x2c,1,{0x00}},
{0x2d,1,{0x00}},
{0x2e,1,{0x00}},
{0x2f,1,{0x00}},
{0x30,1,{0x00}},
{0x31,1,{0x00}},
{0x32,1,{0x00}},
{0x33,1,{0x00}},
{0x34,1,{0x00}},
{0x35,1,{0x00}},
{0x36,1,{0x00}},
{0x37,1,{0x00}},
{0x38,1,{0x3C}},
{0x39,1,{0x00}},
{0x3a,1,{0x00}},
{0x3b,1,{0x00}},
{0x3c,1,{0x00}},
{0x3d,1,{0x00}},
{0x3e,1,{0x00}},
{0x3f,1,{0x00}},
{0x40,1,{0x00}},
{0x41,1,{0x00}},
{0x42,1,{0x00}},
{0x43,1,{0x00}},
{0x44,1,{0x00}},
//{0x45,1,{0x00}},

{0x50,1,{0x01}},
{0x51,1,{0x23}},
{0x52,1,{0x45}},
{0x53,1,{0x67}},
{0x54,1,{0x89}},
{0x55,1,{0xab}},
{0x56,1,{0x01}},
{0x57,1,{0x23}},
{0x58,1,{0x45}},
{0x59,1,{0x67}},
{0x5a,1,{0x89}},
{0x5b,1,{0xab}},
{0x5c,1,{0xcd}},
{0x5d,1,{0xef}},

{0x5e,1,{0x01}},
{0x5f,1,{0x0A}},    //FW_CGOUT_L[1] RESE_ODD
{0x60,1,{0x02}},     //FW_CGOUT_L[2] VSSG_ODD
{0x61,1,{0x02}},     //FW_CGOUT_L[3] VSSG_ODD
{0x62,1,{0x08}},     //FW_CGOUT_L[4] STV2_ODD
{0x63,1,{0x15}},     //FW_CGOUT_L[5] VDD2_ODD
{0x64,1,{0x14}},     //FW_CGOUT_L[6] VDD1_ODD
{0x65,1,{0x02}},     //FW_CGOUT_L[7]
{0x66,1,{0x11}},     //FW_CGOUT_L[8] CK11
{0x67,1,{0x10}},     //FW_CGOUT_L[9] CK9
{0x68,1,{0x02}},     //FW_CGOUT_L[10]
{0x69,1,{0x0F}},     //FW_CGOUT_L[11] CK7
{0x6a,1,{0x0E}},     //FW_CGOUT_L[12] CK5
{0x6b,1,{0x02}},     //FW_CGOUT_L[13]
{0x6c,1,{0x0D}},     //FW_CGOUT_L[14] CK3
{0x6d,1,{0x0C}},     //FW_CGOUT_L[15] CK1
{0x6e,1,{0x06}},     //FW_CGOUT_L[16] STV1_ODD
{0x6f,1,{0x02}},     //FW_CGOUT_L[17]
{0x70,1,{0x02}},     //FW_CGOUT_L[18]
{0x71,1,{0x02}},     //FW_CGOUT_L[19]
{0x72,1,{0x02}},     //FW_CGOUT_L[20]
{0x73,1,{0x02}},     //FW_CGOUT_L[21]
{0x74,1,{0x02}},     //FW_CGOUT_L[22]

{0x75,1,{0x0A}},     //BW_CGOUT_L[1]   RESE_ODD
{0x76,1,{0x02}},     //BW_CGOUT_L[2]   VSSG_ODD
{0x77,1,{0x02}},     //BW_CGOUT_L[3]   VSSG_ODD
{0x78,1,{0x06}},     //BW_CGOUT_L[4]   STV2_ODD
{0x79,1,{0x15}},     //BW_CGOUT_L[5]   VDD2_ODD
{0x7a,1,{0x14}},     //BW_CGOUT_L[6]   VDD1_ODD
{0x7b,1,{0x02}},     //BW_CGOUT_L[7]
{0x7c,1,{0x10}},     //BW_CGOUT_L[8]   CK11
{0x7d,1,{0x11}},     //BW_CGOUT_L[9]   CK9
{0x7e,1,{0x02}},     //BW_CGOUT_L[10]
{0x7f,1,{0x0C}},     //BW_CGOUT_L[11]  CK7
{0x80,1,{0x0D}},     //BW_CGOUT_L[12]  CK5
{0x81,1,{0x02}},     //BW_CGOUT_L[13]
{0x82,1,{0x0E}},     //BW_CGOUT_L[14]  CK3
{0x83,1,{0x0F}},     //BW_CGOUT_L[15]  CK1
{0x84,1,{0x08}},     //BW_CGOUT_L[16]  STV1_ODD
{0x85,1,{0x02}},     //BW_CGOUT_L[17]
{0x86,1,{0x02}},     //BW_CGOUT_L[18]
{0x87,1,{0x02}},     //BW_CGOUT_L[19]
{0x88,1,{0x02}},     //BW_CGOUT_L[20]
{0x89,1,{0x02}},     //BW_CGOUT_L[21]
{0x8A,1,{0x02}},     //BW_CGOUT_L[22]

{0xFF,3,{0x98,0x81,0x04}},//PAGE4
//{0x00,1,{0x00}},//3L  enable this line
//{0x2F,1,{0x01}},//BIST
{0x3B,1,{0xC0}},    // ILI4003D sel
{0x6C,1,{0x15}},
{0x6E,1,{0x30}},     //VGH 16V
{0x6F,1,{0x55}},     //Pump ratio VGH=VSPX4 VGL=VSNX4
{0x3A,1,{0x24}},
{0x8D,1,{0x1F}},
{0x87,1,{0xBA}},
{0x26,1,{0x76}},
{0xB2,1,{0xD1}},
{0xB5,1,{0x07}},
{0x35,1,{0x1F}},
{0x88,1,{0x0B}},
{0x21,1,{0x30}},

{0xFF,3,{0x98,0x81,0x01}},//PAGE1
{0x22,1,{0x0A}},
{0x31,1,{0x09}},
{0x40,1,{0x33}},
{0x53,1,{0x37}},
{0x55,1,{0x38}},
{0x50,1,{0x95}},
{0x51,1,{0x95}},
{0x60,1,{0x30}},

{0xA0,1,{0x0F}},        //VP255Gamma P
{0xA1,1,{0x17}},               //VP251
{0xA2,1,{0x22}},               //VP247
{0xA3,1,{0x19}},              //VP243
{0xA4,1,{0x15}},               //VP239
{0xA5,1,{0x28}},               //VP231
{0xA6,1,{0x1C}},               //VP219
{0xA7,1,{0x1C}},               //VP203
{0xA8,1,{0x78}},               //VP175
{0xA9,1,{0x1C}},               //VP144
{0xAA,1,{0x28}},               //VP111
{0xAB,1,{0x69}},               //VP80
{0xAC,1,{0x1A}},               //VP52
{0xAD,1,{0x19}},               //VP36
{0xAE,1,{0x4B}},               //VP24
{0xAF,1,{0x22}},               //VP16
{0xB0,1,{0x2A}},               //VP12
{0xB1,1,{0x4B}},               //VP8
{0xB2,1,{0x6B}},               //VP4
{0xB3,1,{0x3F}},               //VP0

{0xC0,1,{0x01}},         //VN255 GAMMA N
{0xC1,1,{0x17}},               //VN251
{0xC2,1,{0x22}},               //VN247
{0xC3,1,{0x19}},              //VN243
{0xC4,1,{0x15}},               //VN239
{0xC5,1,{0x28}},               //VN231
{0xC6,1,{0x1C}},               //VN219
{0xC7,1,{0x1D}},               //VN203
{0xC8,1,{0x78}},               //VN175
{0xC9,1,{0x1C}},               //VN144
{0xCA,1,{0x28}},               //VN111
{0xCB,1,{0x69}},               //VN80
{0xCC,1,{0x1A}},               //VN52
{0xCD,1,{0x19}},               //VN36
{0xCE,1,{0x4B}},               //VN24
{0xCF,1,{0x22}},               //VN16
{0xD0,1,{0x2A}},               //VN12
{0xD1,1,{0x4B}},               //VN8
{0xD2,1,{0x6B}},               //VN4
{0xD3,1,{0x3F}},               //VN0

{0xFF,3,{0x98,0x81,0x00}},//PAGE0
//{0x35,1,{0x00}},               //TE OUT
{0x11,0,{0x00}},        //sleep out
{REGFLAG_DELAY, 120, {}},
{0x29,0,{0x00}},        //display on
{REGFLAG_DELAY, 5, {}},
```

### Check the connector

Even if the seller says it fits, compare pages 6 and 7 of the panel datasheet with the board schematic: the pin order and voltages match. A common question is why pin 29 is 3.3 V when some panels list 1.8 V. Pin 29 (VDDIO) sets the level of pin 27 (RESET). The board's reset GPIO is in a 3.3 V power domain, so pin 29 is tied to 3.3 V; a panel with a 1.8 V reset would need 1.8 V there. The notes in this panel's datasheet list both options (reset 1.8 V with VDDIO 1.8 V, or reset 3.3 V with VDDIO 3.3 V). If in doubt about 3.3 V on pin 29, ask the seller.

### Backlight current

The board's constant-current backlight driver delivers about 110 mA. Page 6 of the panel datasheet gives a typical backlight current of 140 mA, so the backlight is safe.

### Cable

Panel and board connect with a 0.3 mm 31-pin FFC cable, usually included by the seller. Use a same-side cable here, and keep it short: MIPI is high-speed, and longer cables add loss and interference.

Why same-side: on the board PCB, pin 1 of the FPC connector is `MIPI_DSI_VCC_LED+`. Page 11 of the panel datasheet shows where pin 1 of the panel's connector is, and from the pinout check above its pin 1 is also LED+. With a same-side cable, pin 1 meets pin 1.

## Device tree

Enable the DSI include in the user device tree `linux/kernel/arch/arm64/boot/dts/tspi-rk3566-user-v10-linux.dts` and disable HDMI:

```
diff --git a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
index 97da688286b2..c80eda51d362 100755
--- a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
+++ b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
@@ -33,10 +33,10 @@
 // #include "tspi-rk3566-edp-v10.dtsi"

 // [on/off] MIPI display config; copy it for your own panel. eDP and MIPI are mutually exclusive because they share a VOP; change this yourself for dual display
-// #include "tspi-rk3566-dsi-v10.dtsi"
+#include "tspi-rk3566-dsi-v10.dtsi"

 // [on/off] HDMI display config; its contents rarely need changes. Comment it out if HDMI is not needed
-#include "tspi-rk3566-hdmi-v10.dtsi"
+// #include "tspi-rk3566-hdmi-v10.dtsi"

 // [on/off] camera
 #include "tspi-rk3566-csi-v10.dtsi"
```

### Step 1: configure dsi1 and light the backlight

Light the backlight first, with an empty sequence and zero timings, then fill in the timings and sequence from the datasheet and the seller's code.

```
&dsi1 {
    status = "okay";
    rockchip,lane-rate = <500>;
    dsi1_panel: panel@0 {
        status = "okay";
        compatible = "simple-panel-dsi";
        reset-gpios = <&gpio3 RK_PC1 GPIO_ACTIVE_LOW>;
        pinctrl-names = "default";
        pinctrl-0 = <&dsi1_rst_gpio>;
        reg = <0>;
        backlight = <&backlight>;
        reset-delay-ms = <30>;
        enable-delay-ms = <100>;
        prepare-delay-ms = <20>;
        unprepare-delay-ms = <20>;
        disable-delay-ms = <20>;
        init-delay-ms = <10>;
        dsi,flags = <(MIPI_DSI_MODE_VIDEO | MIPI_DSI_MODE_VIDEO_BURST |
            MIPI_DSI_MODE_LPM | MIPI_DSI_MODE_EOT_PACKET)>;
        dsi,format = <MIPI_DSI_FMT_RGB888>;
        dsi,lanes  = <4>;
        panel-init-sequence = [
        ];

        panel-exit-sequence = [
        ];

        disp_timings1: display-timings {
            native-mode = <&dsi1_timing0>;
            dsi1_timing0: timing0 {
                clock-frequency = <0>;
                hactive = <0>;
                vactive = <0>;
                hfront-porch = <0>;
                hsync-len = <0>;
                hback-porch = <0>;
                vfront-porch = <0>;
                vsync-len = <0>;
                vback-porch = <0>;
                hsync-active = <0>;
                vsync-active = <0>;
                de-active = <0>;
                pixelclk-active = <0>;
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

### Step 2: timings

Take the values from the seller's reference or from page 9 of the panel datasheet (PCLK frequency, horizontal and vertical address, front porch, sync and back porch). The comments name the datasheet fields:

```
disp_timings1: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
        clock-frequency = <71000000>;   //PCLK Frequency
        hactive = <800>;                //Horizontal Address
        vactive = <1280>;               //Vertical Address
        hfront-porch = <52>;            //Horizontal Front Porch
        hsync-len = <8>;                //Horizontal Synchronization
        hback-porch = <48>;             //Horizontal Back Porch
        vfront-porch = <15>;            //Vertical Front Porch
        vsync-len = <6>;                //Vertical Synchronization
        vback-porch = <16>;             //Vertical Back Porch
        hsync-active = <0>;
        vsync-active = <0>;
        de-active = <0>;
        pixelclk-active = <0>;
    };
}
```

### Step 3: convert the init sequence

The seller's sequence above uses a different format. It has two kinds of line.

Format 1, `[address] [length] [data]`:

```
[address]   [length]   [data]
{0xFF,     3,  {0x98,0x81,0x03}},
{0x01,     1,  {0x00}},
```

Format 2, `[delay marker] [delay time] [empty]`:

```
[delay type]        [delay time]    [empty]
{REGFLAG_DELAY,     120,       {}},
```

The Rockchip format is `[packet type] [delay] [data length] [data bytes]`. Converting line 1:

```
Before conversion
{0xFF,3,{0x98,0x81,0x03}},//PAGE3
```

- Packet type: 3 parameters, so long write `0x39`.
- Delay: the next line is not a delay, so `00`.
- Length: address plus data is 4 bytes, so `04`.
- Data: the address followed by the data.

```
After conversion
39 00 04 FF 98 81 03
```

Line 2:

```
Before conversion
{0x01,1,{0x00}},
```

One parameter, so short write `0x15`; no delay; address plus data is 2 bytes.

```
15 00 02 01 00
```

The sleep-out command and the delay after it:

```
Before conversion
{0x11,0,{0x00}},        //sleep out
{REGFLAG_DELAY, 120, {}},
```

No parameters, so short write `0x05`; the following 120 ms delay becomes `0x78`; length 1 (the address only, since the data is empty).

```
After conversion
05 78 01 11
```

The complete converted sequence:

```
        panel-init-sequence = [
            39 00 04 FF 98 81 03
            15 00 02 01 00
            15 00 02 02 00
            15 00 02 03 53
            15 00 02 04 53
            15 00 02 05 13
            15 00 02 06 04
            15 00 02 07 02
            15 00 02 08 02
            15 00 02 09 00
            15 00 02 0a 00
            15 00 02 0b 00
            15 00 02 0c 00
            15 00 02 0d 00
            15 00 02 0e 00
            15 00 02 0f 00
            15 00 02 10 00
            15 00 02 11 00
            15 00 02 12 00
            15 00 02 13 00
            15 00 02 14 00
            15 00 02 15 00
            15 00 02 16 00
            15 00 02 17 00
            15 00 02 18 00
            15 00 02 19 00
            15 00 02 1a 00
            15 00 02 1b 00
            15 00 02 1c 00
            15 00 02 1d 00
            15 00 02 1e c0
            15 00 02 1f 00
            15 00 02 20 02
            15 00 02 21 09
            15 00 02 22 00
            15 00 02 23 00
            15 00 02 24 00
            15 00 02 25 00
            15 00 02 26 00
            15 00 02 27 00
            15 00 02 28 55
            15 00 02 29 03
            15 00 02 2a 00
            15 00 02 2b 00
            15 00 02 2c 00
            15 00 02 2d 00
            15 00 02 2e 00
            15 00 02 2f 00
            15 00 02 30 00
            15 00 02 31 00
            15 00 02 32 00
            15 00 02 33 00
            15 00 02 34 00
            15 00 02 35 00
            15 00 02 36 00
            15 00 02 37 00
            15 00 02 38 3C
            15 00 02 39 00
            15 00 02 3a 00
            15 00 02 3b 00
            15 00 02 3c 00
            15 00 02 3d 00
            15 00 02 3e 00
            15 00 02 3f 00
            15 00 02 40 00
            15 00 02 41 00
            15 00 02 42 00
            15 00 02 43 00
            15 00 02 44 00

            15 00 02 50 01
            15 00 02 51 23
            15 00 02 52 45
            15 00 02 53 67
            15 00 02 54 89
            15 00 02 55 ab
            15 00 02 56 01
            15 00 02 57 23
            15 00 02 58 45
            15 00 02 59 67
            15 00 02 5a 89
            15 00 02 5b ab
            15 00 02 5c cd
            15 00 02 5d ef

            15 00 02 5e 01
            15 00 02 5f 0A
            15 00 02 60 02
            15 00 02 61 02
            15 00 02 62 08
            15 00 02 63 15
            15 00 02 64 14
            15 00 02 65 02
            15 00 02 66 11
            15 00 02 67 10
            15 00 02 68 02
            15 00 02 69 0F
            15 00 02 6a 0E
            15 00 02 6b 02
            15 00 02 6c 0D
            15 00 02 6d 0C
            15 00 02 6e 06
            15 00 02 6f 02
            15 00 02 70 02
            15 00 02 71 02
            15 00 02 72 02
            15 00 02 73 02
            15 00 02 74 02

            15 00 02 75 0A
            15 00 02 76 02
            15 00 02 77 02
            15 00 02 78 06
            15 00 02 79 15
            15 00 02 7a 14
            15 00 02 7b 02
            15 00 02 7c 10
            15 00 02 7d 11
            15 00 02 7e 02
            15 00 02 7f 0C
            15 00 02 80 0D
            15 00 02 81 02
            15 00 02 82 0E
            15 00 02 83 0F
            15 00 02 84 08
            15 00 02 85 02
            15 00 02 86 02
            15 00 02 87 02
            15 00 02 88 02
            15 00 02 89 02
            15 00 02 8A 02

            39 00 04 FF 98 81 04
            //15 00 02 00 00  //
            // 15 00 02 2F 01   // BIST for debugging: the panel shows flashing test patterns
            15 00 02 3B C0
            15 00 02 6C 15
            15 00 02 6E 30
            15 00 02 6F 55
            15 00 02 3A 24
            15 00 02 8D 1F
            15 00 02 87 BA
            15 00 02 26 76
            15 00 02 B2 D1
            15 00 02 B5 07
            15 00 02 35 1F
            15 00 02 88 0B
            15 00 02 21 09

            39 00 04 FF 98 81 01
            15 00 02 22 0A
            15 00 02 31 09
            15 00 02 40 33
            15 00 02 53 37
            15 00 02 55 38
            15 00 02 50 95
            15 00 02 51 95
            15 00 02 60 30

            15 00 02 A0 0F
            15 00 02 A1 17
            15 00 02 A2 22
            15 00 02 A3 19
            15 00 02 A4 15
            15 00 02 A5 28
            15 00 02 A6 1C
            15 00 02 A7 1C
            15 00 02 A8 78
            15 00 02 A9 1C
            15 00 02 AA 28
            15 00 02 AB 69
            15 00 02 AC 1A
            15 00 02 AD 19
            15 00 02 AE 4B
            15 00 02 AF 22
            15 00 02 B0 2A
            15 00 02 B1 4B
            15 00 02 B2 6B
            15 00 02 B3 3F

            15 00 02 C0 01
            15 00 02 C1 17
            15 00 02 C2 22
            15 00 02 C3 19
            15 00 02 C4 15
            15 00 02 C5 28
            15 00 02 C6 1C
            15 00 02 C7 1D
            15 00 02 C8 78
            15 00 02 C9 1C
            15 00 02 CA 28
            15 00 02 CB 69
            15 00 02 CC 1A
            15 00 02 CD 19
            15 00 02 CE 4B
            15 00 02 CF 22
            15 00 02 D0 2A
            15 00 02 D1 4B
            15 00 02 D2 6B
            15 00 02 D3 3F
            39 00 04 FF 98 81 00
            05 78 01 11
            05 05 01 29
        ];
```

Put the timings and the init sequence into the Linux (and Android) device tree, build and flash; this panel lights up.

### Patches

Linux patch: `tspi_Linux_mipi800x1280_patch.zip`. Android patch (also includes touch; for MIPI-only display only `tspi-rk3566-dsi-v10.dtsi` needs changing): `tspi_Android_mipi800x1280_patch.zip`. Both are in the [download center](../../../../downloads.md) under `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `MIPI屏资料` -> `代码补丁`.

### Verify

Build only the kernel ([SDK build](../sdk-build.md)) and flash it.

![The 10.1 inch 800x1280 MIPI panel running on the TaishanPi 1M](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-6.webp)

## What the sequence does

The sequence writes configuration registers of the panel's driver IC, as with an I2C or SPI display. Page 4 of the panel datasheet names the driver IC: ILI9881C. Its datasheet (`ILI9881C-MIIPI-DataSheet.pdf`, see above) describes the commands from page 113 (chapter 5, Command).

The ILI9881C registers are arranged in pages (Page 0 to Page 4), each with an enter command. `39 00 04 FF 98 81 XX` enters page XX:

```
39 00 04 FF 98 81 03 // enter page 3
/*... page 3 register writes ....*/
39 00 04 FF 98 81 04 // enter page 4
/*... page 4 register writes ....*/
39 00 04 FF 98 81 01 // enter page 1
/*... page 1 register writes ....*/
39 00 04 FF 98 81 00  // enter page 0
/*... page 0 register writes ....*/
```

After entering a page, the sequence writes that page's registers; for example it enters Page 3 and writes registers 0x01 to 0x8A (datasheet section 5.2.4, page 115).

Two experiments from the wiki:

- **BIST (built-in self-test).** Section 5.2.5 (page 118) and 5.7.6 (page 236): writing `0x01` to register `0x2F` on Page 4 sets the FRM_EN bit and enables BIST mode, and the panel shows a cycling test pattern. In the converted sequence this is the commented line `// 15 00 02 2F 01` in the Page 4 block; uncomment it, build and flash.
- **Mirroring.** Section 5.2.1 (page 109) and 5.3.21 Memory Access Control (page 145): writing `0x02` to register `0x36` on Page 0 sets the SS bit and mirrors the display. The wiki adds `15 00 02 36 02` after `39 00 04 FF 98 81 00`, before `05 78 01 11`.
