---
title: Home
full_title: "Creator 5 Pro Custom Firmware (Klipper)"
description: "Free, open-source custom firmware for the FlashForge Creator 5 Pro and Creator 5: Klipper, faster tool changes, Fluidd or Mainsail and a new touchscreen."
hide:
  - toc
---

<div class="oc-landing" markdown>

<div class="oc-landing-hero" markdown>

![OpenCreator logo](assets/logo.svg){ .oc-landing-mark }

# OpenCreator <span class="oc-landing-what">Creator 5 and Creator 5 Pro custom firmware</span>

Open-source Klipper firmware for FlashForge's Creator 5 toolchangers.
{ .oc-lede }

Kalico (Klipper) on the printer, a real toolchanger you control, AFC filament handling and
Fluidd or Mainsail, all on the hardware you already own. Every part is open source
and can be changed.

[Get started](getting-started/index.md){ .md-button .md-button--primary }
[Latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest){ .md-button }
[Discord](https://discord.gg/RsdkqDtfww){ .md-button }
[How we're different](cfw/different/index.md){ .md-button }

</div>

!!! tip "Beta 2"
    OpenCreator CFW is in public beta. See [what's new in Beta 2](beta-2.md)
    and what changes after updating.

Running a Raspberry Pi or another SBC? [OpenCreator for SBC](cfw/rpi-klipper/index.md)
runs the same stack there, with the printer's boards tunnelled over USB. Want to
stay close to stock? [OpenCreator Legacy](legacy/index.md) works around
FlashForge's software instead of replacing it.

## Why OpenCreator?

<div class="grid cards" markdown>

-   :material-printer-3d-nozzle:{ .lg .middle } **Kalico on the printer**

    ---

    A Klipper fork with MPC heater tuning, input shaper graphs drawn on the
    printer, power loss recovery and timelapse.

-   :material-swap-horizontal-bold:{ .lg .middle } **A real Klipper toolchanger**

    ---

    Switch heads with `T0`–`T3` with no extra software, load several tools in one go, and calibrate
    one nozzle without redoing all four.
    [See how fast it changes](cfw/different/index.md)

-   :material-printer-3d:{ .lg .middle } **Filament that knows itself**

    ---

    AFC with toolchanger support, ACE Pro auto feed and load, and material and
    colour synced into OrcaSlicer like an AMS.

-   :material-monitor-dashboard:{ .lg .middle } **Fluidd, Mainsail and HappyScreen**

    ---

    Full web control, so the touchscreen is optional. A faster camera stream,
    SFTP, 3MF uploads and [wired Ethernet](reference/printer-features/network.md#wired-ethernet)
    with a USB adapter come with it.

-   :material-code-braces:{ .lg .middle } **Open and editable**

    ---

    Plain Klipper configs, toggles for every behaviour and a plugin system.
    [Every repository](reference/project-layout.md) is on GitHub.

-   :material-account-group:{ .lg .middle } **Active community**

    ---

    Developers and Creator 5 owners in one place, for help, testing and what's
    next. [Join the Discord](https://discord.gg/RsdkqDtfww)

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
[![HappyScreen home screen with nozzle, bed, filament, fan and light widgets](assets/images/happyscreen-home.png){ loading=lazy }](assets/images/happyscreen-home.png "HappyScreen home")
[![HappyScreen filament page with four ACE lanes and three heads](assets/images/happyscreen-filament.png){ loading=lazy }](assets/images/happyscreen-filament.png "HappyScreen filament")

</div>

</div>

!!! danger "Warranty and responsibility"
    OpenCreator's team and contributors take no responsibility for damage,
    wear or anything else that happens to your printer. If you brick or break
    it, that's on you, and installing mods may void your warranty. Be careful!
