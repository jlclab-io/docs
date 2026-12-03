---
title: TaishanPi 1M open-source hardware
sidebar_label: Open-source hardware
description: The published design files of the JLCLab TaishanPi 1M, its add-on boards and cases, and how to open them in EasyEDA Pro.
---

# Open-source hardware

**Applies to:** any system · **Source:** [LCKFB wiki: open-source hardware](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/), [opening the project files](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/jlceda-project-file-opening.html)

LCKFB publishes the JLCLab TaishanPi 1M and several add-ons as open
hardware. The files in the cloud drive are in the
[download center](../downloads.md), folder
`第02章.【立创·泰山派】开源硬件`.

| Design | Where |
|---|---|
| The board | [oshwhub.com project](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban); English: [oshwlab.com/lckfb-team/taishanpi](https://oshwlab.com/lckfb-team/taishanpi) |
| Power board (USB PD trigger) | cloud drive, folder `立创·泰山派开发板电源PD诱骗小板` |
| Audio board | cloud drive, folder `立创·泰山派开发板音频小板` |
| 3D-printed case | [JLC 3D printing model library](https://www.jlc-3dp.cn/model/modelDetail/e22557f18edc401f96d20f7f80d57520.html), can be ordered from there |
| CNC case, version A | cloud drive, folder `立创·泰山派开发板CNC外壳A版` |
| 39-pin HUB 2.0 Ethernet expansion board | cloud drive, folder `立创·泰山派开发板39Pin_Hub2.0_以太网扩展板` ([accessories](../accessories.md#4g-hub-20-expansion-board)) |

More LCKFB projects:
[oshwhub.com explore](https://oshwhub.com/explore?filter=26b12f4862cc4aa8a7a6ff653d9de9ed&page=1).

## Opening the project files

LCKFB's projects are EasyEDA Pro files (`.epro`). EasyEDA Pro opens
Standard projects, but EasyEDA Standard cannot open Pro projects. LCKFB
used the online editor at [pro.lceda.cn](https://pro.lceda.cn/), version
2.1.44.

1. Log in to, or register, an account on the editor's site and choose to
   use it online.
2. Use the import function for EasyEDA Pro files and choose the `.epro`
   file.
3. Accept the import dialog with its defaults. In the next dialog you can
   change the project name and owner; the defaults work.
4. Wait for the project to load. When asked, open it in a new window.
5. In the new tab, open the list of all projects. The imported project
   appears in your workspace; double-click it, then double-click the
   schematic or PCB.

The published board project is locked and has no save rights for others.
Enable all items in the filter to edit it, and use "Save As" to copy it
into your own project before saving
([FAQ](../faq.md#the-open-source-pcb-project-cannot-be-saved)).
