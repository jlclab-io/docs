---
title: Deploying and debugging Qt applications
sidebar_label: Deployment and debugging
description: Configure eglfs on the JLCLab TaishanPi 3M Buildroot image, deploy Qt applications by SCP, NFS or ADB, and debug them with GDB.
---

# Deploying and debugging Qt applications

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Deployment and debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/deployment-and-debugging.html)

:::note
This page is written for the Buildroot system on the JLCLab TaishanPi 3M
(`root@` user, `eglfs` backend). The examples use `192.168.1.100` for the
board and `192.168.1.200` for the Ubuntu virtual machine. Replace them with
your own addresses.
:::

## Display backend on the board (read first)

The RK3576 has a Mali GPU. Qt applications use the **eglfs_kms** backend to
drive KMS/DRM output directly, without X11 or Wayland. eglfs needs
**exclusive use of the DRM device**: if another program (such as a Wayland
compositor) is using the display, the Qt program flickers and reports
`Could not queue DRM page flip (Device or resource busy)`.

### Stop Weston (one-time setup)

The default Buildroot image starts Weston (a Wayland compositor) at boot, and
it holds the DRM device. Turn it off for eglfs:

```bash
# Check whether weston is running
fuser /dev/dri/card0
# Any output (such as 766) means a process holds the device

# Disable weston at boot and reboot
chmod -x /etc/init.d/S49weston
reboot
```

After the reboot Weston no longer starts, the DRM device is free and Qt
programs can use it exclusively.

:::note
To bring Weston back later, run `chmod +x /etc/init.d/S49weston` and reboot.
:::

### Find the display device

```bash
ls /sys/class/drm/card0-*
cat /sys/class/drm/card0-*/status
```

Find the device whose status is `connected` (for example `HDMI-A-1`) and edit
`/etc/qt-eglfs-kms.conf`:

```json
{
	"device": "/dev/dri/card0",
	"hwcursor": false,
	"outputs": [
		{
			"name": "HDMI-A-1",
			"mode": "1920x1080"
		}
	]
}
```

:::note
`"hwcursor": false` turns off the hardware cursor and avoids a flood of
`Failed to move cursor on screen` errors. If a mouse pointer is needed, Qt
uses a software cursor instead.
:::

### Environment variables

Set these before running a Qt application:

```bash
export QT_QPA_PLATFORM=eglfs
export QT_QPA_EGLFS_INTEGRATION=eglfs_kms
export QT_QPA_EGLFS_KMS_CONFIG=/etc/qt-eglfs-kms.conf
export QT_QPA_FONTDIR=/usr/share/fonts/dejavu
export QT_PLUGIN_PATH=/usr/lib/qt/plugins
```

For touch-only use (no mouse pointer), also set:

```bash
export QT_QPA_EGLFS_HIDECURSOR=1
```

If mouse and touch are both used, do not set `HIDECURSOR`. With
`"hwcursor": false` in the KMS configuration, Qt uses a software cursor: the
pointer shows normally and no hardware cursor errors appear.

| Variable | Description |
|---|---|
| `QT_QPA_PLATFORM` | Platform backend; `eglfs` renders directly through EGL/OpenGL ES, without X11 |
| `QT_QPA_EGLFS_INTEGRATION` | Set to `eglfs_kms` to drive the display through kernel KMS/DRM |
| `QT_QPA_EGLFS_KMS_CONFIG` | Path of the KMS configuration file |
| `QT_QPA_FONTDIR` | **Must point to the directory that directly contains the `.ttf` files**; Qt does not search subdirectories |
| `QT_PLUGIN_PATH` | Qt plugin path, with the input device (libinput/evdev) and platform plugins |
| `QT_QPA_EGLFS_HIDECURSOR` | Set to `1` to hide the cursor, for touch-only use. Without it a software cursor is shown |

:::note
Put these exports in the board's `/etc/profile` so they do not have to be set
by hand each time.
:::

## Deployment

### SCP and SSH

```bash
cmake --build build && scp build/tspi-sysmonitor root@192.168.1.100:/root/ && \
  ssh root@192.168.1.100 "/root/tspi-sysmonitor"
```

### NFS mount (recommended)

For the NFS setup, see
[Communication channels: NFS share](communication-channels.md#nfs-share-preferred-for-development).

Point the CMake install prefix at the NFS share, so every install is a
deployment:

```bash
cmake -B build -DCMAKE_INSTALL_PREFIX=/srv/nfs/qt-dev

# After every code change:
cmake --build build && cmake --install build

# Run on the board (or start it over SSH)
ssh root@192.168.1.100 "/mnt/nfs/bin/tspi-sysmonitor"
```

Build and restart the program on the board in one command:

```bash
cmake --build build && cmake --install build && \
  ssh root@192.168.1.100 "pkill -f tspi-sysmonitor 2>/dev/null; /mnt/nfs/bin/tspi-sysmonitor &"
```

:::note
These SSH commands leave out the environment variables and assume they are in
`/etc/profile`. Otherwise put the full exports in front of the command.
:::

**Common NFS problems:**

- **"Connection refused":** the Ubuntu firewall blocks NFS. Run
  `sudo ufw allow from 192.168.1.0/24 to any port nfs`.
- **Files are read-only:** `/etc/exports` is missing the `rw` option. Fix it,
  then run `sudo exportfs -ra`.
- **Program will not execute:** the NFS mount has `noexec`. Remount with the
  `exec` option.

### ADB

Connect the OTG Type-C port to Windows. See [ADB](../../getting-started/interfaces/adb.md).

```bash
adb push tspi-sysmonitor /root/
adb shell "chmod +x /root/tspi-sysmonitor && /root/tspi-sysmonitor"
```

## GDB remote debugging

:::tip Where the GDB comes from
Buildroot does not build a cross GDB by default. Use the SDK's prebuilt
`aarch64-rockchip1031-linux-gnu-gdb` (from GCC 10.3); it debugs programs built
with GCC 12.4 without problems.
:::

### Build a Debug version

```bash
cmake -B build \
    -DCMAKE_TOOLCHAIN_FILE=/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/host/share/buildroot/toolchainfile.cmake \
    -DCMAKE_PREFIX_PATH=/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/staging/usr/lib/cmake \
    -DCMAKE_BUILD_TYPE=Debug
cmake --build build
```

### Debugging

Start gdbserver **on the board** (if there is no gdbserver, enable
`BR2_PACKAGE_GDB_SERVER` in Buildroot):

```bash
gdbserver :2345 /root/tspi-sysmonitor
```

Connect from the **Ubuntu virtual machine**:

```text
/home/lckfb/TaishanPi-3-Linux/prebuilts/gcc/linux-x86/aarch64/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-rockchip1031-linux-gnu-gdb build/tspi-sysmonitor

(gdb) target remote 192.168.1.100:2345
(gdb) break main
(gdb) continue
```

### Core dump analysis

```text
# On the board
ulimit -c unlimited && ./tspi-sysmonitor

# Fetch and analyze on the Ubuntu virtual machine
scp root@192.168.1.100:/tmp/core-* /tmp/
aarch64-rockchip1031-linux-gnu-gdb build/tspi-sysmonitor /tmp/core-tspi-sysmonitor-1234
(gdb) bt
```

## Troubleshooting

| Error | Cause | Fix |
|---|---|---|
| `cannot open shared object file: libQt5Widgets.so.5` | Qt libraries are not in the search path | `export LD_LIBRARY_PATH=/usr/lib:$LD_LIBRARY_PATH` |
| `Could not find the Qt platform plugin "eglfs"` | Platform plugin path not set | Find it with `find / -name "libqeglfs.so"`, then set `QT_QPA_PLATFORM_PLUGIN_PATH` |
| `Could not create the EGL display` | GPU driver not loaded | Check `ls /dev/dri/` and `dmesg \| grep -i mali`; fall back to `linuxfb` for now |
| `Permission denied` | No execute permission, or NFS mounted `noexec` | `chmod +x`, or remount NFS with `exec` |

## Next step

Next: [building the app into Buildroot](app-integration.md).
