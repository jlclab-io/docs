---
title: Ubuntu 24 三路 MIPI 摄像头同时采集
sidebar_label: 三路 MIPI 摄像头
description: 在 LCKFB Linux SDK 中修改 IMX415 模式和 CMA 大小，让 Ubuntu 24 上三路 IMX415 MIPI 摄像头同时采集，并在 HDMI 上三画面预览。
---

# Ubuntu 24 三路 MIPI 摄像头同时采集

**适用于：** LCKFB 厂商 SDK（Ubuntu 24）。未在 Armbian 上公开测试。来源：[LCKFB wiki：三摄MIPI同时采集](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/tri-mipi-camera.html)

本文介绍如何在 JLCLab TaishanPi 3M 的 Ubuntu 24 系统中启用三路 `IMX415` MIPI 摄像头，实现三路同时采集和 HDMI 三画面预览。单路摄像头的使用见 [MIPI CSI 摄像头](../getting-started/interfaces/mipi-csi-camera.md)。

:::info 测试环境
- 开发板：TaishanPi 3M
- 系统：Ubuntu 24 GNOME
- 内核：Linux 6.1.99
- 摄像头：3 路 `IMX415` MIPI，I2C 地址均为 `0x37`
:::

`IMX415` 是 8MP 级别的传感器，如果三路都以 `3864x2192` 模式进入 ISP，多路同时采集容易不稳定或内存分配失败。

本次验证采用 `1944x1097` crop 模式进入 ISP，最终每路输出 `1920x1080 NV12`：

```text
IMX415 sensor: 1944x1097 SGBRG12
ISP output  : 1920x1080 NV12
```

## 修改内核 {#change-the-kernel}

进入内核源码目录：

```bash
cd TaishanPi-3-Linux/kernel-6.1
```

### 修改 IMX415 默认模式 {#change-the-imx415-default-mode}

打开 `drivers/media/i2c/imx415.c`，找到 `imx415_probe()` 中选择 `cur_mode` 的逻辑。

默认逻辑只按 `hdr_mode` 选择第一个匹配的模式。需要改为：当 `IMX415` 使用 4-lane 且为 `NO_HDR` 时，优先选择宽度为 `1944` 的已有模式。

核心修改如下：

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

### 调整 CMA 大小 {#increase-the-cma-size}

内核配置文件为 `rockchip_linux_defconfig`（位于 `arch/arm64/configs/`）。使用 `build.sh` 脚本中的预置命令打开 `menuconfig`：

:::tip
预置命令会自动修改 `rockchip_linux_defconfig` 配置文件，不需要手动精简和复制 `.config` 文件。
:::

```bash
# 选择Ubuntu24配置
./build.sh tspi_3m_rk3576_ubuntu_noble_gnome_defconfig

# 打开内核配置界面
./build.sh kconfig
```

确认已有：

```text
CONFIG_CMA=y
CONFIG_DMA_CMA=y
```

然后把 CMA 大小改为 `768MB`：

```text
CONFIG_CMA_SIZE_MBYTES=768
```

保存退出即可，修改会自动写入 `rockchip_linux_defconfig`。

三路 `1920x1080 NV12` 同时采集会占用较多连续内存，如果 CMA 仍为默认的 `16MB`，多路采集容易失败。

## 编译内核与烧录 {#build-and-flash-the-kernel}

选择 `tspi_3m_rk3576_ubuntu_noble_gnome_defconfig` 配置：

```bash
# 直接使用预置命令选择配置
./build.sh lunch

# 或者
# 直接使用下面的命令选择指定的配置
./build.sh tspi_3m_rk3576_ubuntu_noble_gnome_defconfig
```

编译内核：

```bash
./build.sh kernel
```

编译成功后，会在 `kernel-6.1/` 目录下生成新的 `boot.img`，按[分散镜像烧录](../getting-started/install-system.md#partition-images)中的方法单独烧录即可。

:::tip
如果需要重新编译完整系统镜像，见 [Ubuntu 24 SDK](./ubuntu24-sdk.md#build-the-image)。
:::

## 板端验证 {#check-on-the-board}

### 检查 CMA {#cma}

系统启动后，先检查 CMA 是否生效：

```bash
grep -i cma /proc/meminfo
```

正常应显示：

```text
CmaTotal:         786432 kB
```

如果仍然是 `16MB`，需要检查实际编译是否使用了修改后的 `rockchip_linux_defconfig`，或者启动参数中是否有覆盖配置的 `cma=16M`：

```bash
cat /proc/cmdline
```

### 检查摄像头注册 {#camera-registration}

查看摄像头和 ISP 相关日志：

```bash
dmesg --color=never | grep -Ei 'imx415|gc05a2|rkisp|rkcif' | tail -n 160
```

正常应能看到三路 `IMX415`：

```text
imx415 4-0037: Detected imx415 id 0000e0
imx415 5-0037: Detected imx415 id 0000e0
imx415 6-0037: Detected imx415 id 0000e0
```

以及三个 `rkisp`：

```text
rkisp rkisp-vir0: virtual isp0 1920x1080 using frm buf
rkisp rkisp-vir1: virtual isp1 1920x1080 using frm buf
rkisp rkisp-vir2: virtual isp2 1920x1080 using frm buf
```

### 检查 video 节点 {#video-nodes}

```bash
v4l2-ctl --list-devices
ls -l /dev/video-camera*
```

LCKFB 测试中的节点映射如下：

```text
/dev/video-camera0 -> /dev/video33
/dev/video-camera1 -> /dev/video42
/dev/video-camera2 -> /dev/video51
```

实际的 `/dev/videoXX` 编号可能变化，建议使用 `/dev/video-camera0`、`/dev/video-camera1`、`/dev/video-camera2`。

## 三路采集测试 {#capture-from-three-cameras}

分别测试单路摄像头：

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

然后测试三路同时采集：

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

三路都返回 `rc=0`，并且日志中出现 `30.00 fps`，说明三路采集正常。

## HDMI 三画面预览 {#three-view-hdmi-preview}

:::warning
**需要进入桌面环境后才能预览，锁屏界面无法预览。**
:::

先测试单路预览：

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 io-mode=dmabuf \
  ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 \
  ! videoconvert ! autovideosink sync=false
```

三路合成预览：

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
三路预览时 `v4l2src` 必须使用 `io-mode=dmabuf`。使用默认方式可能出现 `Failed to allocate required memory`、`Buffer pool activation failed` 或 `not-negotiated` 等错误。
:::

## 常见问题 {#common-problems}

### 某一路 IMX415 没有注册 {#one-imx415-is-not-registered}

按以下顺序排查：

1. 检查摄像头排线方向和插接是否可靠。
2. 对调摄像头模块，确认故障是否跟随摄像头移动。
3. 检查对应 I2C 总线能否探测到 `0x37`。
4. 检查设备树中对应 CSI 节点是否启用了 `IMX415`。
5. 检查同地址的 `GC05A2` 节点是否已经禁用。

### 三路采集瞬间出现 MIPI 错误 {#mipi-errors-when-the-three-streams-start}

三路同时 stream-on 时，可能出现一次 `csi size err` 或 `MIPI_CSI2 ERR2`。如果只在启动瞬间出现，采集返回码为 `0` 且帧率稳定，可以按瞬态告警处理。

如果错误持续出现，需要检查 MIPI 排线、sensor mode、lane 配置和时钟配置。

### HDMI 预览无法弹窗 {#no-hdmi-preview-window}

先检查 HDMI 桌面是否已经登录：

```bash
ls -l /run/user/1000/wayland-*
```

如果没有 `wayland-0`，说明当前桌面会话未就绪，需要先登录桌面，或者根据实际环境改用其他 sink。
