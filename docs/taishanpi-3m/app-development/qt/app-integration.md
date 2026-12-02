---
title: Building a Qt application into Buildroot
sidebar_label: Building the app into Buildroot
description: Package a Qt application as a Buildroot package in the LCKFB SDK for the JLCLab TaishanPi 3M and start it at boot with an init.d script.
---

# Building a Qt application into Buildroot

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Building the app into Buildroot](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/app-integration.html)

## Overview

Building a Qt application into the SDK as a Buildroot package for the JLCLab
TaishanPi 3M has these advantages:

- **One build:** `./build.sh all` builds the application together with the
  rootfs; nothing has to be copied by hand.
- **Integrated:** the binary is installed to `target/usr/bin/` and packed into
  the rootfs image.
- **Versioned:** the application version is tied to the SDK version, which
  makes tracking and rollback easier.

This page walks through the whole process with **tspi-sysmonitor**, the
system monitor panel from the [demo project](demo-project.md). The
application uses Qt5 Widgets and Qt5 Network.

:::note
Prerequisite: the Qt cross compilation environment is set up, see
[Qt build environment](qt-environment.md).
:::

## How the SDK organizes application packages

In the TaishanPi 3M SDK, Rockchip's own applications follow this directory
convention:

| Type | Source location | SITE in the .mk file | Examples |
|---|---|---|---|
| Application | `app/<package>/` under the SDK root | `$(TOPDIR)/../app/<package>` | `app/lvgl_demo`, `app/n4` |
| External library or service | `external/<package>/` under the SDK root | `$(TOPDIR)/../external/<package>` | `external/rkwifibt-app` |

`$(TOPDIR)` points to the `buildroot/` directory, so `$(TOPDIR)/../` is the
SDK root.

:::tip Why not put the source in buildroot/package/?
All of Rockchip's local applications in the SDK (lvgl_demo, n4, rkpartybox
and others) keep their source in `app/`, separate from the Buildroot build
system. The source is then versioned independently of Buildroot, and
application code is not lost when Buildroot is upgraded.
:::

## Create the application source

### Place the source

Create the application directory under the SDK root:

```bash
cd /home/lckfb/TaishanPi-3-Linux
mkdir -p app/tspi-sysmonitor
```

Put the application source in it:

```text
/home/lckfb/TaishanPi-3-Linux/
├── app/
│   └── tspi-sysmonitor/          # application source
│       ├── main.cpp
│       ├── sysmonitor.h
│       ├── sysmonitor.cpp
│       └── tspi-sysmonitor.pro   # qmake project file
├── buildroot/
│   └── package/
│       └── rockchip/
│           └── tspi-sysmonitor/  # Buildroot package definition (Config.in and .mk only)
│               ├── Config.in
│               └── tspi-sysmonitor.mk
└── ...
```

### Example .pro file

```text
QT += widgets network
TARGET = tspi-sysmonitor
TEMPLATE = app
SOURCES += main.cpp sysmonitor.cpp
HEADERS += sysmonitor.h
target.path = /usr/bin
INSTALLS += target
```

`target.path = /usr/bin` gives qmake the install location. Buildroot's
`qmake-package` infrastructure runs
`make install INSTALL_ROOT=$(TARGET_DIR)`.

## Create the Buildroot package definition

### Directory

Create the package definition directory under `buildroot/package/rockchip/`
(it holds only the build configuration, not the source):

```bash
mkdir -p buildroot/package/rockchip/tspi-sysmonitor
```

### Config.in

```text
config BR2_PACKAGE_TSPI_SYSMONITOR
    bool "tspi-sysmonitor"
    depends on BR2_PACKAGE_QT5
    depends on BR2_PACKAGE_QT5BASE_WIDGETS
    help
      System monitor panel for TaishanPi RK3576.
      Displays CPU temperature, memory usage, uptime and IP address.
```

`depends on BR2_PACKAGE_QT5` makes the option appear only when Qt5 is
enabled.

### .mk file for qmake

For a qmake project (`.pro` file), use the `qmake-package` infrastructure:

```makefile
################################################################################
#
# tspi-sysmonitor
#
################################################################################

TSPI_SYSMONITOR_VERSION = 1.0.0
TSPI_SYSMONITOR_SITE = $(TOPDIR)/../app/tspi-sysmonitor
TSPI_SYSMONITOR_SITE_METHOD = local

TSPI_SYSMONITOR_DEPENDENCIES = qt5base

TSPI_SYSMONITOR_LICENSE = MIT
TSPI_SYSMONITOR_LICENSE_FILES = LICENSE

$(eval $(qmake-package))
```

Key fields:

| Field | Description |
|---|---|
| `TSPI_SYSMONITOR_SITE` | Source path; `$(TOPDIR)/../app/` is `app/` under the SDK root |
| `TSPI_SYSMONITOR_SITE_METHOD = local` | Use the local source, do not download |
| `TSPI_SYSMONITOR_DEPENDENCIES` | Dependencies; Buildroot builds qt5base first |
| `TSPI_SYSMONITOR_LICENSE` | License declaration (required by Buildroot conventions) |
| `$(eval $(qmake-package))` | Calls the qmake build infrastructure, which handles cross compilation |

:::note What qmake-package does
`qmake-package` (defined in `buildroot/package/pkg-qmake.mk`):

1. Generates the Makefile with the `qmake` of the Buildroot cross toolchain.
2. Cross compiles.
3. Runs `make install INSTALL_ROOT=$(TARGET_DIR)` to install into the target
   rootfs.
:::

### .mk file for CMake

For a CMake project (`CMakeLists.txt`), use the `cmake-package`
infrastructure:

```makefile
################################################################################
#
# tspi-sysmonitor
#
################################################################################

TSPI_SYSMONITOR_VERSION = 1.0.0
TSPI_SYSMONITOR_SITE = $(TOPDIR)/../app/tspi-sysmonitor
TSPI_SYSMONITOR_SITE_METHOD = local

TSPI_SYSMONITOR_DEPENDENCIES = qt5base

TSPI_SYSMONITOR_LICENSE = MIT
TSPI_SYSMONITOR_LICENSE_FILES = LICENSE

TSPI_SYSMONITOR_CONF_OPTS = \
    -DCMAKE_BUILD_TYPE=Release

$(eval $(cmake-package))
```

Use one of the two. The rest of this page uses the qmake variant.

## Register the package with Buildroot

Edit `buildroot/package/rockchip/Config.in` and add, inside the
`if BR2_PACKAGE_ROCKCHIP` block:

```text
source "package/rockchip/tspi-sysmonitor/Config.in"
```

Use grep to see where the other packages are listed:

```bash
grep -n "source.*Config.in" buildroot/package/rockchip/Config.in | tail -10
```

Add the line before the final `endif`.

## Enable and build in menuconfig

### Enable the package

```bash
# Go to the SDK root
cd /home/lckfb/TaishanPi-3-Linux

# Interactive selection (recommended)
./build.sh lunch
# Select tspi_3m_rk3576_buildroot_defconfig

# Open menuconfig directly
./build.sh bconfig
```

In menuconfig, go to:

```text
Target packages → Rockchip Platform → tspi-sysmonitor
```

Press the space bar to select it, then save and exit.

### Build only the package

```bash
# Build only tspi-sysmonitor (passes the make target to Buildroot)
./build.sh bmake:tspi-sysmonitor

# Or run a full build (all packages and the rootfs)
./build.sh all
```

After a successful build the binary is at:

```text
buildroot/output/rockchip_rk3576/target/usr/bin/tspi-sysmonitor
```

### Rebuild after changing the source

```bash
# Force a rebuild (clears the build state, then builds again)
./build.sh bmake:tspi-sysmonitor-rebuild
```

:::warning Buildroot build state
Buildroot tracks build state with stamp files. For packages with
`SITE_METHOD = local`, source changes trigger a rebuild only with the
`-rebuild` suffix; otherwise Buildroot considers the package up to date and
skips it.
:::

## Start at boot

### init.d script

Create the script file `S99tspi-sysmonitor`:

```bash
#!/bin/sh
#
# Start tspi-sysmonitor at boot
#

DAEMON=/usr/bin/tspi-sysmonitor
PIDFILE=/var/run/tspi-sysmonitor.pid

case "$1" in
    start)
        echo "Starting tspi-sysmonitor..."
        export QT_QPA_PLATFORM=eglfs
        export QT_QPA_EGLFS_INTEGRATION=eglfs_kms
        export QT_QPA_EGLFS_KMS_CONFIG=/etc/qt-eglfs-kms.conf
        export QT_QPA_FONTDIR=/usr/share/fonts/dejavu
        export QT_QPA_EGLFS_HIDECURSOR=1
        start-stop-daemon -S -b -m -p $PIDFILE -x $DAEMON
        ;;
    stop)
        echo "Stopping tspi-sysmonitor..."
        start-stop-daemon -K -p $PIDFILE
        ;;
    restart)
        $0 stop
        $0 start
        ;;
    *)
        echo "Usage: $0 {start|stop|restart}"
        exit 1
        ;;
esac

exit 0
```

The number `99` in the `S99` prefix sets the start order: higher numbers start
later, so the application starts after the display services.

### Add it to the image with the rootfs overlay

Put the script in Buildroot's overlay directory; the build merges it into the
rootfs:

```bash
# Create the matching directory in the overlay
mkdir -p buildroot/board/rockchip/rk3576/fs-overlay/etc/init.d/

# Copy the script and make it executable
cp S99tspi-sysmonitor buildroot/board/rockchip/rk3576/fs-overlay/etc/init.d/
chmod +x buildroot/board/rockchip/rk3576/fs-overlay/etc/init.d/S99tspi-sysmonitor
```

Overlay layout:

```text
buildroot/board/rockchip/rk3576/fs-overlay/
├── etc/
│   └── init.d/
│       └── S99tspi-sysmonitor
└── ...
```

:::tip Check that the overlay is registered
The SDK's defconfig already sets
`BR2_ROOTFS_OVERLAY="board/rockchip/common/base board/rockchip/rk3576/fs-overlay/"`,
so nothing else is needed. To confirm:

```bash
grep BR2_ROOTFS_OVERLAY buildroot/configs/rockchip_rk3576_defconfig
```
:::

Rebuild the rootfs and the script is included in the image:

```bash
./build.sh all
```

## Verify

### Build output

```bash
# Check that the binary is in the target directory
ls -la buildroot/output/rockchip_rk3576/target/usr/bin/tspi-sysmonitor

# Check that the init script is there
ls -la buildroot/output/rockchip_rk3576/target/etc/init.d/S99tspi-sysmonitor
```

### Flash the image

Flash the new image to the board, see
[Install a system: full image](../../getting-started/install-system.md#full-image).

### On the board

After booting, log in over serial or SSH:

```bash
# Check that the program is installed
ls /usr/bin/tspi-sysmonitor

# Check that the init script exists and is executable
ls -la /etc/init.d/S99tspi-sysmonitor

# Start it by hand as a test
/etc/init.d/S99tspi-sysmonitor start

# Check that the process is running
ps aux | grep tspi-sysmonitor
```
