---
title: ovtree 设备树插件管理工具
sidebar_label: ovtree
description: 使用 TaishanPi 3M 厂商镜像中的 TUI/CLI 工具 ovtree，在运行时启用和禁用设备树插件。
---

# ovtree 设备树插件管理工具

**适用于：** LCKFB Ubuntu、Debian、Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：系统工具](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/sys-tool/)、[LCKFB wiki：ovtree 设备树插件管理工具](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/sys-tool/ovtree.html)

`ovtree` 是 JLCLab TaishanPi 3M 上用于在运行时管理设备树插件的 TUI/CLI 工具。它用 Go 和 [Bubble Tea](https://github.com/charmbracelet/bubbletea) 编写，是单个静态二进制文件，没有运行时依赖。

它面向 TaishanPi 的系统镜像（Ubuntu、Debian、Buildroot 等）。按 LCKFB 的说法，只要 U-Boot 支持加载 overlay，任何 Linux 发行版都可以使用。

## 工作原理 {#how-it-works}

```text
┌─────────────────────────────────────────────────────────┐
│  用户执行: sudo ovtree                                   │
│       ↓                                                 │
│  overlays.ini  ──(读写)──  TUI / CLI                     │
│       ↓                                                 │
│  .ubootenv     ──(保存时自动生成)──                       │
│       ↓                                                 │
│  U-Boot 启动   ──(读取 .ubootenv)── 加载 *.dtbo          │
└─────────────────────────────────────────────────────────┘
```

所有文件都在 `/boot/overlays/` 中。

## overlays.ini 格式 {#overlaysini-format}

```ini
# 互斥组：同组内同一时间只能启用一个 overlay
[group:dsi-display]
type = group
name_zh = DSI 显示屏
name_en = DSI Display
desc_zh = 同一时间只能使用一个 DSI 屏幕
desc_en = Only one DSI display can be active at a time

# Overlay 条目：段名必须与 .dtbo 文件名一致
[your-board-dsi-screen.dtbo]
enabled = false
name_zh = 10.1寸 MIPI 屏幕
name_en = 10.1" MIPI Display
desc_zh = 800x1280, 4-lane MIPI, GT9xx 触控
desc_en = 800x1280, 4-lane MIPI, GT9xx Touch
group = dsi-display
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `enabled` | 是 | `true` 或 `false` |
| `name_zh` | 是 | 中文显示名称 |
| `name_en` | 是 | 英文显示名称 |
| `desc_zh` | 否 | 中文描述 |
| `desc_en` | 否 | 英文描述 |
| `group` | 否 | 互斥组名称（留空表示无约束） |

## 使用方法 {#usage}

### TUI 模式（推荐） {#tui-mode}

在开发板终端执行：

```bash
sudo ovtree              # 首先选择语言
sudo ovtree --lang=zh    # 直接进入中文
sudo ovtree --lang=en    # 直接进入英文
```

### CLI 模式 {#cli-mode}

在开发板终端执行：

```bash
sudo ovtree list                          # JSON 列出所有 overlay
sudo ovtree status                        # 查看已启用的 overlay
sudo ovtree enable  your-overlay.dtbo     # 启用
sudo ovtree disable your-overlay.dtbo     # 禁用
sudo ovtree disable-all                   # 全部禁用
```

### 运行时添加新 overlay {#add-an-overlay-at-runtime}

1. 把新的 `.dtbo` 文件放入 `/boot/overlays/`。
2. 在 `overlays.ini` 中添加对应的配置段，有两种方式：
   - 直接编辑 `overlays.ini`，按上面的格式添加配置段，保存退出后即可在 TUI 中看到新的 overlay。
   - 进入 TUI 模式，选择“添加新插件”，会自动打开 `overlays.ini`，按上面的格式添加配置段，保存退出后即可在 TUI 中看到新的 overlay。
