---
title: Phone project and expansion board hardware
sidebar_label: Phone project
description: Hardware of the Linux phone project, a 3.1-inch screen expansion board for the TaishanPi 1M, from circuit to soldered board.
---

# Phone project and expansion board hardware

Applies to: the expansion board hardware and the LCKFB Android 11 and Linux SDKs. From the LCKFB wiki: [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) (English: [7. Build the Phone](https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)).

The last part of the Linux phone project combines the earlier parts into a small desk phone built from a JLCLab TaishanPi 1M, a 3.1-inch MIPI touch screen and an expansion board. The finished device measures 82 x 50 x 17 mm. The work covers hardware design, soldering and bring-up, driver writing, system customization and the enclosure.

![The finished phone on a desk, showing a clock](/img/taishanpi-1m/projects/linux-phone/phone-project-1.webp)

![Two finished phones, landscape and portrait](/img/taishanpi-1m/projects/linux-phone/phone-project-2.webp)

This page covers the hardware. The rest is split into:

- [Drivers](./drivers.md): GP7101 backlight driver and screen parameters.
- [Touch driver and logo](./touch.md): touch driver and boot logo.
- [Android customization](./android.md): system name, time zone, density, preinstalled apps, rotation, boot animation.
- [Enclosure and assembly](./enclosure.md): 3D printed case and assembly steps.

Open-source project: [oshwhub.com/li-chuang-kai-fa-ban/tai-shan-pai-pang-niu-shou-ji-kuo-zhan-ban](https://oshwhub.com/li-chuang-kai-fa-ban/tai-shan-pai-pang-niu-shou-ji-kuo-zhan-ban)

Offline project files: [Downloads](../../../../downloads.md), Baidu cloud drive `百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料`.

## Video

[【Linux手机硬件设计】立创·泰山派RK3566 Linux开发板训练营第七课](https://www.bilibili.com/video/BV1Br421378c/) (Bilibili, hardware design lesson).

## Circuit

The hardware is the TaishanPi 1M plus a screen expansion board. The expansion board has three parts: interface conversion, backlight and audio.

### Interface conversion

The 3.1-inch screen's MIPI and touch connectors do not match the TaishanPi 1M MIPI and touch connectors, so the expansion board remaps the signals.

:::warning
The pin order of each FPC connector in the schematic depends on the FPC footprint and how the cable actually plugs in. Do not draw it reversed.
:::

Screen: [3.1-inch screen (Taobao)](https://item.taobao.com/item.htm?id=602291522189). Datasheet `D310T9362V1 SPEC.pdf`: [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `数据手册` > `3.1寸屏幕资料` > `D310T9362V1 SPEC->D310T9362V1 SPEC.pdf`.

- **Screen MIPI connector:** 480 x 800, MIPI DSI, 24-pin cable; pins 4, 5 and 9 are not connected.
- **TaishanPi 1M MIPI connector:** standard 31-pin; unused pins are dropped on the expansion board, and nets with the same label connect directly to the screen FPC. The exception is the backlight pair `MIPI_DSI_VCC_LED+` and `MIPI_DSI_VCC_LED-`: they come from the backlight driver on the TaishanPi 1M, which outputs about 110 mA, while the 3.1-inch screen backlight takes at most 25 mA. They must not go straight to the screen FPC.
- **Screen touch connector:** I2C to the TaishanPi 1M, plus a touch reset pin and a touch interrupt pin.
- **TaishanPi 1M touch connector:** nets with the same label connect to the screen's touch FPC.

### Backlight

The backlight circuit has a source selector, a driver on the expansion board and a brightness control.

**Source selection.** Four 0 ohm resistors pick the source. Fit R103 and R104 (leave out R105 and R106) to power the backlight from the TaishanPi 1M; fit R105 and R106 (leave out R103 and R104) to use the driver on the expansion board. The TaishanPi 1M driver gives IOUT = 0.2 V / R with R = (R95 x R96) / (R95 + R96), about 0.2 V / 1.8 ohm = 110 mA. The screen takes at most 25 mA, and in tests the screen ran very hot on the TaishanPi 1M backlight. The default is therefore R105 and R106 fitted, R103 and R104 not fitted.

**Driver on the expansion board.** An SY7201ABC LED driver ([datasheet](https://atta.szlcsc.com/upload/public/pdf/source/20160903/1472896628181.pdf)) supplies constant current.

- L15, D7 and C255 form the boost converter with the SY7201ABC.
- R99 and R100 are the sense resistors: IOUT = 0.2 V / R. They are in parallel so R can be matched closely; R99 is NC, so IOUT = 0.2 V / 10 ohm = 20 mA.
- R102 and R101 are pull-up and pull-down resistors on the PWM pin; R101 (pull-down) is fitted by default. They set whether the backlight is on or off before the Linux driver loads, while the pin is otherwise undefined.

**Brightness control.** No PWM pin of the TaishanPi 1M reaches the expansion board, but I2C1 does, on the touch connector. A GP7101 I2C-to-PWM chip shares I2C1 with the touch controller and produces the PWM.

### Audio

- **Speaker:** two pogo pins connect to the TaishanPi 1M `SPKP` and `SPKN`. The audio amplifier is the RK809-5 on the TaishanPi 1M.
- **Microphone:** one pogo pin connects to the TaishanPi 1M `MIC`. The microphone circuit is on the TaishanPi 1M.

## Schematic and PCB design

The wiki walks through the design in JLCEDA Pro ([pro.lceda.cn/editor](https://pro.lceda.cn/editor)). The steps below keep the design values; the editor screenshots are not reproduced.

### Schematic

1. Create a project (the wiki names it `【泰山派RK3566】胖妞手机扩展板设计`). Draw the schematic on the `Schematic1` sheet first, then the PCB on `PCB1`.
2. Place parts from the common library, from the Place menu (Shift+F) or from the library panel at the bottom (S), searching by the part numbers in the BOM `泰山派RK3566胖妞手机扩展板物料BOM.xlsx`: [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `物流BOM` > `泰山派RK3566胖妞手机扩展板物料BOM.xlsx`.
3. Connect parts; net labels with the same name replace wires. Group each circuit block in a rectangle with a text label, then run Design > Check DRC.

### Board outline

The expansion board must fit the TaishanPi 1M, the screen, the speaker and the case, so the outline comes first. A ready outline is provided as `胖妞手机3.1寸扩展板结构图.dxf`: [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `结构文件` > `胖妞手机3.1寸扩展板结构图.dxf`.

1. Convert the schematic to PCB.
2. In the PCB editor (not the schematic editor), File > Import > DXF, select the file and import with default settings.
3. Move the imported outline to the origin. It lands on the top copper layer: in the properties panel set the board edge to the board outline layer and everything else to the document layer, then select all of it and lock it.

### Stack-up and impedance

The board carries MIPI DSI, a high-speed signal, though this small screen runs slowly. For teaching, the design uses a 4-layer stack-up with impedance control; the prototype was made as a free 2-layer board and worked.

- Single-ended traces: 50 ohm plus or minus 10%; nothing critical is single-ended here, so this can be relaxed. MIPI DSI pairs matter most.
- Routing on top and bottom, both inner layers GND as reference. With the [JLC impedance calculator](https://tools.jlc.com/jlcTools/#/impedanceCalculateNew) the result is 6.16 mil single-ended, 4.88 mil for MIPI differential pairs, 8 mil spacing.

### Design rules

| Rule | Value |
|---|---|
| Clearance, track to track | 8 mil |
| Default (single-ended) track width | 6.16 mil |
| `pwr` track width, all power nets (loads are tens of mA) | 15 mil |
| Differential pair | 4.9 mil width, 8 mil gap, 10 mil length tolerance |
| Via | default rule; keep one via size so production needs one drill |

Rules apply only once assigned: give all power nets the `pwr` rule, leave others on the default. For differential pairs, in the net classes select both nets with Ctrl+click, right-click > new differential pair; create all three pairs this way in the differential pair manager, then apply.

### Layout

1. Group parts by function: select a circuit block in the schematic, right-click > layout transfer (Design menu), and the matching parts are selected in the PCB. Place each group together.
2. Place and lock the parts that the outline fixes (connectors, mounting holes).
3. Lay out each block following the ratsnest, keeping ratsnest lines short and straight. Hide the GND ratsnest (it is connected by copper pour later) and the designators while placing.

### Routing

General rules the wiki lists:

- Track width for current and heat; enough clearance to tracks and pads; 3W spacing for high-speed lines.
- Match high-speed line impedance to driver and receiver; use termination where needed.
- No sharp or 90 degree corners.
- Few and small vias; straight tracks; on 2-layer boards prefer the outer layers.
- Guard sensitive lines with ground.
- Separate digital from analog and fast from slow signals.
- Differential pairs: constant gap (typically twice the width), equal length, symmetric (no via on one line only).
- Length-match high-speed and clock lines with serpentines.
- Keep high-speed lines away from the board edge; keep at least 20 mil (or twice the track width) free of tracks at the edge.

Route the MIPI lines as differential pairs, guard each pair with ground, and use the differential pair length tuning tool to bring the skew within tolerance. Show the GND ratsnest again, add a GND copper pour, and fix any remaining ratsnest with vias or track changes.

### Finishing

1. Tools > Teardrops, then pour copper again (Shift+B rebuilds the pour after edits).
2. Show the designators again and arrange the silkscreen.
3. Run DRC. The wiki's design ends with 13 errors caused by a footprint (pad to slot clearance under 6 mil); they were ignored on purpose.

## Ordering the PCB

1. Export from the PCB editor: BOM (for buying parts and SMT), Gerber (for PCB production) and pick-and-place file (for SMT). Gerber export asks to run DRC first.
2. Upload the Gerber at JLCPCB, or use the PCB order button in the editor to go there directly. JLC account and JLCEDA account are the same. The wiki uses the free prototype coupons offered at [jlc.com/newOrder/#/collectCoupons](https://www.jlc.com/newOrder/#/collectCoupons).
3. Settings used in the wiki: FR-4, 5 boards, 2 layers (the 4-layer design works at 2 layers because the signal rate is low), industrial/consumer product type, no production file confirmation, panel count 1 shipped as single boards, 1.6 mm thickness, any solder mask color (green ships fastest), default custom options and lead time, no SMT and no stencil unless wanted.
4. If the price before the coupon is above the coupon value, a non-default process option was selected; set it back.

## Soldering

Video: [【Linux手机焊接调试】立创·泰山派RK3566 Linux开发板训练营第九课](https://www.bilibili.com/video/BV19i421y7Hv/) (Bilibili).

Tools: soldering iron (or station), solder wire, solder paste, tweezers, solder wick, flux, cleaning sponge, desoldering pump, rosin, board cleaner, hot air gun. Iron and solder wire are the minimum. Lead-free solder is suggested. Wet the sponge and wring it out before use. JLCEDA Pro has a soldering assistant (Tools > Soldering assistant) that shows each part's position in 3D; solder from the lowest parts to the tallest.

:::danger
Do not fit parts marked NC in the schematic.

- If both pairs of backlight source resistors are fitted, the expansion board's backlight supply is tied to the TaishanPi 1M supply. This can damage the backlight circuit or the TaishanPi 1M.
- Fit only one PWM pull resistor (pull-up or pull-down).
- Fit only one feedback resistor. With both 10 ohm resistors fitted the current is 40 mA, above the screen backlight rating, and the screen gets hot.
:::

Before first power-on:

1. **Inspect** for solder bridges, dry joints, solder balls and shorts. A short between, for example, `I2C_DSI_VCC_LED+` and a GPIO cannot be found by measuring only the power nets. Also re-check the schematic and PCB: reversed FPC pin order, shifted nets and wrong net names are common first-board mistakes.
2. **Measure shorts** with a multimeter in continuity mode: `VCC_3V3` to `GND`, `I2C_DSI_VCC_LED+` to `I2C_DSI_VCC_LED-`, `MIPI_DSI_VCC_LED+` to `MIPI_DSI_VCC_LED-`. Power up only if none is shorted.
3. **Open circuits** usually only show as "does not light up"; check continuity of the suspect line, or measure GPIO pins to ground.
4. **Test:** flash the TaishanPi 1M, power off, connect the expansion board. For the first test use the firmware from the project files (see [Enclosure and assembly](./enclosure.md#project-files)) so that a hardware fault is not confused with your own build. The screen should light up, boot to the system and respond to touch. If it does not with the provided firmware, go back through the checks above.
