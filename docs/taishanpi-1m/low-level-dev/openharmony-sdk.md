---
title: Build OpenHarmony 4.0
sidebar_label: OpenHarmony SDK
description: Fetch OpenHarmony 4.0 Release, apply the LCKFB TaishanPi patch, build it in Docker and flash it to the TaishanPi 1M.
---

# Build OpenHarmony 4.0

**Applies to:** OpenHarmony 4.0 Release with the LCKFB patch, built in Docker on an Ubuntu 20.04 host · **Source:** [LCKFB wiki: OpenHarmony 4.0 SDK compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation.html)

This page builds OpenHarmony 4.0 for the JLCLab TaishanPi 1M. The wiki page is version 1.0 of 2024-08-20. Release notes of OpenHarmony 4.0: [OpenHarmony-v4.0-release.md](https://gitee.com/openharmony/docs/blob/master/zh-cn/release-notes/OpenHarmony-v4.0-release.md).

## Get the sources

On the Linux build host:

```
mkdir -p OpenHarmony-v4.0-Release && cd OpenHarmony-v4.0-Release
repo init -u https://gitee.com/openharmony/manifest -b refs/tags/OpenHarmony-v4.0-Release --no-repo-verify
repo sync -c
repo forall -c 'git lfs pull'
```

These commands fetch exactly the released sources. Other revisions make the patch fail to apply.

## Apply the patch

1. Download the TaishanPi patch from the vendor download center (see [Downloads](../downloads.md)).
2. Copy it to a directory on the build host.
3. Unpack it and copy it over the OpenHarmony tree:

```
# Unpack the patch
tar zxvf OpenHarmony-v4.0-Release-xxxx.tar.gz
# Copy it over OpenHarmony-v4.0-Release
cp -arfP OpenHarmony-v4.0-Release-xxx/* /home/test/OpenHarmony-v4.0-Release/
```

`/home/test/OpenHarmony-v4.0-Release` is the OpenHarmony directory on the wiki author's host; use your own.

## Build host

Recommended:

- Ubuntu 20.04 LTS
- 64-bit CPU
- At least 12 GB of RAM
- At least 512 GB of disk space

Install Docker:

```
sudo apt install docker.io
```

Pull the build image:

```
sudo docker pull swr.cn-south-1.myhuaweicloud.com/openharmony-docker/openharmony-docker:1.0.0
```

If that fails, use this image instead:

```
sudo docker pull swr.cn-south-1.myhuaweicloud.com/openharmony-docker/docker_oh_standard:3.2
```

## Build

The build runs in Docker, which avoids errors caused by changes on the Linux host.

### Create the container

If the source tree is `/work/OpenHamrony-v4.0-Release`:

```
sudo docker run -it -v /work/OpenHamrony-v4.0-Release:/home/openharmony swr.cn-south-1.myhuaweicloud.com/openharmony-docker/openharmony-docker:1.0.0
```

With the 3.2 image, use it here as well:

```
sudo docker run -it -v /work/OpenHamrony-v4.0-Release:/home/openharmony swr.cn-south-1.myhuaweicloud.com/openharmony-docker/docker_oh_standard:3.2
```

`/work/OpenHamrony-v4.0-Release` is the source path on the host; `/home/openharmony` is where it appears in the container.

### Install the build tools

In the container:

```
# Go to the OpenHarmony directory in the container
cd /home/openharmony
# Download the build tools
./build/prebuilts_download.sh
```

Install the `hb` tool:

```
# Go to the OpenHarmony directory in the container
cd /home/openharmony
# Install hb and related tools
pip3 install build/hb
# If pip3 install build/hb has no effect, run this instead (also installs hb)
python3 -m pip install --user build/lite
```

Run the last command only if `pip3 install build/hb` has no effect.

### Select the product

```
# Go to the OpenHarmony directory in the container
cd /home/openharmony
# Set the OpenHarmony root directory
hb set -root .
```

Choose `standard` with the arrow keys and press Enter, then choose `tspi_rk3566` and press Enter.

### Run the build

Full build:

```
hb build -f
```

Incremental build (skips what is already built):

```
hb build
```

The first build takes 2 to 6 hours. The images are in `out/tspi_rk3566/packages/phone/images` under the OpenHarmony directory.

### Re-enter the container

```
# List all containers
docker container ls --all
# Pick the containerID from the list
docker container start [containerID]
# Attach to the container
docker container attach [containerID]
```

## Flash the image

Connect the board's flashing USB port to the PC.

![TaishanPi 1M with the USB cable in its flashing port, marked with a red box](/img/taishanpi-1m/low-level-dev/openharmony-sdk-1.webp)

:::note
Use a USB port on the PC's mainboard. Other ports may not supply enough power and the board may not start.
:::

1. Start `RKDevTool.exe` and confirm the "运行" (Run) prompt.
2. Right-click the empty area of the Download Image list and choose the import configuration entry.
3. Select `config.cfg` in `out/tspi_rk3566/packages/phone/images`.
4. Set each entry's path to the built file in the same directory:

| No. | Name in RKDevTool | Image file |
|---|---|---|
| 1 | Loader | MiniLoaderAll.bin |
| 2 | Parameter | parameter.txt |
| 3 | Uboot | uboot.img |
| 4 | resource | resource.img |
| 5 | Boot_linux | boot_linux.img |
| 6 | ramdisk | ramdisk.img |
| 7 | System | system.img |
| 8 | Vendor | vendor.img |
| 9 | updater | updater.img |
| 10 | userdata | userdata.img |

5. Hold the REC button and press RST. RKDevTool reports that it found a LOADER device.
6. Click "执行" (Run).

## Supported hardware

The wiki lists these interfaces as supported by this build:

| Interface | Supported | Note |
|---|---|---|
| Debug UART | yes | 1500000, n, 8, 1 |
| MIPI display | yes | |
| Touch screen | yes | |
| HDMI display | yes | |
| Camera | yes | |
| Wi-Fi | yes | |
| Bluetooth | yes | |
| Speaker | yes | |
| Microphone | yes | |
| RGB LED | yes | |
| USB 2.0 | yes | |
| USB 3.0 | yes | |
| Ethernet | yes | |
| microSD card | yes | |

The pin header is configured as follows:

| Function | GPIO | Pin | Pin | GPIO | Function |
|---|---|---|---|---|---|
| 3.3V | 3.3V | 1 | 2 | 5V | 5V |
| I2C2_SDA_M0 | GPIO0_B6 | 3 | 4 | 5V | 5V |
| I2C2_SCL_M0 | GPIO0_B5 | 5 | 6 | GND | GND |
| GPIO | GPIO1_A4 | 7 | 8 | GPIO3_B7 | UART3_TX_M1 |
| GND | GND | 9 | 10 | GPIO3_C0 | UART3_RX_M1 |
| GPIO | GPIO3_A1 | 11 | 12 | GPIO3_C4 | PWM14_M0 |
| GPIO | GPIO3_A2 | 13 | 14 | GND | GND |
| GPIO | GPIO3_A3 | 15 | 16 | GPIO3_A4 | GPIO |
| 3.3V | 3.3V | 17 | 18 | GPIO3_A5 | GPIO |
| SPI3_MOSI_M1 | GPIO4_C3 | 19 | 20 | GND | GND |
| SPI3_MISO_M1 | GPIO4_C5 | 21 | 22 | GPIO3_A6 | GPIO |
| SPI3_CLK_M1 | GPIO4_C2 | 23 | 24 | GPIO4_C6 | SPI3_CS0_M1 |
| GND | GND | 25 | 26 | GPIO3_A7 | |
| I2C3_SDA_M1 | GPIO3_B6 | 27 | 28 | GPIO3_B5 | I2C3_SCL_M1 |
| GPIO | GPIO3_B0 | 29 | 30 | GND | GND |
| GPIO | GPIO3_C2 | 31 | 32 | GPIO3_C5 | PWM15_IR_M0 |
|  | GPIO3_B1 | 33 | 34 | GND | GND |
|  | GPIO3_B2 | 35 | 36 | GPIO3_C3 | GPIO |
| GPIO | GPIO0_B7 | 37 | 38 | GPIO3_B3 | GPIO |
| GND | GND | 39 | 40 | GPIO3_B4 | GPIO |

See the [40-pin header](../hardware/index.md#40-pin-header) for the board's pinout.

## FAQ

### Directories

| Directory | Contents |
|---|---|
| `/vendor/lcsc/tspi_rk3566` | TaishanPi configuration and code |
| `/device/board/lcsc/tspi_rk3566` | TaishanPi board configuration and code |
| `/device/soc/rockchip/rk3566` | Common RK3566 code |
| `/kernel/linux/config/linux-5.10/tspi_rk3566` | TaishanPi kernel configuration |
| `/kernel/linux/patches/linux-5.10/tspi_rk3566_patch` | TaishanPi HDF drivers and kernel changes |

### Enable the MIPI display

Edit `/kernel/linux/patches/linux-5.10/tspi_rk3566_patch/kernel.patch`:

```
+// [on/off] MIPI screen configuration; copy it for your own screen. eDP and MIPI screens are mutually exclusive because they share the VOP; change this yourself if both should show the same picture.
+#include "tspi-rk3566-dsi-v10.dtsi"
+
+// [on/off] HDMI screen configuration; comment out the line below if HDMI is not needed.
+//#include "tspi-rk3566-hdmi-v10.dtsi"
```

The `tspi-rk3566-dsi-v10.dtsi` line starts with `+` only; the `tspi-rk3566-hdmi-v10.dtsi` line starts with `+//`. The comment lines in the file are in Chinese; they are translated here.

### Enable the HDMI display

Edit the same file the other way round:

```
+// [on/off] MIPI screen configuration; copy it for your own screen. eDP and MIPI screens are mutually exclusive because they share the VOP; change this yourself if both should show the same picture.
+//#include "tspi-rk3566-dsi-v10.dtsi"
+
+// [on/off] HDMI screen configuration; comment out the line below if HDMI is not needed.
+#include "tspi-rk3566-hdmi-v10.dtsi"
```

The `tspi-rk3566-dsi-v10.dtsi` line starts with `+//`; the `tspi-rk3566-hdmi-v10.dtsi` line starts with `+`.
