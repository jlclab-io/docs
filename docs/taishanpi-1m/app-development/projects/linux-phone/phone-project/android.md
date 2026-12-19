---
title: Phone project Android customization
sidebar_label: Android customization
description: Customize the vendor Android 11 build for the Linux phone project, from model name and density to rotation and boot animation.
---

# Phone project Android customization

**Applies to:** the vendor Android 11 SDK · **Source:** [LCKFB wiki: 7. Build the Phone](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)

System changes for the Linux phone project on the JLCLab TaishanPi 1M, made in the vendor Android 11 SDK. SDK setup: [Android SDK](../../../../low-level-dev/android-sdk.md).

## Model name

The default device name and model in About are `rk3566_tspi`. Change it in `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`, change `PRODUCT_MODEL := rk3566_tspi` to:

```
PRODUCT_MODEL := my_fat_girl_phone
```

## Time zone

Android 11 syncs time when online, but with the wrong time zone the clock is off by hours. Set China time in `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`:

```
#set the time zone to Asia/Shanghai
PRODUCT_PROPERTY_OVERRIDES += persist.sys.timezone=Asia/Shanghai
```

## Screen density

Density sets UI scaling. A high density on the 3.1-inch screen leaves room for only a few icons. In `SDK/device/rockchip/rk356x/rk3566_tspi/rk3566_tspi.mk`:

```
#density, here 240
PRODUCT_PROPERTY_OVERRIDES += ro.sf.lcd_density=240
```

## Preinstalled apps

Apps placed in the SDK are installed with the system. Under `SDK/device/rockchip/rk356x/rk3566_tspi` there are three directories:

```
SDK/device/rockchip/rk356x/rk3566_tspi
preinstall             //apps that cannot be uninstalled
preinstall_del         //can be uninstalled, restored by a factory reset
preinstall_del_forever //can be uninstalled, not restored by a factory reset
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
         // select the touch slot of the input device
         input_mt_slot(ts->input_dev, touch_id);
@@ -151,11 +151,11 @@ static irqreturn_t my_touch_irq_handler(int irq, void *dev_id)
         if(event_flag == 0){
             // press: report the press and the coordinates
             input_mt_report_slot_state(ts->input_dev, MT_TOOL_FINGER, true);
-            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x);
+            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, input_x);
             input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y);
         }else if (event_flag == 2){
             // held: report the data directly
-            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x);
+            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, input_x);
             input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y);
         }else if(event_flag == 1){
             // release: report the event
@@ -277,8 +277,8 @@ static int my_touch_ts_probe(struct i2c_client *client,

     /*maximum touch x and y*/
     // absolute position parameters of the input device
-    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_X, 0, 480, 0, 0);
-    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);
+    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_X, 0, 800, 0, 0);
+    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_Y, 0, 480, 0, 0);

     // initialize the multi-touch slots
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

# source folder
src_folder = './hztest/'

# destination folder
dest_folder = './out/'

# rename function
def rename_files(src_folder, dest_folder):
    # make sure the destination exists
    if not os.path.exists(dest_folder):
        os.makedirs(dest_folder)

    # walk through the source folder
    for filename in sorted(os.listdir(src_folder)):
        # split name and extension
        name, ext = os.path.splitext(filename)

        # layer number
        layer_num = int(name.split(' ')[-1])

        # new name from the layer number
        if layer_num < 10:
            new_filename = f"000{layer_num}{ext}"
        elif layer_num < 100:
            new_filename = f"00{layer_num}{ext}"
        else:
            new_filename = f"0{layer_num}{ext}"

        # copy and rename
        shutil.copy(os.path.join(src_folder, filename), os.path.join(dest_folder, new_filename))
        print(f"Renamed {filename} to {new_filename}")

# call the rename function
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
