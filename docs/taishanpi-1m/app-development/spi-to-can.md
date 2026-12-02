---
title: SPI to CAN with the MCP2515
sidebar_label: SPI to CAN
description: Add an MCP2515 SPI CAN controller to the TaishanPi 1M with the LCKFB Linux SDK.
---

# SPI to CAN with the MCP2515

Applies to: the LCKFB Linux SDK with a Buildroot root file system. From the LCKFB wiki: [SPI to CAN](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html).

Contributed to the LCKFB wiki by a community member.

The MCP2515 is an SPI to CAN controller. The wiki recommends working through the [Linux phone project](./projects/linux-phone/index.md) first; this guide assumes that level of familiarity with the SDK.

## Wiring

The MCP2515 connects to SPI3 of the JLCLab TaishanPi 1M, plus one interrupt pin, GPIO3_A6:

| Function | Signal | 40-pin header |
|---|---|---|
| MOSI | SPI3_MOSI_M1 | 19 |
| MISO | SPI3_MISO_M1 | 21 |
| Clock | SPI3_CLK_M1 | 23 |
| Chip select | SPI3_CS0_M1 | 24 |
| Interrupt | GPIO3_A6 | 22 |

The header pin numbers come from the wiki's pin diagram. The wiki does not show the power connection of the module.

## 1. Configure the kernel {#configure-the-kernel}

In `SDK/kernel`, run `make ARCH=arm64 menuconfig` and enable `CAN_ROCKCHIP` and `CAN_MCP251X`.

Save, then run `make ARCH=arm64 savedefconfig`. This writes a `defconfig` file in `sdk/kernel`. The build uses `sdk/kernel/arch/arm64/configs/rockchip_linux_defconfig`; back it up first (for example as `rockchip_linux_defconfig.bak`). Then, in `sdk/kernel`:

`mv defconfig arch/arm64/configs/rockchip_linux_defconfig`

## 2. Replace the driver {#replace-the-driver}

The MCP2515 driver is `mcp251x.c` in `SDK/kernel/drivers/net/can/spi`. Replace its content with the `mcp251x.c` from the LCKFB cloud drive: from the [download center](../downloads.md), Baidu cloud drive, folder `百度网盘（立创·泰山派开发板资料）` -> `第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` -> `【共建】SPI转CAN`.

## 3. Configure the device tree {#configure-the-device-tree}

The device tree is `tspi-rk3566-user-v10-linux.dts` in `SDK/kernel/arch/arm64/boot/dts/rockchip`. The SPI3 node originally contains:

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

Replace it with:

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

This keeps the SPI3 pins and adds `gpio3_pa6` as the interrupt pin.

## 4. Add the CAN tools to Buildroot {#add-the-can-tools-to-buildroot}

In `SDK/buildroot/configs/rockchip_rk3566_defconfig`, add:

- `BR2_PACKAGE_CAN_UTILS=y`
- `BR2_PACKAGE_IPROUTE2=y`
- `BR2_PACKAGE_LIBSOCKETCAN=y`

This adds `ip`, which sets the CAN socket parameters, and can-utils, a set of CAN bus test tools. Then, in the SDK directory, build Buildroot:

`./build.sh buildroot`

The wiki notes this command is known to work only for the RK3566 (TaishanPi 1M) target.

### Multiple definition errors {#multiple-definition-errors}

On the TaishanPi 1M, building iproute2 can fail with **first defined here multiple-definition**. Find the symbol defined twice and rename it in one of the files. For example, if `a.o` (from `a.c`) and `b.o` (from `b.c`) both define `X`, rename every `X` in `b.c` to `X1`; if `X1` then clashes, rename it in the other file to `X2`.

## 5. Replace the ip tool {#replace-the-ip-tool}

:::warning
Back up the firmware running on the board first. Replacing the tool can leave the system unable to boot.
:::

The build from step 4 creates the executable:

**SDK/buildroot/output/rockchip_rk3566/build/iproute2-4.14.1/ip**

Push it to `/etc` on the board, from Windows PowerShell: `adb push ip /etc`. Files pushed with adb are not executable; on the board, in `/etc`, run `chmod +x ip`, then check the version with `./ip -V`.

Replace the board's original `ip` with `/etc/ip`. Check the command carefully:

- `cd /etc`
- `cp ip /sbin/ip -f`

Then test the `ip` command from the root directory.

## 6. Configure and start the CAN device {#configure-and-start-the-can-device}

With the hardware connected, `ifconfig -a` shows whether the CAN driver loaded; `ifconfig` shows the devices that are up. `can0` is loaded but not up until the bit rate is set:

`ip link set can0 type can bitrate 250000`

`can0` is the name shown by `ifconfig -a`; 250000 sets 250 kbit/s. For loopback mode use `ip link set can0 type can bitrate 250000 loopback on`; the rest is the same.

Start `can0`:

`ifconfig can0 up`

`ifconfig` now shows `can0` as up.

## 7. Test sending and receiving {#test-sending-and-receiving}

Only classic CAN was tested; the wiki notes Rockchip's CAN FD support is incomplete. can-utils provides `cansend` (send) and `candump` (receive).

### Receive {#receive}

Connect a CAN test tool, then on the board run:

`candump can0 &`

The received data shows on the serial console (not tested over `adb shell`). Each line gives the device (`can0`), the sender's frame ID (`000` in the wiki's test), the length in `[]` and the data (`00 01 02 03 04 05 06 07` in the wiki's test).

### Send {#send}

Send a frame with ID `18E9F4C9` and the 8 bytes `12 23 34 45 56 67 78 89`:

```
cansend can0 18E9F4C9#12.23.34.45.56.67.78.89
```

The arguments are the device (`can0`), the frame ID and, after `#`, the data with `.` between bytes. The CAN test tool receives the frame.
