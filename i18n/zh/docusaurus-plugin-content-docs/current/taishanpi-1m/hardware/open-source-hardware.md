---
title: TaishanPi 1M 开源硬件
sidebar_label: 开源硬件
description: JLCLab TaishanPi 1M、配套小板和外壳的开源设计文件，以及如何用嘉立创 EDA 专业版打开。
---

# 开源硬件 {#open-source-hardware}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：开源硬件](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/)、[开发板工程文件打开说明](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/jlceda-project-file-opening.html)

LCKFB 把 JLCLab TaishanPi 1M 和几款配套设计作为开源硬件发布。网盘里的文件见[资料下载](../downloads.md)的
`第02章.【立创·泰山派】开源硬件` 文件夹。

| 设计 | 位置 |
|---|---|
| 开发板 | [oshwhub 工程](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)；英文站：[oshwlab.com/lckfb-team/taishanpi](https://oshwlab.com/lckfb-team/taishanpi) |
| 电源小板（PD 诱骗） | 网盘文件夹 `立创·泰山派开发板电源PD诱骗小板` |
| 音频小板 | 网盘文件夹 `立创·泰山派开发板音频小板` |
| 3D 打印外壳 | [嘉立创 3D 打印模型库](https://www.jlc-3dp.cn/model/modelDetail/e22557f18edc401f96d20f7f80d57520.html)，可直接下单 |
| CNC 外壳 A 版 | 网盘文件夹 `立创·泰山派开发板CNC外壳A版` |
| 39Pin HUB 2.0 以太网扩展板 | 网盘文件夹 `立创·泰山派开发板39Pin_Hub2.0_以太网扩展板`（见[配件](../accessories.md#4g-hub-20-expansion-board)） |

更多 LCKFB 开源项目：[oshwhub](https://oshwhub.com/explore?filter=26b12f4862cc4aa8a7a6ff653d9de9ed&page=1)。

## 打开工程文件 {#opening-the-project-files}

LCKFB 的工程都是嘉立创 EDA 专业版文件（`.epro`）。专业版能打开标准版工程，标准版打不开专业版工程。
LCKFB 用的是在线编辑器 [pro.lceda.cn](https://pro.lceda.cn/)，版本 V2.1.44。

1. 在编辑器网站登录或注册账号，点"在线使用"。
2. 用导入专业版文件的功能，选择 `.epro` 文件。
3. 导入窗口保持默认，直接导入。下一个窗口可以修改工程名和所有者，默认即可。
4. 等工程加载完。弹出提示时选择"在新窗口打开"。
5. 在新标签页里点"所有工程"，左侧个人工作区里会出现导入的工程，双击打开，再双击原理图或 PCB。

发布的开发板工程已上锁，其他人也没有保存权限。在过滤器里全部勾选即可编辑，保存前要"另存为"到自己的工程下
（见[常见问题](../faq.md#the-open-source-pcb-project-cannot-be-saved)）。
