---
title: Preinstall apps in Android 14
sidebar_label: Android 14 preinstalled apps
description: Build APKs into the TaishanPi 3M Android 14 image with the preinstall directories of the LCKFB Android SDK, and how uninstall and factory reset treat them.
---

# Preinstall apps in Android 14

**Applies to:** LCKFB vendor SDK (Android 14). Not applicable to Armbian (Android only). Source: [LCKFB wiki: Android 14 preinstalled apps](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/preload-apps.html)

How to build APKs into the Android 14 image of the JLCLab TaishanPi 3M, so that the apps are already there after flashing: they show on the home screen at first boot, need no download and are not installed again after boot. No `Android.mk` has to be written by hand; placing the APK in a preinstall directory of the device directory is enough, and the build does the rest.

:::info Environment
- Board: TaishanPi 3M
- System: `Android14`
- Product (lunch target): `tspi_3m-userdebug`
- Device directory: `device/rockchip/rk3576/tspi_3m`
:::

:::tip How it works in one sentence
The SDK script `device/rockchip/common/auto_generator.py` scans the APKs in the preinstall directories, generates build modules for them, adds them to `PRODUCT_PACKAGES`, and they end up in the `odm` partition. At boot, `PackageManagerService` (`PMS` below) scans these directories and installs the APKs.
:::

:::warning The APK must be in the tspi_3m device directory
The preinstall directories must be in the device directory of the current lunch product, the directory that holds `BoardConfig.mk`. In another product's directory the APK **produces no error and has no effect**: the build passes but the APK is not in the image. When debugging, check the directory first.
:::

## The three preinstall directories {#the-three-preinstall-directories}

The `tspi_3m` device directory can have three preinstall directories. They differ only in **whether the user can uninstall the app** and **whether a factory reset brings it back**:

| Item | `preinstall/` | `preinstall_del/` | `preinstall_del_forever/` |
|---|---|---|---|
| Meaning | preinstalled, **cannot be uninstalled** | preinstalled, **can be uninstalled** (factory reset restores it) | preinstalled, **can be uninstalled** (factory reset does not restore it) |
| Location in the image | `/odm/bundled_persist-app/` | `/odm/bundled_uninstall_back-app/` | `/odm/bundled_uninstall_gone-app/` |
| System app | yes | no | no |
| User can uninstall | no | yes | yes |
| Reinstalled after reboot | n/a | no | no |
| After factory reset | n/a | **reinstalled** | not reinstalled by design |
| Typical use | core apps the board needs | optional apps the user may remove | bundled promotional apps that a reset should not bring back |

The three directories have the same structure, with three files each:

```text
preinstall/
├── Android.mk      # fixed content: include $(call all-subdir-makefiles)
├── preinstall.mk   # empty; the script rewrites it to PRODUCT_PACKAGES += ... at build time
└── TestApp.apk     # ← the APK to add
```

Whichever directory is used, the APK is **really built into the image** and ships with the system. The only difference from a normal preinstalled app is that the PMS prebundled mechanism controls whether it can be uninstalled. For the details see [Appendix B](#appendix-b-what-happens-at-runtime).

:::tip Which one to use
If unsure, decide in this order:

1. Removing the app breaks normal use of the board → `preinstall/`
2. The user may choose not to use it, and a factory reset should restore it → `preinstall_del/`
3. A bundled promotional app that should be gone for good once deleted → `preinstall_del_forever/`

:::

## Overview {#overview}

```text
prepare the APK
   │
   ▼
put it in device/rockchip/rk3576/tspi_3m/preinstall*/
   │
   ▼  at build time (rescanned on every build)
auto_generator.py scans the directory
   ├── generates <AppName>/Android.mk for each APK
   └── writes the module names to preinstall.mk
   │
   ▼
the APK is packed into the odm partition: /odm/bundled_*-app/
   │
   ▼  first boot after flashing
PMS scans /odm/bundled_* → parses and installs → the app shows on the home screen
```

Only the first two steps are manual; the build and the first boot do the rest.

## Steps {#steps}

### Create the preinstall directories {#create-the-preinstall-directories}

The `tspi_3m` device directory has no preinstall directories by default. From the SDK root:

```bash
cd TaishanPi-3-Android14

for d in preinstall preinstall_del preinstall_del_forever; do
    mkdir -p "device/rockchip/rk3576/tspi_3m/$d"
    printf 'include $(call all-subdir-makefiles)\n' > "device/rockchip/rk3576/tspi_3m/$d/Android.mk"
    : > "device/rockchip/rk3576/tspi_3m/$d/preinstall.mk"
done
```

:::warning Both files are required
`Android.mk` and `preinstall.mk` must both exist. If one is missing, `auto_generator.py` throws an exception but **only prints it to stderr and does not stop the build**. The result is a successful build without the APK in the image.
:::

If only one or two of the directories are needed, create only those.

### Add the APK {#add-the-apk}

Copy the APK to the preinstall directory. For example, a test app that the user can uninstall and that a factory reset restores:

```bash
cp /path/to/TestApp.apk device/rockchip/rk3576/tspi_3m/preinstall_del/
```

Rules:

- **No Chinese characters, spaces or special characters** in the file name. The APK file name becomes the build module name; use only `[A-Za-z0-9_]`, for example `TestApp.apk`.
- The APK keeps its **original signature**. The script treats it as `PRESIGNED` and does not re-sign it, so the app does not get platform signature permissions.
- After the first build the script **moves the APK into a subdirectory of the same name** (`preinstall_del/TestApp/TestApp.apk`). This is expected; put that subdirectory under version control too.

### Build the image {#build-the-image}

Run in order:

**0. Set up the environment:**

```bash
source build/envsetup.sh
```

**1. Select the product:**

```bash
lunch tspi_3m-userdebug
```

**2. Build:**

```bash
./build.sh -UKAup -J$(nproc)
```

:::tip
The `build.sh` options, and how to update parts without building the whole SDK, are on [Android 14 SDK](./android14-sdk.md#build-the-image).
:::

Flash the image as described in [Full image](../getting-started/install-system.md#full-image).

## Check {#check}

### Build output {#build-output}

Before flashing, check that the APK is in the output:

```bash
ls -R out/target/product/tspi_3m/odm/bundled_uninstall_back-app/
```

`TestApp.apk` (or `TestApp/TestApp.apk`) should be listed. An empty directory means the APK is not in the image; check the directory used in [Add the APK](#add-the-apk).

### On the board {#on-the-board}

After the first boot has finished, log in over ADB or the serial console:

```bash
# Are the preinstalled files there
adb shell ls -l /odm/bundled_uninstall_back-app/

# Did the system install the app
adb shell pm list packages | grep -i testapp

# Does the install location point to /odm
adb shell pm path com.example.testapp

# Contents of the prebundled list
adb shell cat /data/system/prebundled-packages.list
```

The codePath in the `pm path` output should point to `/odm/...`, which shows the app came from the preinstall path and was not installed later.

### Uninstall and restore {#uninstall-and-restore}

```bash
# Uninstall, same as uninstalling in Settings
adb shell pm uninstall com.example.testapp

# It must not come back after a reboot
adb reboot
```

After a factory reset (wiping `/data`), apps from `preinstall_del/` come back; apps from `preinstall_del_forever/` are designed not to. The real behavior of the latter has a precondition, see [Common problems](#common-problems).

## Update and remove preinstalled apps {#update-and-remove-preinstalled-apps}

| Task | How |
|---|---|
| Replace the version | Put the new APK at the top level of the preinstall directory (same name as the generated subdirectory), or delete the old subdirectory first, then rebuild |
| Remove a preinstalled app | Delete the whole `<AppName>/` subdirectory from the preinstall directory and rebuild (the script rewrites `preinstall.mk`) |
| Disable temporarily (keep the files) | Comment out the module name in that directory's `preinstall.mk`, or clean only the output under `out/` |

:::warning Do not leave empty directories
The script rewrites `preinstall.mk` from the subdirectory names that exist. If only the APK in a subdirectory is deleted and the empty directory stays, the build fails because the module in `PRODUCT_PACKAGES += <module>` does not exist. Delete the subdirectory completely, or maintain `preinstall.mk` by hand.
:::

## Common problems {#common-problems}

**The APK is not in the odm directory after the build**

Check in this order:

1. Is the APK under `device/rockchip/rk3576/tspi_3m/preinstall*/`? In another product directory there is no error and no effect.
2. Are both `Android.mk` and `preinstall.mk` in the preinstall directory?
3. Does that directory's `preinstall.mk` contain a `PRODUCT_PACKAGES += TestApp` line?
4. If the output was not refreshed, run `make installclean` first, or delete the matching content under `out/target/product/tspi_3m/odm/` and build again.

**Build error: module in PRODUCT_PACKAGES += xxx not found**

An empty subdirectory was left in the preinstall directory. The script rewrites `preinstall.mk` from the existing subdirectory names, but the empty directory has no APK and so no module. Delete the empty subdirectory and rebuild.

**The app does not appear after flashing**

The first boot has not finished. The PMS scan runs before `systemReady` and is on the critical boot path; the more APKs, the slower the first boot. Wait longer.

If it still does not appear:

```bash
adb shell cat /data/system/prebundled-packages.list
```

A package name in this list means it was scanned and installed before. If the app was uninstalled before this boot, its name stays in the list and the system skips installing it. This is by design, not a fault. To get it back, factory reset (wipe `/data`).

**The first boot is slower after preinstalling**

This is expected. With any preinstall method, the APK must be parsed by PMS, dexopted or verified, and get its permission and user records at first boot. That is the main cost, and it is the same whether the APK is in `/system` or `/odm`.

`preinstall_del*` also **parses each APK one more time** (to read the package name and mark it), so they cost a little more than `preinstall/`.

Three ways to shorten the first boot:

1. Dexpreopt at build time. The modules generated by the SDK script always set `LOCAL_DEX_PREOPT := false`, so the image has no pregenerated oat/vdex and everything is done at first boot.
2. Fewer and smaller preinstalled APKs, especially APKs with many dex files.
3. A real "install after boot". The SDK has no mechanism for it; a privileged process has to call `pm install`, which adds permission, SELinux, timing and retry complexity.

**The app comes back after a factory reset anyway**

The "forever" of `preinstall_del_forever/` depends on a deletion list in `/cache/recovery/last_deleteApkFile.dat`. The standard recovery factory reset (`--wipe_data`) formats both `/data` and `/cache`. Once `/cache` is wiped the list is gone and the APK is installed again.

LCKFB found no code in the current SDK that keeps this file in recovery. If "never restore" is a hard requirement, add protection in recovery or in the boot flow.

## Appendix A: what happens at build time {#appendix-a-what-happens-at-build-time}

The mechanism comes in through product configuration inheritance and is active for every RK product:

```makefile
# device/rockchip/common/device.mk:62
$(call inherit-product, device/rockchip/common/modules/preinstall.mk)
```

```makefile
# device/rockchip/common/modules/preinstall.mk
ifneq ($(strip $(TARGET_PRODUCT)), )
    $(shell python device/rockchip/common/auto_generator.py $(TARGET_DEVICE_DIR) preinstall              bundled_persist-app         $(TARGET_ARCH))
    $(shell python device/rockchip/common/auto_generator.py $(TARGET_DEVICE_DIR) preinstall_del          bundled_uninstall_back-app  $(TARGET_ARCH))
    $(shell python device/rockchip/common/auto_generator.py $(TARGET_DEVICE_DIR) preinstall_del_forever  bundled_uninstall_gone-app  $(TARGET_ARCH))
    -include $(TARGET_DEVICE_DIR)/preinstall/preinstall.mk
    -include $(TARGET_DEVICE_DIR)/preinstall_del/preinstall.mk
    -include $(TARGET_DEVICE_DIR)/preinstall_del_forever/preinstall.mk
endif
```

Points to note:

- The three `$(shell python ...)` calls run **while the product configuration is parsed**, so the preinstall directories are rescanned on every build.
- `TARGET_DEVICE_DIR` is set by the board configuration and is the directory of `BoardConfig.mk` (`build/make/core/board_config.mk:238`). For the `tspi_3m` product it is `device/rockchip/rk3576/tspi_3m`.
- `-include` with the leading dash does not fail when the file is missing, and the script skips directories that do not exist. Together they explain why an APK in the wrong directory **gives no warning at all**.

### What auto_generator.py does {#what-auto_generatorpy-does}

The script scans only the **top level** of the preinstall directory for `*.apk`. For each APK it:

1. Creates a **subdirectory of the same name** `<AppName>/` and **moves** the APK into it (`<AppName>/<AppName>.apk`). The APK moving in the source tree is expected.
2. Generates `Android.mk` (a `BUILD_PREBUILT` module) in the subdirectory, with these key settings:
   - `LOCAL_CERTIFICATE := PRESIGNED`: keep the APK's own signature, no re-signing
   - `LOCAL_DEX_PREOPT := false`: no dex2oat at build time, left to PMS at boot
   - `LOCAL_MODULE_PATH := $(TARGET_OUT_ODM)/bundled_xxx-app`: decides the directory in the odm partition
3. If the APK has JNI libraries, extracts `lib/arm64-v8a` or `lib/armeabi-v7a` from the APK into `lib/arm64` or `lib/arm` of the subdirectory, and adds commands to `LOCAL_POST_INSTALL_CMD` that copy the APK into the `<AppName>/` subdirectory and copy the .so files.
4. Rewrites `preinstall.mk` with every subdirectory name (module name) in the directory:

```makefile
PRODUCT_PACKAGES += TestApp
PRODUCT_PACKAGES += AnotherApp
```

Both preconditions are required, otherwise the script throws an exception that is only printed to stderr and does not stop the build: the preinstall directory must exist, and it must contain `Android.mk` and `preinstall.mk`.

### Output location {#output-location}

The build output is under `out/target/product/tspi_3m/odm/bundled_xxx-app/`:

| APK type | Path in odm |
|---|---|
| Without JNI libraries | `/odm/bundled_xxx-app/<AppName>.apk` |
| With JNI libraries | `/odm/bundled_xxx-app/<AppName>.apk`, `/odm/bundled_xxx-app/<AppName>/<AppName>.apk` (an extra copy made by the script), `<AppName>/lib/arm*/*.so` |

- On the RK3576 `odm` is a **separate partition** and is part of the super dynamic partition by default (`device/rockchip/common/build/rockchip/DynamicPartitions.mk:15,37`); it ends up as `odm.img` or inside `super.img`.
- SELinux rules already exist, so the APKs get the right label (`device/rockchip/common/sepolicy/vendor/file_contexts:245`):

```text
/(odm|vendor/odm)/bundled_(.*)(/.*)?    u:object_r:vendor_app_file:s0
```

This also means the script can be bypassed by copying the APK to `/odm/bundled_*` directly; see [Appendix C](#appendix-c-other-ways-to-preinstall).

## Appendix B: what happens at runtime {#appendix-b-what-happens-at-runtime}

### Boot scan {#boot-scan}

PMS scans the system apps early in boot while it is constructed. RK adds a scan of the preinstall directories on top:

```text
PackageManagerService init
└── InitAppsHelper.initSystemApps()                  (InitAppsHelper.java:170)
    ├── scanSystemDirs()                             # the usual /system /vendor /odm etc.
    └── preinstallThirdPartyAPK()                    (InitAppsHelper.java:179, 207)
        ├── preinstallPrebundledpersist()            →  /odm/bundled_persist-app
        ├── preinstallPrebundledUninstallBack()      →  /odm/bundled_uninstall_back-app
        └── preinstallPrebundledUninstallGone()      →  /odm/bundled_uninstall_gone-app
```

The scan runs before `systemReady`, on the critical boot path, so it shows directly in the first boot time.

### How "can be uninstalled" works {#how-can-be-uninstalled-works}

The three directories are scanned with different flags; every later difference in behavior comes from this:

| Preinstall directory | Scan ParseFlag | Scan ScanFlag |
|---|---|---|
| `preinstall/` | `PARSE_IS_SYSTEM_DIR \| PARSE_IS_PREINSTALL` | `SCAN_AS_PREINSTALL \| SCAN_AS_SYSTEM` |
| `preinstall_del/` | `PARSE_IS_PREBUNDLED_DIR` | `SCAN_AS_PREBUNDLED_DIR` |
| `preinstall_del_forever/` | `PARSE_IS_PREBUNDLED_DIR` | `SCAN_AS_PREBUNDLED_DIR` |

`preinstall/` gets the `SYSTEM` flag, so its apps are system apps that cannot be uninstalled. The other two get only the prebundled flag and can be uninstalled. The decision is in `InstallPackageHelper.scanSystemPackageLI` (`InstallPackageHelper.java:4192`):

```java
if ((parseFlags & PARSE_IS_PREBUNDLED_DIR) != 0) {
    if (wasPrebundledPackageInstalledLPr(name) && existingSettings == null) {
        // Installed before, gone now → the user uninstalled it → do not install again
        throw new PackageManagerException(INSTALL_FAILED_UNINSTALLED_PREBUNDLE, ...);
    } else if (existingSettings != null && existingSettings.getVersionCode() >= ...) {
        // Already installed from elsewhere with a version not lower than the preinstalled one → skip
    }
}
```

The state is kept in `/data/system/prebundled-packages.list` (`Settings.java:736`), which records the prebundled packages that were **ever scanned and installed successfully**:

- Scan succeeds → `markPrebundledPackageInstalledLPr()` records it in memory → after the scan `writePrebundledPackagesLPr()` writes it to disk.
- After an uninstall the APK is still in the (read-only) odm partition, but `packages.xml` no longer has the package while the list still does → the next boot skips installing it. This is how "can be uninstalled" is implemented.

Two more points:

- After each prebundled package is scanned successfully, the APK is **parsed one more time** (`new PackageParser().parsePackage(...)` at `InstallPackageHelper.java:3798`, to read the package name and mark it), so `preinstall_del*` cost a little more at first boot than a normal preinstall.
- When a new user is created, prebundled packages are installed for all users by default (`Settings.java:4453-4459`).

### preinstall_del_forever and factory reset {#preinstall_del_forever-and-factory-reset}

`preinstall_del_forever/` also uses a "permanent deletion list":

```text
uninstall a gone-type package
└── DeletePackageHelper.java:494-520
    └── appends the package name to /cache/recovery/last_deleteApkFile.dat

boot scan of /odm/bundled_uninstall_gone-app
└── InstallPackageHelper.java:3746-3775 (readDeleteFile / isDeleteApk, PackageParser.java:650-690)
    └── package name in the list → skip the APK, do not install
```

Behavior:

| Case | `preinstall_del/` (back) | `preinstall_del_forever/` (gone) |
|---|---|---|
| Reboot after uninstall | not reinstalled (list entry) | not reinstalled (list + `/cache` list) |
| Factory reset (wipe `/data`) | reinstalled (list wiped) | not reinstalled by design (list kept in `/cache`) |

## Appendix C: other ways to preinstall {#appendix-c-other-ways-to-preinstall}

### Source module (in-tree app) {#source-module-in-tree-app}

No APK directory needed; reference the module name in the product makefile. An existing example in this product:

```makefile
# device/rockchip/rk3576/tspi_3m/tspi_3m.mk
PRODUCT_PACKAGES += Tspi3mPinTest
```

Source modules follow the standard AOSP flow and are real system apps: by default in the system partition with the platform signature, depending on the module's own configuration.

### Copy the APK explicitly {#copy-the-apk-explicitly}

For cases where the script should not rewrite the source tree, or the path must be controlled exactly:

```makefile
# device/rockchip/rk3576/tspi_3m/tspi_3m.mk
PRODUCT_COPY_FILES += \
    vendor/yourpath/TestApp.apk:$(TARGET_COPY_OUT_ODM)/bundled_uninstall_back-app/TestApp/TestApp.apk
```

The SELinux rule (`file_contexts:245`) already covers `/odm/bundled_*`, and PMS scans and installs the APK the same way. The drawback is that JNI libraries in the APK are not extracted and their paths are not handled.

### Comparison {#comparison}

| Method | Scanned automatically | Can be uninstalled | Makefile by hand | Notes |
|---|---|---|---|---|
| `preinstall*` directories | yes | depends on the directory | no | recommended on this page, least work |
| `PRODUCT_PACKAGES` + own `Android.mk` | no | no | yes | full control, for complex cases |
| `PRODUCT_COPY_FILES` to `/odm/bundled_*` | no | depends on the target directory | yes (one line) | direct, no library handling |

## Appendix D: source locations {#appendix-d-source-locations}

| Purpose | Location |
|---|---|
| Entry point of the preinstall mechanism | `device/rockchip/common/device.mk:62` |
| Directory to bundled directory mapping, calls the scan script | `device/rockchip/common/modules/preinstall.mk:19-24` |
| Module generator script | `device/rockchip/common/auto_generator.py` |
| `TARGET_DEVICE_DIR` definition | `build/make/core/board_config.mk:238` |
| Separate odm partition and dynamic partition configuration | `device/rockchip/common/build/rockchip/DynamicPartitions.mk:15,37` |
| `/odm/bundled_*` SELinux label | `device/rockchip/common/sepolicy/vendor/file_contexts:245` |
| Directory constants | `frameworks/base/services/core/java/com/android/server/pm/PackageManagerService.java:583-587` |
| Boot scan entry | `.../server/pm/InitAppsHelper.java:179, 207-233` |
| Prebundled skip-reinstall decision | `.../server/pm/InstallPackageHelper.java:4192-4218` |
| Prebundled extra parse and list writes | `.../server/pm/InstallPackageHelper.java:3740-3750, 3795-3805` |
| Gone-type uninstall writes the deletion list | `.../server/pm/DeletePackageHelper.java:494-520` |
| Prebundled list read and write | `.../server/pm/Settings.java:736, 2746-2797` |
| Deletion list read and match | `frameworks/base/core/java/android/content/pm/PackageParser.java:324, 650-690` |
| Prebundled directory API | `frameworks/base/core/java/android/os/Environment.java:117-119` |
| ParseFlag definitions | `frameworks/base/core/java/android/content/pm/PackageParser.java:972`; `.../pkg/parsing/ParsingPackageUtils.java:243` |
