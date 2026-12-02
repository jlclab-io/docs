---
title: Buildroot Qt5 module reference
sidebar_label: Qt5 module reference
description: Every configurable Qt 5.15.11 module in the LCKFB Buildroot SDK for the JLCLab TaishanPi 3M, with Kconfig symbols, dependencies and menuconfig paths.
---

# Buildroot Qt5 module reference

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Qt5 module reference](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/qt-modules-reference.html)

This page lists all configurable modules of **Qt 5.15.11** in the Buildroot
SDK for the JLCLab TaishanPi 3M (RK3576). It is based on the `Config.in`
files under `package/qt5/` in the SDK source and covers each module's
dependencies, mutually exclusive options, automatic selections and exact
menuconfig path.

## Configuration entry point

The Qt5 configuration files are in `package/qt5/` in the SDK. To open
menuconfig:

```bash
# Go to the SDK root
cd /home/lckfb/TaishanPi-3-Linux

# Interactive selection (recommended)
./build.sh lunch
# Select tspi_3m_rk3576_buildroot_defconfig

# Open menuconfig directly
./build.sh bconfig
```

:::note
`bconfig` opens the Buildroot menuconfig. Saving updates the default
configuration file (`buildroot/configs/rockchip_rk3576_defconfig`).
:::

Then go to:

```text
Target packages → Graphic libraries and applications (graphic/text) → Qt5
```

Enabling the top-level switch `BR2_PACKAGE_QT5` (menu item **Qt5**)
**automatically selects** `BR2_PACKAGE_QT5BASE`, so the qt5base core module is
always built with Qt5.

### Top-level dependencies

Qt5 needs a toolchain that meets these conditions; otherwise the option is
**not visible** in menuconfig:

| Dependency | Description |
|---|---|
| `BR2_INSTALL_LIBSTDCPP` | Toolchain with C++ support |
| `BR2_USE_WCHAR` | Toolchain with wide character (wchar) support |
| `BR2_TOOLCHAIN_HAS_THREADS_NPTL` | Toolchain with NPTL threads |
| `BR2_TOOLCHAIN_GCC_AT_LEAST_5` | GCC version 5 or later |
| `!BR2_STATIC_LIBS` | Not a static-only toolchain |
| `!BR2_ARM_CPU_ARMV4` | ARMv4 is not supported |

## Legend

This page uses these markers for option behavior:

| Marker | Meaning |
|---|---|
| `[auto]` | The option is `def_bool y`: on as soon as its parent is enabled, nothing to select |
| `[manual]` | A normal `bool`; must be enabled by hand |
| `[choice]` | The options form a `choice` block; only one can be selected at a time |
| `[selects X]` | Enabling the option selects X automatically |
| `[depends X]` | The option is visible only when X is met |
| `[comment]` | Grey hint text in menuconfig explaining why an option is not visible |

## Typical configurations

Four common use cases and the modules to enable for each.

### Minimal embedded HMI without GPU

For simple HMI screens that use only the LinuxFB framebuffer and no GPU
acceleration.

| Module | Setting |
|---|---|
| qt5base GUI | Enable |
| qt5base Widgets | Enable |
| LinuxFB backend | Enable (enabled automatically if no other backend is) |
| OpenGL | Do not enable |
| qt5quickcontrols / qt5quickcontrols2 | As needed |
| qt5declarative (QML) | Enable for a QML user interface |

### GPU-accelerated touch device with EGLFS

For RK3576 boards with a GPU, using the EGLFS backend for full-screen OpenGL
ES rendering.

| Module | Setting |
|---|---|
| qt5base GUI | Enable |
| qt5base Widgets | Enable |
| EGLFS backend | Enable (selects OpenGL automatically) |
| OpenGL ES2 | Enable (select it in the OpenGL choice) |
| qt5declarative (QML) | Enable |
| qt5graphicaleffects | Recommended |
| qt5quickcontrols2 | Recommended |

### Industrial application with a database

For industrial control and data acquisition applications that store data
locally.

| Module | Setting |
|---|---|
| qt5base GUI + Widgets | Enable |
| SQLite (Qt bundled or system) | Choose the Qt bundled or system version in the SQLite choice |
| qt5serialport | Enable for serial communication |
| qt5charts | Enable for charts |
| NETWORK | Enabled automatically |

### Multimedia player

For multimedia terminals that play audio and video.

| Module | Setting |
|---|---|
| qt5base GUI + Widgets | Enable |
| OpenGL ES2 + EGLFS | Enable |
| qt5multimedia | Enable |
| qt5declarative (QML) | Enable |
| JPEG / PNG image support | Enable |
| D-Bus | Recommended |

## Core module qt5base

:::note
menuconfig path: `Target packages → Graphic libraries and applications (graphic/text) → Qt5 → qt5base`
:::

qt5base is the Qt5 core module, with QtCore, QtGui, QtWidgets, QtNetwork,
QtSql, QtXml and the other base libraries. When the top-level
`BR2_PACKAGE_QT5` is enabled, qt5base is **selected automatically**
(`select BR2_PACKAGE_QT5BASE`).

The qt5base options fall into the areas below.

### Basic options

:::note
menuconfig path: `Qt5 → qt5base`
:::

The top-level qt5base options:

| Option | Kconfig symbol | Type | Default | Description |
|---|---|---|---|---|
| Custom configuration options | `BR2_PACKAGE_QT5BASE_CUSTOM_CONF_OPTS` | string | empty | Custom arguments passed to the qt5base configure, for advanced users |
| Configuration file | `BR2_PACKAGE_QT5BASE_CONFIG_FILE` | string | empty | Path of a custom Qt configure configuration file |
| Install examples | `BR2_PACKAGE_QT5BASE_EXAMPLES` | bool `[manual]` | no | Installs the Qt examples; `[selects NETWORK, XML]` |
| network module | `BR2_PACKAGE_QT5BASE_NETWORK` | `[auto]` | yes | QtNetwork, `def_bool y`, always on |
| concurrent module | `BR2_PACKAGE_QT5BASE_CONCURRENT` | bool `[manual]` | no | QtConcurrent, enable by hand |
| sql module | `BR2_PACKAGE_QT5BASE_SQL` | `[auto]` | yes | QtSql, `def_bool y`, always on |
| test module | `BR2_PACKAGE_QT5BASE_TEST` | `[auto]` | yes | QtTest, `def_bool y`, always on |
| xml module | `BR2_PACKAGE_QT5BASE_XML` | `[auto]` | yes | QtXml, `def_bool y`, always on |

:::tip
`NETWORK`, `SQL`, `TEST` and `XML` are `def_bool y`: they are always included
when qt5base is built and cannot be turned off.
:::

### Database plugins

:::note
menuconfig path: `Qt5 → qt5base → sql module`
:::

With QtSql enabled, the database driver plugins can be configured:

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| MySQL Plugin | `BR2_PACKAGE_QT5BASE_MYSQL` | bool `[manual]` | `[depends BR2_USE_MMU]` | MySQL/MariaDB driver |
| PostgreSQL Plugin | `BR2_PACKAGE_QT5BASE_PSQL` | bool `[manual]` | `[depends BR2_USE_MMU, BR2_USE_WCHAR, !BR2_STATIC_LIBS, !BR2_OPTIMIZE_FAST]` | PostgreSQL driver |

When the PostgreSQL plugin's dependencies are not met, menuconfig shows
these grey hints:

- `[comment]` "PostgreSQL plugin needs a toolchain w/ wchar, dynamic library"
- `[comment]` "PostgreSQL plugin can't be built with Optimize for fast"

#### SQLite driver

:::note
menuconfig path: `Qt5 → qt5base → sql module → SQLite support`
:::

SQLite support is a **`[choice]` of three**; only one can be selected:

| Option | Kconfig symbol | Default | Description |
|---|---|---|---|
| No sqlite support | `BR2_PACKAGE_QT5BASE_SQLITE_NONE` | **yes (default)** | No SQLite driver |
| Qt bundled sqlite support | `BR2_PACKAGE_QT5BASE_SQLITE_QT` | no | Uses the SQLite library bundled with Qt |
| System sqlite support | `BR2_PACKAGE_QT5BASE_SQLITE_SYSTEM` | no | Uses the system SQLite library (the sqlite package must be installed) |

:::warning
The three options are mutually exclusive; selecting one deselects the others.
No SQLite driver is built by default. If the application needs a local
database, choose "Qt bundled sqlite support" to reduce external dependencies,
or "System sqlite support" to share one SQLite version with the rest of the
system.
:::

### GUI and display backends

:::note
menuconfig path: `Qt5 → qt5base → gui module`
:::

| Option | Kconfig symbol | Type | Description |
|---|---|---|---|
| gui module | `BR2_PACKAGE_QT5BASE_GUI` | bool `[manual]` | QtGui main switch; `[selects BR2_PACKAGE_FREETYPE]` for the FreeType font library |
| widgets module | `BR2_PACKAGE_QT5BASE_WIDGETS` | bool `[manual]` | QtWidgets, the classic desktop-style widgets |

:::note
If `gui module` is enabled and no display backend (LinuxFB, DirectFB, XCB,
EGLFS) is selected, **LinuxFB is enabled automatically** as the default so
that at least one display output exists.
:::

#### Display backends

These backend options are under `gui module`; several can be enabled at the
same time:

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| LinuxFB backend | `BR2_PACKAGE_QT5BASE_LINUXFB` | bool `[manual]` | none | Linux framebuffer backend, the most basic display method, no GPU needed |
| DirectFB backend | `BR2_PACKAGE_QT5BASE_DIRECTFB` | bool `[manual]` | `[depends BR2_PACKAGE_DIRECTFB]` | DirectFB backend |
| XCB (X11) backend | `BR2_PACKAGE_QT5BASE_XCB` | bool `[manual]` | `[depends BR2_PACKAGE_XORG7]` | X.org XCB backend for the X11 window system |
| EGLFS backend | `BR2_PACKAGE_QT5BASE_EGLFS` | bool `[manual]` | `[depends BR2_PACKAGE_HAS_LIBEGL, BR2_PACKAGE_QT5_GL_AVAILABLE]` | EGL full-screen backend; `[selects OPENGL]` |

When a backend's dependencies are not met, menuconfig shows these grey
hints:

- `[comment]` "directfb backend available if directfb is enabled"
- `[comment]` "X.org XCB backend available if X.org is enabled"
- `[comment]` "eglfs backend available if OpenGL and EGL are enabled"

#### Vulkan support

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| Vulkan support | `BR2_PACKAGE_QT5BASE_VULKAN` | bool `[manual]` | `[depends BR2_INSTALL_LIBSTDCPP, !BR2_STATIC_LIBS, BR2_TOOLCHAIN_HAS_THREADS]` | `[selects vulkan-headers, vulkan-loader]` |

#### Default QPA platform

| Option | Kconfig symbol | Type | Description |
|---|---|---|---|
| Default QPA platform | `BR2_PACKAGE_QT5BASE_DEFAULT_QPA` | string | Name of the default QPA platform plugin (such as `eglfs`, `linuxfb`, `xcb`); empty uses the build-time default |

#### PrintSupport module

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| printsupport module | `BR2_PACKAGE_QT5BASE_PRINTSUPPORT` | `[auto]` | `[depends BR2_PACKAGE_QT5BASE_WIDGETS]` | Print support, on automatically when Widgets is enabled (`def_bool y`) |

### OpenGL and graphics acceleration

:::note
menuconfig path: `Qt5 → qt5base → gui module → OpenGL support`
:::

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| OpenGL support | `BR2_PACKAGE_QT5BASE_OPENGL` | bool `[manual]` | `[depends BR2_PACKAGE_QT5_GL_AVAILABLE]` | OpenGL main switch |

When the dependency is not met, menuconfig shows:

- `[comment]` "OpenGL support needs an OpenGL-capable backend"

#### OpenGL API

:::note
menuconfig path: `Qt5 → qt5base → gui module → OpenGL support → OpenGL API`
:::

With OpenGL support enabled, **one of two** APIs is chosen (`[choice]`):

| Option | Kconfig symbol | Dependencies | Description |
|---|---|---|---|
| Desktop OpenGL | `BR2_PACKAGE_QT5BASE_OPENGL_DESKTOP` | `[depends BR2_PACKAGE_HAS_LIBGL]` | Desktop OpenGL, needs full libGL |
| OpenGL ES 2.0+ | `BR2_PACKAGE_QT5BASE_OPENGL_ES2` | `[depends BR2_PACKAGE_HAS_LIBGLES]` | Embedded OpenGL ES 2.0, for embedded GPUs such as the RK3576's |

:::tip
On the TaishanPi 3M (RK3576), choose **OpenGL ES 2.0+**: the Mali GPU provides
OpenGL ES, not desktop OpenGL.
:::

#### OpenGL module library

| Option | Kconfig symbol | Type | Description |
|---|---|---|---|
| opengl module | `BR2_PACKAGE_QT5BASE_OPENGL_LIB` | bool `[manual]` | QtOpenGL compatibility library; `[selects WIDGETS]` |

### Fonts and images

:::note
menuconfig path: `Qt5 → qt5base → gui module`
:::

These options inside `gui module` control font rendering and image formats:

| Option | Kconfig symbol | Type | Description |
|---|---|---|---|
| Fontconfig support | `BR2_PACKAGE_QT5BASE_FONTCONFIG` | bool `[manual]` | Fontconfig, finds system fonts automatically |
| HarfBuzz support | `BR2_PACKAGE_QT5BASE_HARFBUZZ` | bool `[manual]` | HarfBuzz text shaping engine for complex scripts |
| GIF support | `BR2_PACKAGE_QT5BASE_GIF` | bool `[manual]` | GIF images |
| JPEG support | `BR2_PACKAGE_QT5BASE_JPEG` | bool `[manual]` | JPEG images; `[selects BR2_PACKAGE_JPEG]` |
| PNG support | `BR2_PACKAGE_QT5BASE_PNG` | bool `[manual]` | PNG images; `[selects BR2_PACKAGE_LIBPNG]` |

:::tip
For most embedded GUI applications, enable at least **PNG support**. Enable
**JPEG support** if the interface shows photos or loads JPEG resources.
**Fontconfig** helps when several fonts are loaded at run time, and
**HarfBuzz** is needed for international applications that show complex
scripts such as Arabic or Thai.
:::

### Other qt5base options

:::note
menuconfig path: `Qt5 → qt5base`
:::

These options are at the qt5base top level, outside the GUI submenu:

| Option | Kconfig symbol | Type | Dependencies | Description |
|---|---|---|---|---|
| syslog support | `BR2_PACKAGE_QT5BASE_SYSLOG` | bool `[manual]` | none | Sends Qt debug output to syslog |
| D-Bus support | `BR2_PACKAGE_QT5BASE_DBUS` | bool `[manual]` | `[depends BR2_TOOLCHAIN_HAS_THREADS, BR2_USE_MMU]` | D-Bus inter-process communication |
| ICU support | `BR2_PACKAGE_QT5BASE_ICU` | bool `[manual]` | `[depends BR2_TOOLCHAIN_GCC_AT_LEAST_4_9, BR2_HOST_GCC_AT_LEAST_4_9]` | ICU library for full Unicode and localization support |
| tslib support | `BR2_PACKAGE_QT5BASE_TSLIB` | bool `[manual]` | none | tslib touch screen calibration library |

When the ICU dependencies are not met, menuconfig shows:

- `[comment]` "icu support needs a toolchain w/ gcc >= 4.9, host gcc >= 4.9"

:::note D-Bus
Many Linux system services use D-Bus. Enable it if the application talks to
system services (such as NetworkManager or BlueZ for Bluetooth) or uses Qt's
notification system.
:::

:::note tslib
tslib handles calibration and input for resistive touch screens. A capacitive
touch screen driven through evdev usually does not need it. For a resistive
touch screen, tslib provides touch calibration.
:::

## QML and Quick modules

QML/Quick is the core of Qt's declarative UI framework. All QML modules
depend on `JSCORE_AVAILABLE`: the toolchain architecture must be arm,
aarch64, i386, x86_64, mipsel or arc, and not ARMv4. The RK3576 is aarch64,
so this is met.

### qt5declarative

The QML engine. menuconfig path: `Qt5 → qt5declarative`

The QML engine is the base of the declarative UI stack: QML parsing, the
JavaScript engine and the basic type system.

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5DECLARATIVE` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |

**Sub-option: quick module**

menuconfig path: `Qt5 → qt5declarative → quick module`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects (conditional) | `BR2_PACKAGE_QT5BASE_OPENGL_LIB` (when `BR2_PACKAGE_QT5BASE_OPENGL` is enabled) |

:::note
The quick module is the core of the Qt Quick scene graph. It pulls in GUI
support, and if OpenGL is enabled it also selects the OpenGL library. Most QML
applications need both qt5declarative and the quick module.
:::

### qt5quickcontrols

Quick Controls 1. menuconfig path: `Qt5 → qt5quickcontrols`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5QUICKCONTROLS` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

### qt5quickcontrols2

Quick Controls 2. menuconfig path: `Qt5 → qt5quickcontrols2`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5QUICKCONTROLS2` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

:::note
Quick Controls 2 replaces Quick Controls 1 with a lighter, faster set of
controls. New projects should use Quick Controls 2.
:::

### qt5quicktimeline

Quick Timeline. menuconfig path: `Qt5 → qt5quicktimeline`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5QUICKTIMELINE` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

:::note
Keyframe-based timeline animation, often used by animations exported from Qt
Design Studio.
:::

### qt5graphicaleffects

Graphical effects. menuconfig path: `Qt5 → qt5graphicaleffects`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5GRAPHICALEFFECTS` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5_GL_AVAILABLE` |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

Without an OpenGL backend, the option is grey in menuconfig with this hint:

```text
comment "qt5graphicaleffects needs an OpenGL-capable backend"
    depends on BR2_PACKAGE_QT5JSCORE_AVAILABLE
    depends on !BR2_PACKAGE_QT5_GL_AVAILABLE
```

:::note
GPU-accelerated visual effects such as blur, shadows and gradients. Needs an
OpenGL backend; on the RK3576 the Mali GPU driver provides it.
:::

### qt5lottie

Lottie animation. menuconfig path: `Qt5 → qt5lottie`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5LOTTIE` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

:::note
Plays Bodymovin (Lottie) vector animations, often UI animations exported from
Adobe After Effects.
:::

## Multimedia and graphics

### qt5multimedia

Multimedia framework. menuconfig path: `Qt5 → qt5multimedia`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5MULTIMEDIA` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects | `BR2_PACKAGE_QT5BASE_NETWORK` |
| selects (conditional) | `BR2_PACKAGE_QT5BASE_OPENGL_LIB` (when `BR2_PACKAGE_QT5BASE_OPENGL` is enabled) |

:::note
Audio playback and recording, video playback and camera access. Pulls in GUI
and NETWORK, and with OpenGL enabled also the OpenGL library for accelerated
video rendering. On the RK3576, hardware decoding works together with the
GStreamer backend.
:::

### qt53d

3D rendering. menuconfig path: `Qt5 → qt53d`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT53D` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| depends on | `BR2_PACKAGE_QT5_GL_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

Without an OpenGL backend, menuconfig shows this grey hint:

```text
comment "qt53d module needs an OpenGL-capable backend"
    depends on BR2_PACKAGE_QT5JSCORE_AVAILABLE
    depends on !BR2_PACKAGE_QT5_GL_AVAILABLE
```

:::note
3D scene rendering with mesh loading, materials, lighting and animation.
Depends on both JSCORE and OpenGL, and pulls in declarative and quick for 3D
in QML.
:::

### qt5svg

SVG support. menuconfig path: `Qt5 → qt5svg`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SVG` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |

:::note
Loads and renders SVG images. No other dependencies; pulls in GUI only.
:::

### qt5imageformats

Extra image formats. menuconfig path: `Qt5 → qt5imageformats`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5IMAGEFORMATS` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |

:::note
Adds read and write support for TIFF, MNG, TGA, WBMP and other image formats.
:::

### qt5charts

Charts. menuconfig path: `Qt5 → qt5charts`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5CHARTS` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects | `BR2_PACKAGE_QT5BASE_WIDGETS` |

:::note
Line, bar, pie and other chart widgets. Pulls in GUI and Widgets.
:::

## Networking and communication

### qt5websockets

WebSocket. menuconfig path: `Qt5 → qt5websockets`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WEBSOCKETS` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_NETWORK` |

### qt5webchannel

Web channel. menuconfig path: `Qt5 → qt5webchannel`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WEBCHANNEL` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5WEBSOCKETS` |

:::note
**Important:** enabling qt5webchannel pulls in qt5websockets. This implicit
dependency is easy to miss: selecting webchannel in menuconfig selects
websockets as well.
:::

### qt5mqtt

MQTT. menuconfig path: `Qt5 → qt5mqtt`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5MQTT` |
| Type | bool |

:::note
MQTT client for IoT use. No other dependencies.
:::

### qt5coap

CoAP. menuconfig path: `Qt5 → qt5coap`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5COAP` |
| Type | bool |

:::note
CoAP (Constrained Application Protocol) client for resource-constrained IoT
devices. No other dependencies.
:::

### qt5remoteobjects

Remote objects. menuconfig path: `Qt5 → qt5remoteobjects`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5REMOTEOBJECTS` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_NETWORK` |

:::note
Shares Qt objects between processes or devices over TCP or local sockets.
:::

### qt5knx

KNX. menuconfig path: `Qt5 → qt5knx`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5KNX` |
| Type | bool |

:::note
KNX building automation protocol. No other dependencies.
:::

### qt5opcua

OPC UA. menuconfig path: `Qt5 → qt5opcua`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5OPCUA` |
| Type | bool |

:::note
OPC UA industrial communication protocol for industrial automation. No other
dependencies.
:::

## Hardware interfaces

### qt5serialport

Serial port. menuconfig path: `Qt5 → qt5serialport`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SERIALPORT` |
| Type | bool |

:::note
Cross-platform serial port API. No other dependencies. On the RK3576 it
accesses UART devices.
:::

### qt5serialbus

Serial bus. menuconfig path: `Qt5 → qt5serialbus`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SERIALBUS` |
| Type | bool |
| depends on | `BR2_TOOLCHAIN_HEADERS_AT_LEAST_3_6` |
| selects | `BR2_PACKAGE_QT5SERIALPORT` |

When the toolchain kernel headers are older than 3.6, menuconfig shows this
grey hint:

```text
comment "qt5serialbus needs headers >= 3.6"
    depends on !BR2_TOOLCHAIN_HEADERS_AT_LEAST_3_6
```

:::note
**Important:** enabling qt5serialbus pulls in qt5serialport. The module
supports industrial serial bus protocols such as CAN and Modbus. The RK3576
toolchain headers are far newer than 3.6, so the dependency is met.
:::

### qt5sensors

Sensors. menuconfig path: `Qt5 → qt5sensors`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SENSORS` |
| Type | bool |

:::note
One interface for hardware sensors such as accelerometers, gyroscopes and
light sensors. No other dependencies.
:::

### qt5connectivity

Bluetooth and NFC. menuconfig path: `Qt5 → qt5connectivity`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5CONNECTIVITY` |
| Type | bool |
| depends on | `BR2_PACKAGE_NEARD` or `BR2_PACKAGE_BLUEZ5_UTILS` |
| selects | `BR2_PACKAGE_QT5BASE_CONCURRENT` |
| selects | `BR2_PACKAGE_QT5BASE_DBUS` |

When neither neard nor bluez5_utils is enabled, menuconfig shows this grey
hint:

```text
comment "qt5connectivity needs neard and/or bluez5_utils"
    depends on !BR2_PACKAGE_NEARD && !BR2_PACKAGE_BLUEZ5_UTILS
```

:::note
Bluetooth (classic and BLE) and NFC. Needs neard (NFC) or bluez5_utils
(Bluetooth), and pulls in Concurrent and D-Bus.
:::

### qt5location

Location. menuconfig path: `Qt5 → qt5location`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5LOCATION` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |

:::note
Positioning, maps and route navigation. Pulls in GUI.
:::

## Web engines

The web engines are the heaviest Qt modules, with strict dependencies. The
RK3576 aarch64 glibc toolchain meets most of them, but the GPU driver must
provide full OpenGL and EGL support.

### qt5webengine

Chromium-based browser engine. menuconfig path: `Qt5 → qt5webengine`

**Dependencies (all required):**

| Dependency | Description |
|---|---|
| `BR2_PACKAGE_QT5_GL_AVAILABLE` | An OpenGL backend |
| `BR2_PACKAGE_QT5_EGL_AVAILABLE` | An EGL backend |
| `BR2_PACKAGE_HAS_UDEV` | udev device management |
| `BR2_TOOLCHAIN_USES_GLIBC` | A glibc toolchain (musl and uclibc are not supported) |
| `BR2_TOOLCHAIN_GCC_AT_LEAST_8` | GCC 8 or later |
| `BR2_HOST_GCC_AT_LEAST_4_9` | Host GCC 4.9 or later |
| `BR2_SHARED_LIBS` | Shared libraries |
| `BR2_TOOLCHAIN_HAS_THREADS` | Toolchain with threads |
| `BR2_USE_WCHAR` | Toolchain with wide characters |

When the dependencies are not met, menuconfig shows these grey hints:

```text
comment "qt5webengine needs udev /dev management and a glibc toolchain w/ gcc >= 8, host gcc >= 4.9, wchar, threads, dynamic library"
comment "qt5webengine needs an OpenGL and EGL-capable backend"
```

**External packages selected automatically:**

| Package | Description |
|---|---|
| `host-nodejs` | Node.js, needed at build time |
| `ffmpeg` | Audio and video codecs |
| `lcms2` | Color management |
| `libevent` | Event library |
| `libglib2` | GLib base library |
| `libnss` | Network Security Services |
| `libvpx` | VP8/VP9 video codecs |
| `libxkbcommon` | Keyboard mapping |
| `libxml2` | XML parsing |
| `libxslt` | XSLT transformations |
| `minizip` | ZIP compression |
| `opus` | Audio codec |
| `re2` | Regular expression engine |
| `snappy` | Fast compression |
| `webp` | WebP image format |

**Qt options selected automatically:**

| Qt option | Description |
|---|---|
| `BR2_PACKAGE_QT5BASE_DBUS` | D-Bus support |
| `BR2_PACKAGE_QT5BASE_EGLFS` | EGL full-screen platform plugin |
| `BR2_PACKAGE_QT5BASE_FONTCONFIG` | Font configuration |
| `BR2_PACKAGE_QT5BASE_HARFBUZZ` | Text shaping engine |
| `BR2_PACKAGE_QT5BASE_JPEG` | JPEG images |
| `BR2_PACKAGE_QT5BASE_ICU` | ICU |
| `BR2_PACKAGE_QT5BASE_GUI` | GUI |
| `BR2_PACKAGE_QT5BASE_PNG` | PNG images |
| `BR2_PACKAGE_QT5BASE_WIDGETS` | Widgets |
| `BR2_PACKAGE_QT5DECLARATIVE` | QML engine |
| `BR2_PACKAGE_QT5DECLARATIVE_QUICK` | Quick module |
| `BR2_PACKAGE_QT5QUICKCONTROLS` | Quick Controls 1 |
| `BR2_PACKAGE_QT5QUICKCONTROLS2` | Quick Controls 2 |
| `BR2_PACKAGE_QT5WEBCHANNEL` | Web channel |

:::note
**Important:** qt5webengine has the longest dependency chain. Enabling it
pulls in about 15 external libraries and 14 Qt options, and since webchannel
pulls in websockets, the actual impact is larger. The build usually takes 1 to
3 hours, depending on the host.
:::

**Sub-options:**

menuconfig path: `Qt5 → qt5webengine → Enable proprietary codecs`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WEBENGINE_PROPRIETARY_CODECS` |
| Type | bool |

:::note
Enables proprietary codecs such as H.264, H.265 and AAC. Check license
compliance.
:::

menuconfig path: `Qt5 → qt5webengine → Enable ALSA`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WEBENGINE_ALSA` |
| Type | bool |
| selects | `BR2_PACKAGE_ALSA_LIB` |

:::note
Enables the ALSA audio backend and pulls in alsa-lib.
:::

### qt5webkit

WebKit engine. menuconfig path: `Qt5 → qt5webkit`

**Dependencies:**

| Dependency | Description |
|---|---|
| `BR2_SHARED_LIBS` | Shared libraries |
| `BR2_PACKAGE_QT5JSCORE_AVAILABLE` | JSCORE available |
| `BR2_TOOLCHAIN_GCC_AT_LEAST_4_9` | GCC 4.9 or later |
| `BR2_HOST_GCC_AT_LEAST_4_9` | Host GCC 4.9 or later |
| `BR2_TOOLCHAIN_HAS_THREADS` | Toolchain with threads |
| Not `BR2_BINFMT_FLAT` | The flat binary format is not supported |
| Not MIPS soft float | MIPS soft float configurations are not supported |

When the dependencies are not met, menuconfig shows this grey hint:

```text
comment "qt5webkit needs a toolchain w/ dynamic library, gcc >= 4.9, host gcc >= 4.9, threads"
```

**External packages selected automatically:**

| Package | Description |
|---|---|
| `gstreamer1` | GStreamer multimedia framework |
| `gst1-plugins-base` | GStreamer base plugins |
| `icu` | ICU library |
| `jpeg` | JPEG library |
| `leveldb` | LevelDB key-value store |
| `libpng` | PNG library |
| `openssl` | OpenSSL crypto library |
| `libxml2` | XML parsing |
| `libxslt` | XSLT transformations |
| `sqlite` | SQLite database |
| `webp` | WebP image format |
| `woff2` | WOFF2 font format |

**Qt options selected automatically:**

| Qt option | Description |
|---|---|
| `BR2_PACKAGE_QT5BASE_ICU` | ICU |
| `BR2_PACKAGE_QT5BASE_GUI` | GUI |
| `BR2_PACKAGE_QT5BASE_WIDGETS` | Widgets |
| `BR2_PACKAGE_QT5LOCATION` | Location |
| `BR2_PACKAGE_QT5SENSORS` | Sensors |
| `BR2_PACKAGE_QT5WEBCHANNEL` | Web channel |

:::note
qt5webkit is the older web engine, based on WebKit. It is lighter than
qt5webengine but has fewer features and weaker security than the Chromium
engine. It pulls in qt5location and qt5sensors.
:::

### qt5webview

Web view. menuconfig path: `Qt5 → qt5webview`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WEBVIEW` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5WEBENGINE` |

When qt5webengine is not enabled, menuconfig shows this grey hint:

```text
comment "qt5webview needs qt5webengine module"
    depends on !BR2_PACKAGE_QT5WEBENGINE
```

:::note
A lightweight component for showing web content, with qt5webengine as the
backend. The option appears only after qt5webengine is enabled.
:::

## Tools and utilities

### qt5tools

Development tools. menuconfig path: `Qt5 → qt5tools`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS` |
| Type | bool |

qt5tools itself has no other dependencies; its sub-options have their own.

**Sub-options:**

menuconfig path: `Qt5 → qt5tools → linguist tools`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_LINGUIST_TOOLS` |
| Type | bool |

Translation tools such as `lrelease` and `lupdate`.

menuconfig path: `Qt5 → qt5tools → qdoc tool`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_QDOC_TOOL` |
| Type | bool |
| depends on | `BR2_PACKAGE_LLVM` (needs LLVM/Clang) |

Documentation generator, depends on LLVM. Rarely used on embedded systems.

menuconfig path: `Qt5 → qt5tools → pixeltool`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_PIXELTOOL` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects | `BR2_PACKAGE_QT5BASE_WIDGETS` |
| selects | `BR2_PACKAGE_QT5BASE_PNG` |

Pixel-level screen magnifier; pulls in GUI, Widgets and PNG.

menuconfig path: `Qt5 → qt5tools → qtdiag`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_QTDIAG` |
| Type | bool |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |

Qt diagnostics tool: prints run-time information on platform plugins, OpenGL,
fonts and more. Useful for debugging.

menuconfig path: `Qt5 → qt5tools → qtpaths`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_QTPATHS` |
| Type | bool |

Command-line tool that queries Qt standard paths (installation directory,
plugin directory and others).

menuconfig path: `Qt5 → qt5tools → qtplugininfo`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5TOOLS_QTPLUGININFO` |
| Type | bool |

Command-line tool that queries Qt plugin metadata.

### qt5virtualkeyboard

Virtual keyboard. menuconfig path: `Qt5 → qt5virtualkeyboard`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5VIRTUALKEYBOARD` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |
| selects | `BR2_PACKAGE_QT5SVG` |

:::note
On-screen keyboard for touch screens; pulls in declarative, quick and svg.
Useful on embedded touch devices without a physical keyboard, such as an
RK3576 board with a touch screen.
:::

**Sub-options:**

menuconfig path: `Qt5 → qt5virtualkeyboard → language layouts`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5VIRTUALKEYBOARD_LANGUAGE_LAYOUTS` |
| Type | string |
| Default | `"en_GB"` |

The keyboard layouts to include, separated by spaces. For example
`"en_GB zh_CN"` includes the English and Chinese layouts.

menuconfig path: `Qt5 → qt5virtualkeyboard → handwriting`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5VIRTUALKEYBOARD_HANDWRITING` |
| Type | bool |

Enables handwriting recognition input.

menuconfig path: `Qt5 → qt5virtualkeyboard → arrow key navigation`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5VIRTUALKEYBOARD_ARROW_KEY_NAVIGATION` |
| Type | bool |

Enables arrow key navigation, for use without a touch screen.

### qt5xmlpatterns

XML patterns. menuconfig path: `Qt5 → qt5xmlpatterns`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5XMLPATTERNS` |
| Type | bool |

:::note
XPath, XQuery, XSLT and XML Schema validation. No other dependencies.
:::

### qt5script

Script engine, deprecated. menuconfig path: `Qt5 → qt5script`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SCRIPT` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |

:::warning Deprecated
The Qt Script module is deprecated; new projects should use QML/JavaScript.
It is kept only for compatibility with old code.
:::

### qt5scxml

State machine XML. menuconfig path: `Qt5 → qt5scxml`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SCXML` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |

:::note
SCXML state machines, usable as declarative state machines in QML. Pulls in
declarative.
:::

### qt5doc

Documentation and examples. menuconfig path: `Qt5 → qt5doc`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5DOC` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5JSCORE_AVAILABLE` |
| selects | `BR2_PACKAGE_QT5BASE_EXAMPLES` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE` |
| selects | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` |

:::note
Installs the Qt documentation and examples. This makes the image much
larger; usually enabled only during development.
:::

### qt5speech

Speech synthesis. menuconfig path: `Qt5 → qt5speech`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5SPEECH` |
| Type | bool |

:::note
Text-to-speech (TTS). No required dependencies; flite or speech-dispatcher can
be added as the backend engine.
:::

### qt5enginio

Cloud backend, deprecated. menuconfig path: `Qt5 → qt5enginio`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5ENGINIO` |
| Type | bool |
| selects | `BR2_PACKAGE_OPENSSL` |
| selects | `BR2_PACKAGE_QT5BASE_GUI` |
| selects | `BR2_PACKAGE_QT5BASE_NETWORK` |

:::warning Deprecated
Qt Cloud Services (Enginio) has been shut down. The module is kept only for
historical compatibility and should not be used in new projects. It pulls in
OpenSSL, GUI and NETWORK.
:::

## Wayland and X11 support

### qt5wayland

Wayland platform support. menuconfig path: `Qt5 → qt5wayland`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WAYLAND` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5_GL_AVAILABLE` |
| selects | `BR2_PACKAGE_WAYLAND` |

Without an OpenGL backend, menuconfig shows this grey hint:

```text
comment "qt5wayland needs an OpenGL-capable backend"
    depends on !BR2_PACKAGE_QT5_GL_AVAILABLE
```

**Sub-option:**

menuconfig path: `Qt5 → qt5wayland → compositor`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5WAYLAND_COMPOSITOR` |
| Type | bool |

:::note Experimental
Enables Qt Wayland Compositor, for writing Wayland compositors with Qt. The
feature is marked experimental; use it with care in production.
:::

:::note RK3576
The RK3576 Mali GPU driver supports both Wayland and X11. With Weston as the
Wayland compositor, enable qt5wayland to run Qt applications as Wayland
clients. qt5wayland pulls in the wayland library.
:::

### qt5x11extras

X11 extras. menuconfig path: `Qt5 → qt5x11extras`

| Property | Value |
|---|---|
| Config symbol | `BR2_PACKAGE_QT5X11EXTRAS` |
| Type | bool |
| depends on | `BR2_PACKAGE_QT5BASE_XCB` |
| selects | `BR2_PACKAGE_QT5BASE_WIDGETS` |

:::note
X11-specific APIs (such as the Display handle and screen information).
Available only with the XCB (X11) platform plugin, and pulls in Widgets. Not
needed on a Wayland system.
:::

## GPU driver dependencies

The RK3576 has a Mali G52 MC3 GPU. Qt's OpenGL and EGL modules depend on a
correctly configured GPU driver. How the GPU driver options relate to the Qt
modules:

### Key options

| Option | Description | Affected modules |
|---|---|---|
| `BR2_PACKAGE_QT5_GL_AVAILABLE` | Whether an OpenGL backend is available | qt5graphicaleffects, qt53d, qt5wayland, qt5webengine |
| `BR2_PACKAGE_QT5_EGL_AVAILABLE` | Whether EGL is available | qt5webengine |
| `BR2_PACKAGE_QT5BASE_OPENGL` | Whether OpenGL is enabled | Conditional selects of qt5declarative (quick) and qt5multimedia |
| `BR2_PACKAGE_QT5BASE_OPENGL_LIB` | OpenGL library | Pulled in conditionally by the quick module and multimedia |
| `BR2_PACKAGE_QT5BASE_EGLFS` | EGL full-screen platform plugin | Pulled in by qt5webengine |

### Recommended configuration for RK3576

With the Mali G52 GPU driver on the RK3576, these options are usually met:

```text
BR2_PACKAGE_QT5_GL_AVAILABLE=y             # provided by the Mali driver
BR2_PACKAGE_QT5_EGL_AVAILABLE=y            # provided by the Mali driver
BR2_PACKAGE_QT5BASE_OPENGL=y               # recommended
BR2_PACKAGE_QT5BASE_OPENGL_LIB=y           # recommended
BR2_PACKAGE_QT5BASE_EGLFS=y                # recommended embedded display setup
```

:::note
If the Mali GPU driver is not installed or configured correctly, all modules
that depend on an OpenGL backend (qt5graphicaleffects, qt53d, qt5wayland,
qt5webengine) are grey and cannot be selected in menuconfig.
:::

## Module dependency tree

This ASCII tree shows the `selects` (pulled in automatically) and
`depends on` (prerequisite) relations between the Qt5 modules. `→` means
selects, `⇐` means depends on.

```text
qt5base (core)
├── GUI backends
│   ├── linuxfb          ── software framebuffer
│   ├── eglfs            ── EGL full screen (recommended for embedded)
│   └── xcb              ── X11 window system
├── OpenGL API [choice]
│   ├── Desktop OpenGL   ⇐ needs libGL (usually not available on embedded)
│   └── OpenGL ES 2.0+   ⇐ needs libGLES (choose this for the RK3576 Mali GPU)
├── Image formats [independent bool]
│   ├── gif
│   ├── jpeg
│   └── png
├── Database drivers [independent bool]
│   ├── mysql
│   ├── psql
│   └── sqlite (none/qt/system) [choice]
├── Font engines [independent bool]
│   ├── fontconfig
│   └── harfbuzz
├── Feature modules [independent bool]
│   ├── concurrent
│   ├── dbus
│   ├── gui
│   ├── network (+openssl/+libproxy)
│   ├── printsupport
│   ├── widgets
│   ├── icu
│   ├── tslib
│   └── examples
│
├─── QML / Quick module chain ⇐ JSCORE_AVAILABLE
│   │
│   ├── qt5declarative
│   │   → gui
│   │   └── quick module
│   │       → gui
│   │       → opengl_lib (condition: opengl enabled)
│   │
│   ├── qt5quickcontrols ─────→ declarative + quick
│   ├── qt5quickcontrols2 ────→ declarative + quick
│   ├── qt5quicktimeline ─────→ declarative + quick
│   ├── qt5lottie ────────────→ declarative + quick
│   │
│   ├── qt5graphicaleffects ──→ declarative + quick
│   │   ⇐ OPENGL_AVAILABLE (extra dependency)
│   │
│   └── qt5virtualkeyboard ──→ declarative + quick + svg
│
├─── 3D / graphics ⇐ JSCORE_AVAILABLE + OPENGL_AVAILABLE
│   └── qt53d ────────────────→ gui + declarative + quick
│
├─── Multimedia and graphics
│   ├── qt5multimedia ────────→ gui + network (+opengl_lib conditional)
│   ├── qt5svg ───────────────→ gui
│   ├── qt5imageformats ──────→ gui
│   └── qt5charts ────────────→ gui + widgets
│
├─── Networking and communication
│   ├── qt5websockets ────────→ network
│   ├── qt5webchannel ────────→ websockets (→ network)
│   ├── qt5mqtt               (no other dependencies)
│   ├── qt5coap               (no other dependencies)
│   ├── qt5remoteobjects ─────→ network
│   ├── qt5knx                (no other dependencies)
│   └── qt5opcua              (no other dependencies)
│
├─── Hardware interfaces
│   ├── qt5serialport         (no other dependencies)
│   ├── qt5serialbus ─────────→ serialport
│   │   ⇐ TOOLCHAIN_HEADERS ≥ 3.6
│   ├── qt5sensors            (no other dependencies)
│   ├── qt5connectivity ──────→ concurrent + dbus
│   │   ⇐ neard or bluez5_utils
│   └── qt5location ──────────→ gui
│
├─── Web engines
│   ├── qt5webengine ─────────→ [15 external libraries] + dbus + eglfs + fontconfig
│   │   │                       + harfbuzz + jpeg + icu + gui + png + widgets
│   │   │                       + declarative + quick + quickcontrols
│   │   │                       + quickcontrols2 + webchannel (→ websockets)
│   │   ⇐ glibc + gcc≥8 + udev + GL + EGL + dynamic + threads + wchar
│   │   ├── proprietary codecs (sub-option)
│   │   └── alsa ─────────────→ alsa-lib
│   │
│   ├── qt5webkit ────────────→ [12 external libraries] + icu + gui + widgets
│   │   │                       + location + sensors + webchannel (→ websockets)
│   │   ⇐ dynamic + JSCORE + gcc≥4.9 + threads
│   │
│   └── qt5webview
│       ⇐ qt5webengine (must be enabled first)
│
├─── Tools and utilities
│   ├── qt5tools              (no other dependencies)
│   │   ├── linguist_tools
│   │   ├── qdoc_tool ⇐ LLVM
│   │   ├── pixeltool ────────→ gui + widgets + png
│   │   ├── qtdiag ───────────→ gui
│   │   ├── qtpaths
│   │   └── qtplugininfo
│   ├── qt5xmlpatterns        (no other dependencies)
│   ├── qt5script ⇐ JSCORE   (deprecated)
│   ├── qt5scxml ─────────────→ declarative
│   │   ⇐ JSCORE
│   ├── qt5doc ───────────────→ examples + declarative + quick
│   │   ⇐ JSCORE
│   ├── qt5speech             (no other dependencies)
│   └── qt5enginio ───────────→ openssl + gui + network (deprecated)
│
├─── Display server support
│   ├── qt5wayland ───────────→ wayland
│   │   ⇐ OPENGL_AVAILABLE
│   │   └── compositor (sub-option, experimental)
│   └── qt5x11extras ─────────→ widgets
│     platform plugin
│
└─── Cross-module selection chains (key paths)
    ├── webchannel → websockets → network
    ├── serialbus → serialport
    ├── webengine → quickcontrols + quickcontrols2 → declarative + quick
    ├── webengine → webchannel → websockets → network
    ├── webkit → location + sensors + webchannel → websockets
    ├── virtualkeyboard → declarative + quick + svg → gui
    └── connectivity → concurrent + dbus
```

## Complete menuconfig list

All 37 user-visible Qt5 extension module entries, in alphabetical order, with
their menuconfig symbol, section on this page and key notes. Internal helper
packages (such as qt5webengine-chromium and qt5webengine-chromium-catapult)
are not listed.

36 of them are separate top-level module packages; the 37th is the
`quick module` sub-option of `qt5declarative`
(`BR2_PACKAGE_QT5DECLARATIVE_QUICK`), which is a separate entry in menuconfig
under `Qt5 → qt5declarative → quick module`.

| No. | Module | menuconfig symbol | Section | Key notes |
|---|---|---|---|---|
| 1 | qt53d | `BR2_PACKAGE_QT53D` | [Multimedia and graphics](#multimedia-and-graphics) | depends JSCORE + OPENGL_AVAILABLE; selects gui + declarative + quick |
| 2 | qt5charts | `BR2_PACKAGE_QT5CHARTS` | [Multimedia and graphics](#multimedia-and-graphics) | selects gui + widgets |
| 3 | qt5coap | `BR2_PACKAGE_QT5COAP` | [Networking and communication](#networking-and-communication) | no other dependencies; CoAP IoT protocol |
| 4 | qt5connectivity | `BR2_PACKAGE_QT5CONNECTIVITY` | [Hardware interfaces](#hardware-interfaces) | depends neard or bluez5_utils; selects concurrent + dbus |
| 5 | qt5declarative | `BR2_PACKAGE_QT5DECLARATIVE` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE; selects gui; has the quick module sub-option |
| 6 | qt5declarative (quick) | `BR2_PACKAGE_QT5DECLARATIVE_QUICK` | [QML and Quick](#qml-and-quick-modules) | qt5declarative sub-option; selects gui; conditionally selects opengl_lib |
| 7 | qt5doc | `BR2_PACKAGE_QT5DOC` | [Tools and utilities](#tools-and-utilities) | depends JSCORE; selects examples + declarative + quick |
| 8 | qt5enginio | `BR2_PACKAGE_QT5ENGINIO` | [Tools and utilities](#tools-and-utilities) | **deprecated**; selects openssl + gui + network |
| 9 | qt5graphicaleffects | `BR2_PACKAGE_QT5GRAPHICALEFFECTS` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE + OPENGL_AVAILABLE; selects declarative + quick |
| 10 | qt5imageformats | `BR2_PACKAGE_QT5IMAGEFORMATS` | [Multimedia and graphics](#multimedia-and-graphics) | selects gui; adds TIFF, MNG, TGA and other formats |
| 11 | qt5knx | `BR2_PACKAGE_QT5KNX` | [Networking and communication](#networking-and-communication) | no other dependencies; KNX building automation protocol |
| 12 | qt5location | `BR2_PACKAGE_QT5LOCATION` | [Hardware interfaces](#hardware-interfaces) | selects gui; positioning and maps |
| 13 | qt5lottie | `BR2_PACKAGE_QT5LOTTIE` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE; selects declarative + quick |
| 14 | qt5mqtt | `BR2_PACKAGE_QT5MQTT` | [Networking and communication](#networking-and-communication) | no other dependencies; MQTT IoT protocol |
| 15 | qt5multimedia | `BR2_PACKAGE_QT5MULTIMEDIA` | [Multimedia and graphics](#multimedia-and-graphics) | selects gui + network; conditionally selects opengl_lib |
| 16 | qt5opcua | `BR2_PACKAGE_QT5OPCUA` | [Networking and communication](#networking-and-communication) | no other dependencies; OPC UA industrial protocol |
| 17 | qt5quickcontrols | `BR2_PACKAGE_QT5QUICKCONTROLS` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE; selects declarative + quick |
| 18 | qt5quickcontrols2 | `BR2_PACKAGE_QT5QUICKCONTROLS2` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE; selects declarative + quick; recommended over controls 1 |
| 19 | qt5quicktimeline | `BR2_PACKAGE_QT5QUICKTIMELINE` | [QML and Quick](#qml-and-quick-modules) | depends JSCORE; selects declarative + quick |
| 20 | qt5remoteobjects | `BR2_PACKAGE_QT5REMOTEOBJECTS` | [Networking and communication](#networking-and-communication) | selects network; object sharing between processes |
| 21 | qt5script | `BR2_PACKAGE_QT5SCRIPT` | [Tools and utilities](#tools-and-utilities) | **deprecated**; depends JSCORE |
| 22 | qt5scxml | `BR2_PACKAGE_QT5SCXML` | [Tools and utilities](#tools-and-utilities) | depends JSCORE; selects declarative |
| 23 | qt5sensors | `BR2_PACKAGE_QT5SENSORS` | [Hardware interfaces](#hardware-interfaces) | no other dependencies; one interface for sensors |
| 24 | qt5serialbus | `BR2_PACKAGE_QT5SERIALBUS` | [Hardware interfaces](#hardware-interfaces) | depends headers >= 3.6; selects serialport; CAN/Modbus |
| 25 | qt5serialport | `BR2_PACKAGE_QT5SERIALPORT` | [Hardware interfaces](#hardware-interfaces) | no other dependencies; serial communication |
| 26 | qt5speech | `BR2_PACKAGE_QT5SPEECH` | [Tools and utilities](#tools-and-utilities) | no required dependencies; optional flite/speechd backend |
| 27 | qt5svg | `BR2_PACKAGE_QT5SVG` | [Multimedia and graphics](#multimedia-and-graphics) | selects gui; SVG rendering |
| 28 | qt5tools | `BR2_PACKAGE_QT5TOOLS` | [Tools and utilities](#tools-and-utilities) | no other dependencies; 6 tool sub-options |
| 29 | qt5virtualkeyboard | `BR2_PACKAGE_QT5VIRTUALKEYBOARD` | [Tools and utilities](#tools-and-utilities) | depends JSCORE; selects declarative + quick + svg; language and handwriting sub-options |
| 30 | qt5wayland | `BR2_PACKAGE_QT5WAYLAND` | [Wayland and X11](#wayland-and-x11-support) | depends OPENGL_AVAILABLE; selects wayland; compositor sub-option |
| 31 | qt5webchannel | `BR2_PACKAGE_QT5WEBCHANNEL` | [Networking and communication](#networking-and-communication) | selects websockets (implicit chain) |
| 32 | qt5webengine | `BR2_PACKAGE_QT5WEBENGINE` | [Web engines](#web-engines) | most dependencies; selects 15 external libraries + 14 Qt options; codecs and alsa sub-options |
| 33 | qt5webkit | `BR2_PACKAGE_QT5WEBKIT` | [Web engines](#web-engines) | selects 12 external libraries + location + sensors + webchannel |
| 34 | qt5websockets | `BR2_PACKAGE_QT5WEBSOCKETS` | [Networking and communication](#networking-and-communication) | selects network; WebSocket protocol |
| 35 | qt5webview | `BR2_PACKAGE_QT5WEBVIEW` | [Web engines](#web-engines) | depends qt5webengine; lightweight web display |
| 36 | qt5x11extras | `BR2_PACKAGE_QT5X11EXTRAS` | [Wayland and X11](#wayland-and-x11-support) | depends XCB; selects widgets |
| 37 | qt5xmlpatterns | `BR2_PACKAGE_QT5XMLPATTERNS` | [Tools and utilities](#tools-and-utilities) | no other dependencies; XPath/XQuery/XSLT |

:::note Count check
The table has 37 rows. Rows 1 to 5 and 7 to 37 are the 36 separate top-level
module packages (alphabetically: qt53d, qt5charts, qt5coap, qt5connectivity,
qt5declarative, qt5doc, qt5enginio, qt5graphicaleffects, qt5imageformats,
qt5knx, qt5location, qt5lottie, qt5mqtt, qt5multimedia, qt5opcua,
qt5quickcontrols, qt5quickcontrols2, qt5quicktimeline, qt5remoteobjects,
qt5script, qt5scxml, qt5sensors, qt5serialbus, qt5serialport, qt5speech,
qt5svg, qt5tools, qt5virtualkeyboard, qt5wayland, qt5webchannel,
qt5webengine, qt5webkit, qt5websockets, qt5webview, qt5x11extras,
qt5xmlpatterns). Row 6 is the `quick module` sub-option of `qt5declarative`,
a separate entry in menuconfig. In total, 37 user-visible menuconfig entries.
:::
