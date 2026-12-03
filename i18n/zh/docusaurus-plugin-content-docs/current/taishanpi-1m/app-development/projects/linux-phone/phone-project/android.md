---
title: 手机综合项目 Android 定制
sidebar_label: Android 定制
description: 为 Linux 小手机项目定制 LCKFB Android 11 固件，包括型号、屏幕密度、旋转和开机动画。
---

# 手机综合项目 Android 定制 {#phone-project-android-customization}

**适用于：** LCKFB Android 11 SDK · **来源：** [LCKFB wiki：7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)

在 LCKFB Android 11 SDK 中为 JLCLab TaishanPi 1M 上的 Linux 小手机项目做的系统修改。SDK 环境见 [Android SDK](../../../../low-level-dev/android-sdk.md)。

## 型号 {#model-name}

“关于”中默认设备名称和型号都是 `rk3566_tspi`。在 `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk` 中把 `PRODUCT_MODEL := rk3566_tspi` 改为：

```
PRODUCT_MODEL := my_fat_girl_phone
```

## 时区 {#time-zone}

Android 11 联网后会自动同步时间，但时区不对就会有时差。在 `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk` 中设为中国时区：

```
#添加时区为亚洲上海
PRODUCT_PROPERTY_OVERRIDES += persist.sys.timezone=Asia/Shanghai
```

## 屏幕密度 {#screen-density}

密度决定 UI 缩放。3.1 寸屏密度太大，一屏只能放下几个图标。在 `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk` 中：

```
#修改密度这里是240
PRODUCT_PROPERTY_OVERRIDES += ro.sf.lcd_density=240
```

## 预装应用 {#preinstalled-apps}

放进 SDK 的应用会随系统一起安装。`SDK/device/rockchip/rk356x/rk3566_tspi` 下有三个目录：

```
SDK/device/rockchip/rk356x/rk3566_tspi
preinstall             //不可卸载应用
preinstall_del         //可卸载卸载，恢复出厂设置复原应用
preinstall_del_forever //可卸载应用，恢复出厂设置不会复原
```

- `preinstall`：不可卸载。
- `preinstall_del`：可卸载，恢复出厂设置后恢复。
- `preinstall_del_forever`：可卸载，恢复出厂设置后不恢复。

wiki 创建了 `preinstall` 目录并放入 `yingyongbao.apk`。编译后会在该目录自动生成 `Android.mk` 和 `preinstall.mk`，应用出现在 `out` 目录下。

## 横屏 {#landscape-rotation}

3.1 寸屏默认竖屏。改为默认横屏要改三处：Android 系统方向、logo 方向和触摸方向。

### 系统方向 {#system-orientation}

```
diff --git a/rk3566_tspi/BoardConfig.mk b/rk3566_tspi/BoardConfig.mk
index 4f702c3..bbad87a 100755
--- a/rk3566_tspi/BoardConfig.mk
+++ b/rk3566_tspi/BoardConfig.mk
@@ -37,3 +37,6 @@ ifeq ($(strip $(BOARD_USES_AB_IMAGE)), true)
   include device/rockchip/common/BoardConfig_AB.mk
   TARGET_RECOVERY_FSTAB := device/rockchip/rk356x/rk3566_tspi/recovery.fstab_AB
 endif

+TARGET_RECOVERY_DEFAULT_ROTATION := ROTATION_RIGHT
+SF_PRIMARY_DISPLAY_ORIENTATION := 90
```

### logo 方向 {#logo-orientation}

非必需。如果不接受竖屏 logo 配横屏系统，可以把 logo 图片旋转 90 度（见[开机 logo](./touch.md#boot-logo)）。

### 触摸方向 {#touch-orientation}

修改 `/kernel/drivers/input/touchscreen/my_touch/` 中的 `my_touch` 驱动：

```
diff --git a/my_touch.c b/my_touch.c
index 9acab2d..608914a 100755
--- a/my_touch.c
+++ b/my_touch.c
@@ -143,7 +143,7 @@ static irqreturn_t my_touch_irq_handler(int irq, void *dev_id)
         input_x  = ((touch_data[0]&0x0f)<<8) | touch_data[1];
         input_y  = ((touch_data[2]&0x0f)<<8) | touch_data[3];

-        // MY_SWAP(input_x,input_y);
+        MY_SWAP(input_x,input_y);
         MY_DEBUG("i:%d,x:%d,y:%d",i,input_x,input_y);
         // 设定输入设备的触摸槽位
         input_mt_slot(ts->input_dev, touch_id);
@@ -151,11 +151,11 @@ static irqreturn_t my_touch_irq_handler(int irq, void *dev_id)
         if(event_flag == 0){
             // 如果是按下上报按下和坐标
             input_mt_report_slot_state(ts->input_dev, MT_TOOL_FINGER, true);
-            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x);
+            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, input_x);
             input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y);
         }else if (event_flag == 2){
             // 如果是长按直接上报数据
-            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x);
+            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, input_x);
             input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y);
         }else if(event_flag == 1){
             // 触摸抬起，上报事件
@@ -277,8 +277,8 @@ static int my_touch_ts_probe(struct i2c_client *client,

     /*设置触摸 x 和 y 的最大值*/
     // 设置输入设备的绝对位置参数
-    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_X, 0, 480, 0, 0);
-    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);
+    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_X, 0, 800, 0, 0);
+    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_Y, 0, 480, 0, 0);

     // 初始化多点触摸设备的槽位
     ret = input_mt_init_slots(ts->input_dev, 5, INPUT_MT_DIRECT);
```

重新编译并烧录内核。

## 开机动画 {#boot-animation}

显示 logo 之后、进入系统之前，Android 会播放一段开机动画，可以替换成自己的动画。

### 目录结构 {#folder-layout}

创建 `bootanimation` 文件夹，在其中创建 `part0`、`part1` 两个文件夹和 `desc.txt` 文件。

- `partN`：存放连续的动画图片，按顺序播放；`part0` 播完接着播 `part1`，以此类推。
- `desc.txt`：描述分辨率、帧率和各 part 的播放方式。

```
800 480 10
p 1 0 part0
p 0 0 part1
```

- 第一行：分辨率 800 x 480，每秒 10 张。
- 第二行：播放（`p`）`part0` 一次（`1`），播完间隔 0 秒再重复或播下一个 part。
- 第三行：`part1` 一直循环（`0`），间隔 0 秒。

### partN 图片命名 {#image-naming-in-partn}

命名必须符合以下规则，否则系统无法识别：

- 建议用 PNG。
- 序号连续。
- 少于 10 张：`01.png` 到 `09.png`。
- 少于 100 张：`001.png` 到 `099.png`。
- 少于 1000 张：`0001.png` 到 `0999.png`。示例素材有 117 张，命名为 `0001.png` 到 `0117.png`。

### 打包 {#pack}

不要直接压缩 `bootanimation` 文件夹，那样会多一层 `bootanimation` 目录，系统无法识别。进入该文件夹，选中所有文件压缩成 `bootanimation.zip`，压缩等级选“仅存储”。

### 加入 SDK {#add-to-the-sdk}

把 `bootanimation.zip` 复制到 `SDK/device/rockchip/rk356x`，在 `SDK/device/rockchip/rk356x/device.mk` 末尾追加：

```
PRODUCT_COPY_FILES += $(LOCAL_PATH)/bootanimation.zip:system/media/bootanimation.zip
```

### 用 adb 快速验证 {#quick-test-with-adb}

不必每次都重新编译烧录，可用 [adb](../../../adb.md) 把动画直接推到板子上，重启查看：

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\device\rockchip\rk356x\bootanimation.zip /system/media/bootanimation.zip
```

### 制作动画图片（可跳过） {#making-the-frames-optional}

wiki 用 Photoshop 导入视频并逐帧导出为图片（演示素材在项目资料中）。导出的文件以图层命名，下面的脚本把它们重命名为所需格式：

```
import os
import shutil

# 源文件夹路径
src_folder = './hztest/'

# 目标文件夹路径
dest_folder = './out/'

# 重命名函数
def rename_files(src_folder, dest_folder):
    # 确保目标文件夹存在
    if not os.path.exists(dest_folder):
        os.makedirs(dest_folder)

    # 遍历源文件夹中的文件
    for filename in sorted(os.listdir(src_folder)):
        # 提取文件名和扩展名
        name, ext = os.path.splitext(filename)

        # 提取图层号
        layer_num = int(name.split(' ')[-1])

        # 根据图层号重命名文件
        if layer_num < 10:
            new_filename = f"000{layer_num}{ext}"
        elif layer_num < 100:
            new_filename = f"00{layer_num}{ext}"
        else:
            new_filename = f"0{layer_num}{ext}"

        # 拷贝文件并重命名
        shutil.copy(os.path.join(src_folder, filename), os.path.join(dest_folder, new_filename))
        print(f"Renamed {filename} to {new_filename}")

# 调用重命名函数
rename_files(src_folder, dest_folder)
```

## 编译 {#build}

直接 `make` 不会让上面的修改生效。先执行 `make installclean`（1 到 5 分钟）。不要 `make clean`，那样要重新编译大半天。

```
source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j88 && make -j88 && ./mkimage.sh
```

然后重新烧录固件。

## 完整补丁 {#complete-patches}

[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`：

- 竖屏：`胖妞手机安卓版代码补丁（默认竖屏）.zip`
- 横屏：`胖妞手机安卓版代码补丁（默认横屏）.zip`
