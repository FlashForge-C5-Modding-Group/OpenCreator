---
full_title: "Creator 5 custom firmware vs stock firmware"
description: The firmware, toolchanging, host and software differences between OpenCreator and stock Creator 5 firmware.
---

# The difference with OpenCreator

There's a plethora of mods now for the Creator 5, what makes us different?

It's not special that there's a couple mods apart from us now.
Even though we were first on the scene with our stock mods, doesn't mean we stopped innovating when others came out with their solutions.

| Page | What it covers |
| --- | --- |
| [Performance and motion](performance.md) | Host performance, short-move behavior and VFA compensation |
| [Everyday use and recovery](everyday-use.md) | Updates, switches, plugins, recovery, support and the installer |

## Features

We're the first to fully reverse all MCU code and thus, can improve
certain features with it such as allowing for double stepping on the
extruder motor, having completely addressable TMC2209s instead of hardcoding.
Due to it no longer being hardcoded, you can now adjust motor current on the fly
for the extruder.

All four boards (mainboard, eBoard, heaterBoard and levelBoard) run Kalico
firmware built from source. On the mainboard, which drives the X and Y motor
coils itself with no driver chip, our own motor control library replaces
FlashForge's; see [MCLib and motor control](../../reference/architecture/motor-control.md#what-mclib-replaces).

This also makes our firmware completely incompatible with stock and other mods
that piggy back off of the stock firmware which is all at the time of writing.

We're also currently the only custom firmware that has this.

We also actively take in suggestions.

We also have [power loss recovery](../../reference/printer-features/power-loss-recovery.md). When the power is back, the printer keeps the bed hot and asks whether
to go on, so your print can be saved even if you aren't there.

And the touchscreen runs your own [plugins and apps](../../happyscreen/plugins.md). You write them once, in Lua and
Python, and the same files run on every device that HappyScreen plugins run on. Native apps can draw on its pages too.

## Up to 2x faster toolchanges

A stock toolchange usually takes about 6 seconds. On OpenCreator CFW one can take as little as 3 seconds,
so multi-color and multi-material prints spend far less time swapping tools.

<video class="oc-video" controls preload="metadata" playsinline>
  <source src="https://opencreatorcfw.github.io/assets/videos/toolchange-speed.mp4" type="video/mp4">
  <a href="https://opencreatorcfw.github.io/assets/videos/toolchange-speed.mp4">Watch the toolchange video</a>
</video>

## Better timelapses

OpenCreator CFW takes a camera frame at every layer change and turns them into
a smooth MP4 when the print finishes, using
[Moonraker Timelapse](../../reference/printer-features/camera-and-timelapse.md#timelapse). The videos are under
**Timelapse** in Fluidd and Mainsail, where you can also change the frame rate
or park the toolhead for each frame.

<video class="oc-video" controls preload="metadata" playsinline muted>
  <source src="https://opencreatorcfw.github.io/assets/videos/timelapse.mp4" type="video/mp4">
  <a href="https://opencreatorcfw.github.io/assets/videos/timelapse.mp4">Watch the timelapse</a>
</video>

## Fixes stock firmware bugs

FlashForge's firmware has a bug where switching extruders whilst one is unloading
can make the extruder run backwards. OpenCreator CFW fixes this.

## Klipper

We're fully Kalico, a fork of Klipper with more features. No FlashForge, no old Klipper.
Kalico brings MPC heater control (`C5_MPC_CALIBRATE`), and the Creator 5
support lives in it as ordinary Klipper modules: the toolchanger, motor
control, the VDS dryer and power loss recovery. See
[Kalico's Creator 5 modules](../../reference/architecture/interfaces.md#kalicos-creator-5-modules).
It is changed a lot for this printer, so
[it may not match the original](../index.md#whats-on-the-printer).

## Different hosts

You're not forced to cope with a bad SoC with the printer, just
plug in a new host like a Raspberry Pi, and get to printing! See
[OpenCreator for SBC](../rpi-klipper/index.md).

## Support over Discord

Unlike others, we have a centralized Discord where we take feedback and support people. Check it out on the landing page.

## Support for stock installs

If you really don't want to break too much of your warranty, you can stick with [OpenCreator Legacy](../../legacy/index.md), where we only modify a little bit, and keep things mostly stock, FlashForge services and all.

## Maintainable Source

Unlike some other mods, our source code is easily readable and is reasonably split up on the repository, making it very easy to understand what we do.

## Mainstream UIs

Most of our UIs and backends such as Mainsail and Fluidd, along with Moonraker are mainstream, not forked, and only come with a CSS theme, update as soon as updates come out.
