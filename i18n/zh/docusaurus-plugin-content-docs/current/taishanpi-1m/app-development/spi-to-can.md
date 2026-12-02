---
title: 用 MCP2515 实现 SPI 转 CAN
sidebar_label: SPI 转 CAN
description: 用 LCKFB Linux SDK 给 TaishanPi 1M 接入 MCP2515 SPI CAN 控制器。
---

# 用 MCP2515 实现 SPI 转 CAN {#spi-to-can-with-the-mcp2515}

适用于：LCKFB Linux SDK，根文件系统为 Buildroot。来源：LCKFB wiki [SPI转CAN](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html)。

由社区用户贡献到 LCKFB wiki。

MCP2515 是 SPI 转 CAN 控制器。wiki 建议先完整做完并掌握[小手机项目](./projects/linux-phone/index.md)再做这一步，难度会低一些。

## 连接 {#wiring}

MCP2515 接 JLCLab TaishanPi 1M 的 SPI3，另加一个中断引脚 GPIO3_A6：

| 功能 | 信号 | 40 针排针 |
|---|---|---|
| MOSI | SPI3_MOSI_M1 | 19 |
| MISO | SPI3_MISO_M1 | 21 |
| 时钟 | SPI3_CLK_M1 | 23 |
| 片选 | SPI3_CS0_M1 | 24 |
| 中断 | GPIO3_A6 | 22 |

排针编号取自 wiki 的引脚图。wiki 没有给出模块的供电接法。

## 1. 配置内核 {#configure-the-kernel}

在 `SDK/kernel` 下执行 `make ARCH=arm64 menuconfig`，打开 `CAN_ROCKCHIP` 和 `CAN_MCP251X`。

保存后执行 `make ARCH=arm64 savedefconfig`，会在 `sdk/kernel` 下生成 `defconfig` 文件。编译实际使用的是 `sdk/kernel/arch/arm64/configs/rockchip_linux_defconfig`，先备份（例如改名为 `rockchip_linux_defconfig.bak`），然后在 `sdk/kernel` 下执行：

`mv defconfig arch/arm64/configs/rockchip_linux_defconfig`

## 2. 替换驱动 {#replace-the-driver}

MCP2515 的驱动是 `SDK/kernel/drivers/net/can/spi` 下的 `mcp251x.c`。用 LCKFB 网盘里的 `mcp251x.c` 替换其内容：[下载中心](../downloads.md) -> 百度网盘 -> `百度网盘（立创·泰山派开发板资料）` -> `第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` -> `【共建】SPI转CAN`。

## 3. 配置设备树 {#configure-the-device-tree}

设备树文件是 `SDK/kernel/arch/arm64/boot/dts/rockchip` 下的 `tspi-rk3566-user-v10-linux.dts`。SPI3 节点原内容为：

```
        status = "okay";
        max-freq = <48000000>;
        dma-names = "tx","rx";
        pinctrl-names = "default", "high_speed";
        pinctrl-0 = <&spi3m1_cs0 &spi3m1_pins>;
        pinctrl-1 = <&spi3m1_cs0 &spi3m1_pins_hs>;
        spi_test@10 {
                compatible ="rockchip,spi_test_bus1_cs0";
                reg = <0>;
                spi-max-frequency = <24000000>;
                status = "okay";
        };
```

替换为：

```
        status = "okay";
        max-freq = <48000000>;
        //dma-names = "tx","rx";
        pinctrl-names = "default", "high_speed";
        pinctrl-0 = <&spi3m1_cs0 &spi3m1_pins>;
        pinctrl-1 = <&spi3m1_cs0 &spi3m1_pins_hs>;
        //pinctrl-0 is "default"  pinctrl-1 is "high_speed"
        mcp2515: can@00 {
                status = "okay";
                compatible ="microchip,mcp2515";
                reg = <0x00>;
                clocks = <&mcp251x_clk>;        //mcp 2515 clock

                interrupt-parent = <&gpio3>;    //interrupt  pin group3      ->gpio3_A6
                interrupts = <RK_PA6 IRQ_TYPE_EDGE_FALLING>;                //A0 = 0
                spi-max-frequency = <10000000>;
                pinctrl-names = "default";
        pinctrl-0 = <&mcp2515_irq1_pins>;

                poll_mode = <0>;
        enable_dma = <1>;

        };
        mcp251x_clk:mcp251x-clk{
                compatible="fixed-clock";
                #clock-cells = <0>;
                clock-frequency = <8000000>;    //mcp2515 jingzhenpinlv

        };
};
&pinctrl {
    mcp2515 {
        mcp2515_irq1_pins: mcp2515-irq1-pins {
    rockchip,pins = <3 RK_PA6 RK_FUNC_GPIO &pcfg_pull_none>;
        };
    };
```

在原 SPI3 管脚的基础上增加了 `gpio3_pa6` 作为中断引脚。

## 4. 在 Buildroot 中添加 CAN 工具 {#add-the-can-tools-to-buildroot}

在 `SDK/buildroot/configs/rockchip_rk3566_defconfig` 中增加：

- `BR2_PACKAGE_CAN_UTILS=y`
- `BR2_PACKAGE_IPROUTE2=y`
- `BR2_PACKAGE_LIBSOCKETCAN=y`

这样会加入 `ip`（配置 CAN socket 参数）和 can-utils（一组 CAN 总线测试工具）。然后在 SDK 目录下编译 Buildroot：

`./build.sh buildroot`

wiki 注明该命令目前只确认适用于 RK3566（TaishanPi 1M）目标。

### 重复定义报错 {#multiple-definition-errors}

在 TaishanPi 1M 上编译 iproute2 可能报 **first defined here multiple-definition**。找到重复定义的符号，在其中一个文件里改名。例如 `a.o`（来自 `a.c`）和 `b.o`（来自 `b.c`）都定义了 `X`，就把 `b.c` 中所有 `X` 改成 `X1`；如果 `X1` 又冲突，就在另一个文件里改成 `X2`。

## 5. 替换 ip 工具 {#replace-the-ip-tool}

:::warning
先备份板上正在运行的固件。替换工具后系统可能无法启动。
:::

第 4 步编译完成后生成可执行文件：

**SDK/buildroot/output/rockchip_rk3566/build/iproute2-4.14.1/ip**

把它推到板子的 `/etc` 下，Windows PowerShell 命令：`adb push ip /etc`。adb push 过去的文件没有执行权限，在板上 `/etc` 下执行 `chmod +x ip`，再用 `./ip -V` 查看版本。

用 `/etc/ip` 替换板上原来的 `ip`，注意检查命令是否正确：

- `cd /etc`
- `cp ip /sbin/ip -f`

然后回到根目录测试 `ip` 命令是否可用。

## 6. 配置并启动 CAN 设备 {#configure-and-start-the-can-device}

接好硬件后，用 `ifconfig -a` 查看 CAN 驱动是否加载；`ifconfig` 显示已启动的设备。`can0` 已加载，但要先设置波特率才能启动：

`ip link set can0 type can bitrate 250000`

`can0` 是 `ifconfig -a` 显示的设备名，250000 即 250 kbit/s。回环模式用 `ip link set can0 type can bitrate 250000 loopback on`，其余与正常模式相同。

启动 `can0`：

`ifconfig can0 up`

再用 `ifconfig` 可以看到 `can0` 已启动。

## 7. 测试 CAN 收发 {#test-sending-and-receiving}

只测试了经典 CAN；wiki 注明 Rockchip 对 CAN FD 的支持不完善。can-utils 提供 `cansend`（发送）和 `candump`（接收）。

### 接收 {#receive}

接好 CAN 测试工具，在板上执行：

`candump can0 &`

收到的数据显示在串口控制台（未在 `adb shell` 下测试）。每行依次是设备名（`can0`）、发送方帧 ID（wiki 测试中为 `000`）、`[]` 中的长度和数据（wiki 测试中为 `00 01 02 03 04 05 06 07`）。

### 发送 {#send}

发送帧 ID 为 `18E9F4C9`、内容为 `12 23 34 45 56 67 78 89` 的 8 字节数据：

```
cansend can0 18E9F4C9#12.23.34.45.56.67.78.89
```

参数依次为设备名（`can0`）、帧 ID，`#` 后面是数据，字节之间用 `.` 分隔。CAN 测试工具收到该帧。
