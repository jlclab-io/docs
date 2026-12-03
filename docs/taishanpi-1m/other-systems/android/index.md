---
title: Android image
sidebar_label: Android
description: Flash the LCKFB Android 11 image on the TaishanPi 1M, connect to it, read its system status, and update display panel parameters from a USB drive or microSD card.
---

# Android image {#android-image}

**Applies to:** LCKFB Android image · **Source:** [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

The LCKFB Android image is standard Android 11. This page covers what is specific to it on the JLCLab TaishanPi 1M: flashing, connecting, system status, and updating display panel parameters without rebuilding the SDK.

## What you need {#what-you-need}

- A Windows 10 PC (the wiki was written on one; other systems were not tested by LCKFB).
- [ADB](../../app-development/adb.md) and a serial terminal on the PC.
- Optional, for the 40-pin header tests: a logic analyzer and a multimeter.

## Flash the image {#flash-the-image}

The Android images are in the LCKFB cloud drive ([Downloads](../../downloads.md)) under `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android`. To write one, see [Install a system](../../getting-started/install-system.md). Android does not boot from a microSD card; use the eMMC. Power the board as described in [Power input](../../getting-started/interfaces/power.md).

## Connect {#connect}

- **Serial console**: see [Debug UART](../../getting-started/interfaces/debug-uart.md).
- **ADB over USB**: ADB debugging is on by default in the LCKFB Android image. Connect USB-C to the PC and make sure the board has booted. When ADB is connected, the Android notification shade shows an ADB notification and Device Manager on the PC shows the ADB device. Run `adb shell` in a Windows command prompt. See [ADB](../../app-development/adb.md), and [Scrcpy](../../app-development/scrcpy.md) to mirror the screen.

## Interfaces {#interfaces}

How to use each interface on this image is on the interface pages: [power input](../../getting-started/interfaces/power.md), [buttons](../../getting-started/interfaces/buttons.md), [RGB LED](../../getting-started/interfaces/led.md), [USB](../../getting-started/interfaces/usb.md), [Wi-Fi and Bluetooth](../../getting-started/interfaces/wifi-bluetooth.md), [HDMI](../../getting-started/interfaces/hdmi.md), [eDP](../../getting-started/interfaces/edp.md), [MIPI DSI](../../getting-started/interfaces/mipi-dsi.md), [audio](../../getting-started/interfaces/audio.md), [camera](../../getting-started/interfaces/camera.md), [microSD card](../../getting-started/interfaces/microsd.md), [4G module](../../getting-started/interfaces/4g.md), [RTC](../../getting-started/interfaces/rtc.md) and the [40-pin header](../../getting-started/interfaces/gpio.md).

## System status {#system-status}

Run these commands in `adb shell` or on the serial console.

### Memory and DDR {#memory-and-ddr}

Memory in MB:

```
rk3566_tspi:/ # free -m
                total        used        free      shared     buffers
Mem:             1956        1709         247           6           3
-/+ buffers/cache:           1705         251
Swap:             978           0         978
```

More detail. `MemTotal` is the total memory, `MemFree` the unused memory, `MemAvailable` the memory available including caches:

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

For memory troubleshooting:

```
rk3566_tspi:/ # dumpsys meminfo
```

DDR frequency:

```
rk3566_tspi:/ # cat /sys/class/devfreq/dmc/cur_freq
324000000
```

### eMMC {#emmc}

Android Settings shows storage use. From the shell:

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

CPU frequency of each core:

```
rk3566_tspi:/ # cat /sys/devices/system/cpu/cpu*/cpufreq/cpuinfo_cur_freq
1608000
1608000
1608000
1608000
```

CPU temperature. Find the thermal zone first:

```
rk3566_r:/ # cat /sys/class/thermal/thermal_zone0/type
soc-thermal
rk3566_r:/ # cat /sys/class/thermal/thermal_zone1/type
gpu-thermal
rk3566_r:/ # cat /sys/class/thermal/thermal_zone2/type
test_battery
```

`thermal_zone0` is the CPU (SoC), `thermal_zone1` the GPU, `thermal_zone2` the battery. Values are in millidegrees Celsius; 41875 is 41.875 °C:

```
rk3566_tspi:/ # cat /sys/class/thermal/thermal_zone0/temp
41875
```
## Update panel parameters from a USB drive or microSD card {#update-panel-parameters}

The board supports HDMI, eDP and MIPI displays. eDP and MIPI panels need panel parameters; without the right ones the panel stays dark or shows tearing, splitting, flicker or ripples. Normally each new panel means building the whole Android SDK, tuning the parameters in the kernel and flashing again. The LCKFB image below instead reads a parameter file from a USB drive or microSD card and restarts with the new parameters.

### Use it {#use-it}

1. Write the image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `udisk_screen_20231030.img` ([Downloads](../../downloads.md)).
2. Put the parameter file on a USB drive or microSD card. It must be named `rk3568_11_0_1_parameters.txt`.
3. Boot the board into Android, then insert the drive. If the board finds an updated parameter file, it restarts a few seconds later with the new parameters.
4. To clear the parameters: hold REC and press RST. The system LED blinks red slowly, then green quickly while erasing; when it turns solid blue the board is in update mode. Press RST to return to normal operation.

Reference files: cloud drive `第04章.【立创·泰山派】参考资料` -> `ScreenParameter文件夹`; unpack after download.

### Parameter file {#parameter-file}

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

**Display type** (`panel-type`):

| Value | Display |
|---|---|
| 0 | MIPI |
| 1 | eDP |
| 2 | HDMI |
| 3 | HDMI and eDP, same picture |
| 4 | HDMI and MIPI, same picture. Both share one source, so a landscape HDMI screen with a portrait MIPI screen stretches the picture; use two screens with the same aspect ratio. |

**Delays and size:**

| Key | Example | Meaning |
|---|---|---|
| `unprepare-delay-ms` | 20 | delay at power-down, ms |
| `enable-delay-ms` | 100 | delay to enable the display, ms |
| `disable-delay-ms` | 60 | delay to disable the display, ms |
| `prepare-delay-ms` | 20 | delay until ready to receive video, ms |
| `reset-delay-ms` | 30 | reset delay, ms |
| `init-delay-ms` | 10 | delay from reset to the init sequence, ms |
| `width-mm` | 217 | physical width, mm |
| `height-mm` | 135 | physical height, mm |

**Timing:**

| Key | Example | Meaning |
|---|---|---|
| `clock-frequency` | 71000000 | pixel clock, Hz |
| `hactive` | 800 | horizontal resolution |
| `hfront-porch` | 52 | horizontal front porch |
| `hsync-len` | 8 | horizontal sync width |
| `hback-porch` | 48 | horizontal back porch |
| `vactive` | 1280 | vertical resolution |
| `vfront-porch` | 415 | vertical front porch |
| `vsync-len` | 6 | vertical sync width |
| `vback-porch` | 16 | vertical back porch |
| `hsync-active` | 0 | horizontal sync active low |
| `vsync-active` | 0 | vertical sync active low |
| `de-active` | 0 | DE active low |
| `pixelclk-active` | 0 | pixel clock active low |

**Panel interface:**

| Key | Example | Meaning |
|---|---|---|
| `dsi,flags` | 2563 | DSI flags |
| `dsi,format` | 0 | DSI video mode pixel format |
| `dsi,lanes` | 4 | number of DSI lanes |
| `rockchip,link-type` | 0 | Rockchip link type |
| `rockchip,lane-rate` | 500 | Rockchip lane rate |

**Init sequence:** `panel-init-sequence` is the MIPI panel initialization sequence, MIPI only; other panel types can leave it empty. Some panels are initialized by the panel maker, but most need this sequence.
