---
title: Buildroot 板载外设
sidebar_label: 板载外设
description: 在 LCKFB Buildroot 镜像上使用 TaishanPi 1M 的 LED、按键、USB HOST、Wi-Fi、蓝牙、显示屏、音频、摄像头、TF 卡、4G 模块和 RTC。
---

# Buildroot 板载外设 {#buildroot-on-board-peripherals}

适用于：LCKFB 官方 Buildroot 镜像。未在 Armbian 上公开测试。来源：LCKFB wiki [Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)。

以下命令在 JLCLab TaishanPi 1M 的串口终端或 `adb shell` 中运行（见 [Buildroot 镜像](./index.md#debug-connections)）。各部分原理图见[硬件信息](../../hardware/index.md)和[开源硬件工程](../../hardware/open-source-hardware.md)。

## RGB 灯 {#rgb-led}

板子右下方有一颗 [RGB 三色灯](https://item.szlcsc.com/347869.html)，上电一会儿后开始闪烁，表示系统已正常运行。

三种颜色各是一个 LED 节点：`rgb-led-b`（蓝）、`rgb-led-g`（绿）、`rgb-led-r`（红）。

```
root@RK356X:/# ls /sys/class/leds/
mmc0::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
root@RK356X:/# ls /sys/class/leds/rgb-led-b
brightness  delay_on  max_brightness  subsystem  uevent
delay_off   device    power           trigger
```

- `brightness`：亮度，取值 0 到 `max_brightness`。
- `max_brightness`：最大亮度值。
- `trigger`：触发方式。常用值：`none`（灭）、`default-on`（常亮）、`heartbeat`（心跳闪烁）、`timer`（定时闪烁）。
- `device`、`power`、`subsystem`、`uevent`：标准的 sysfs 设备属性。

查看支持的触发方式，方括号内是当前值：

```
root@RK356X:/#  cat /sys/class/leds/rgb-led-b/trigger
none rfkill-any rfkill-none kbd-scrolllock kbd-numlock kbd-capslock kbd-kanalock kbd-shiftlock kbd-altgrlock kbd-ctrllock kbd-altloc
k kbd-shiftllock kbd-shiftrlock kbd-ctrlllock kbd-ctrlrlock mmc2 mmc0 [timer] rfkill0 mmc1 rfkill1 rfkill2
```

`rfkill-any`、`rfkill-none` 跟随 RFKill 状态（Wi-Fi 或蓝牙开关），`mmc0` 到 `mmc2` 跟随对应 MMC 设备的读写，`rfkill0` 到 `rfkill2` 跟随单个 RFKill 设备。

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

板上有三个按键：

- **PWR**：电源键。
- **RST**：复位键。按下后硬件复位、重启板子。按住 REC 不放再按 RST，可进入 Loader 烧写模式。
- **REC**：升级键（RECOVER）。接到 SARADC_VIN0 检测口（10 位分辨率），用于进入 Loader 烧写模式。

## USB HOST {#usb-host}

板上有一个 USB 2.0 HOST 口，可接 USB HUB、鼠标、键盘、U 盘等设备。

用 USB 鼠标测试。系统识别到一个新的输入设备；wiki 中的例子是 PixArt 的 "USB Optical Mouse"（idVendor `093a`，idProduct `2510`），节点为 `/dev/input/event2`。节点号随系统和硬件变化，可在插入前后各运行一次 `ls /dev/input/` 对比：

```
root@RK356X:/# ls /dev/input/
by-path  event0  event1  event3
root@RK356X:/# ls /dev/input/
by-id  by-path  event0  event1  event2  event3
```

移动鼠标时读取原始事件。数据是二进制，所以显示为乱码：

```
root@RK356X:/# cat /dev/input/event2
```

## Wi-Fi 和蓝牙 {#wi-fi-and-bluetooth}

板载 Wi-Fi 蓝牙二合一模块，默认是 [AP6212](https://item.szlcsc.com/2941698.html)：

- 802.11b/g/n，单频段。
- 蓝牙 4.1，支持 BLE。
- 蓝牙和 WLAN 可同时工作，共用一根天线。
- WLAN 主机接口：SDIO 2.0，最高 50 MHz。
- 蓝牙主机接口：UART，最高 4 Mbps。

板上 SDMMC1 接模块的 Wi-Fi，UART1 接蓝牙，I2S2 接蓝牙音频（例如蓝牙耳机）。

使用 Wi-Fi 前先装好天线，否则搜不到任何网络。天线座先对准再按下，动作轻一点。

### 启动 Wi-Fi {#start-wi-fi}

查看是否有 `wlan0` 节点；没有的话检查驱动。

<details>
<summary><code>ifconfig</code> 输出</summary>

```
root@RK356X:/# ifconfig
eth0      Link encap:Ethernet  HWaddr 26:72:9E:FE:24:65
          UP BROADCAST MULTICAST  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 (0.0 B)  TX bytes:0 (0.0 B)
          Interrupt:37
lo        Link encap:Local Loopback
          inet addr:127.0.0.1  Mask:255.0.0.0
          inet6 addr: ::1/128 Scope:Host
          UP LOOPBACK RUNNING  MTU:65536  Metric:1
          RX packets:1072 errors:0 dropped:0 overruns:0 frame:0
          TX packets:1072 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:64768 (63.2 KiB)  TX bytes:64768 (63.2 KiB)
wlan0     Link encap:Ethernet  HWaddr 70:F7:54:CB:3E:31
          inet addr:169.254.248.50  Bcast:169.254.255.255  Mask:255.255.0.0
          inet6 addr: fe80::299e:7ced:b6d0:505f/64 Scope:Link
          UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:88 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 (0.0 B)  TX bytes:26392 (25.7 KiB)
```

</details>

查看 `wpa_supplicant` 是否在运行：

```
root@RK356X:/# ps -ef
```

没有的话，先写配置文件。`ssid` 填 Wi-Fi 名称，`psk` 填密码；不加密的网络改为 `key_mgmt=NONE`：

```
root@RK356X:/#  vi /data/cfg/wpa_supplicant.conf
ctrl_interface=/var/run/wpa_supplicant
ap_scan=1
update_config=1
network={
        ssid="wucaicheng"
        psk="1234567890"
        key_mgmt=WPA-PSK
}
```

启动 `wpa_supplicant`，之后 `wpa_cli` 会和它通信：

```
root@RK356X:/# wpa_supplicant -B -i wlan0 -c /data/cfg/wpa_supplicant.conf
Successfully initialized wpa_supplicant
```

再次查看：

```
root@RK356X:/# ps -ef
root      2006     1  0 13:59 ?        00:00:00 wpa_supplicant -B -i wlan0 -c /d
```

### 扫描 {#scan}

需要 `wpa_supplicant` 在运行。

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant scan
OK
```

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant scan_results
bssid / frequency / signal level / flags / ssid
94:14:57:0b:f0:9a       2437    -79     [WPA-EAP-CCMP][WPA2-EAP-CCMP][ESS]     Jlc-STAFF
94:14:57:13:f0:9a       2437    -78     [WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]     Jlc_Devices
94:14:57:03:f0:9a       2437    -77     [WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]     jlc_office
94:14:57:23:f0:9a       2437    -80     [ESS]   Jlc-Visitor
94:14:57:2b:f0:9a       2437    -76     [ESS]   Jlc-Mobile device
42:bf:1d:03:71:48       2412    -45     [WPA2-PSK-CCMP][ESS]    wucaicheng
root@RK356X:/#
```

- bssid：接入点的 BSSID。
- frequency：频率，MHz。
- signal level：信号强度，dBm。-20 到 -65 正常，-65 到 -70 偏弱，-70 到 -90 差。信号差时检查距离、天线和模组的射频指标。
- flags：安全和特性标志。
- ssid：网络名称。

### 连接 {#connect}

**方法一**：按上文修改 `/data/cfg/wpa_supplicant.conf`，然后让 `wpa_supplicant` 重新读取配置并发起连接：

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconfigure
OK
```

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconnect
OK
```

测试：

```
root@RK356X:/# ping lckfb.com
PING hzphdjjz7hjf3bsdzaa4uwdihfykpgam.yundunwaf4.com (47.113.24.127) 56(84) bytes of data.
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=1 ttl=38 time=32.2 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=2 ttl=38 time=71.5 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=3 ttl=38 time=65.3 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=4 ttl=38 time=68.1 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=5 ttl=38 time=60.8 ms
^C
--- hzphdjjz7hjf3bsdzaa4uwdihfykpgam.yundunwaf4.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4006ms
rtt min/avg/max/mdev = 32.222/59.591/71.536/14.131 ms
```

**方法二**：较新的 SDK 带有 `wifi_start.sh` 脚本，后面直接跟 Wi-Fi 名称和密码：

```
root@RK356X:/# wifi_start.sh wucaicheng 1234567890
connect to WiFi ssid: wucaicheng, Passwd: 1234567890
Successfully initialized wpa_supplicant
```

### 启动蓝牙 {#start-bluetooth}

```
root@RK356X:/# ./usr/bin/bt_pcba_test
killall: brcm_patchram_plus1: no process killed
###AMPAK FW Auto detection patch version = [v1.1 20161117]###
Can't get device info: No such device
root@RK356X:/# cp: cannot stat '/data/cfg/device_info.txt': No such file or directory
FW folder path = /system/etc/firmware
proc_resetchip id = BCM43430A1
FW path = /system/etc/firmware/BCM43430A1.hcd
send hci_download_minidriverproc_resetDone setting line discpline
```

`hciconfig -h` 列出常用命令（`up`、`down` 等）。

<details>
<summary><code>hciconfig -h</code> 输出</summary>

```
root@RK356X:/# hciconfig -h
hciconfig - HCI device configuration utility
Usage:
        hciconfig
        hciconfig [-a] hciX [command ...]
Commands:
        up                      Open and initialize HCI device
        down                    Close HCI device
        reset                   Reset HCI device
        rstat                   Reset statistic counters
        auth                    Enable Authentication
        noauth                  Disable Authentication
        encrypt                 Enable Encryption
        noencrypt               Disable Encryption
        piscan                  Enable Page and Inquiry scan
        noscan                  Disable scan
        iscan                   Enable Inquiry scan
        pscan                   Enable Page scan
        ptype      [type]       Get/Set default packet type
        lm         [mode]       Get/Set default link mode
        lp         [policy]     Get/Set default link policy
        name       [name]       Get/Set local name
        class      [class]      Get/Set class of device
        voice      [voice]      Get/Set voice setting
        iac        [iac]        Get/Set inquiry access code
        inqtpl     [level]      Get/Set inquiry transmit power level
        inqmode    [mode]       Get/Set inquiry mode
        inqdata    [data]       Get/Set inquiry data
        inqtype    [type]       Get/Set inquiry scan type
        inqparms   [win:int]    Get/Set inquiry scan window and interval
        pageparms  [win:int]    Get/Set page scan window and interval
        pageto     [to]         Get/Set page timeout
        afhmode    [mode]       Get/Set AFH mode
        sspmode    [mode]       Get/Set Simple Pairing Mode
        aclmtu     <mtu:pkt>    Set ACL MTU and number of packets
        scomtu     <mtu:pkt>    Set SCO MTU and number of packets
        delkey     <bdaddr>     Delete link key from the device
        oobdata                 Get local OOB data
        commands                Display supported commands
        features                Display device features
        version                 Display version information
        revision                Display revision information
        block      <bdaddr>     Add a device to the blacklist
        unblock    <bdaddr>     Remove a device from the blacklist
        lerandaddr <bdaddr>     Set LE Random Address
        leadv      [type]       Enable LE advertising
                        0 - Connectable undirected advertising (default)
                        3 - Non connectable undirected advertising
        noleadv                 Disable LE advertising
        lestates                Display the supported LE states
```

</details>

打开蓝牙设备、查看所有蓝牙设备信息、扫描：

```
root@RK356X:/# hciconfig hci0 up
```

```
root@RK356X:/# hciconfig -a
```

正常时 `hciconfig -a` 显示 `hci0` 状态为 `UP RUNNING`，带 BD 地址，厂商为 Broadcom Corporation。

```
root@RK356X:/# hcitool scan
```

扫描结果列出附近设备的地址和名称。

## HDMI {#hdmi}

板载 Micro HDMI 接口。显示器用标准 HDMI 线时，加一个 Micro HDMI 转 HDMI 转接头，或换 Micro HDMI 线。

HDMI 输出需要 HDMI 固件：`第06章.【立创·泰山派】系统镜像\【镜像】Buildroot\hdmi_20230915_update.img`。固件和连接都正常时，上电后即可通过 HDMI 显示。

查看 HDMI 状态。`Connector: HDMI-A-1` 表示 HDMI 正常；没有 HDMI 说明接入失败，检查驱动、连线和固件。

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Smart0-win0: ACTIVE
        win_id: 0
        format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x00000000007f1000 pitch: 7680 offset: 0
```

## eDP {#edp}

eDP 接口在板子顶部：30 针、0.5 mm 间距、下接 FPC 座。这种 30 针定义在行业里比较通用，调好屏参后可以接其他同定义的 eDP 屏。引脚定义见[开源硬件工程](../../hardware/open-source-hardware.md)。

:::warning
26 到 29 脚是背光电源，接到 VCC12V_DCIN，所以点 eDP 屏需要外接电源。LCKFB 的 eDP 屏背光支持 7 V 到 21 V，板上转 5 V 电路支持 5 V 到 18 V，所以 LCKFB 用 12 V。使用其他屏幕时按屏幕厂商的供电要求调整，否则可能烧屏。
:::

接 LCKFB 的屏幕（其他屏幕自行确认线序）：翻开 FPC 盖，排线金手指朝下（下接座），插到底，再扣下 FPC 盖。

![eDP 排线插入 TaishanPi 1M 的 eDP 座](/img/taishanpi-1m/other-systems/buildroot-2.webp)

### 11.6 寸 1366x768 屏 {#116-inch-1366x768-panel}

此屏幕是 LCKFB 买来调通的，LCKFB 不提供售后。

1. 烧录 11.6 寸屏幕固件：`第06章.【立创·泰山派】系统镜像` -> `【镜像】Buildroot` -> `edp1366X768_20230912_update.img`。
2. 接上屏幕，用 12 V 外接电源供电，屏幕即可点亮。
3. 查看 eDP 状态：

   ```
   root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
   Video Port0: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1366x768p61
           clk[72300] real_clk[72300] type[48] flag[a]
           H: 1366 1516 1521 1526
           V: 768 771 772 781
       Smart0-win0: ACTIVE
           win_id: 0
           format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[1366 x 768]
           dst: pos[0, 0] rect[1366 x 768]
           buf[0]: addr: 0x0000000000811000 pitch: 5504 offset:
   ```

4. 设置背光，取值 0 到 255：

   ```
   root@RK356X:/# echo "16" > /sys/class/backlight/backlight/brightness
   ```

## MIPI DSI {#mipi-dsi}

MIPI DSI 接口在板子背面：31 针、0.3 mm 间距、下接 FPC 座。这种 31 针定义在行业里比较通用。引脚定义见[开源硬件工程](../../hardware/open-source-hardware.md)。

接 LCKFB 的屏幕：翻开 FPC 盖，排线金手指朝下，插到底，再扣下 FPC 盖。

![MIPI DSI 排线插入 TaishanPi 1M 的 DSI 座](/img/taishanpi-1m/other-systems/buildroot-3.webp)

### 10.1 寸 800x1280 屏 {#101-inch-800x1280-panel}

屏幕：[立创 10.1 寸 31Pin MIPI 显示触摸屏全贴合总成](https://item.szlcsc.com/43215251.html)。

查看 DSI 状态：

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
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

设置背光（0 到 255）：

```
root@RK356X:/ # echo "16" > /sys/class/backlight/backlight/brightness
```

## 音频 {#audio}

正面的 GH1.25 4P 座和背面的 2.54 mm 焊盘引出了咪头和喇叭接口。

- 音频由 RK809 实现，它集成了扬声器功放、耳机输出和 I2S。扬声器功放是立体声 Class-D，5 V 供电下可向 8 Ω BTL 负载输出 1.3 W，带过流保护。功率小，只够基本发声；要好音质请用扩展板配更好的功放。
- GH1.25 4P 座：1 脚 MIC1P（咪头正极），2 脚咪头 GND，3、4 脚接喇叭。

### 音频扩展模块 {#audio-expansion-module}

测试前注意：

- 先烧录 LCKFB 的 Buildroot、Ubuntu 或 Debian 固件（网盘：`第06章.【立创·泰山派】系统镜像`）。
- 使用 HDMI 固件时，插着 HDMI 可能导致 GH1.25 外置音频无声：原有方案在插入 HDMI 后音频走 HDMI，不走外置功放。wiki 作者已改为同时输出到 HDMI 和外置功放；仍有问题时拔掉 HDMI 再测。
- 接了 LCKFB 多媒体扩展板时，确保耳机没有插入（看桌面右上角的耳机图标）。插入耳机后音频不走外置输出。

录音，Ctrl+C 停止：

```
root@RK356X:/# arecord -c 1 -r 44100 -f S16_LE /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
^CAborted by signal Interrupt...
```

- `-c 1`：单声道。
- `-r 44100`：采样率 44100 Hz（CD 音质）。
- `-f S16_LE`：16 位有符号小端采样。
- `/tmp/record.wav`：输出文件。

用喇叭播放刚才的录音，Ctrl+C 停止或等待播放结束：

```
root@RK356X:/# aplay /tmp/record.wav
```

## 摄像头 {#camera}

板子背面有一个 MIPI CSI 摄像头接口。供电电路已集成在板上，30 针定义参考了大多数厂商的定义，线序相同的摄像头可以直接适配，不必绑定扩展板。其他摄像头需注意排线线序并适配驱动。

![OV5695 摄像头模组接到 TaishanPi 1M 的 CSI 座](/img/taishanpi-1m/other-systems/buildroot-4.webp)

### OV5695 {#ov5695}

此模组是 LCKFB 买来调通的，LCKFB 不提供售后。

- 型号：OV5695，500 万像素。
- 接口：MIPI，30P 0.5 mm 间距 FPC。

采集视频并显示到屏幕上。请使用单屏固件（单 MIPI 或单 eDP），不要用双屏固件：

```
root@RK356X:/# gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! kmssink
Setting pipeline to PAUSED ...
Using mplane plugin for capture
Pipeline is live and does not need PREROLL ...
Pipeline is PREROLLED ...
Setting pipeline to PLAYING ...
New clock: GstSystemClock
Redistribute latency...
0:01:34.3 / 99:99:99.
```

- `v4l2src` 从 `/dev/video0` 读取视频。
- `video/x-raw` 指定原始格式：`NV12`（一种 YUV 格式），1920x1080，`framerate=30/1`（30 帧每秒）。
- `kmssink` 把视频显示到 DRM 设备上。

## TF 卡 {#microsd-card}

板子背面有一个 MicroSD（TF）卡座，可以存文件或做系统启动卡；这里讲存文件。镜像默认烧到 eMMC；用 TF 卡启动见[安装系统](../../getting-started/install-system.md)。

金属触点朝下（朝 PCB）对准卡槽插入，轻按到听见咔嗒一声锁定。插入和拔出时内核都会打印日志。

查看设备名：

```
root@RK356X:/# dmesg | grep mmc
[ 6057.688498] mmc_host mmc1: Bus speed (slot 0) = 375000Hz (slot req 400000Hz, actual 375000HZ div = 0)
[ 6057.924089] mmc_host mmc1: Bus speed (slot 0) = 50000000Hz (slot req 50000000Hz, actual 50000000HZ div = 0)
[ 6057.924289] mmc1: new high speed SDHC card at address 59b4
[ 6057.928290] mmcblk1: mmc1:59b4 SMI   948 MiB
[ 6057.931342]  mmcblk1: p1
```

TF 卡为 `/dev/mmcblk1`。挂载：

```
root@RK356X:/# mkdir /media/sdcard
```

```
root@RK356X:/# mount /dev/mmcblk1p1 /media/sdcard
```

有多个分区时使用 `/dev/mmcblk1p2`、`/dev/mmcblk1p3` 等。之后即可通过 `/media/sdcard` 访问：

```
root@RK356X:/media/sdcard# mkdir www.lckfb.com
root@RK356X:/media/sdcard# ls
www.lckfb.com
root@RK356X:/media/sdcard#
```

写测试：

```
root@RK356X:/media/sdcard# dd if=/dev/zero of=/media/sdcard/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.481621 s, 218 MB/s
root@RK356X:/media/sdcard# ls
testtf.txt  www.lckfb.com
```

清缓存后做读测试：

```
root@RK356X:/media/sdcard# echo 3 > /proc/sys/vm/drop_caches
```

```
root@RK356X:/# dd if=/media/sdcard/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.142593 s, 735 MB/s
```

卸载：

```
root@RK356X:/# umount /media/sdcard
```

## 4G 模块 {#4g-module}

大多数 4G 模块是 mini PCIe 接口，但走的是 USB，所以用一块 mini PCIe 转 USB 转接板插到板子的 USB 口即可上网。按模块需要接好天线；带 GPS 的模块要接两根，且天线要接到对应的座子上。

板上只有一个 USB 口，要同时接 4G 转接板和鼠标等设备，需加 USB HUB 或使用 LCKFB 多媒体扩展板。wiki 列出的测试模块是移远 EC20，没有给出 Buildroot 下的测试步骤。

## RTC {#rtc}

RK809 内部集成的 RTC 通过板子背面的 2.54 mm 焊盘引出，板上没有纽扣电池座。使用 RTC 需焊一颗电量充足的纽扣电池（万用表测约 3 V）：黑线（负极）焊到 GND，红线（正极）焊到 RTC。LCKFB 使用的电池：[立创商城](https://item.szlcsc.com/5782992.html)。

Buildroot 有系统时钟和硬件时钟两种。设置系统时钟：

```
root@RK356X:/# date -s "2023-09-022 22:22:33"
Fri Sep 22 22:22:33 UTC 2023
```

查看系统时钟：

```
root@RK356X:/# date
Fri Sep 22 22:23:06 UTC 2023
```

查看 RK809 RTC 硬件时间，可以看到与系统时钟不同：

```
root@RK356X:/#  hwclock -f /dev/rtc0
Fri Aug  4 12:43:03 2017  0.000000 seconds
```

把系统时间写入 RTC，再读回：

```
root@RK356X:/# hwclock -f /dev/rtc0 -w
```

```
root@RK356X:/# hwclock -f /dev/rtc0
Fri Sep 22 22:24:51 2023  0.000000 seconds
```
