---
title: Android 镜像
sidebar_label: Android
description: 在 TaishanPi 1M 上烧录 LCKFB Android 11 镜像、连接调试、查看系统状态，并通过 U 盘或 TF 卡更新屏参。
---

# Android 镜像 {#android-image}

**适用于：** LCKFB Android 镜像 · **来源：** [LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

LCKFB Android 镜像是标准的 Android 11。本页介绍它在 JLCLab TaishanPi 1M 上特有的内容：烧录、连接、系统状态，以及不重新编译 SDK 而更新屏参。

## 准备工作 {#what-you-need}

- 一台 Windows 10 电脑（wiki 基于它编写，LCKFB 未测试其他系统）。
- 电脑上装好 [ADB](../../app-development/adb.md) 和串口终端。
- 可选，40 针排针测试用：逻辑分析仪、万用表。

## 烧录镜像 {#flash-the-image}

Android 镜像在 LCKFB 网盘（[资料下载](../../downloads.md)）的 `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` 下。烧录方法见[安装系统](../../getting-started/install-system.md)。Android 不支持从 TF 卡启动，需使用 eMMC。供电方法见[供电](../../getting-started/interfaces/power.md)。

## 连接 {#connect}

- **串口终端**：见[调试串口](../../getting-started/interfaces/debug-uart.md)。
- **USB ADB**：LCKFB Android 镜像默认已打开 ADB 调试。USB-C 接电脑，确认板子已进入系统。ADB 连接后，下拉通知栏能看到 ADB 连接提示，电脑设备管理器中能找到 ADB 设备。在 Windows 命令行运行 `adb shell`。见 [ADB](../../app-development/adb.md)，投屏见 [Scrcpy](../../app-development/scrcpy.md)。

## 接口 {#interfaces}

各接口在本镜像上的用法见接口页面：[供电](../../getting-started/interfaces/power.md)、[按键](../../getting-started/interfaces/buttons.md)、[RGB 灯](../../getting-started/interfaces/led.md)、[USB](../../getting-started/interfaces/usb.md)、[Wi-Fi 和蓝牙](../../getting-started/interfaces/wifi-bluetooth.md)、[HDMI](../../getting-started/interfaces/hdmi.md)、[eDP](../../getting-started/interfaces/edp.md)、[MIPI DSI](../../getting-started/interfaces/mipi-dsi.md)、[音频](../../getting-started/interfaces/audio.md)、[摄像头](../../getting-started/interfaces/camera.md)、[TF 卡](../../getting-started/interfaces/microsd.md)、[4G 模块](../../getting-started/interfaces/4g.md)、[RTC](../../getting-started/interfaces/rtc.md) 和 [40 针排针](../../getting-started/interfaces/gpio.md)。

## 系统状态 {#system-status}

以下命令在 `adb shell` 或串口终端中运行。

### 内存和 DDR {#memory-and-ddr}

以 MB 为单位查看内存：

```
rk3566_tspi:/ # free -m
                total        used        free      shared     buffers
Mem:             1956        1709         247           6           3
-/+ buffers/cache:           1705         251
Swap:             978           0         978
```

更详细的信息。`MemTotal` 是总内存，`MemFree` 是空闲内存，`MemAvailable` 是包括缓存在内的可用内存：

<details>
<summary><code>cat /proc/meminfo</code></summary>

```
rk3566_r:/ # cat /proc/meminfo
MemTotal:        2004112 kB
MemFree:          326532 kB
MemAvailable:    1112884 kB
Buffers:            4516 kB
Cached:           884012 kB
SwapCached:            0 kB
Active:           593564 kB
Inactive:         622328 kB
Active(anon):     426744 kB
Inactive(anon):     3324 kB
Active(file):     166820 kB
Inactive(file):   619004 kB
Unevictable:       99624 kB
Mlocked:           99624 kB
SwapTotal:       1002052 kB
SwapFree:        1002052 kB
Dirty:                68 kB
Writeback:             0 kB
AnonPages:        427020 kB
Mapped:           497064 kB
Shmem:              3796 kB
KReclaimable:      96900 kB
Slab:             112960 kB
SReclaimable:      47268 kB
SUnreclaim:        65692 kB
KernelStack:       15888 kB
PageTables:        38256 kB
NFS_Unstable:          0 kB
Bounce:                0 kB
WritebackTmp:          0 kB
CommitLimit:     2004108 kB
Committed_AS:   38875636 kB
VmallocTotal:   263061440 kB
VmallocUsed:       29748 kB
VmallocChunk:          0 kB
Percpu:             2544 kB
CmaTotal:           8192 kB
CmaAllocated:       2984 kB
CmaReleased:        5208 kB
CmaFree:               0 kB
```

</details>

排查内存问题用：

```
rk3566_tspi:/ # dumpsys meminfo
```

DDR 频率：

```
rk3566_tspi:/ # cat /sys/class/devfreq/dmc/cur_freq
324000000
```

### eMMC {#emmc}

Android 设置中可以看到存储占用。命令行查看：

```
rk3566_tspi:/# df -h
Filesystem            Size  Used Avail Use% Mounted on
tmpfs                 978M  816K  977M   1% /dev
tmpfs                 978M     0  978M   0% /mnt
/dev/block/mmcblk2p11  11M  144K   11M   2% /metadata
/dev/block/dm-0       934M  931M  2.8M 100% /
/dev/block/dm-5       676M   96K  676M   1% /mnt/scratch
overlay               676M   96K  676M   1% /system
overlay               676M   96K  676M   1% /vendor
overlay               676M   96K  676M   1% /odm
overlay               676M   96K  676M   1% /product
overlay               676M   96K  676M   1% /system_ext
tmpfs                 978M     0  978M   0% /apex
tmpfs                 978M  264K  978M   1% /linkerconfig
/dev/block/mmcblk2p10 356M  712K  355M   1% /cache
/dev/block/dm-6       3.0G  952M  2.1G  31% /data
tmpfs                 978M     0  978M   0% /data_mirror
/dev/fuse             3.0G  952M  2.1G  31% /mnt/user/0/emulated
```

### CPU {#cpu}

各核的 CPU 频率：

```
rk3566_tspi:/ # cat /sys/devices/system/cpu/cpu*/cpufreq/cpuinfo_cur_freq
1608000
1608000
1608000
1608000
```

CPU 温度。先找到对应的温度节点：

```
rk3566_r:/ # cat /sys/class/thermal/thermal_zone0/type
soc-thermal
rk3566_r:/ # cat /sys/class/thermal/thermal_zone1/type
gpu-thermal
rk3566_r:/ # cat /sys/class/thermal/thermal_zone2/type
test_battery
```

`thermal_zone0` 是 CPU（SoC），`thermal_zone1` 是 GPU，`thermal_zone2` 是电池。单位是毫摄氏度，41875 即 41.875 °C：

```
rk3566_tspi:/ # cat /sys/class/thermal/thermal_zone0/temp
41875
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
