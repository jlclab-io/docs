---
title: Three MIPI cameras at once on Ubuntu 24
sidebar_label: Three MIPI cameras
description: Change the IMX415 mode and the CMA size in the LCKFB Linux SDK so that three IMX415 MIPI cameras capture at the same time on Ubuntu 24, with a three-view HDMI preview.
---

# Three MIPI cameras at once on Ubuntu 24

**Applies to:** LCKFB vendor SDK (Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: Three MIPI cameras capturing at once](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/tri-mipi-camera.html)

How to enable three `IMX415` MIPI cameras on Ubuntu 24 on the JLCLab TaishanPi 3M, capture from all three at the same time, and preview the three views on HDMI. For a single camera see [MIPI CSI camera](../getting-started/interfaces/mipi-csi-camera.md).

:::info Test setup
- Board: TaishanPi 3M
- System: Ubuntu 24 GNOME
- Kernel: Linux 6.1.99
- Cameras: three `IMX415` MIPI cameras, all at I2C address `0x37`
:::

The `IMX415` is an 8 MP sensor. With all three feeding the ISP in `3864x2192` mode, capturing from several at once tends to be unstable or to fail memory allocation.

This setup feeds the ISP with the `1944x1097` crop mode; each camera finally outputs `1920x1080 NV12`:

```text
IMX415 sensor: 1944x1097 SGBRG12
ISP output  : 1920x1080 NV12
```

## Change the kernel {#change-the-kernel}

Enter the kernel source directory:

```bash
cd TaishanPi-3-Linux/kernel-6.1
```

### Change the IMX415 default mode {#change-the-imx415-default-mode}

Open `drivers/media/i2c/imx415.c` and find the code in `imx415_probe()` that selects `cur_mode`.

By default it takes the first mode that matches `hdr_mode`. Change it so that, when the `IMX415` uses 4 lanes and `NO_HDR`, the existing mode with width `1944` is preferred.

The core change:

```diff
diff --git a/drivers/media/i2c/imx415.c b/drivers/media/i2c/imx415.c
index 027f9181a..944b846f7 100644
--- a/drivers/media/i2c/imx415.c
+++ b/drivers/media/i2c/imx415.c
@@ -3226,9 +3226,28 @@ static int imx415_probe(struct i2c_client *client,
 		imx415->bus_cfg.bus.mipi_csi2.num_data_lanes);

 	for (i = 0; i < imx415->cfg_num; i++) {
-		if (hdr_mode == imx415->supported_modes[i].hdr_mode) {
-			imx415->cur_mode = &imx415->supported_modes[i];
-			break;
+		if (hdr_mode != imx415->supported_modes[i].hdr_mode)
+			continue;
+
+		/*
+		 * Three 8MP streams exceed RK3576's practical ISP input budget.
+		 * Prefer the existing 1080p-crop mode for 4-lane linear IMX415.
+		 */
+		if (hdr_mode == NO_HDR &&
+		    imx415->bus_cfg.bus.mipi_csi2.num_data_lanes == IMX415_4LANES &&
+		    imx415->supported_modes[i].width != 1944)
+			continue;
+
+		imx415->cur_mode = &imx415->supported_modes[i];
+		break;
+	}
+
+	if (!imx415->cur_mode) {
+		for (i = 0; i < imx415->cfg_num; i++) {
+			if (hdr_mode == imx415->supported_modes[i].hdr_mode) {
+				imx415->cur_mode = &imx415->supported_modes[i];
+				break;
+			}
 		}
 	}
```

### Increase the CMA size {#increase-the-cma-size}

The kernel configuration file is `rockchip_linux_defconfig` (under `arch/arm64/configs/`). Open `menuconfig` through the preset commands of `build.sh`:

:::tip
The preset commands write the changes back to `rockchip_linux_defconfig` themselves, so there is no need to reduce and copy a `.config` file by hand.
:::

```bash
# Select the Ubuntu 24 configuration
./build.sh tspi_3m_rk3576_ubuntu_noble_gnome_defconfig

# Open the kernel configuration menu
./build.sh kconfig
```

Check that these are set:

```text
CONFIG_CMA=y
CONFIG_DMA_CMA=y
```

Then set the CMA size to `768MB`:

```text
CONFIG_CMA_SIZE_MBYTES=768
```

Save and exit; the change is written to `rockchip_linux_defconfig`.

Three `1920x1080 NV12` streams at once need a lot of contiguous memory. With the default CMA of `16MB`, capturing from several cameras tends to fail.

## Build and flash the kernel {#build-and-flash-the-kernel}

Select the `tspi_3m_rk3576_ubuntu_noble_gnome_defconfig` configuration:

```bash
# Select it from the preset menu
./build.sh lunch

# or
# select the configuration directly
./build.sh tspi_3m_rk3576_ubuntu_noble_gnome_defconfig
```

Build the kernel:

```bash
./build.sh kernel
```

The new `boot.img` is in `kernel-6.1/`. Flash it alone as described in [Partition images](../getting-started/install-system.md#partition-images).

:::tip
To rebuild the whole system image instead, see [Ubuntu 24 SDK](./ubuntu24-sdk.md#build-the-image).
:::

## Check on the board {#check-on-the-board}

### CMA {#cma}

After booting, check that the CMA size took effect:

```bash
grep -i cma /proc/meminfo
```

Expected:

```text
CmaTotal:         786432 kB
```

If it is still `16MB`, check that the build really used the changed `rockchip_linux_defconfig`, or whether the boot arguments contain `cma=16M`, which overrides it:

```bash
cat /proc/cmdline
```

### Camera registration {#camera-registration}

Look at the camera and ISP messages:

```bash
dmesg --color=never | grep -Ei 'imx415|gc05a2|rkisp|rkcif' | tail -n 160
```

All three `IMX415` should be listed:

```text
imx415 4-0037: Detected imx415 id 0000e0
imx415 5-0037: Detected imx415 id 0000e0
imx415 6-0037: Detected imx415 id 0000e0
```

and three `rkisp` instances:

```text
rkisp rkisp-vir0: virtual isp0 1920x1080 using frm buf
rkisp rkisp-vir1: virtual isp1 1920x1080 using frm buf
rkisp rkisp-vir2: virtual isp2 1920x1080 using frm buf
```

### Video nodes {#video-nodes}

```bash
v4l2-ctl --list-devices
ls -l /dev/video-camera*
```

In the LCKFB test the nodes mapped like this:

```text
/dev/video-camera0 -> /dev/video33
/dev/video-camera1 -> /dev/video42
/dev/video-camera2 -> /dev/video51
```

The `/dev/videoXX` numbers can change; use `/dev/video-camera0`, `/dev/video-camera1` and `/dev/video-camera2`.

## Capture from three cameras {#capture-from-three-cameras}

Test each camera alone:

```bash
v4l2-ctl -d /dev/video-camera0 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=30 --stream-to=/dev/null

v4l2-ctl -d /dev/video-camera1 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=30 --stream-to=/dev/null

v4l2-ctl -d /dev/video-camera2 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=30 --stream-to=/dev/null
```

Then all three at once:

```bash
cam0=$(mktemp /tmp/cam0.XXXX.log)
cam1=$(mktemp /tmp/cam1.XXXX.log)
cam2=$(mktemp /tmp/cam2.XXXX.log)

v4l2-ctl -d /dev/video-camera0 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=600 --stream-to=/dev/null >"$cam0" 2>&1 &
p0=$!

v4l2-ctl -d /dev/video-camera1 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=600 --stream-to=/dev/null >"$cam1" 2>&1 &
p1=$!

v4l2-ctl -d /dev/video-camera2 \
  --set-fmt-video=width=1920,height=1080,pixelformat=NV12 \
  --stream-mmap=3 --stream-count=600 --stream-to=/dev/null >"$cam2" 2>&1 &
p2=$!

wait "$p0"; r0=$?
wait "$p1"; r1=$?
wait "$p2"; r2=$?

printf 'cam0 rc=%s %s\ncam1 rc=%s %s\ncam2 rc=%s %s\n' \
  "$r0" "$cam0" "$r1" "$cam1" "$r2" "$cam2"

tail -n 3 "$cam0"
tail -n 3 "$cam1"
tail -n 3 "$cam2"
```

If all three return `rc=0` and the logs show `30.00 fps`, all three cameras capture correctly.

## Three-view HDMI preview {#three-view-hdmi-preview}

:::warning
The preview works only after logging in to the desktop. It does not show on the lock screen.
:::

Preview one camera first:

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 io-mode=dmabuf \
  ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 \
  ! videoconvert ! autovideosink sync=false
```

Three cameras composited:

```bash
gst-launch-1.0 -e compositor name=mix background=black \
  sink_0::xpos=0 sink_0::ypos=0 sink_0::width=960 sink_0::height=540 \
  sink_1::xpos=960 sink_1::ypos=0 sink_1::width=960 sink_1::height=540 \
  sink_2::xpos=480 sink_2::ypos=540 sink_2::width=960 sink_2::height=540 \
  ! video/x-raw,width=1920,height=1080,framerate=30/1 \
  ! videoconvert ! autovideosink sync=false \
  v4l2src device=/dev/video-camera0 io-mode=dmabuf \
    ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 \
    ! queue max-size-buffers=2 leaky=downstream ! videoconvert ! videoscale \
    ! video/x-raw,width=960,height=540 ! mix.sink_0 \
  v4l2src device=/dev/video-camera1 io-mode=dmabuf \
    ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 \
    ! queue max-size-buffers=2 leaky=downstream ! videoconvert ! videoscale \
    ! video/x-raw,width=960,height=540 ! mix.sink_1 \
  v4l2src device=/dev/video-camera2 io-mode=dmabuf \
    ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 \
    ! queue max-size-buffers=2 leaky=downstream ! videoconvert ! videoscale \
    ! video/x-raw,width=960,height=540 ! mix.sink_2
```

:::warning
For the three-view preview, `v4l2src` must use `io-mode=dmabuf`. With the default mode, errors such as `Failed to allocate required memory`, `Buffer pool activation failed` or `not-negotiated` can occur.
:::

## Common problems {#common-problems}

### One IMX415 is not registered {#one-imx415-is-not-registered}

Check in this order:

1. The direction and seating of the camera ribbon cable.
2. Swap the camera modules and see whether the fault follows the camera.
3. Whether `0x37` can be detected on the I2C bus of that camera.
4. Whether `IMX415` is enabled in the device tree node of that CSI port.
5. Whether the `GC05A2` node at the same address is disabled.

### MIPI errors when the three streams start {#mipi-errors-when-the-three-streams-start}

When all three streams start at the same moment, a single `csi size err` or `MIPI_CSI2 ERR2` can appear. If it appears only at start, capture returns `0` and the frame rate is stable, treat it as a transient warning.

If the errors keep appearing, check the MIPI ribbon cables, the sensor mode, the lane configuration and the clock configuration.

### No HDMI preview window {#no-hdmi-preview-window}

Check that the HDMI desktop is logged in:

```bash
ls -l /run/user/1000/wayland-*
```

Without `wayland-0`, the desktop session is not ready. Log in to the desktop first, or use another sink that fits the setup.
