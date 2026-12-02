---
title: "MIPI 实例：10.1 寸 800x1280 屏"
sidebar_label: MIPI 实例屏
description: 在 TaishanPi 1M 上点亮标准 31 Pin 10.1 寸 800x1280 MIPI DSI 屏（ILI9881C），包括把厂家初始化序列转换为瑞芯微格式。
---

# MIPI 实例：10.1 寸 800x1280 屏 {#mipi-example-101-inch-800x1280-panel}

适用于：LCKFB Linux SDK（内核设备树），同时提供 Android 补丁。来源：LCKFB wiki [屏幕选型与调试](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) 中的 MIPI 部分。

本页在 JLCLab TaishanPi 1M 上点亮一块标准 31 Pin MIPI 屏。引脚定义、背光电流限制和初始化序列格式请先看 [MIPI DSI 屏](./mipi.md)。

## 示例屏 {#the-panel}

wiki 测试的是[这款淘宝屏](https://item.taobao.com/item.htm?id=658156073152&skuId=4746574024299)（仅为采购测试，不负责售后及相关责任）：CC10128007-31C，10.1 寸 800x1280 TFT，4 lane MIPI，驱动 IC 为 ILI9881C。

卖家资料在[下载中心](../../../../downloads.md)的 `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `MIPI屏资料` -> `屏幕资料` 下：

- `Spec CC10128007-31C..pdf`（屏幕数据手册）
- `ILI9881C-MIIPI-DataSheet.pdf`（驱动 IC 数据手册）

卖家给的屏参参考序列。开头几行是卖家的时序宏，其余是卖家格式的寄存器列表：

```
//params->dsi.LANE_NUM= LCM_THREE_LANE;//需修改代码,打开PAGE4下的//{0x00,1,{0x00}},//3L  打开此行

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
//{0x00,1,{0x00}},//3L  打开此行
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

### 接口确定 {#check-the-connector}

虽然卖家说匹配，还是要自己对照数据手册第 6 至 7 页和原理图的线序，线序和电压都和板子一致。很多同学问：为什么板子 MIPI 接口 29 脚是 3.3V，而有些屏幕手册写 1.8V？29 脚（VDDIO）决定了 27 脚（RESET）的电平。板子的复位 GPIO 电源域是 3.3V，所以 29 脚接 3.3V；如果复位脚是 1.8V，29 脚就要接 1.8V。这款屏的数据手册 NOTE 中列出了两种情况（复位 1.8V 对应 VDDIO 1.8V，复位 3.3V 对应 VDDIO 3.3V）。担心 29 脚 3.3V 烧屏的话可以问卖家确认。

### 背光电流 {#backlight-current}

板子的背光恒流驱动电流约 110 mA，屏幕数据手册第 6 页标注典型电流 140 mA，不会烧背光。

### 屏幕连接 {#cable}

屏幕和板子通过 0.3 mm 31 Pin 排线连接，一般卖家会送。这里用同向排线，并且排线尽量短：MIPI 是高速信号，排线长了信号损失和干扰都会增大。

为什么用同向排线：板子 PCB 上 FPC 座第 1 脚是 `MIPI_DSI_VCC_LED+`。屏幕手册第 11 页给出了屏幕 FPC 座第 1 脚的位置，结合前面的线序分析可知它的第 1 脚也是 LED+。用同向排线时第 1 脚正好对上。

![PCB 局部：DSI FPC 座第 1 脚为 MIPI_DSI_VCC_LED+](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-5.webp)

## 设备树 {#device-tree}

在用户设备树 `linux/kernel/arch/arm64/boot/dts/tspi-rk3566-user-v10-linux.dts` 中打开 DSI 的 include，并关闭 HDMI：

```
diff --git a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
index 97da688286b2..c80eda51d362 100755
--- a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
+++ b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
@@ -33,10 +33,10 @@
 // #include "tspi-rk3566-edp-v10.dtsi"

 //【开/关】mipi 显示屏幕配置，用户可以基于此复制自己的屏幕，注意EDP与MIPI屏幕互斥，因为共用了VOP如果需要同显自行修改
-// #include "tspi-rk3566-dsi-v10.dtsi"
+#include "tspi-rk3566-dsi-v10.dtsi"

 //【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
-#include "tspi-rk3566-hdmi-v10.dtsi"
+// #include "tspi-rk3566-hdmi-v10.dtsi"

 //【开/关】摄像头 目前视频的是ov5659
 #include "tspi-rk3566-csi-v10.dtsi"
```

### 第一步：配置 dsi1 并点亮背光 {#step-1-configure-dsi1-and-light-the-backlight}

先把背光点亮，序列留空、屏参填 0，背光亮了以后再根据数据手册和厂家给的序列调屏参。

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

### 第二步：timings {#step-2-timings}

参考屏厂给的屏参或数据手册第 9 页（PCLK 频率、水平和垂直有效像素、前肩、同步、后肩）。注释中写了对应的手册字段：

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

### 第三步：转换初始化序列 {#step-3-convert-the-init-sequence}

上面卖家给的序列格式和瑞芯微的不一样，但内容相同。其中有两种行。

格式 1：`[地址][长度][数据]`

```
[地址]   [长度]   [数据]
{0xFF,     3,  {0x98,0x81,0x03}},
{0x01,     1,  {0x00}},
```

格式 2：`[延时类型][延时时间][空]`

```
[延时类型]        [延时时间]    [空值]
{REGFLAG_DELAY,     120,       {}},
```

瑞芯微格式为 `[包类型][发送延时][数据长度][MIPI屏初始化数据*n个]`。第 1 行转换：

```
转换前
{0xFF,3,{0x98,0x81,0x03}},//PAGE3
```

- 包类型：3 个参数，用长写命令 `0x39`。
- 发送延时：下一行没有延时，为 `00`。
- 数据长度：地址加数据共 4 个字节，为 `04`。
- 数据：地址加数据。

```
转换后
39 00 04 FF 98 81 03
```

第 2 行：

```
转换前
{0x01,1,{0x00}},
```

1 个参数，用短写命令 `0x15`；无延时；地址加数据共 2 个字节。

```
15 00 02 01 00
```

sleep out 命令及其后的延时：

```
转换前
{0x11,0,{0x00}},        //sleep out
{REGFLAG_DELAY, 120, {}},
```

0 个参数，用短写命令 `0x05`；下一行有 120 ms 延时，写为 `0x78`；长度为 1（只有地址，数据为空）。

```
转换后
05 78 01 11
```

全部转换后的内容：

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
            // 15 00 02 2F 01   //bist 用户调试，屏幕会闪演示测试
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

:::note
PAGE4 段中，卖家代码写的是 `{0x21,1,{0x30}}`，而 wiki 转换后的序列是 `15 00 02 21 09`，wiki 没有说明原因。两者均按原样列出。
:::

把 timings 和初始化序列替换到 Linux（和 Android）的设备树中，编译烧录后即可点亮这块屏。

### 补丁 {#patches}

Linux 补丁：`tspi_Linux_mipi800x1280_patch.zip`。Android 补丁（还包含触摸；只用 MIPI 单屏显示时只需修改 `tspi-rk3566-dsi-v10.dtsi`）：`tspi_Android_mipi800x1280_patch.zip`。两者都在[下载中心](../../../../downloads.md)的 `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `MIPI屏资料` -> `代码补丁` 下。

### 验证 {#verify}

单独编译内核（见 [SDK 编译](../sdk-build.md)）并烧录。

![10.1 寸 800x1280 MIPI 屏在 TaishanPi 1M 上点亮](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-6.webp)

## 序列解析 {#what-the-sequence-does}

序列的作用和使用 I2C、SPI 屏时一样，都是写屏幕驱动 IC 的配置寄存器。屏幕数据手册第 4 页写明驱动 IC 是 ILI9881C，它的数据手册（`ILI9881C-MIIPI-DataSheet.pdf`，见上文）从第 113 页第五章 Command 开始讲命令。

ILI9881C 的寄存器分页（Page 0 至 Page 4），每页有进入命令。`39 00 04 FF 98 81 XX` 就是进入第 XX 页：

```
39 00 04 FF 98 81 03 //进入Page3页
/*...页面3相关寄存器操作....*/
39 00 04 FF 98 81 04 //进入Page4页
/*...页面4相关寄存器操作....*/
39 00 04 FF 98 81 01 //进入Page1页
/*...页面1相关寄存器操作....*/
39 00 04 FF 98 81 00  //进入Page0页
/*...页面0相关寄存器操作....*/
```

进入某一页后写该页的寄存器，例如序列开头先进入第 3 页，然后写第 3 页的寄存器 0x01 至 0x8A（数据手册 5.2.4 小节，第 115 页）。

wiki 中的两个实验：

- **BIST（内部自测试）。** 数据手册 5.2.5 小节（第 118 页）和 5.7.6 小节（第 236 页）：往 Page 4 的 `0x2F` 寄存器写 `0x01` 会把 FRM_EN 位置 1，使能 BIST 模式，屏幕循环显示测试画面。转换后序列 Page 4 段中的注释行 `// 15 00 02 2F 01` 就是它，取消注释后编译烧录即可测试。
- **镜像。** 数据手册 5.2.1 小节（第 109 页）和 5.3.21 小节 Memory Access Control（第 145 页）：往 Page 0 的 `0x36` 寄存器写 `0x02` 会设置 SS 位，改变显示方向。wiki 在 `39 00 04 FF 98 81 00` 之后、`05 78 01 11` 之前加了 `15 00 02 36 02`。
