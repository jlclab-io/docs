---
title: Android 板载外设
sidebar_label: 板载外设
description: 在 LCKFB Android 镜像上使用 TaishanPi 1M 的 LED、按键、USB HOST、Wi-Fi、蓝牙、显示屏、屏参、音频、摄像头、TF 卡、4G 模块和 RTC。
---

# Android 板载外设 {#android-on-board-peripherals}

适用于：LCKFB 官方 Android 镜像。来源：LCKFB wiki [Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)。

以下命令在 JLCLab TaishanPi 1M 的 `adb shell` 或串口终端中运行（见 [Android 镜像](./index.md#debug-connections)）。各部分原理图见[硬件信息](../../hardware/index.md)和[开源硬件工程](../../hardware/open-source-hardware.md)。硬件细节（接口、供电、引脚）与 [Buildroot 板载外设](../buildroot/peripherals.md)相同；本页只重复必要的内容，并补充 Android 下的步骤。

## RGB 灯 {#rgb-led}

板子右下方有一颗 [RGB 三色灯](https://item.szlcsc.com/347869.html)，上电一会儿后开始闪烁，表示系统已正常运行。三种颜色分别是 `rgb-led-b`（蓝）、`rgb-led-g`（绿）、`rgb-led-r`（红）。

```
rk3566_tspi:/ # ls /sys/class/leds/
mmc2::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
  rk3566_tspi:/ # ls /sys/class/leds/rgb-led-b
  brightness  device  invert  max_brightness  power  subsystem  trigger  uevent
```

- `brightness`：亮度，取值 0 到 `max_brightness`。
- `invert`：极性。0 为正常，1 为反转。
- `trigger`：触发方式。常用值：`none`、`default-on`、`heartbeat`、`timer`。

支持的触发方式，方括号内是当前值：

```
130|rk3566_tspi:/ # cat /sys/class/leds/rgb-led-b/trigger
[none] rfkill-any rfkill-none test_ac-online test_battery-charging-or-full test_battery-charging test_battery-full test_bat
tery-charging-blink-full-solid test_usb-online mmc0 mmc1 mmc2 timer heartbeat backlight default-on rfkill0 rfkill1 rfkill2
```

- `rfkill-any`、`rfkill-none`、`rfkill0` 到 `rfkill2`：跟随 RFKill 状态（Wi-Fi 或蓝牙开关）。
- `test_ac-online`、`test_battery-charging-or-full`、`test_battery-charging`、`test_battery-full`、`test_battery-charging-blink-full-solid`、`test_usb-online`：跟随（测试用的）电源状态。
- `mmc0`、`mmc1`、`mmc2`：跟随对应 MMC 设备的读写。
- `backlight`：跟随显示屏背光。

关闭所有灯：

```
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-r/trigger
```

所有灯常亮：

```
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-r/trigger
```

心跳：

```
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-r/trigger
```

定时闪烁：

```
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-r/trigger
```

## 按键 {#buttons}

- **PWR**：电源键。
- **RST**：复位键。按住 REC 不放再按 RST，可进入 Loader 烧写模式。
- **REC**：升级键（RECOVER）。接到 SARADC_VIN0 检测口（10 位分辨率），用于进入 Loader 烧写模式。

## USB HOST {#usb-host}

板上有一个 USB 2.0 HOST 口，可接 USB HUB、鼠标、键盘、U 盘等设备。wiki 展示了 Android 下 USB 鼠标、U 盘和 USB 摄像头的使用（仅截图）。

## Wi-Fi 和蓝牙 {#wi-fi-and-bluetooth}

板载 [AP6212](https://item.szlcsc.com/2941698.html) Wi-Fi 蓝牙模块（802.11b/g/n 单频段，蓝牙 4.1 支持 BLE；WLAN 经 SDIO 2.0 接 SDMMC1，蓝牙接 UART1，蓝牙音频接 I2S2）。

- **Wi-Fi**：先装好天线。接了扩展板时，断开 4G 模块和网线，保证测试数据准确。在 Android 设置中像手机一样连接网络，再用浏览器或测试软件测试。wiki 还演示了 Wi-Fi 热点。
- **蓝牙**：先装好天线。接了扩展板并测试蓝牙音频时，确保耳机没有插入。配对和使用与普通 Android 手机相同；wiki 以连接蓝牙音箱为例。

## HDMI {#hdmi}

板载 Micro HDMI 接口；使用 Micro HDMI 转 HDMI 转接头或 Micro HDMI 线。

- 出厂固件支持 HDMI 输出。如果烧过其他固件，测试前先烧录支持 HDMI 输出的固件。
- HDMI 接好后，上电即可看到 logo 并进入 Android。
- HDMI 自动获取显示器分辨率，最高 4K 60 Hz，支持热插拔。固定分辨率输出属于 LCKFB SDK 的驱动内容。
- HDMI 信号包含音频，显示器带喇叭即可听到声音。
- 在 Android 显示设置中可以设置 HDMI 分辨率和屏幕缩放，用于画面没有铺满或超出屏幕的情况。

查看 HDMI 状态。`Connector: HDMI-A-1` 表示 HDMI 正常；没有的话检查驱动、连线和固件。

<details>
<summary><code>cat /d/dri/0/summary</code> 输出</summary>

```
rk3566_tspi:/ # cat /d/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Esmart0-win0: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 48]
        dst: pos[0, 0] rect[1920 x 48]
        buf[0]: addr: 0x000000000168a000 pitch: 7680 offset: 0
    Esmart0-win1: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 96]
        dst: pos[0, 984] rect[1920 x 96]
        buf[0]: addr: 0x000000000539e000 pitch: 7680 offset: 0
    Cluster0-win0: ACTIVE
        win_id: 4
        format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x0000000004a78000 pitch: 7680 offset: 0
```

</details>

## eDP {#edp}

eDP 接口在板子顶部（30 针、0.5 mm 间距、下接 FPC 座）。排线金手指朝下插入，再扣下 FPC 盖。

![eDP 排线插入 TaishanPi 1M 的 eDP 座](/img/taishanpi-1m/other-systems/buildroot-2.webp)

:::warning
26 到 29 脚是背光电源，接到 VCC12V_DCIN，所以点 eDP 屏需要 12 V 外接电源。使用其他屏幕时按屏幕厂商的供电要求调整，否则可能烧屏。见 [Buildroot 板载外设：eDP](../buildroot/peripherals.md#edp)。
:::

### 15.6 寸 1920x1080 屏 {#156-inch-1920x1080-panel}

此屏幕是 LCKFB 买来调通的，LCKFB 不提供售后。

1. 烧录 15.6 寸屏幕固件：`第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `hdmi_edp1920X1080_20230912_update.img`。
2. 接上屏幕，用 12 V 外接电源供电，屏幕即可点亮。
3. 查看 eDP 状态：

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1920x1080p66
           clk[150000] real_clk[150000] type[48] flag[a]
           H: 1920 2070 2075 2080
           V: 1080 1083 1084 1093
       Cluster0-win0: ACTIVE
           win_id: 4
           format: XB24 little-endian (0x34324258)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[58, 313] rect[1164 x 654]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x0000000001001000 pitch: 5120 offset: 0
       Cluster0-win1: ACTIVE
           win_id: 5
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 1
           src: pos[0, 0] rect[1920 x 1080]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x00000000007e9000 pitch: 7680 offset: 0
   ```

4. 设置背光（0 到 255），也可以像手机一样在 Android 中调节亮度：

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

## MIPI DSI {#mipi-dsi}

MIPI DSI 接口在板子背面（31 针、0.3 mm 间距、下接 FPC 座）。排线金手指朝下插入，再扣下 FPC 盖。

![MIPI DSI 排线插入 TaishanPi 1M 的 DSI 座](/img/taishanpi-1m/other-systems/buildroot-3.webp)

### 10.1 寸 800x1280 屏 {#101-inch-800x1280-panel}

屏幕：[立创 10.1 寸 31Pin MIPI 显示触摸屏全贴合总成](https://item.szlcsc.com/43215251.html)。

1. 烧录屏幕固件：`第06章.【立创·泰山派】系统镜像\【镜像】Android\立创10.1寸31PIN MIPI屏幕总成镜像\LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img`。（wiki 同一句里称之为“8寸屏幕固件”，文件名是 10.1 寸。）
2. 接上屏幕后供电。供电不足时可能进不了系统，屏幕反复亮起。
3. 查看 DSI 状态：

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: DSI-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[0] color_space[0]
       Display mode: 800x1280p59
           clk[66000] real_clk[66000] type[48] flag[a]
           H: 800 818 830 848
           V: 1280 1304 1308 1320
       Cluster0-win0: ACTIVE
           win_id: 4
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[800 x 1280]
           dst: pos[0, 0] rect[800 x 1280]
           buf[0]: addr: 0x00000000003e8000 pitch: 3200 offset: 0
   ```

4. 设置背光（0 到 255）：

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

## 通过 U 盘或 TF 卡更新屏参 {#update-panel-parameters}

板子支持 HDMI、eDP、MIPI 三种显示接口。eDP 和 MIPI 屏需要配置屏参，否则点不亮，或出现花屏、分裂、闪屏、波纹等问题。通常每适配一块屏，都要全编译 Android SDK、在内核里调屏参、再烧录，非常麻烦。下面这个 LCKFB 固件可以从 U 盘或 TF 卡读取屏参文件，插入后自动重启并使用新屏参。

### 使用方法 {#use-it}

1. 烧录固件：`第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `udisk_screen_20231030.img`（[资料下载](../../downloads.md)）。
2. 把屏参文件放到 U 盘或 TF 卡里，文件名必须是 `rk3568_11_0_1_parameters.txt`。
3. 板子正常进入 Android 后插入 U 盘。如果识别到屏参文件有更新，几秒后会自动重启并启用新屏参。
4. 清除屏参：按住 REC 不放，再按 RST 复位。系统灯先红灯慢闪，接着绿灯快闪表示正在擦除，擦完后蓝灯常亮进入升级模式，此时按 RST 即恢复正常运行。

参考文件：网盘 `第04章.【立创·泰山派】参考资料` -> `ScreenParameter文件夹`，下载后解压。

### 屏参文件 {#parameter-file}

```
# wucaicheng update screen parameters versions 0.1
#【0:DSI】 1:eDP ;2:HDMI; 3:HDMI+EDP; 4:HDMI+DSI
panel-type = 0;
# panel info
unprepare-delay-ms = 20;
enable-delay-ms = 100;
disable-delay-ms = 60;
prepare-delay-ms = 20;
reset-delay-ms = 30;
init-delay-ms = 10;
width-mm = 217;
height-mm = 135;
# panel timing
clock-frequency = 71000000;
hactive = 800;
hfront-porch = 52;
hsync-len = 8;
hback-porch = 48;
vactive = 1280;
vfront-porch = 415;
vsync-len = 6;
vback-porch = 16;
hsync-active = 0;
vsync-active = 0;
de-active = 0;
pixelclk-active = 0;
# for dsi panel
dsi,flags = 2563;
dsi,format = 0;
dsi,lanes = 4;
# panel-type = 2 is valid 0:Single; 1:dual-link-odd-even-pixels; 2:ual-link-even-odd-pixels; 3:ual-link-even-odd-pixels; 4:ual-link-even-odd-pixels;
rockchip,link-type = 0;
# panel-type = 0 is valid with a value greater than zero
rockchip,lane-rate = 500;
# panel-type = 4 is valid with a value greater than zero
rockchip,division-mode = 0;
# panel-type = 4 is valid with a value greater than zero
rockchip,exchange-channel = 0;
panel-init-sequence =
      05 78 01 11
      05 14 01 29;
```

**显示类型**（`panel-type`）：

| 值 | 显示 |
|---|---|
| 0 | MIPI |
| 1 | eDP |
| 2 | HDMI |
| 3 | HDMI 与 eDP 同显 |
| 4 | HDMI 与 MIPI 同显。两者共用一个显示源，HDMI 横屏、MIPI 竖屏会导致画面拉伸，所以两块屏比例需相同。 |

**延时和尺寸：**

| 参数 | 示例 | 含义 |
|---|---|---|
| `unprepare-delay-ms` | 20 | 断电延时，ms |
| `enable-delay-ms` | 100 | 启用显示延时，ms |
| `disable-delay-ms` | 60 | 关闭显示延时，ms |
| `prepare-delay-ms` | 20 | 准备就绪、开始接收视频数据的延时，ms |
| `reset-delay-ms` | 30 | 复位延时，ms |
| `init-delay-ms` | 10 | 复位到发送初始化序列的延时，ms |
| `width-mm` | 217 | 物理宽度，mm |
| `height-mm` | 135 | 物理高度，mm |

**时序：**

| 参数 | 示例 | 含义 |
|---|---|---|
| `clock-frequency` | 71000000 | 像素时钟，Hz |
| `hactive` | 800 | 水平分辨率 |
| `hfront-porch` | 52 | 水平前肩 |
| `hsync-len` | 8 | 水平同步脉宽 |
| `hback-porch` | 48 | 水平后肩 |
| `vactive` | 1280 | 垂直分辨率 |
| `vfront-porch` | 415 | 垂直前肩 |
| `vsync-len` | 6 | 垂直同步脉宽 |
| `vback-porch` | 16 | 垂直后肩 |
| `hsync-active` | 0 | 水平同步低电平有效 |
| `vsync-active` | 0 | 垂直同步低电平有效 |
| `de-active` | 0 | DE 低电平有效 |
| `pixelclk-active` | 0 | 像素时钟低电平有效 |

**屏幕接口：**

| 参数 | 示例 | 含义 |
|---|---|---|
| `dsi,flags` | 2563 | DSI 标志 |
| `dsi,format` | 0 | DSI VIDEO 模式像素格式 |
| `dsi,lanes` | 4 | DSI lane 数 |
| `rockchip,link-type` | 0 | Rockchip 连接类型 |
| `rockchip,lane-rate` | 500 | Rockchip 通道速率 |

**初始化序列：** `panel-init-sequence` 是 MIPI 屏的初始化序列，仅 MIPI 使用，其他屏可以不填。有些屏幕厂家已在内部完成初始化，但大多数仍需要发送初始化序列。

## 音频 {#audio}

正面的 GH1.25 4P 座和背面的 2.54 mm 焊盘引出了咪头和喇叭接口（1 脚 MIC1P，2 脚咪头 GND，3、4 脚喇叭）。RK809 提供立体声 Class-D 扬声器功放，5 V 供电下可向 8 Ω BTL 负载输出 1.3 W。

测试音频扩展模块前注意：

- 先烧录 LCKFB Android 固件，使用 eDP 或 MIPI 固件测试。
- 使用 HDMI 固件时，插着 HDMI 可能导致 GH1.25 外置音频无声，因为原有方案在插入 HDMI 后音频走 HDMI。wiki 作者已改为同时输出；仍有问题时拔掉 HDMI。
- 接了 LCKFB 多媒体扩展板时，确保耳机没有插入（看右上角的耳机图标）。

wiki 中 Android 的录音和放音小节尚未完成（标记为 TODO）。[Buildroot 板载外设](../buildroot/peripherals.md#audio-expansion-module)中的命令是 Buildroot 用的。

## 摄像头 {#camera}

板子背面有一个 MIPI CSI 摄像头接口（30 针）。wiki 测试的是 OV5695 模组（500 万像素，MIPI，30P 0.5 mm FPC），由 LCKFB 买来调通，LCKFB 不提供售后。

![OV5695 摄像头模组接到 TaishanPi 1M 的 CSI 座](/img/taishanpi-1m/other-systems/buildroot-4.webp)

- 拍照：打开相机 App 拍照，右上角的图库缩略图可打开照片。
- 录像：用鼠标向右滑动，拉出拍照与录像切换框，然后录像。

## TF 卡 {#microsd-card}

板子背面有一个 MicroSD（TF）卡座。金属触点朝下（朝 PCB）插入，按到听见咔嗒一声。Android 中会显示存储图标。再往里轻按，卡会弹出，图标消失。

用 ADB 测速。先在 `storage/` 下找到 TF 卡；不确定时在插卡前后各 `ls` 一次对比：

```
rk3566_tspi:/ # ls storage/
366E-1622  emulated  self
rk3566_tspi:/ # ls storage/366E-1622/
Alarms   Audiobooks  Documents  LOST.DIR  Music          Pictures  Ringtones
Android  DCIM        Download   Movies    Notifications  Podcasts
```

写测试（`366E-1622` 换成你的卡；这里为 10 MB/s）：

```
rk3566_tspi:/ # dd if=/dev/zero of=/storage/366E-1622/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 9.667978 s, 10 M/s
```

先清缓存，否则读测试显示的是缓存速度（800 多 MB/s）。读测试（这里为 18 MB/s）：

```
rk3566_tspi:/ # echo 3 > /proc/sys/vm/drop_caches
rk3566_tspi:/ # dd if=/storage/366E-1622/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 5.593068 s, 18 M/s
```

## 4G 模块 {#4g-module}

大多数 4G 模块是 mini PCIe 接口，但走的是 USB。把模块插到 mini PCIe 转 USB 转接板上，再把转接板插到 USB HUB（板上只有一个 USB 口）或 LCKFB 多媒体扩展板上。按模块需要接好天线；带 GPS 的模块要接两根。

### EC20 {#ec20}

LCKFB Android 镜像已调好移远 EC20 的驱动。

1. 接好模块后开机，在系统中找到信号图标。拔掉网线、关闭 Wi-Fi，确保测试走 4G。
2. 打开移动数据，测试上网。
3. 在 ADB 中用 `ifconfig` 查看，4G 网络对应 `ppp0`。打开飞行模式或关闭移动数据后它会消失。

<details>
<summary><code>ifconfig</code> 输出</summary>

```
rk3566_tspi:/ # ifconfig
dummy0    Link encap:Ethernet  HWaddr 16:65:6a:52:af:54
          inet6 addr: fe80::1465:6aff:fe52:af54/64 Scope: Link
          UP BROADCAST RUNNING NOARP  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:10 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 TX bytes:700
lo        Link encap:Local Loopback
          inet addr:127.0.0.1  Mask:255.0.0.0
          inet6 addr: ::1/128 Scope: Host
          UP LOOPBACK RUNNING  MTU:65536  Metric:1
          RX packets:2 errors:0 dropped:0 overruns:0 frame:0
          TX packets:2 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:100 TX bytes:100
ppp0      Link encap:Point-to-Point Protocol
          inet addr:10.133.172.244  P-t-P:10.64.64.64  Mask:255.255.255.255
          UP POINTOPOINT RUNNING NOARP MULTICAST  MTU:1500  Metric:1
          RX packets:980 errors:0 dropped:0 overruns:0 frame:0
          TX packets:1173 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:3
          RX bytes:650115 TX bytes:253027
```

</details>

4. ping 外网，前提是已打开移动数据、`ppp0` 存在：

<details>
<summary><code>ping www.baidu.com</code> 输出</summary>

```
rk3566_tspi:/ # ping www.baidu.com
PING www.a.shifen.com (120.232.145.144) 56(84) bytes of data.
64 bytes from 120.232.145.144: icmp_seq=1 ttl=53 time=20.1 ms
64 bytes from 120.232.145.144: icmp_seq=2 ttl=53 time=36.6 ms
64 bytes from 120.232.145.144: icmp_seq=3 ttl=53 time=43.3 ms
64 bytes from 120.232.145.144: icmp_seq=4 ttl=53 time=37.6 ms
64 bytes from 120.232.145.144: icmp_seq=5 ttl=53 time=25.6 ms
64 bytes from 120.232.145.144: icmp_seq=6 ttl=53 time=56.2 ms
64 bytes from 120.232.145.144: icmp_seq=7 ttl=53 time=41.8 ms
64 bytes from 120.232.145.144: icmp_seq=8 ttl=53 time=33.0 ms
64 bytes from 120.232.145.144: icmp_seq=9 ttl=53 time=24.2 ms
64 bytes from 120.232.145.144: icmp_seq=10 ttl=53 time=44.5 ms
64 bytes from 120.232.145.144: icmp_seq=11 ttl=53 time=30.9 ms
64 bytes from 120.232.145.144: icmp_seq=12 ttl=53 time=35.2 ms
64 bytes from 120.232.145.144: icmp_seq=13 ttl=53 time=35.1 ms
64 bytes from 120.232.145.144: icmp_seq=14 ttl=53 time=46.0 ms
64 bytes from 120.232.145.144: icmp_seq=15 ttl=53 time=34.4 ms
64 bytes from 120.232.145.144: icmp_seq=16 ttl=53 time=41.3 ms
^C64 bytes from 120.232.145.144: icmp_seq=17 ttl=53 time=44.2 ms
--- www.a.shifen.com ping statistics ---
17 packets transmitted, 17 received, 0% packet loss, time 28248ms
rtt min/avg/max/mdev = 20.196/37.114/56.250/8.700 ms
rk3566_tspi:/ #
```

</details>

## RTC {#rtc}

RK809 的 RTC 通过板子背面的 2.54 mm 焊盘引出，板上没有纽扣电池座。焊一颗有电的纽扣电池（约 3 V）：黑线（负极）接 GND，红线（正极）接 RTC。LCKFB 使用的电池：[立创商城](https://item.szlcsc.com/5782992.html)。

Android 有系统时钟和硬件时钟。联网时 Android 从网络同步时间；没有网络时，开机从 RTC 同步时间。自动同步网络时间和手动设置时间都在 Android 设置中。

```
rk3566_tspi:/ # date "2002-01-01 11:22:33"
Tue Jan  1 11:22:33 CST 2002
rk3566_tspi:/ # date
Tue Jan  1 11:23:39 CST 2002
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Aug 29 20:19:44 2023  0.000000 seconds
rk3566_tspi:/ # hwclock -f /dev/rtc0 -w
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Jan  1 11:24:16 2002  0.000000 seconds
```

依次为：设置 Android 系统时间，查看系统时间，查看 RK809 RTC 时间，把系统时间写入 RTC，再查看 RTC（已与系统时间一致）。
