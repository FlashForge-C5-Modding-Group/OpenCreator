---
description: OpenCreator's configuration updates, feature switches, recovery path, plugins, support bundle and installer.
---

# Everyday use and recovery

## Updates that keep your changes

Your configs are plain Klipper files you're free to edit. An update merges
into them with a three-way merge instead of overwriting them: your edits and
your calibration (`SAVE_CONFIG`) stay. When an update and your edit touch the
same lines, your file is left alone and the update waits beside it as
`<file>.conflict` for you to merge. The same update also brings Kalico and the
MCU firmware along, so they never fall out of step with the configs. See
[Making the configs yours](../configs-guide/index.md).

## Switches instead of editing macros

Purge, the purge line, bed leveling, bed soak, clog
detection, door notifications, quiet mode and more are switches in Fluidd's
**Fans & Outputs** (or Mainsail's **Miscellaneous**). They keep their setting
across restarts, and a slicer can override them for one print. See
[How to toggle features](../toggle-features/index.md).

## Recovery when it won't boot

OpenCreator starts from a file FlashForge updates don't overwrite, so a broken
`app_startup.sh` doesn't mean opening the printer. A `runRecovery.sh` on a USB
stick runs before anything else. See [Early boot and recovery stick](../../reference/early-boot.md).

## Plugins

Add-ons with their own Klipper modules, macros and Moonraker components install
with one command, `oc-plugin`, and update through Moonraker like everything
else. See [Plugins](../../reference/plugins/index.md).

## From the printer to a Raspberry Pi and back

Move Klipper to a Raspberry Pi for more power, or back to the printer when you want to. Link the two, and
the Pi keeps the printer's own config and calibrations up to date, so going back doesn't mean calibrating
again. See [Link the SBC and the printer](../rpi-klipper/link.md).

## Easy support

A button on the touchscreen, or one command, packs the recent logs, your configs (with
passwords, tokens and URLs removed) and system details into `support.zip`.
Send that and we can see what happened. See
[Getting help](../support.md#getting-help).

## Full installer

Instead of picking afterwards, or not being able to pick at all, our installer environment will allow you to pick what you like, before it even installs,
and if your printer breaks but can still access USB drives, you can use our installer to fix any problems, over SSH.

The installation choices and recovery options are covered in the
[OpenCreator Installer](../../getting-started/installer/index.md) guide. For
the main firmware and hardware differences, return to
[The difference with OpenCreator](index.md).
