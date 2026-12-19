---
title: Buildroot image
sidebar_label: Buildroot
description: Flash the vendor Buildroot image on the TaishanPi 1M, connect to it, and read its memory, frequencies, temperatures and storage.
---

# Buildroot image {#buildroot-image}

**Applies to:** vendor Buildroot image, not tested on Armbian · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)

This page covers what is specific to the vendor Buildroot image on the JLCLab TaishanPi 1M: flashing it, connecting to it, and reading the system status.

## What you need {#what-you-need}

- A Windows 10 PC (the wiki was written on one; other systems were not tested by LCKFB).
- [ADB](../../app-development/adb.md) and a serial terminal on the PC.
- Optional, for the 40-pin header tests: a logic analyzer and a multimeter.

## Flash the image {#flash-the-image}

The Buildroot image is in the LCKFB cloud drive ([Downloads](../../downloads.md)): `第06章.【立创·泰山派】系统镜像` -> `【镜像】Buildroot` -> `hdmi_20230915_update.img`. To write it, see [Install a system](../../getting-started/install-system.md). Power the board as described in [Power input](../../getting-started/interfaces/power.md).

## Connect {#connect}

- **Serial console**: see [Debug UART](../../getting-started/interfaces/debug-uart.md). Once connected, press Enter a few times to get a shell.
- **ADB over USB**: ADB was made for Android, but it also works on Buildroot. Connect USB-C to the PC, check that Device Manager shows the ADB device, then run `adb shell` in a Windows command prompt. See [ADB](../../app-development/adb.md).

## Interfaces {#interfaces}

How to use each interface on this image is on the interface pages: [power input](../../getting-started/interfaces/power.md), [buttons](../../getting-started/interfaces/buttons.md), [RGB LED](../../getting-started/interfaces/led.md), [USB](../../getting-started/interfaces/usb.md), [Wi-Fi and Bluetooth](../../getting-started/interfaces/wifi-bluetooth.md), [HDMI](../../getting-started/interfaces/hdmi.md), [eDP](../../getting-started/interfaces/edp.md), [MIPI DSI](../../getting-started/interfaces/mipi-dsi.md), [audio](../../getting-started/interfaces/audio.md), [camera](../../getting-started/interfaces/camera.md), [microSD card](../../getting-started/interfaces/microsd.md), [4G module](../../getting-started/interfaces/4g.md), [RTC](../../getting-started/interfaces/rtc.md) and the [40-pin header](../../getting-started/interfaces/gpio.md).

## System status {#system-status}

Run these commands from the serial console or `adb shell`.

### Memory and DDR {#memory-and-ddr}

Memory in MB:

```
root@RK356X:/# free -m
               total        used        free      shared  buff/cache   available
Mem:            1972         124        1728          33         119        1789
Swap:              0           0           0
```

More detail:

<details>
<summary><code>cat /proc/meminfo</code></summary>

```
root@RK356X:/# cat /proc/meminfo
MemTotal:        2019808 kB
MemFree:         1770200 kB
MemAvailable:    1833168 kB
Buffers:            4772 kB
Cached:            92788 kB
SwapCached:            0 kB
Active:            56656 kB
Inactive:          61372 kB
Active(anon):      45396 kB
Inactive(anon):     9860 kB
Active(file):      11260 kB
Inactive(file):    51512 kB
Unevictable:       24332 kB
Mlocked:               0 kB
SwapTotal:             0 kB
SwapFree:              0 kB
Dirty:                 8 kB
Writeback:             0 kB
AnonPages:         44844 kB
Mapped:            76664 kB
Shmem:             34780 kB
KReclaimable:      25288 kB
Slab:              47024 kB
SReclaimable:      25288 kB
SUnreclaim:        21736 kB
KernelStack:        2400 kB
PageTables:         1028 kB
NFS_Unstable:          0 kB
Bounce:                0 kB
WritebackTmp:          0 kB
CommitLimit:     1009904 kB
Committed_AS:     214660 kB
VmallocTotal:   263061440 kB
VmallocUsed:        5500 kB
VmallocChunk:          0 kB
Percpu:              512 kB
CmaTotal:          16384 kB
CmaAllocated:       2112 kB
CmaReleased:       14272 kB
CmaFree:               0 kB
```

</details>

The wiki also lists `dumpsys meminfo` for memory troubleshooting:

```
root@RK356X:/# dumpsys meminfo
```

The DDR devfreq node:

```
root@RK356X:/# ls /sys/class/devfreq/dmc/
available_frequencies  governor  polling_interval  trans_stat
available_governors    load      power             uevent
cur_freq               max_freq  subsystem         upthreshold
device                 min_freq  system_status     userspace
downdifferential       name      target_freq
```

Supported DDR frequencies:

```
root@RK356X:/# cat /sys/class/devfreq/dmc/available_frequencies
324000000 528000000 780000000 1056000000
```

Available governors:

```
root@RK356X:/# cat /sys/class/devfreq/dmc/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

- `dmc_ondemand`: scales the frequency with load.
- `userspace`: the user sets the frequency by hand.
- `powersave`: lowest frequency, lowest power.
- `performance`: highest frequency.
- `simple_ondemand`: a simpler `dmc_ondemand` that follows load more slowly.

Current DDR frequency:

```
root@RK356X:/# cat /sys/class/devfreq/dmc/cur_freq
528000000
```

### Fix the DDR frequency {#fix-the-ddr-frequency}

1. Switch to the `userspace` governor:

   ```
   root@RK356X:/# echo userspace > /sys/class/devfreq/dmc/governor
   ```

2. Write a frequency. It must be one of `available_frequencies`:

   ```
   root@RK356X:/# echo 1056000000 > /sys/class/devfreq/dmc/userspace/set_freq
   ```

3. Check it:

   ```
   root@RK356X:/# cat /sys/class/devfreq/dmc/cur_freq
   1056000000
   root@RK356X:/# cat /sys/class/devfreq/dmc/load
   220@1056000000Hz
   ```

### CPU {#cpu}

The cpufreq node:

```
root@RK356X:/# ls /sys/devices/system/cpu/cpufreq/policy0/
affected_cpus               related_cpus                   scaling_governor
cpuinfo_cur_freq            scaling_available_frequencies  scaling_max_freq
cpuinfo_max_freq            scaling_available_governors    scaling_min_freq
cpuinfo_min_freq            scaling_cur_freq               scaling_setspeed
cpuinfo_transition_latency  scaling_drive
```

Supported CPU frequencies:

```
root@RK356X:/# cat /sys/devices/system/cpu/cpufreq/policy0/scaling_available_frequencies
408000 600000 816000 1104000 1416000 1608000 1800000
```

Available governors:

```
root@RK356X:/# cat /sys/devices/system/cpu/cpufreq/policy0/scaling_available_governors
conservative ondemand userspace powersave interactive performance
```

- `conservative`: follows load, changing frequency slowly.
- `ondemand`: raises the frequency under load and lowers it when idle.
- `userspace`: the user sets the frequency through `/sys/devices/system/cpu/cpufreq/policy0/scaling_setspeed`.
- `powersave`: lowest frequency.
- `interactive`: follows load, changing frequency quickly.
- `performance`: highest frequency.

### Fix the CPU frequency {#fix-the-cpu-frequency}

```
root@RK356X:/# echo userspace > /sys/devices/system/cpu/cpufreq/policy0/scaling_governor
```

The value must be one of `scaling_available_frequencies`:

```
root@RK356X:/# echo 1800000 > /sys/devices/system/cpu/cpufreq/policy0/scaling_setspeed
```

Check it; all four cores show the value that was set:

```
root@RK356X:/# cat /sys/devices/system/cpu/cpu*/cpufreq/cpuinfo_cur_freq
1800000
1800000
1800000
1800000
```

### Temperatures {#temperatures}

Find the thermal zone first:

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone0/type
soc-thermal
root@RK356X:/ # cat /sys/class/thermal/thermal_zone1/type
gpu-thermal
root@RK356X:/ # cat /sys/class/thermal/thermal_zone2/type
test_battery
```

`thermal_zone0` is the CPU (SoC), `thermal_zone1` the GPU, `thermal_zone2` the battery. Values are in millidegrees Celsius; 41875 is 41.875 °C:

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone0/temp
41875
```

### GPU {#gpu}

```
root@RK356X:/# ls /sys/class/devfreq/fde60000.gpu
available_frequencies  device    max_freq  polling_interval  target_freq
available_governors    governor  min_freq  power             trans_stat
cur_freq               load      name      subsystem         uevent
```

Supported frequencies:

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/available_frequencies
800000000 700000000 600000000 400000000 300000000 200000000
```

Governors (same meaning as for DDR above):

```
root@RK356X:/#  cat /sys/class/devfreq/fde60000.gpu/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

Fix the frequency:

```
root@RK356X:/#  echo userspace > /sys/class/devfreq/fde60000.gpu/governor
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/governor
userspace
```

The value must be one of `available_frequencies`:

```
root@RK356X:/# echo 800000000 > /sys/class/devfreq/fde60000.gpu/userspace/set_freq
```

Current frequency and load:

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/cur_freq
800000000
```

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/load
0@800000000Hz
```

GPU temperature is `thermal_zone1` (see [Temperatures](#temperatures)):

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone1/temp
41875
```

### NPU {#npu}

The NPU devfreq node:

```
root@RK356X:/# ls /sys/class/devfreq/fde40000.npu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  trans_stat
cur_freq               max_freq  power             uevent
device                 min_freq  subsystem         userspace
```

Supported frequencies:

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/available_frequencies
200000000 297000000 400000000 600000000 700000000 800000000 900000000
```

Governors:

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

Fix the frequency:

```
root@RK356X:/#  echo userspace > /sys/class/devfreq/fde40000.npu/governor
```

```
root@RK356X:/# echo 900000000 > /sys/class/devfreq/fde40000.npu/userspace/set_freq
```

Current frequency and load:

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/cur_freq
900000000
```

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/load
100@900000000Hz
```

### eMMC {#emmc}

Storage usage:

```
root@RK356X:/#  df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root       5.9G  219M  5.4G   4% /
devtmpfs        977M     0  977M   0% /dev
tmpfs           986M     0  986M   0% /dev/shm
tmpfs           986M  860K  985M   1% /tmp
tmpfs           986M  300K  985M   1% /run
/dev/mmcblk0p7  123M   13M  104M  11% /oem
/dev/mmcblk0p8  991M   25K  991M   1% /userdata
```
