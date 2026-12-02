---
title: Android system status
sidebar_label: System status
description: Read memory, DDR and CPU frequency, temperatures and storage on the LCKFB Android image for the TaishanPi 1M.
---

# Android system status {#android-system-status}

Applies to: the LCKFB vendor Android image. From the LCKFB wiki: [Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html).

Run these commands on the JLCLab TaishanPi 1M through `adb shell` or the serial console (see [Android image](./index.md#debug-connections)). For frequency control of DDR, CPU, GPU and NPU through sysfs, the [Buildroot system status](../buildroot/system-status.md) page shows the nodes.

## Memory and DDR {#memory-and-ddr}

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

## eMMC {#emmc}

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

## CPU {#cpu}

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

## NPU {#npu}

The wiki reads the NPU temperature from `thermal_zone1`, which the listing above names `gpu-thermal`. 40000 is 40 °C:

```
rk3566_tspi:/ # cat /sys/class/thermal/thermal_zone1/temp
40000
```
