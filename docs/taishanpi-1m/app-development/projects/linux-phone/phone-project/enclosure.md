---
title: Phone project enclosure and assembly
sidebar_label: Enclosure and assembly
description: 3D printed case and step-by-step assembly of the Linux phone project on the TaishanPi 1M.
---

# Phone project enclosure and assembly

Applies to: the Linux phone project hardware. From the LCKFB wiki: [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html), "外壳" section.

The case of the Linux phone project holds a JLCLab TaishanPi 1M, the 3.1-inch screen and its expansion board ([Phone project](./index.md)).

## Model files

The case has a top shell and a bottom shell. The model is also published in the JLC 3D model library and can be ordered from there: [jlc-3dp.cn model](https://www.jlc-3dp.cn/model/modelDetail/43a38eb6f0724145b1c57a5c4f0d1ded.html).

STL and STEP files of both shells (`顶壳.STL`, `顶壳.STEP`, `低壳.STL`, `低壳.STEP`): [Downloads](../../../../downloads.md), `百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `外观结构`.

To preview a model, drop it into the online viewer at [viewer.forface3d.com/online](https://viewer.forface3d.com/online).

## 3D printing

The wiki prints the case at JLC 3D printing ([order page](https://www.jlc-3dp.cn/swhorder/#/placeOrder)):

1. Upload the `.STL` or `.STEP` file of each shell and wait for the preview.
2. Choose the material ([material overview](https://www.jlc-3dp.cn/material)). Under full load the TaishanPi 1M reaches 60 to 70 °C, so a heat-resistant material such as nylon 3201PA-F avoids deformation. The wiki uses the default resin LEDO 6060 because the phone does not run at full load, with rough sanding as surface finish.
3. Set both shells, read the printing notes and submit the order with shipping and contact details.

## Assembly

![Parts laid out: bottom shell, top shell, expansion board with screen cable, speaker, TaishanPi 1M, screws and FPC cable](/img/taishanpi-1m/projects/linux-phone/phone-project-3.webp)

Parts:

- Top shell and bottom shell (3D printed)
- Expansion board (designed and ordered yourself, see [Phone project](./index.md))
- 3.1-inch MIPI touch screen
- TaishanPi 1M
- 0.3 mm pitch 31-pin same-side MIPI screen FPC cable
- 0.5 mm pitch 6-pin same-side touch FPC cable
- Speaker
- M2 x 12 screws

1. **Screen to expansion board.** Plug the screen cable and the touch cable into their FPC connectors and lock them. Turn the screen over onto the board and fix it with double-sided tape. Fold gently so the screen cable does not tear.

   ![Screen connected to the expansion board](/img/taishanpi-1m/projects/linux-phone/phone-project-4.webp)

2. **Screen into the bottom shell.** Use the speaker connector to find the right orientation. Fully seated, the screen is flush with the shell with a very small gap.

   ![Screen and expansion board in the bottom shell, back and front](/img/taishanpi-1m/projects/linux-phone/phone-project-5.webp)

3. **Connect the TaishanPi 1M.** Connect the TaishanPi 1M and the expansion board with the 0.3 mm pitch 31-pin MIPI cable and the 0.5 mm pitch 6-pin touch cable. Keep the cables as short as possible.

   ![TaishanPi 1M connected to the expansion board in the bottom shell](/img/taishanpi-1m/projects/linux-phone/phone-project-6.webp)

4. **TaishanPi 1M into the bottom shell.** Fold the cables with a rounded bend, not a sharp crease: a creased cable degrades the signal and breaks easily.

   ![TaishanPi 1M seated in the bottom shell](/img/taishanpi-1m/projects/linux-phone/phone-project-7.webp)

5. **Speaker.** Put the speaker into the speaker slot of the top shell. The speaker comes without a connector; solder one on, or solder the speaker directly to the expansion board.

   ![Speaker in the slot of the top shell](/img/taishanpi-1m/projects/linux-phone/phone-project-8.webp)

6. **Speaker cable.** Hold the top shell in place and plug the speaker cable into its connector with tweezers. Make sure the shell does not pinch the cable.

   ![Speaker cable plugged into the connector](/img/taishanpi-1m/projects/linux-phone/phone-project-9.webp)

7. **Screws.** Close the top shell and tighten the M2 x 12 screws until they stop, without force: the shells are plastic and deform easily. Only 3 screws are needed; the fourth hole is blocked by the screen cable.

## Project files

All project files, including the test firmware used for the first hardware test: [Downloads](../../../../downloads.md), `百度网盘（立创·泰山派开发板资料）` > `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料`.
