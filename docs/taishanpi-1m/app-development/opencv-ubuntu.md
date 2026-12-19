---
title: Install OpenCV on Ubuntu
sidebar_label: OpenCV on Ubuntu
description: Install Python OpenCV and libopencv on the TaishanPi 1M Ubuntu image and build a C++ test program.
---

# Install OpenCV on Ubuntu

**Applies to:** vendor Ubuntu image; not tested on Armbian · **Source:** [LCKFB wiki: Install OpenCV on Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-install-opencv.html)

Contributed to the LCKFB wiki by 李先生.

:::note
The JLCLab TaishanPi 1M needs a network connection for every step.
:::

## Install Python OpenCV {#install-python-opencv}

Update the packages:

```
sudo apt update && sudo apt upgrade
```

Install aptitude:

```
sudo apt-get install aptitude
```

Install python3-opencv:

```
sudo aptitude install python3-opencv
```

Check: start Python,

```
python3
```

then enter

```
import cv2
```

and print the version. A version number means the installation worked.

```
print(cv2.__version__)
```

## Install libopencv {#install-libopencv}

Update the packages:

```
sudo apt update && sudo apt upgrade
```

Install:

```
sudo apt-get install *libopencv*
```

If that fails, use `sudo apt-get install libopencv-*`.

### Example: flip an image {#example-flip-an-image}

This program flips a JPG image. Write `flip_image.cpp` on the PC:

```
#include <opencv2/opencv.hpp>
#include <iostream>

int main(int argc, char** argv)
{
    if(argc != 3)
        {
        std::cout << "Usage: " << argv[0] << " <input_image_path> <output_image_path>" << std::endl;
        return -1;
    }

    // load the image
    cv::Mat img = cv::imread(argv[1], cv::IMREAD_COLOR);
    if(img.empty())
        {
        std::cout << "Image not found or could not be opened!" << std::endl;
        return -1;
    }

    // flip the image
    cv::Mat flipped;
    cv::flip(img, flipped, 0); // third argument: 0 flips vertically, 1 horizontally, -1 both

    // save the image
    bool success = cv::imwrite(argv[2], flipped);
    if(!success)
        {
        std::cout << "Error writing the image!" << std::endl;
    }
        else
        {
        std::cout << "Written and saved!" << std::endl;
    }

    return 0;
}
```

Copy the image and `flip_image.cpp` to the board; the wiki uses `/home/lckfb`.

Install g++:

```
sudo apt-get install g++
```

Compile:

```
g++ flip_image.cpp -o flip_image `pkg-config --cflags --libs opencv4`
```

This creates the executable `flip_image`. Run it:

```
sudo ./flip_image LCKFB.jpg LCKFB_flipped.jpg
```

It reads `LCKFB.jpg`, flips it vertically and saves the result as `LCKFB_flipped.jpg` in the same directory. Copy `LCKFB_flipped.jpg` to the PC to check it; a flipped image means libopencv works.

## Troubleshooting {#troubleshooting}

If apt keeps reporting network errors, switch to the Tsinghua mirror ([https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/)). Back up the original sources file first.
