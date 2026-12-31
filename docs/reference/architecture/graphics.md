---
full_title: "Creator 5 graphics: the 2D engine (GPU) of the X2600"
description: The Creator 5's 2D graphics engine, a Vivante GC200 the stock firmware leaves unused, OpenCreator's driver for it, how to check it or turn it off, and how to draw with it.
---

# 2D graphics engine (GPU)

The printer's processor, the Ingenic X2600, has a small graphics chip built in:
a **Vivante GC200**. FlashForge's firmware leaves it switched off and has no
driver for it, so the processor draws everything on the touchscreen itself.
OpenCreator's own driver,
[c5-2d-module](https://github.com/FlashForge-C5-Modding-Group/c5-2d-module),
puts it to work. FlashForge's kernel stays as it is: the driver is a module
that is loaded into it at startup.

It only does 2D. It can fill areas, draw lines, copy, turn, mirror and resize pictures, and lay
see-through pictures, letters and icons over others, as glows or shadows too. It can also
show pictures of 256 colours, and turn a camera's raw video into colours for the screen. It has no 3D and doesn't decode compressed video.

## See it in action

<video class="oc-video" controls preload="none" playsinline muted poster="https://opencreatorcfw.github.io/assets/images/gpu-demo.jpg">
  <source src="https://opencreatorcfw.github.io/assets/videos/gpu-demo.mp4" type="video/mp4">
  <a href="https://opencreatorcfw.github.io/assets/videos/gpu-demo.mp4">Watch the graphics chip at work</a>
</video>

Thirteen scenes, recorded on a Creator 5 Pro while they ran, from lines and glows to an
aquarium in 256 colours, then all of it together. The chip
draws them at about 60 frames per second (the video has 30). At the end the processor draws the
last scene by itself, and gets to 19.

To run it on your own printer, while nothing is printing, over SSH:

```sh
mkdir -p /usr/data/gpu-demo && cd /usr/data/gpu-demo
/opt/bin/curl -L https://github.com/FlashForge-C5-Modding-Group/c5-2d-module/releases/latest/download/gpu-demo.tar | tar x
./gpu_demo.sh
```

Tap for the next scene, the top right corner to let the processor draw, and the **x** to go back
to the normal screen. It needs an up-to-date **opencreator**, and a restart of the printer after
that update. It's one
[plain C file](https://github.com/FlashForge-C5-Modding-Group/c5-2d-module/blob/main/demo/gpu_demo.c)
with a short function for each scene, to copy from.

## What you notice

Scrolling in [HappyScreen](../../happyscreen/index.md) 0.6.7 or later is
smoother. Measured on a Creator 5 Pro, dragging the file list:

| | Frames per second | One of the two processor cores |
| --- | --- | --- |
| HappyScreen 0.6.6 | 22 | 91% busy |
| 0.6.7 without the driver | 31 | 77% busy |
| 0.6.7 with the driver | 54 | 75% busy |
| 0.6.7 with the driver, limited as while printing | 30 | 41% busy |

While printing, HappyScreen draws at most 30 frames per second, to leave the
processor to Klipper. GrumpyScreen, HelixScreen and plugins don't use the
engine. A program has to be written for it, and one that isn't works as before.

## Is it on?

Over SSH, on the printer:

```sh
grep c5_2d /proc/misc
cat /usr/data/logs/2d-engine.log
```

The first command prints a line with `c5_2d` when the driver is running. The log
says what happened at each start. If there is no log, your OpenCreator is older than
the driver: update **opencreator** in Fluidd or Mainsail and restart the printer.
HappyScreen writes `The 2D engine draws too` to
`/tmp/happyscreen.log` when it uses it.

To turn it off, or on again:

| To | Run this, then restart the printer |
| --- | --- |
| Never load the driver | `echo off > /usr/data/opencreator/2d-engine.state` |
| Load it again | `rm /usr/data/opencreator/2d-engine.state` |

A restart is needed because the driver can't be unloaded while the printer runs.

## If the printer hangs while starting

`35-2d-engine.sh` ([Boot and services](boot-and-services.md#startup-scripts))
loads the driver. Before that it writes the driver's checksum to
`/usr/data/opencreator/2d-engine.state`, and it removes the file once the driver
has loaded. If the printer hangs in between, the next start finds the file, leaves
the driver out and starts everything else as usual.

The hardware watchdog is on during those moments and should restart the printer by
itself. If it doesn't, switch the printer off and on. An update that brings another
version of the driver tries again on its own.

!!! note "Works on every FlashForge kernel"

    The same driver fits the kernels of all FlashForge packages, 2.0.1 to 2.0.8:
    every function it uses is in all of them, with the same code. It has been run
    on 2.0.7. Custom kernels need a build of their own, and without one the
    processor draws the screen.

## How fast it is

A whole 800x480 screen in 32-bit colour. The processor's times are those of
HappyScreen's own code, which already uses its vector instructions:

| | Processor | 2D engine |
| --- | --- | --- |
| Picture with transparency | 9.2 ms | 3.2 ms |
| Letters or icons in one colour | 5.9 ms | 2.1 ms |
| Turning the picture by 90° | 2.0 ms | 2.1 ms |
| Copying | not measured | 1.9 ms |
| Filling with a colour | not measured | 1.7 ms |
| Enlarging 320x200 to it | not measured | 1.7 ms |
| Enlarging 320x200 smoothly | not measured | 6.0 ms |
| Camera video of 1280x720 (YUYV), resized to it | not measured | 13.2 ms |

Turning is no faster, but it still helps: the panel is mounted sideways, so every
picture has to be turned, and the processor can draw the next part meanwhile. A
whole screen costs it about 0.1 ms, and up to 0.9 ms for camera video. Small pieces
are best handed over together, up to 32 at a time.

Resizing and video came with a later version of the driver. HappyScreen 0.9.1 resizes
the pictures of plugin apps with it, and 0.9.3 leaves the 256 colours of
[DOOM](https://github.com/FlashForge-C5-Modding-Group/DOOM-C5) to it. Nothing in OpenCreator
uses the video part yet.

## Drawing with it

For programs and [plugins](../plugins/index.md) that draw on the screen themselves.
The driver's
[README](https://github.com/FlashForge-C5-Modding-Group/c5-2d-module#readme) and
[`c5_2d.h`](https://github.com/FlashForge-C5-Modding-Group/c5-2d-module/blob/main/c5_2d.h)
have the details. In short:

1. Open `/dev/c5_2d` as root. If it isn't there, draw with the processor.
2. Ask for a buffer, map it with `mmap()`, and draw or load pictures into it. The
   framebuffer is a buffer too.
3. Submit jobs. Each names the part of a buffer to read and the part to write.
4. Wait for them before touching those parts again.

To resize a picture, submit it with `C5_2D_IOC_SCALE` instead. The quick way takes the
nearest pixel, and can also turn the picture or lay it over another. The smooth way mixes
pixels and takes about three times as long. It's also the way to show raw video, in the
formats YUYV and UYVY. An older driver answers `ENOTTY`.

A picture can also have one byte for each pixel, the number of one of 256 colours that
`C5_2D_IOC_PALETTE` sets. It takes a quarter of the memory, and changing the colours doesn't
need a new picture.

Rows have to be a multiple of 16 bytes long, and a picture has to start at a
multiple of 64 bytes in its buffer.

The framebuffer has room for a second picture that is never shown, 1.5 MB that is
set aside whether it's used or not. One program at a time can have it as a buffer.
HappyScreen keeps its drawing buffers and print previews there, so they take none of
the printer's normal memory. That matters on a
[256 MB printer](../../getting-started/installation-and-safety/256mb-printers.md).

Programs never hand the driver addresses or commands for the engine, only jobs, and
it refuses any job that reaches outside of its buffers.

## The hardware

| | |
| --- | --- |
| Chip | Vivante GC200, revision 0x4510, 2D only |
| Registers | `0x13100000` |
| Interrupt | 28 (36 in Linux) |
| Clock | 600 MHz, as Ingenic's own driver sets it |

Its commands are known from the open source
[etnaviv](https://github.com/etnaviv) project. Two things about this revision took
some finding out. Once its list of commands ends, it repeats the last ones until
the printer restarts, so the driver keeps it waiting instead of letting it finish.
And its clock must never be stopped while it reads from memory.
