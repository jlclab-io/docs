---
title: Android 系统状态
sidebar_label: 系统状态
description: 在 TaishanPi 1M 的 LCKFB Android 镜像上查看内存，DDR 和 CPU 频率，温度和存储。
---

# Android 系统状态 {#android-system-status}

适用于：LCKFB 官方 Android 镜像。来源：LCKFB wiki [Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)。

以下命令在 JLCLab TaishanPi 1M 的 `adb shell` 或串口终端中运行（见 [Android 镜像](./index.md#debug-connections)）。DDR、CPU、GPU、NPU 的 sysfs 调频节点见 [Buildroot 系统状态](../buildroot/system-status.md)。

## 内存和 DDR {#memory-and-ddr}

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

## eMMC {#emmc}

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

## CPU {#cpu}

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

## NPU {#npu}

wiki 从 `thermal_zone1` 读取 NPU 温度，而上面的列表把该节点标为 `gpu-thermal`。40000 即 40 °C：

```
rk3566_tspi:/ # cat /sys/class/thermal/thermal_zone1/temp
40000
```
