---
title: Android 14 预置应用
sidebar_label: Android 14 预置应用
description: 利用 LCKFB Android SDK 的预置目录把 apk 编译进 TaishanPi 3M 的 Android 14 镜像，以及卸载和恢复出厂设置对预置应用的影响。
---

# Android 14 预置应用

**适用于：** LCKFB 厂商 SDK（Android 14）。不适用于 Armbian（仅限 Android）。来源：[LCKFB wiki：Android14预置应用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/preload-apps.html)

本文介绍如何把 apk 预置进 JLCLab TaishanPi 3M 的 Android 14 系统镜像，让应用随镜像出厂就存在：烧录后开机就能在桌面上看到，不需要联网下载，也不是开机后再安装一次。整个流程不需要手写 `Android.mk`，只要把 apk 放进设备目录下的预置目录，编译时会自动处理。

:::info 环境说明
- 板卡：TaishanPi 3M
- 系统：`Android14`
- 产品（lunch 目标）：`tspi_3m-userdebug`
- 设备目录：`device/rockchip/rk3576/tspi_3m`
:::

:::tip 一句话原理
SDK 内置脚本 `device/rockchip/common/auto_generator.py` 会扫描预置目录中的 apk，自动生成编译模块并加入 `PRODUCT_PACKAGES`，最终打包进 `odm` 分区。开机时 `PackageManagerService`（下文简称 `PMS`）再扫描这些目录，把 apk 安装进系统。
:::

:::warning apk 必须放在 tspi_3m 的设备目录下
预置目录要放在当前 lunch 产品对应的设备目录中，也就是 `BoardConfig.mk` 所在的目录。放到其他产品目录下**不会报错，也不会生效**：编译照样通过，但 apk 根本没进镜像。排查问题时先确认目录是否放对。
:::

## 三种预置目录的区别 {#the-three-preinstall-directories}

`tspi_3m` 的设备目录下可以有三个预置目录，区别只在于**用户能否卸载**，以及**恢复出厂设置后会不会装回来**：

| 项目 | `preinstall/` | `preinstall_del/` | `preinstall_del_forever/` |
|---|---|---|---|
| 语义 | 预置**不可卸载** | 预置**可卸载**（恢复出厂设置可恢复） | 预置**可卸载**（恢复出厂设置不可恢复） |
| 镜像内位置 | `/odm/bundled_persist-app/` | `/odm/bundled_uninstall_back-app/` | `/odm/bundled_uninstall_gone-app/` |
| 是否系统应用 | 是 | 否 | 否 |
| 用户能否卸载 | 否 | 能 | 能 |
| 重启后是否自动装回 | 不适用 | 否 | 否 |
| 恢复出厂设置后 | 不适用 | **装回** | 设计上不装回 |
| 典型场景 | 核心业务、必备应用 | 可选应用，允许用户删除 | 试用推广类，不希望被重置带回 |

三个目录的内部结构完全一样，每个目录固定包含三个文件：

```text
preinstall/
├── Android.mk      # 内容固定：include $(call all-subdir-makefiles)
├── preinstall.mk   # 空文件，构建时被脚本自动改写为 PRODUCT_PACKAGES += ...
└── TestApp.apk     # ← 要放入的 apk
```

不管放在哪个目录，apk 都是**真正预置进镜像**的，随系统出厂存在，与普通预置唯一的差别是可卸载性由 PMS 的 prebundled 机制控制。具体机制见[附录 B](#appendix-b-what-happens-at-runtime)。

:::tip 该选哪个
拿不准时按以下顺序判断：

1. 应用删了会影响板子正常使用 → 放 `preinstall/`
2. 用户有权不用，恢复出厂设置应该还原 → 放 `preinstall_del/`
3. 只是随机附赠的推广应用，用户删掉就该永久消失 → 放 `preinstall_del_forever/`

:::

## 预置流程概览 {#overview}

```text
准备 apk
   │
   ▼
放进 device/rockchip/rk3576/tspi_3m/preinstall*/ 目录
   │
   ▼  编译时（每次编译都会重新扫描一次）
auto_generator.py 扫描目录
   ├── 为每个 apk 生成 <AppName>/Android.mk
   └── 把模块名写进 preinstall.mk
   │
   ▼
apk 被打包进 odm 分区：/odm/bundled_*-app/
   │
   ▼  烧录后首次开机
PMS 扫描 /odm/bundled_* → 解析安装 → 应用出现在桌面
```

需要手动做的只有前两步，其余都由编译和开机自动完成。

## 操作步骤 {#steps}

### 创建预置目录 {#create-the-preinstall-directories}

`tspi_3m` 的设备目录中默认没有预置目录，需要自己创建。在 SDK 根目录下执行：

```bash
cd TaishanPi-3-Android14

for d in preinstall preinstall_del preinstall_del_forever; do
    mkdir -p "device/rockchip/rk3576/tspi_3m/$d"
    printf 'include $(call all-subdir-makefiles)\n' > "device/rockchip/rk3576/tspi_3m/$d/Android.mk"
    : > "device/rockchip/rk3576/tspi_3m/$d/preinstall.mk"
done
```

:::warning 两个文件缺一不可
`Android.mk` 和 `preinstall.mk` 必须都存在。缺少时 `auto_generator.py` 会抛异常，但它**只把错误打印到 stderr，不会中断编译**，最终表现就是编译通过但 apk 没进镜像。
:::

只用其中一两个目录时，单独创建即可，不需要三个都建。

### 放入 apk {#add-the-apk}

把 apk 复制到对应的预置目录。例如让测试应用可以被用户卸载、恢复出厂设置后能回来：

```bash
cp /path/to/TestApp.apk device/rockchip/rk3576/tspi_3m/preinstall_del/
```

命名要求：

- **不要使用中文、空格或特殊字符**。apk 文件名会直接作为编译模块名，建议只用 `[A-Za-z0-9_]`，例如 `TestApp.apk`。
- apk 使用**原始签名**。脚本按 `PRESIGNED` 处理，不做二次签名，所以预置的应用拿不到平台签名权限。
- 首次编译后，脚本会把 apk **移动到同名子目录**（变成 `preinstall_del/TestApp/TestApp.apk`），这是正常现象，该子目录需要一并纳入版本管理。

### 编译镜像 {#build-the-image}

依次执行：

**0. 设置环境变量：**

```bash
source build/envsetup.sh
```

**1. 选择产品配置：**

```bash
lunch tspi_3m-userdebug
```

**2. 开始编译：**

```bash
./build.sh -UKAup -J$(nproc)
```

:::tip
`build.sh` 的参数含义，以及不编译整个 SDK、只更新部分内容的方法，见 [Android 14 SDK](./android14-sdk.md#build-the-image)。
:::

编译完成后，按[成品镜像烧录](../getting-started/install-system.md#full-image)中的方法烧录镜像即可。

## 验证 {#check}

### 编译产物检查 {#build-output}

烧录前先确认 apk 已进入编译产物：

```bash
ls -R out/target/product/tspi_3m/odm/bundled_uninstall_back-app/
```

应能看到 `TestApp.apk`（或 `TestApp/TestApp.apk`）。目录为空说明 apk 没进镜像，回头检查[放入 apk](#add-the-apk)那一步的目录是否放对。

### 板上检查 {#on-the-board}

烧录后等首次开机完成，通过 ADB 或串口登录板子：

```bash
# 预置文件在不在
adb shell ls -l /odm/bundled_uninstall_back-app/

# 应用有没有被系统装上
adb shell pm list packages | grep -i testapp

# 安装位置是不是指向 /odm
adb shell pm path com.example.testapp

# prebundled 名单内容
adb shell cat /data/system/prebundled-packages.list
```

`pm path` 输出中的 codePath 应指向 `/odm/...`，说明走的是预置流程，而不是后来安装的。

### 卸载与恢复验证 {#uninstall-and-restore}

```bash
# 卸载，等价于在设置里卸载该应用
adb shell pm uninstall com.example.testapp

# 重启后不应该再自动出现
adb reboot
```

恢复出厂设置（清除 `/data`）后：`preinstall_del/` 的应用会装回来，`preinstall_del_forever/` 的设计预期是不装回。后者的实际表现有前提条件，见[常见问题](#common-problems)。

## 更新与删除预置应用 {#update-and-remove-preinstalled-apps}

| 操作 | 做法 |
|---|---|
| 替换版本 | 把新 apk 放到预置目录顶层（与已生成的子目录同名），或者先删掉旧子目录再放入，然后重新编译 |
| 删除某个预置应用 | 删掉预置目录下对应的整个 `<AppName>/` 子目录，重新编译（脚本会同步改写 `preinstall.mk`） |
| 临时禁用（保留文件） | 在该目录的 `preinstall.mk` 中注释掉对应的模块名，或者只清除 `out/` 下的产物 |

:::warning 不要留下空目录
脚本按目录下现存的子目录名重写 `preinstall.mk`。如果只删除了子目录中的 apk、把空目录留在原地，编译会报 `PRODUCT_PACKAGES += <模块>` 找不到模块。请删干净子目录，或者改为手工维护 `preinstall.mk`。
:::

## 常见问题 {#common-problems}

**编译之后 odm 目录中没有 apk**

按顺序排查：

1. apk 是否放在 `device/rockchip/rk3576/tspi_3m/preinstall*/` 下？放到其他产品目录不会报错，但也不会生效。
2. 预置目录中 `Android.mk` 和 `preinstall.mk` 是否都在？
3. 打开该目录的 `preinstall.mk`，看是否生成了 `PRODUCT_PACKAGES += TestApp` 这一行。
4. 如果产物没有刷新，先执行 `make installclean`，或者删掉 `out/target/product/tspi_3m/odm/` 下的对应内容再编译。

**编译报错 PRODUCT_PACKAGES += xxx 找不到模块**

预置目录下留了空的子目录。脚本按现存子目录名重写 `preinstall.mk`，但空目录中没有 apk，也就没有对应的模块。删掉空子目录后重新编译即可。

**烧录后应用没有自动出现**

首次开机还没有完成。PMS 的扫描发生在 `systemReady` 之前，属于开机关键路径，apk 越多首次开机越慢，多等一会儿再看。

如果等了很久仍然没有：

```bash
adb shell cat /data/system/prebundled-packages.list
```

名单中记录的包名说明它曾经被扫描安装过。如果这次开机前应用被卸载过，包名会留在名单中，系统就跳过不再安装。这是设计行为，不是故障。想让它重新出现，需要清除 `/data` 恢复出厂设置。

**预置后首次开机变慢**

这是正常的。不管用哪种预置方式，apk 都要在首次开机时被 PMS 解析、dexopt 或校验，并建立权限与用户记录，这是主要开销，与放在 `/system` 还是 `/odm` 无关。

`preinstall_del*` 还会对每个 apk **多解析一次**（用来获取包名并打标记），所以开销比 `preinstall/` 略大。

压缩首次开机时间有三个方向：

1. 做编译期 dexpreopt。SDK 脚本生成的模块固定带 `LOCAL_DEX_PREOPT := false`，即镜像中不会预生成 oat/vdex，全部留到首次开机处理。
2. 减少预置 apk 的数量和体积，尤其是 dex 很多的 apk。
3. 真正延迟到开机后再安装。SDK 没有现成机制，需要自己用特权进程调用 `pm install`，会带来权限、SELinux、安装时机和失败重试等额外复杂度。

**恢复出厂设置后应用还是装回来了**

`preinstall_del_forever/` 的“永久”依赖一份放在 `/cache/recovery/last_deleteApkFile.dat` 的删除名单，而标准 recovery 的恢复出厂流程（`--wipe_data`）会格式化 `/data` 和 `/cache`。`/cache` 被清除后名单就失效了，apk 会被重新装回。

LCKFB 在当前 SDK 代码中没有发现 recovery 侧对该文件做保留处理。如果业务上要求绝对不恢复，需要自己在 recovery 或开机流程中补充保护逻辑。

## 附录 A：编译期发生了什么 {#appendix-a-what-happens-at-build-time}

预置机制通过产品配置继承引入，所有 RK 产品默认生效：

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

要点：

- 三个 `$(shell python ...)` 在**产品配置解析阶段**执行，也就是每次编译都会重新扫描一遍预置目录。
- `TARGET_DEVICE_DIR` 由板级配置决定，等于 `BoardConfig.mk` 所在的目录（`build/make/core/board_config.mk:238`）。`tspi_3m` 产品对应 `device/rockchip/rk3576/tspi_3m`。
- `-include` 前面带短横线，文件不存在也不报错；脚本遇到不存在的目录也直接跳过。这两点叠加，就解释了为什么 apk 放错目录后**毫无提示**。

### auto_generator.py 做了什么 {#what-auto_generatorpy-does}

脚本只扫描预置目录**第一层**的 `*.apk`，对每个 apk 执行：

1. 建立**同名子目录** `<AppName>/`，并把 apk **移动**进去（`<AppName>/<AppName>.apk`）。源码树中的 apk 被脚本挪位置属于正常行为。
2. 在子目录中生成 `Android.mk`（`BUILD_PREBUILT` 模块），关键配置：
   - `LOCAL_CERTIFICATE := PRESIGNED`：保留 apk 原签名，不重新签名
   - `LOCAL_DEX_PREOPT := false`：不做编译期 dex2oat，留给开机时的 PMS 处理
   - `LOCAL_MODULE_PATH := $(TARGET_OUT_ODM)/bundled_xxx-app`：决定落在 odm 分区的哪个目录
3. apk 内嵌 JNI lib 时，从 apk 中解出 `lib/arm64-v8a` 或 `lib/armeabi-v7a`，放到子目录的 `lib/arm64` 或 `lib/arm`，并在 `LOCAL_POST_INSTALL_CMD` 中追加把 apk 复制到 `<AppName>/` 子目录和复制 so 的逻辑。
4. 把该目录下所有子目录名（即模块名）重写进 `preinstall.mk`：

```makefile
PRODUCT_PACKAGES += TestApp
PRODUCT_PACKAGES += AnotherApp
```

两个前置条件缺一不可，否则脚本抛异常且只打印到 stderr、不中断编译：预置目录必须存在，且目录下必须有 `Android.mk` 和 `preinstall.mk`。

### 产物位置 {#output-location}

编译产物位于 `out/target/product/tspi_3m/odm/bundled_xxx-app/` 下：

| apk 形态 | odm 内路径 |
|---|---|
| 不带 JNI lib | `/odm/bundled_xxx-app/<AppName>.apk` |
| 带 JNI lib | `/odm/bundled_xxx-app/<AppName>.apk`、`/odm/bundled_xxx-app/<AppName>/<AppName>.apk`（脚本额外复制的副本）、`<AppName>/lib/arm*/*.so` |

- `odm` 在 RK3576 上是**独立分区**，默认参与 super 动态分区（`device/rockchip/common/build/rockchip/DynamicPartitions.mk:15,37`），最终以 `odm.img` 形式产出或并入 `super.img`。
- SELinux 已有现成规则，apk 放进去就会被正确打标（`device/rockchip/common/sepolicy/vendor/file_contexts:245`）：

```text
/(odm|vendor/odm)/bundled_(.*)(/.*)?    u:object_r:vendor_app_file:s0
```

反过来，也可以绕过脚本，直接把 apk 拷到 `/odm/bundled_*` 下，见[附录 C](#appendix-c-other-ways-to-preinstall)。

## 附录 B：运行期发生了什么 {#appendix-b-what-happens-at-runtime}

### 开机扫描流程 {#boot-scan}

PMS 在系统启动早期构造时扫描系统应用，RK 在此基础上增加了预置目录扫描：

```text
PackageManagerService 初始化
└── InitAppsHelper.initSystemApps()                  (InitAppsHelper.java:170)
    ├── scanSystemDirs()                             # 常规 /system /vendor /odm 等
    └── preinstallThirdPartyAPK()                    (InitAppsHelper.java:179, 207)
        ├── preinstallPrebundledpersist()            →  /odm/bundled_persist-app
        ├── preinstallPrebundledUninstallBack()      →  /odm/bundled_uninstall_back-app
        └── preinstallPrebundledUninstallGone()      →  /odm/bundled_uninstall_gone-app
```

扫描发生在 `systemReady` 之前，属于开机关键路径，会直接反映在首次开机耗时上。

### “可卸载”是怎么实现的 {#how-can-be-uninstalled-works}

三个预置目录在扫描时打的标记不同，这是后面所有行为差异的源头：

| 预置目录 | 扫描 ParseFlag | 扫描 ScanFlag |
|---|---|---|
| `preinstall/` | `PARSE_IS_SYSTEM_DIR \| PARSE_IS_PREINSTALL` | `SCAN_AS_PREINSTALL \| SCAN_AS_SYSTEM` |
| `preinstall_del/` | `PARSE_IS_PREBUNDLED_DIR` | `SCAN_AS_PREBUNDLED_DIR` |
| `preinstall_del_forever/` | `PARSE_IS_PREBUNDLED_DIR` | `SCAN_AS_PREBUNDLED_DIR` |

`preinstall/` 打的是 `SYSTEM` 标记，所以它是不可卸载的系统应用；后两个只打 prebundled 标记，因此可以卸载。判定逻辑在 `InstallPackageHelper.scanSystemPackageLI`（`InstallPackageHelper.java:4192`）：

```java
if ((parseFlags & PARSE_IS_PREBUNDLED_DIR) != 0) {
    if (wasPrebundledPackageInstalledLPr(name) && existingSettings == null) {
        // 曾经装过，现在没了 → 判定为用户主动卸载 → 不再装回
        throw new PackageManagerException(INSTALL_FAILED_UNINSTALLED_PREBUNDLE, ...);
    } else if (existingSettings != null && existingSettings.getVersionCode() >= ...) {
        // 已从其它位置装过且版本不低于预置版本 → 跳过
    }
}
```

状态记录文件是 `/data/system/prebundled-packages.list`（`Settings.java:736`），记录**曾经成功扫描安装过**的 prebundled 包名：

- 扫描成功 → `markPrebundledPackageInstalledLPr()` 写入内存 → 扫描结束后 `writePrebundledPackagesLPr()` 落盘。
- 卸载后 apk 仍在（只读的）odm 分区，但 `packages.xml` 中已经没有这个包，而包名还留在 list 中 → 下次开机跳过安装。这就是“可卸载”的实现方式。

另外两点：

- 每个 prebundled 包扫描成功后会**额外解析一次 apk**（`InstallPackageHelper.java:3798` 的 `new PackageParser().parsePackage(...)`，用于获取包名并打标记），因此 `preinstall_del*` 的首次开机开销略大于普通预置。
- 新建用户时，prebundled 包默认会为所有用户安装（`Settings.java:4453-4459`）。

### preinstall_del_forever 与恢复出厂设置 {#preinstall_del_forever-and-factory-reset}

`preinstall_del_forever/` 额外使用一份“永久删除名单”：

```text
卸载 gone 类包
└── DeletePackageHelper.java:494-520
    └── 包名追加写入 /cache/recovery/last_deleteApkFile.dat

开机扫描 /odm/bundled_uninstall_gone-app
└── InstallPackageHelper.java:3746-3775（readDeleteFile / isDeleteApk，PackageParser.java:650-690）
    └── 包名在名单中 → 跳过该 apk，不安装
```

行为对照：

| 场景 | `preinstall_del/`（back） | `preinstall_del_forever/`（gone） |
|---|---|---|
| 卸载后重启 | 不装回（list 记录） | 不装回（list + `/cache` 名单） |
| 恢复出厂设置（清除 `/data`） | 装回（list 被清除） | 设计上不装回（名单保留在 `/cache`） |

## 附录 C：其他预置方式 {#appendix-c-other-ways-to-preinstall}

### 源码模块（树内 App） {#source-module-in-tree-app}

不需要 apk 目录机制，直接在产品 mk 中引用模块名即可。本产品已有的示例：

```makefile
# device/rockchip/rk3576/tspi_3m/tspi_3m.mk
PRODUCT_PACKAGES += Tspi3mPinTest
```

源码模块走 AOSP 标准流程，属于真正的系统应用，默认放在系统分区并使用平台签名，具体取决于模块自身的配置。

### 显式拷贝 apk {#copy-the-apk-explicitly}

适合不想让脚本自动改写源码树，或者需要精确控制路径的场景：

```makefile
# device/rockchip/rk3576/tspi_3m/tspi_3m.mk
PRODUCT_COPY_FILES += \
    vendor/yourpath/TestApp.apk:$(TARGET_COPY_OUT_ODM)/bundled_uninstall_back-app/TestApp/TestApp.apk
```

SELinux 规则（`file_contexts:245`）已经覆盖 `/odm/bundled_*`，PMS 同样会扫描并安装。缺点是不会对 apk 内的 JNI lib 做解包和路径处理。

### 三种方式对比 {#comparison}

| 方式 | 自动扫描 | 可卸载 | 需手写 mk | 说明 |
|---|---|---|---|---|
| `preinstall*` 目录 | 是 | 取决于子目录 | 否 | 本文推荐，最省事 |
| `PRODUCT_PACKAGES` + 自建 `Android.mk` | 否 | 否 | 是 | 完全可控，适合复杂场景 |
| `PRODUCT_COPY_FILES` 到 `/odm/bundled_*` | 否 | 取决于目标目录 | 是（一行） | 简单直接，无 lib 处理 |

## 附录 D：源码位置索引 {#appendix-d-source-locations}

| 作用 | 位置 |
|---|---|
| 预置机制继承入口 | `device/rockchip/common/device.mk:62` |
| 目录到 bundled 目录名的映射、调用扫描脚本 | `device/rockchip/common/modules/preinstall.mk:19-24` |
| 自动生成模块脚本 | `device/rockchip/common/auto_generator.py` |
| `TARGET_DEVICE_DIR` 定义 | `build/make/core/board_config.mk:238` |
| odm 独立分区和动态分区配置 | `device/rockchip/common/build/rockchip/DynamicPartitions.mk:15,37` |
| `/odm/bundled_*` SELinux 标签 | `device/rockchip/common/sepolicy/vendor/file_contexts:245` |
| 目录常量定义 | `frameworks/base/services/core/java/com/android/server/pm/PackageManagerService.java:583-587` |
| 开机扫描入口 | `.../server/pm/InitAppsHelper.java:179, 207-233` |
| prebundled 跳过重装判定 | `.../server/pm/InstallPackageHelper.java:4192-4218` |
| prebundled 额外解析与名单写入 | `.../server/pm/InstallPackageHelper.java:3740-3750, 3795-3805` |
| gone 类卸载写入删除名单 | `.../server/pm/DeletePackageHelper.java:494-520` |
| prebundled 名单读写 | `.../server/pm/Settings.java:736, 2746-2797` |
| 删除名单读取与匹配 | `frameworks/base/core/java/android/content/pm/PackageParser.java:324, 650-690` |
| prebundled 目录 API | `frameworks/base/core/java/android/os/Environment.java:117-119` |
| ParseFlag 定义 | `frameworks/base/core/java/android/content/pm/PackageParser.java:972`；`.../pkg/parsing/ParsingPackageUtils.java:243` |
