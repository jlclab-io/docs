---
title: Phone project Android customization
sidebar_label: Android customization
description: Customize the LCKFB Android 11 build for the Linux phone project, from model name and density to rotation and boot animation.
---

# Phone project Android customization

Applies to: the LCKFB Android 11 SDK. From the LCKFB wiki: [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html), "系统开发" section.

System changes for the Linux phone project on the JLCLab TaishanPi 1M, made in the LCKFB Android 11 SDK. SDK setup: [Android SDK](../../../../low-level-dev/android-sdk.md).

## Model name

The default device name and model in About are `rk3566_tspi`. Change it in `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`:

```
PRODUCT_MODEL := rk3566_tspi
修改为：
PRODUCT_MODEL := my_fat_girl_phone
```

## Time zone

Android 11 syncs time when online, but with the wrong time zone the clock is off by hours. Set China time in `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`:

```
#添加时区为亚洲上海
PRODUCT_PROPERTY_OVERRIDES += persist.sys.timezone=Asia/Shanghai
```

## Screen density

Density sets UI scaling. A high density on the 3.1-inch screen leaves room for only a few icons. In `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`:

```
#修改密度这里是240
PRODUCT_PROPERTY_OVERRIDES += ro.sf.lcd_density=240
```

## Preinstalled apps

Apps placed in the SDK are installed with the system. Under `SDK/device/rockchip/rk356x/rk3566_tspi` there are three directories:

```
SDK/device/rockchip/rk356x/rk3566_tspi
preinstall             //不可卸载应用
preinstall_del         //可卸载卸载，恢复出厂设置复原应用
preinstall_del_forever //可卸载应用，恢复出厂设置不会复原
```

- `preinstall`: cannot be uninstalled.
- `preinstall_del`: can be uninstalled; restored by a factory reset.
- `preinstall_del_forever`: can be uninstalled; not restored by a factory reset.

The wiki creates `preinstall` and puts `yingyongbao.apk` in it. The build generates `Android.mk` and `preinstall.mk` there, and the app appears under `out`.

## Landscape rotation

The 3.1-inch screen is portrait by default. Landscape needs three changes: the Android orientation, the logo and the touch orientation.

### System orientation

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

### Logo orientation

Optional. If a portrait logo on a landscape system bothers you, rotate the logo image by 90 degrees (see [Boot logo](./touch.md#boot-logo)).

### Touch orientation

Edit the `my_touch` driver in `/kernel/drivers/input/touchscreen/my_touch/`:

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

Rebuild and flash the kernel.

## Boot animation

After the logo, Android plays a boot animation before the system starts. It can be replaced.

### Folder layout

Create a folder `bootanimation` containing two folders `part0` and `part1` and a file `desc.txt`.

- `partN`: a sequence of images played in order; when `part0` ends, `part1` plays, and so on.
- `desc.txt`: resolution, frame rate and how each part plays.

```
800 480 10
p 1 0 part0
p 0 0 part1
```

- Line 1: 800 x 480 resolution, 10 frames per second.
- Line 2: play (`p`) `part0` once (`1`), 0 s pause before repeating or moving on.
- Line 3: play `part1` in a loop forever (`0`), 0 s pause.

### Image naming in partN

Names must follow these rules or the system ignores them:

- PNG is recommended.
- The sequence is continuous.
- Fewer than 10 images: `01.png` to `09.png`.
- Fewer than 100 images: `001.png` to `099.png`.
- Fewer than 1000 images: `0001.png` to `0999.png`. The sample set has 117 images, named `0001.png` to `0117.png`.

### Pack

Do not compress the `bootanimation` folder itself: that adds an extra `bootanimation` directory level and the system cannot read the archive. Enter the folder, select all files and compress them to `bootanimation.zip` with compression level "store" (no compression).

### Add to the SDK

Copy `bootanimation.zip` to `SDK/device/rockchip/rk356x`, and append to `SDK/device/rockchip/rk356x/device.mk`:

```
PRODUCT_COPY_FILES += $(LOCAL_PATH)/bootanimation.zip:system/media/bootanimation.zip
```

### Quick test with adb

Instead of rebuilding and flashing for every change, push the archive with [adb](../../../adb.md) and reboot:

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\device\rockchip\rk356x\bootanimation.zip /system/media/bootanimation.zip
```

### Making the frames (optional)

The wiki imports a video into Photoshop and exports it as one image per frame (the sample frames are in the project files). The exported files are named after their layers; this script renames them to the required pattern:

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

## Build

A plain `make` does not pick up the changes above. Run `make installclean` first (1 to 5 minutes). Do not run `make clean`, which forces a rebuild of many hours.

```
source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j88 && make -j88 && ./mkimage.sh
```

Then flash the new firmware.

## Complete patches

From [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`:

- Portrait: `胖妞手机安卓版代码补丁（默认竖屏）.zip`
- Landscape: `胖妞手机安卓版代码补丁（默认横屏）.zip`
