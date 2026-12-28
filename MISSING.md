# Missing facts

Facts the pages leave out because no public source gives them. When one is
found, write it on the English and the Chinese page, add the source to
[SOURCES.md](SOURCES.md) and delete the line here.

"Maker" is JLCLab (LCKFB). "Board test" means that somebody with the board can
find out and publish the result. Pages are below `docs/`.

## TaishanPi 1M

| Page | What is missing | Who could answer |
|---|---|---|
| `taishanpi-1m/getting-started/quick-start.md` | What is in the box | Maker |
| `taishanpi-1m/getting-started/quick-start.md` | Which system, if any, is on the eMMC of a new board | Maker |
| `taishanpi-1m/accessories.md` | LCSC part number of the 4-inch MIPI screen adapter board | Maker |
| `taishanpi-1m/accessories.md` | LCSC part numbers of the official camera modules | Maker |
| `taishanpi-1m/app-development/projects/linux-phone/sdk-build.md` | How to make a TF card image for boards without eMMC (the wiki page has only a placeholder) | Maker |
| `taishanpi-1m/other-systems/uefi.md` | What the UEFI firmware shows with only an HDMI screen connected | Board test |

## TaishanPi 3M

| Page | What is missing | Who could answer |
|---|---|---|
| `taishanpi-3m/accessories.md` | LCSC part number of the 10.1 inch MIPI DSI screen, 1200 x 1920 | Maker |
| `taishanpi-3m/accessories.md`, `where-to-buy.md` | LCSC part number of the IMX415 MIPI camera | Maker |
| `taishanpi-3m/accessories.md` | A part number on lcsc.com for the 5 V / 3 A USB-C adapter; C55155696 is only on LCSC China | Maker |
| `taishanpi-3m/hardware/index.md` | Mounting hole positions and board thickness | Maker |
| `taishanpi-3m/app-development/npu.md` | Whether Armbian's vendor image loads the RKNPU driver | Board test |

## TaishanPi 4M

| Page | What is missing | Who could answer |
|---|---|---|
| `taishanpi-4m/getting-started/index.md` | How the fan and the thermal pad are mounted | Maker |
| `taishanpi-4m/getting-started/index.md` | Which system, if any, is on the eMMC of a new board | Maker |
| `taishanpi-4m/accessories.md` | Wi-Fi standard and bands of each of the three Wi-Fi cards | Maker |
| `taishanpi-4m/accessories.md` | LCSC part numbers of the official camera modules | Maker |
| `taishanpi-4m/getting-started/interfaces/camera.md` | Download link of the Android app that shows four cameras at once | Maker |
| `taishanpi-4m/hardware/index.md` | Mounting hole positions and board thickness | Maker |
| `taishanpi-4m/hardware/index.md` | Pinout of the CAN and ADC connectors | Maker |
| `taishanpi-4m/low-level-dev/android-sdk.md` | The commands that build only the kernel and repack `boot.img` | Maker |
| `taishanpi-4m/other-systems/index.md` | Kernel version of the Ubuntu 24 image | Maker, or board test (`uname -r`) |
| `taishanpi-4m/armbian/index.md` | Whether Armbian starts from a microSD card with an empty eMMC | Board test |
