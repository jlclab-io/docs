---
title: 编译 OpenHarmony 4.0
sidebar_label: OpenHarmony SDK
description: 获取 OpenHarmony 4.0 Release 源码，打上 LCKFB 的 TaishanPi 补丁，在 Docker 中编译并烧录到 TaishanPi 1M。
---

# 编译 OpenHarmony 4.0 {#build-openharmony-40}

适用于：OpenHarmony 4.0 Release 加 LCKFB 补丁，Linux 电脑（编译主机）。来源：LCKFB wiki [OpenHarmony4.0 SDK编译手册](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation.html)。

本页为 JLCLab TaishanPi 1M 编译 OpenHarmony 4.0。wiki 页面为 2024-08-20 的 V1.0 版本。OpenHarmony 4.0 版本说明：[OpenHarmony-v4.0-release.md](https://gitee.com/openharmony/docs/blob/master/zh-cn/release-notes/OpenHarmony-v4.0-release.md)。

## 获取源码 {#get-the-sources}

在 Linux 编译主机上执行：

```
mkdir -p OpenHarmony-v4.0-Release && cd OpenHarmony-v4.0-Release
repo init -u https://gitee.com/openharmony/manifest -b refs/tags/OpenHarmony-v4.0-Release --no-repo-verify
repo sync -c
repo forall -c 'git lfs pull'
```

这样获取的源码与版本发布时完全一致。其他版本打补丁时容易出问题。

## 打补丁 {#apply-the-patch}

1. 从厂商下载中心下载 TaishanPi 补丁（见[下载](../downloads.md)）。
2. 把补丁拷贝到编译主机的某个目录。
3. 解压并覆盖到 OpenHarmony 源码目录：

```
# 解压安装包
tar zxvf OpenHarmony-v4.0-Release-xxxx.tar.gz
# 将补丁拷贝到OpenHarmony-v4.0-Release
cp -arfP OpenHarmony-v4.0-Release-xxx/* /home/test/OpenHarmony-v4.0-Release/
```

`/home/test/OpenHarmony-v4.0-Release` 是 wiki 作者主机上的 OpenHarmony 主目录，请改成你自己的路径。

## 编译主机 {#build-host}

推荐配置：

- Ubuntu 20.04 LTS
- 64 位 CPU
- 内存至少 12GB
- 硬盘至少 512GB

安装 Docker：

```
sudo apt install docker.io
```

拉取编译镜像：

```
sudo docker pull swr.cn-south-1.myhuaweicloud.com/openharmony-docker/openharmony-docker:1.0.0
```

失败时改用这个镜像：

```
sudo docker pull swr.cn-south-1.myhuaweicloud.com/openharmony-docker/docker_oh_standard:3.2
```

## 编译 {#build}

在 Docker 中编译，可避免 Linux 主机升级引起的编译错误。

### 创建容器 {#create-the-container}

假设源码目录为 `/work/OpenHamrony-v4.0-Release`：

```
sudo docker run -it -v /work/OpenHamrony-v4.0-Release:/home/openharmony swr.cn-south-1.myhuaweicloud.com/openharmony-docker/openharmony-docker:1.0.0
```

如果前面拉取的是 3.2 镜像，这里也要用 3.2：

```
sudo docker run -it -v /work/OpenHamrony-v4.0-Release:/home/openharmony swr.cn-south-1.myhuaweicloud.com/openharmony-docker/docker_oh_standard:3.2
```

`/work/OpenHamrony-v4.0-Release` 是源码在主机上的路径，`/home/openharmony` 是它在容器中的路径。

### 安装编译工具 {#install-the-build-tools}

在容器中执行：

```
# 移动到容器内OpenHarmony主目录
cd /home/openharmony
# 下载编译工具
./build/prebuilts_download.sh
```

安装 `hb` 工具：

```
# 跳转到容器内OpenHarmony源代码主目录
cd /home/openharmony
# 安装hb等工具
pip3 install build/hb
# 如果上述pip3 install build/hb无效，则运行如下命令（同样是安装hb工具）
python3 -m pip install --user build/lite
```

只有 `pip3 install build/hb` 无效时才运行最后一条命令。

### 选择产品 {#select-the-product}

```
# 移动到容器内OpenHarmony主目录
cd /home/openharmony
# 设置OpenHarmony主目录
hb set -root .
```

用上下键选择 `standard` 并回车，再选择 `tspi_rk3566` 并回车。

### 开始编译 {#run-the-build}

全量编译：

```
hb build -f
```

增量编译（已编译的部分不再编译）：

```
hb build
```

首次编译需要 2 到 6 小时。镜像位于 OpenHarmony 主目录的 `out/tspi_rk3566/packages/phone/images`。

### 重新进入容器 {#re-enter-the-container}

```
# 列出所有的容器
docker container ls --all
# 根据列出的容器，选择对应的containerID
docker container start [containerID]
# 接入到容器中
docker container attach [containerID]
```

## 烧录镜像 {#flash-the-image}

用 USB 线把板子的烧录口接到电脑。

![TaishanPi 1M 的烧录 USB 口插着数据线，红框标出](/img/taishanpi-1m/low-level-dev/openharmony-sdk-1.webp)

:::note
请使用电脑主板上的 USB 口。其他 USB 口可能供电不足，导致板子无法正常启动。
:::

1. 打开 `RKDevTool.exe`，确认“运行”提示。
2. 在“下载镜像”列表的空白处右键，选择导入配置。
3. 选择 `out/tspi_rk3566/packages/phone/images` 中的 `config.cfg`。
4. 把每一项的路径设为同一目录下编译出的文件：

| 序号 | 烧写工具中的名称 | 镜像文件 |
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

5. 按住 REC 键，再按一下 RST 键。RKDevTool 提示“发现一个LOADER设备”。
6. 点击“执行”。

## 支持的硬件 {#supported-hardware}

wiki 列出的本构建支持的接口：

| 接口 | 是否支持 | 说明 |
|---|---|---|
| 调试 UART | 是 | 1500000,n,8,1 |
| MIPI 显示屏 | 是 | |
| 触摸屏 | 是 | |
| HDMI 显示屏 | 是 | |
| 摄像头 | 是 | |
| Wi-Fi | 是 | |
| 蓝牙 | 是 | |
| 扬声器 | 是 | |
| 麦克风 | 是 | |
| RGB 三色灯 | 是 | |
| USB 2.0 | 是 | |
| USB 3.0 | 是 | |
| 以太网 | 是 | |
| microSD 卡 | 是 | |

排针接口配置：

| 复用功能 | GPIO | 引脚 | 引脚 | GPIO | 复用功能 |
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
| PWM8_M0 | GPIO3_B1 | 33 | 34 | GND | GND |
| PWM8_M0 | GPIO3_B2 | 35 | 36 | GPIO3_C3 | GPIO |
| GPIO | GPIO0_B7 | 37 | 38 | GPIO3_B3 | GPIO |
| GND | GND | 39 | 40 | GPIO3_B4 | GPIO |

此表按 wiki 原样转载；其中 33 脚和 35 脚都写作 `PWM8_M0`。板子的引脚定义见 [40 针排针](../hardware/index.md#40-pin-header)。

## 常见问题 {#faq}

### 目录说明 {#directories}

| 目录 | 作用 |
|---|---|
| `/vendor/lcsc/tspi_rk3566` | TaishanPi 的配置和代码 |
| `/device/board/lcsc/tspi_rk3566` | TaishanPi 的板级配置和代码 |
| `/device/soc/rockchip/rk3566` | RK3566 芯片的公共代码 |
| `/kernel/linux/config/linux-5.10/tspi_rk3566` | TaishanPi 的内核配置 |
| `/kernel/linux/patches/linux-5.10/tspi_rk3566_patch` | TaishanPi 的 HDF 驱动和内核代码修改 |

### 启用 MIPI 显示 {#enable-the-mipi-display}

修改 `/kernel/linux/patches/linux-5.10/tspi_rk3566_patch/kernel.patch`：

```
+//【开/关】mipi 显示屏幕配置，用户可以基于此复制自己的屏幕，注意EDP与MIPI屏幕互斥，因为共用了VOP如果需要同显自行修改
+#include "tspi-rk3566-dsi-v10.dtsi"
+
+//【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
+//#include "tspi-rk3566-hdmi-v10.dtsi"
```

`tspi-rk3566-dsi-v10.dtsi` 这一行前面只有 `+`；`tspi-rk3566-hdmi-v10.dtsi` 这一行前面是 `+//`。注释说明 eDP 和 MIPI 屏幕共用 VOP，二者互斥。

### 启用 HDMI 显示 {#enable-the-hdmi-display}

反过来修改同一个文件：

```
+//【开/关】mipi 显示屏幕配置，用户可以基于此复制自己的屏幕，注意EDP与MIPI屏幕互斥，因为共用了VOP如果需要同显自行修改
+//#include "tspi-rk3566-dsi-v10.dtsi"
+
+//【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
+#include "tspi-rk3566-hdmi-v10.dtsi"
```

`tspi-rk3566-dsi-v10.dtsi` 这一行前面是 `+//`；`tspi-rk3566-hdmi-v10.dtsi` 这一行前面只有 `+`。
