---
title: eDP 屏调试
sidebar_label: eDP 屏
description: 为 TaishanPi 1M 选择 30 Pin eDP 屏、连接排线，并在设备树中设置屏参。
---

# eDP 屏调试 {#edp-panel-bring-up}

适用于：LCKFB Linux SDK（内核设备树）。来源：LCKFB wiki [屏幕选型与调试](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) 中的 eDP 部分。

eDP（嵌入式 DisplayPort）是大多数笔记本屏幕使用的接口。大多数 eDP 屏参数差不多，但有些仍需配置屏参，参数不对可能点不亮。JLCLab TaishanPi 1M 的 eDP 接口位于板子顶部。

学习目标：掌握屏幕选型，掌握设备树中 eDP 屏参数的调试。

## 如何选择屏幕 {#choosing-a-panel}

### 资料 {#documentation}

选资料丰富的屏：参考设备树、屏参、触摸驱动等。卖家肯提供技术支持的最好，很多时候翻烂数据手册不如问卖家一个参数。不建议贪便宜买没有资料的二手屏。eDP 屏参相对通用，MIPI 屏就难说了。

### 分辨率与尺寸 {#resolution-and-size}

RK3566 的 eDP 接口最大支持 2560x1600@60Hz（见 `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`，在[下载中心](../../../../downloads.md)的 `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet` 下），分辨率超过这个值的屏点不亮。尺寸没有要求，常见有 11.6 寸、13.3 寸、15.6 寸。

数据手册中 eDP 接口的要点：1 个 eDP 1.3 接口，最多 4 条 2.7 Gbps 物理 lane，支持 Panel Self Refresh（PSR），最高 2560x1600@60Hz，RGB 最高 10 bit。

### 引脚接口 {#connector-pinout}

板子使用 30 Pin 0.5 mm 的 FPC 座。大多数 30 Pin eDP 屏线序通用，但仍要确认引脚顺序、用正排线还是反排线、电源是否匹配、背光供电电压是否匹配。详见[开源硬件页面](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)原理图第 24 页。

:::danger
接口不匹配有烧屏和烧开发板的风险。不确定时可以把下表发给卖家，问屏幕能否用这个接口点亮。
:::

| 引脚 | 名称 | 描述 | 注释 |
|---|---|---|---|
| 1 | CABC_ENIN | CABC input | 屏幕亮度自适应控制输入，可不接 |
| 2 | H_GND | High Speed Ground | 高速地线 |
| 3 | Lane1_N | Complement Signal Link Lane 1 | 负极性信号链 1 |
| 4 | Lane1_P | True Signal Link Lane 1 | 正极性信号链 1 |
| 5 | H_GND | High Speed Ground | 高速地线 |
| 6 | Lane0_N | Complement Signal Link Lane 0 | 负极性信号链 0 |
| 7 | Lane0_P | True Signal Link Lane 0 | 正极性信号链 0 |
| 8 | H_GND | High Speed Ground | 高速地线 |
| 9 | AUX_CH_P | True Signal Auxiliary Channel | 辅助信道正极性信号 |
| 10 | AUX_CH_N | Complement Signal Auxiliary Channel | 辅助信道负极性信号 |
| 11 | H_GND | High Speed Ground | 高速地线 |
| 12 | LCD_VCC | LCD logic power (3.3V) | LCD 逻辑电源（3.3V） |
| 13 | LCD_VCC | LCD logic power (3.3V) | LCD 逻辑电源（3.3V） |
| 14 | BIST | enable | 自检测试使能 |
| 15 | LCD_GND | LCD Ground | LCD 地线 |
| 16 | LCD_GND | LCD Ground | LCD 地线 |
| 17 | HPD | HPD signal pin | HPD 信号引脚 |
| 18 | BL_GND | Backlight ground | 背光地线 |
| 19 | BL_GND | Backlight ground | 背光地线 |
| 20 | BL_GND | Backlight ground | 背光地线 |
| 21 | BL_GND | Backlight ground | 背光地线 |
| 22 | BL_ENABLE | BL_PWR | 背光电源使能 |
| 23 | PWM_DIM | System PWM signal input | 背光 PWM 信号输入 |
| 24 | Hsync | Hsync | 水平同步信号 |
| 25 | NC | No Connection | 未连接 |
| 26 | BL_PWR | Backlight | 背光电源（典型 5 至 21 V），以屏幕手册为准 |
| 27 | BL_PWR | Backlight | 同 26 |
| 28 | BL_PWR | Backlight | 同 26 |
| 29 | BL_PWR | Backlight | 同 26 |
| 30 | NC | No Connection | 未连接 |
| 31-32 | FPC 焊盘 | | FPC 座的固定焊盘，不是信号脚 |

FPC 的第 1 脚（CABC_ENIN）在 PCB 上座子的左边。有些厂家的封装会把第 30 脚放在第 1 脚的位置，所以封装上的白点不可靠，要以引脚功能为准。

## 选屏实例 {#example-panel}

在淘宝或 1688 搜索“30pin EDP”，选一款商品介绍里有引脚图的。wiki 测试的是[这款 11.6 寸 1366x768 屏](https://detail.1688.com/offer/740130433415.html)（仅为采购测试，不负责售后及相关责任）。它的分辨率在 2560x1600 以内，引脚定义和线序与板子一致。

卖家提供的数据手册 `M116BE0049A-1366X768 EDP(TN).pdf` 在[下载中心](../../../../downloads.md)的 `第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `EDP屏资料` -> `M116BE0049A-1366X768 EDP(TN).pdf`。

### 排线 {#cable}

板子和屏幕之间用 30 Pin 0.5 mm 排线连接（卖家不送的话可以搜“EDP屏线0.5MM 30P”）。排线分同向（两端触点在同一面）和反向（两端触点在不同面）。

:::danger
排线用错会烧坏屏幕或开发板。
:::

判断方法：把板子接口的第 1 脚和第 30 脚分别对到屏幕接口上，对出来是正的就用同向排线，交叉的就用反向排线。这款屏用同向排线。

## 设备树 {#device-tree}

在用户设备树 `linux/kernel/arch/arm64/boot/dts/tspi-rk3566-user-v10-linux.dts` 中打开 eDP 的 include，并关闭 HDMI：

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

注释中说明：当前配置下 eDP 与 MIPI 屏互斥，因为共用了 VOP，需要同显时自行修改。

### tspi-rk3566-edp-v10.dtsi 设备树分析 {#tspi-rk3566-edp-v10dtsi-explained}

eDP 相关设备树为 `tspisdk/kernel/arch/arm64/boot/dts/rockchip/tspi-rk3566-edp-v10.dtsi`。要点亮屏幕，其实只需要改 13 至 21 行的屏参，其余部分供参考。只需要填参数的话可以直接跳到[屏幕参数调试](#panel-timings)。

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

#### 背光 {#backlight}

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

背光引脚 GPIO0_C3_d 不是随便选的，它在数据手册中可以复用为 PWM4。如果在 Android 里调背光发现方向是反的，把 `brightness-levels` 数组倒过来。

#### 使能引脚 {#enable-pin}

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

GPIO0_A6_d 是普通 GPIO，通过高低电平控制 eDP 屏的打开与关闭。

### 屏幕参数调试 {#panel-timings}

屏参主要有三种来源：

- 找屏幕原厂或卖家要（最可靠）。
- 从数据手册中找（本节演示）。
- 凭经验猜。eDP 屏对屏参不太严格，在硬件已验证的前提下有时也能蒙对。

示例屏数据手册第 30 页有 EDID 表。有些廉价屏的数据手册只有一张尺寸图，遇到这种要先拿到屏参再购买。EDID 中的信息：

- Hor Active = 1366，Hor Blanking = 160
- Ver Active = 768，Ver Blanking = 22
- Hor Sync Offset = 48，H Sync Pulse Width = 32
- V sync Offset = 3 行，V Sync Pulse Width = 6 行
- 像素时钟 72.3 MHz

wiki 给出的对应关系：`clock-frequency` = 72.3 MHz，`hactive` = Hor Active，`vactive` = Ver Active，`hfront-porch` / `hsync-len` / `hback-porch` = Hor Sync Offset / H Sync Pulse Width / Hor Blanking，`vfront-porch` / `vsync-len` / `vback-porch` = V sync Offset / V Sync Pulse Width / Ver Blanking。用设备树引用的方式修改屏参：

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
wiki 的对应关系前后不一致：它把 Ver Blanking（22）对应到 `vback-porch`，但实际填的是 `vback-porch = <32>`；并且按 EDID 的定义，消隐区间本身包含同步偏移和同步脉冲宽度。上面是 wiki 为这款屏公布的数值。
:::

### 补丁 {#patch}

现成补丁在[下载中心](../../../../downloads.md)：`第09章.【立创·泰山派】项目案例` -> `【智能小手机】项目资料` -> `5.屏幕选型与调试` -> `EDP屏资料` -> `代码补丁` -> `edp.patch`。抽补丁、打补丁的方法见 [Linux 常用命令](../linux-commands.md)。

### 验证 {#verify}

按 [SDK 编译](../sdk-build.md)单独编译内核并单独烧录内核镜像，屏幕即可点亮。

## 屏参错误导致的常见问题 {#symptoms-of-wrong-timings}

时钟频率太低会导致闪屏：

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

时钟频率太高会导致花屏。注意：屏幕花屏时间久了，即使改回正确参数也会留有残影，要过一段时间才会消失。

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

分辨率错误：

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

HFP、HBP、VFP、VBP 参数错误同样会导致画面异常。其他参数错误大多数情况是有背光但黑屏。
