---
title: Home
full_title: "Creator 5 Pro Custom Firmware (Klipper)"
description: "Modern, open-source custom firmware for the FlashForge Creator 5 Pro and Creator 5: Klipper, a new touchscreen, Fluidd or Mainsail, plugins and faster tool changes."
hide:
  - navigation
  - toc
---

<div class="oc-landing oc-home" markdown>

<div class="oc-landing-hero" markdown>

![OpenCreator logo](assets/logo.svg){ .oc-landing-mark }

[**Beta 2** is out: see what's new](beta-2.md){ .oc-pill }

# Your <span class="oc-nowrap">Creator 5,</span> <span class="oc-nowrap">unlocked.</span>

OpenCreator is modern, open-source Klipper firmware for the FlashForge Creator 5 and Creator 5 Pro.
{ .oc-lede }

A touchscreen that runs its own apps, prints that survive a power cut, full control from your
browser and AI print monitoring, all on the hardware you already own.

[Get started](getting-started/index.md){ .md-button .md-button--primary }
[Latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest){ .md-button }
[Discord](https://discord.gg/RsdkqDtfww){ .md-button }

[![HappyScreen on the printer's touchscreen during a print](assets/images/happyscreen/home-printing.png){ .oc-landing-screen width=800 height=480 }](happyscreen/index.md "HappyScreen, the touchscreen")

</div>

<div class="oc-facts">
  <div><strong>4 of 4</strong><span>Boards on open firmware, built from source</span></div>
  <div><strong>54&ndash;59%</strong><span>Less motor ripple, on the printer we tested</span></div>
  <div><strong>0</strong><span>FlashForge apps or cloud services running</span></div>
  <div><strong>13</strong><span>Languages on the touchscreen</span></div>
</div>

## A modern printer, without buying a new one

The Creator 5 came out in 2026, and the hardware is there. FlashForge's software just leaves
features out. OpenCreator adds them.

<div class="grid cards oc-three oc-tiles" markdown>

-   :material-gesture-tap:{ .lg .middle } **A touchscreen that's nice to use**

    ---

    [HappyScreen](happyscreen/index.md) has previews of your prints, light and dark mode,
    smooth scrolling and a home page you arrange yourself.

    ![HappyScreen's control page with coloured tiles](assets/images/happyscreen/control.png){ .oc-tile-shot loading=lazy }

-   :material-monitor-dashboard:{ .lg .middle } **Everything from your browser**

    ---

    Fluidd or Mainsail on any phone or computer at home: camera, files, macros,
    timelapses and every setting. No app and no account.

-   :material-eye-check:{ .lg .middle } **AI that watches your print**

    ---

    [Creator 5 AI](reference/plugins/catalog.md) looks for failures and can pause the
    print. It runs on the printer itself, not in a cloud. An optional plugin, in testing.

-   :material-swap-horizontal-bold:{ .lg .middle } **Faster tool changes**

    ---

    As little as 3 seconds, where stock takes about 6. [Watch it](cfw/different/index.md#up-to-2x-faster-toolchanges)

    <span class="oc-race"><span class="oc-race-lane oc-race-ours"><b>OpenCreator</b><strong>3 s</strong><span class="oc-race-track"><i></i></span></span><span class="oc-race-lane"><b>Stock</b><strong>6 s</strong><span class="oc-race-track"><i></i></span></span></span>

-   :material-volume-low:{ .lg .middle } **Quieter, smoother motors**

    ---

    The mainboard cancels each motor's own ripple as it moves. The printer
    [calibrates it by itself](reference/motor-noise/index.md) in about 5 minutes.

-   :material-update:{ .lg .middle } **Updates that keep your settings**

    ---

    Update from the web page. New configs are merged into yours, and what you changed
    [stays changed](cfw/configs-guide/updates.md), down to the firmware on every board.

-   :material-printer-3d:{ .lg .middle } **OrcaSlicer knows what's loaded**

    ---

    Stock only syncs filament with Flash Studio, and without brands. Here you set each tool's
    material, colour and brand, any brand, and they sync to OrcaSlicer like with an AMS.
    If you have an [ACE Pro](cfw/ace/index.md), it works too.

    ![HappyScreen's filament page with a spool for each of the four heads](assets/images/happyscreen/filament-heads.png){ .oc-tile-shot loading=lazy }

-   :material-chart-bell-curve:{ .lg .middle } **Tuned on the printer**

    ---

    Input shaper with its graphs, MPC heater tuning and offsets for a single nozzle,
    [without a PC](reference/printer-features/calibration.md).

-   :material-puzzle:{ .lg .middle } **Plugins**

    ---

    Remote access, notifications, Spoolman and more from a
    [catalog](reference/plugins/catalog.md), each with one command. Or write your own.

-   :material-code-braces:{ .lg .middle } **Open, with people behind it**

    ---

    [Every repository](reference/project-layout.md) is on GitHub, and developers and
    owners talk on [Discord](https://discord.gg/RsdkqDtfww).

-   :material-application-brackets:{ .lg .middle } **Your own apps on the touchscreen**

    ---

    Games, tools, whatever you can write: HappyScreen runs it on its own pages. Write it once in
    [Lua or Python](happyscreen/plugins.md#write-once-run-everywhere), and the same files run on a
    Creator 5, a Raspberry Pi and more. For full speed there are
    [native C and C++ apps](happyscreen/plugins.md#native), on the same pages.

    ![A Benchy in front of a sunset, painted in a Python app on the touchscreen](assets/images/happyscreen/plugin-paint.png){ .oc-tile-shot loading=lazy }

-   :material-power-plug-off:{ .lg .middle } **Prints survive a power cut**

    ---

    When the power is back, the bed is kept hot and the printer asks whether to
    [go on with the print](reference/printer-features/power-loss-recovery.md).

</div>

## Pick your edition

<div class="grid cards oc-three" markdown>

-   :material-chip:{ .lg .middle } **[OpenCreator CFW](cfw/index.md)**

    ---

    Replaces FlashForge's software with Kalico, Moonraker and a web UI on the
    printer's own computer. The full feature set.

-   :material-raspberry-pi:{ .lg .middle } **[OpenCreator for SBC](cfw/rpi-klipper/index.md)**

    ---

    The same stack on a Raspberry Pi or other SBC, for more speed and room
    than the printer's MIPS board.

-   :material-history:{ .lg .middle } **[OpenCreator Legacy](legacy/index.md)**

    ---

    Keeps the stock experience and adds comforts like a better camera. A
    slight change that really doesn't do much.

</div>

!!! warning "Beta software"
    OpenCreator CFW is a beta: expect the odd bug, and know how to go back to
    stock. What you've seen in reviews, videos or anywhere outside this wiki
    may be out of date or different.
    The installer can [restore your backup or roll back to stock](getting-started/installer/restore-and-rollback.md),
    and a [recovery stick](reference/early-boot.md#recovery-stick) runs a script of yours at boot
    even when startup is broken.

Not sure which one? [Is OpenCreator CFW for you?](getting-started/is-cfw-for-you.md) walks
through what you gain and what you give up. The [feature list](cfw/cfwfeatures.md)
and [status and roadmap](project/status-and-roadmap.md) show what's finished and what's
still in testing.

## On the printer

<div class="oc-shots" markdown>

[![OpenCreator boot logo on the Creator 5 screen](assets/images/oc-boot-logo.jpg){ loading=lazy }](assets/images/oc-boot-logo.jpg "Boot logo")
[![HappyScreen's file list with a preview of each print](assets/images/happyscreen/files.png){ loading=lazy }](assets/images/happyscreen/files.png "HappyScreen files")
[![HappyScreen during a print, with progress, temperatures and a pause button](assets/images/happyscreen/printing.png){ loading=lazy }](assets/images/happyscreen/printing.png "HappyScreen printing")

</div>

</div>

!!! danger "Warranty and responsibility"
    OpenCreator's team and contributors take no responsibility for damage,
    wear or anything else that happens to your printer. If you brick or break
    it, that's on you, and installing mods may void your warranty. Be careful!
