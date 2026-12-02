---
title: ovtree device tree overlay manager
sidebar_label: ovtree
description: Use ovtree, the TUI and CLI tool on the TaishanPi 3M vendor images, to enable and disable device tree overlays at runtime.
---

# ovtree device tree overlay manager

**Applies to:** LCKFB vendor images (Ubuntu, Debian, Buildroot). Not tested on Armbian. Source: [LCKFB wiki: System tools](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/sys-tool/), [LCKFB wiki: ovtree, device tree overlay manager](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/sys-tool/ovtree.html)

`ovtree` is a TUI and CLI tool for managing device tree overlays at runtime on the JLCLab TaishanPi 3M. It is written in Go with [Bubble Tea](https://github.com/charmbracelet/bubbletea) and ships as a single static binary with no runtime dependencies.

It is meant for the TaishanPi system images (Ubuntu, Debian, Buildroot and others). According to LCKFB it works on any Linux distribution whose U-Boot supports loading overlays.

## How it works {#how-it-works}

```text
┌─────────────────────────────────────────────────────────┐
│  User runs: sudo ovtree                                 │
│       ↓                                                 │
│  overlays.ini  ──(read/write)──  TUI / CLI              │
│       ↓                                                 │
│  .ubootenv     ──(generated on save)──                  │
│       ↓                                                 │
│  U-Boot boot   ──(reads .ubootenv)── loads *.dtbo       │
└─────────────────────────────────────────────────────────┘
```

All files are in `/boot/overlays/`.

## overlays.ini format {#overlaysini-format}

```ini
# Mutually exclusive group: only one overlay of the group can be enabled at a time
[group:dsi-display]
type = group
name_zh = DSI 显示屏
name_en = DSI Display
desc_zh = 同一时间只能使用一个 DSI 屏幕
desc_en = Only one DSI display can be active at a time

# Overlay entry: the section name must match the .dtbo file name
[your-board-dsi-screen.dtbo]
enabled = false
name_zh = 10.1寸 MIPI 屏幕
name_en = 10.1" MIPI Display
desc_zh = 800x1280, 4-lane MIPI, GT9xx 触控
desc_en = 800x1280, 4-lane MIPI, GT9xx Touch
group = dsi-display
```

| Field | Required | Meaning |
|---|---|---|
| `enabled` | yes | `true` or `false` |
| `name_zh` | yes | Chinese display name |
| `name_en` | yes | English display name |
| `desc_zh` | no | Chinese description |
| `desc_en` | no | English description |
| `group` | no | Mutually exclusive group name (empty = no constraint) |

## Usage {#usage}

### TUI mode (recommended) {#tui-mode}

On the board:

```bash
sudo ovtree              # choose the language first
sudo ovtree --lang=zh    # start in Chinese
sudo ovtree --lang=en    # start in English
```

### CLI mode {#cli-mode}

On the board:

```bash
sudo ovtree list                          # list all overlays as JSON
sudo ovtree status                        # show the enabled overlays
sudo ovtree enable  your-overlay.dtbo     # enable
sudo ovtree disable your-overlay.dtbo     # disable
sudo ovtree disable-all                   # disable all
```

### Add an overlay at runtime {#add-an-overlay-at-runtime}

1. Copy the new `.dtbo` file to `/boot/overlays/`.
2. Add a section for it to `overlays.ini`, in one of two ways:
   - Edit `overlays.ini` directly and add a section in the format above. After saving, the new overlay shows up in the TUI.
   - In TUI mode, choose the entry for adding a new overlay (`添加新插件` in the Chinese interface). It opens `overlays.ini`; add a section in the format above. After saving, the new overlay shows up in the TUI.
