---
title: Buildroot 系统状态
sidebar_label: 系统状态
description: 在 LCKFB Buildroot 镜像上查看内存，DDR、CPU、GPU、NPU 频率，温度和存储，并设置定频。
---

# Buildroot 系统状态 {#buildroot-system-status}

适用于：LCKFB 官方 Buildroot 镜像。未在 Armbian 上公开测试。来源：LCKFB wiki [Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)。

以下命令在 JLCLab TaishanPi 1M 的串口终端或 `adb shell` 中运行（见 [Buildroot 镜像](./index.md#debug-connections)）。

## 内存和 DDR {#memory-and-ddr}

以 MB 为单位查看内存：

```
root@RK356X:/# free -m
               total        used        free      shared  buff/cache   available
Mem:            1972         124        1728          33         119        1789
Swap:              0           0           0
```

更详细的信息：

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

wiki 还列出了排查内存问题用的 `dumpsys meminfo`：

```
root@RK356X:/# dumpsys meminfo
```

DDR 的 devfreq 节点：

```
root@RK356X:/# ls /sys/class/devfreq/dmc/
available_frequencies  governor  polling_interval  trans_stat
available_governors    load      power             uevent
cur_freq               max_freq  subsystem         upthreshold
device                 min_freq  system_status     userspace
downdifferential       name      target_freq
```

DDR 支持的频点：

```
root@RK356X:/# cat /sys/class/devfreq/dmc/available_frequencies
324000000 528000000 780000000 1056000000
```

可用的调频策略：

```
root@RK356X:/# cat /sys/class/devfreq/dmc/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

- `dmc_ondemand`：根据负载动态调整频率。
- `userspace`：由用户手动设置频率。
- `powersave`：最低频率，功耗最低。
- `performance`：最高频率。
- `simple_ondemand`：简化版 `dmc_ondemand`，跟随负载但调整较慢。

当前 DDR 频率：

```
root@RK356X:/# cat /sys/class/devfreq/dmc/cur_freq
528000000
```

### DDR 定频 {#fix-the-ddr-frequency}

1. 把策略改为 `userspace`：

   ```
   root@RK356X:/# echo userspace > /sys/class/devfreq/dmc/governor
   ```

2. 写入频率，必须是 `available_frequencies` 中的值：

   ```
   root@RK356X:/# echo 1056000000 > /sys/class/devfreq/dmc/userspace/set_freq
   ```

3. 确认是否生效：

   ```
   root@RK356X:/# cat /sys/class/devfreq/dmc/cur_freq
   1056000000
   root@RK356X:/# cat /sys/class/devfreq/dmc/load
   220@1056000000Hz
   ```

## CPU {#cpu}

cpufreq 节点：

```
root@RK356X:/# ls /sys/devices/system/cpu/cpufreq/policy0/
affected_cpus               related_cpus                   scaling_governor
cpuinfo_cur_freq            scaling_available_frequencies  scaling_max_freq
cpuinfo_max_freq            scaling_available_governors    scaling_min_freq
cpuinfo_min_freq            scaling_cur_freq               scaling_setspeed
cpuinfo_transition_latency  scaling_drive
```

CPU 支持的频点：

```
root@RK356X:/# cat /sys/devices/system/cpu/cpufreq/policy0/scaling_available_frequencies
408000 600000 816000 1104000 1416000 1608000 1800000
```

可用的调频策略：

```
root@RK356X:/# cat /sys/devices/system/cpu/cpufreq/policy0/scaling_available_governors
conservative ondemand userspace powersave interactive performance
```

- `conservative`：跟随负载，调整较慢，兼顾性能和功耗。
- `ondemand`：负载高时升频，负载低时降频。
- `userspace`：用户通过 `/sys/devices/system/cpu/cpufreq/policy0/scaling_setspeed` 手动设置频率。
- `powersave`：最低频率。
- `interactive`：跟随负载，调整较快，响应更平滑。
- `performance`：最高频率。

### CPU 定频 {#fix-the-cpu-frequency}

```
root@RK356X:/# echo userspace > /sys/devices/system/cpu/cpufreq/policy0/scaling_governor
```

写入的值必须是 `scaling_available_frequencies` 中的：

```
root@RK356X:/# echo 1800000 > /sys/devices/system/cpu/cpufreq/policy0/scaling_setspeed
```

查看频率，四个核都与设置值一致即生效：

```
root@RK356X:/# cat /sys/devices/system/cpu/cpu*/cpufreq/cpuinfo_cur_freq
1800000
1800000
1800000
1800000
```

### 温度 {#temperatures}

先找到对应的温度节点：

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone0/type
soc-thermal
root@RK356X:/ # cat /sys/class/thermal/thermal_zone1/type
gpu-thermal
root@RK356X:/ # cat /sys/class/thermal/thermal_zone2/type
test_battery
```

`thermal_zone0` 是 CPU（SoC），`thermal_zone1` 是 GPU，`thermal_zone2` 是电池。单位是毫摄氏度，41875 即 41.875 °C：

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone0/temp
41875
```

## GPU {#gpu}

```
root@RK356X:/# ls /sys/class/devfreq/fde60000.gpu
available_frequencies  device    max_freq  polling_interval  target_freq
available_governors    governor  min_freq  power             trans_stat
cur_freq               load      name      subsystem         uevent
```

支持的频点：

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/available_frequencies
800000000 700000000 600000000 400000000 300000000 200000000
```

调频策略（含义同上文 DDR）：

```
root@RK356X:/#  cat /sys/class/devfreq/fde60000.gpu/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

定频：

```
root@RK356X:/#  echo userspace > /sys/class/devfreq/fde60000.gpu/governor
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/governor
userspace
```

写入的值必须是 `available_frequencies` 中的：

```
root@RK356X:/# echo 800000000 > /sys/class/devfreq/fde60000.gpu/userspace/set_freq
```

当前频率和负载：

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/cur_freq
800000000
```

```
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/load
0@800000000Hz
```

GPU 温度是 `thermal_zone1`（见[温度](#temperatures)）：

```
root@RK356X:/ # cat /sys/class/thermal/thermal_zone1/temp
41875
```

## NPU {#npu}

wiki 原文命令如下：

```
root@RK356X:/# ls /sys/class/devfreq/s /sys/class/devfreq/fde40000.npu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  trans_stat
cur_freq               max_freq  power             uevent
device                 min_freq  subsystem         userspace
```

支持的频点：

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/available_frequencies
200000000 297000000 400000000 600000000 700000000 800000000 900000000
```

调频策略：

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/available_governors
dmc_ondemand userspace powersave performance simple_ondemand
```

定频（wiki 中确认用的命令读的是 GPU 的 governor，不是 NPU 的）：

```
root@RK356X:/#  echo userspace > /sys/class/devfreq/fde40000.npu/governor
root@RK356X:/# cat /sys/class/devfreq/fde60000.gpu/governor
userspace
```

```
root@RK356X:/# echo 900000000 > /sys/class/devfreq/fde40000.npu/userspace/set_freq
```

当前频率和负载：

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/cur_freq
900000000
```

```
root@RK356X:/# cat /sys/class/devfreq/fde40000.npu/load
100@900000000Hz
```

## eMMC {#emmc}

查看存储空间：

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
