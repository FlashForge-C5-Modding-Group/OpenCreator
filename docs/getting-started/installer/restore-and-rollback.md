---
description: "Restoring a backup, rolling the Creator 5 back to stock and freeing storage with the OpenCreator Installer."
---

# Restore, rollback and clean-up

The [OpenCreator Installer](index.md) is also the recovery tool for an install.
Run it from the USB drive again; its start page offers the actions available
for the printer's current state. For a guided uninstall, including files that
remain afterwards, see [Going back to stock](../installation-and-safety/going-back-to-stock.md).

## Restore and rollback

| Action | Where | What it does |
| --- | --- | --- |
| **Restore backup** | *Restore or rollback* on the start pages, and the error page after a failed install, when a backup exists | Puts back FlashForge's `firmwareExe`, Moonraker, the `opencreator` folder, the web UIs, nginx, the tunnel bridge, the boot logo and the stock timelapse frames from the newest backup, and removes folders that didn't exist before. MCU firmware isn't rolled back, and Entware stays. |
| **Quick rollback** | *Restore or rollback*, when a stock `firmwareExe` copy is on the printer | Puts only FlashForge's `firmwareExe` back. The printer boots as stock; MCU firmware and the boot logo stay. No internet needed. |
| **Full rollback** | *Restore or rollback* | Downloads FlashForge's newest software for the model and installs it as a FlashForge update would: `firmwareExe`, FlashForge's Klipper and its `printer.*.cfg` includes (your `printer.cfg` and calibration are kept), `app_startup.sh`, `/usr/prog/bin`, the stock login files and the Wi-Fi module, together with the matching MCU firmware, which the stock firmware flashes at the next boot (a few minutes). It also puts the stock boot logo back. The camera firmware, kernel and library aren't changed. It needs 128 MB free on `/usr/data`, and every file is checked against its hash before anything changes. |

Both rollbacks remove the early boot hook and the login banner hook, and
rename `install.json` to `install.json.rolled-back`. OpenCreator's files stay
on the printer; install again to go back. When you do, the installer notices
that `firmwareExe` is stock and runs a full install, including flashing the
MCUs again.

Full rollback asks once more on a warning page; *Yes, roll back* unlocks after
10 seconds.

Before a full rollback replaces anything, it saves those files to the USB drive
as `opencreator/backups/rollback-<date>/`, and stops if it can't. If a step then
fails, it puts them back. If the power goes out partway, run it again. *Restore
backup* doesn't use this folder; it's there for recovery by hand.

!!! warning "After a full rollback"
    Unplug the USB drive and reboot. Do not power off during the next boot,
    while stock firmware flashes the boards.

## Clean up storage

**Clean up storage** is in [Tools](tools.md), on every start page (first
install, update, already installed, no internet and unsupported kernel). The
*Not enough free space* page offers it directly. Its confirmation page warns
that nothing can be brought back, and *Yes, delete* only works after a
10-second countdown. It deletes:

[![Clean up storage? The list of what is deleted, the warning, and Yes, delete counting down from 10](../../assets/images/installer/cleanup.png){ .oc-shot loading=lazy }](../../assets/images/installer/cleanup.png)

- every print file (`.gcode`, `.3mf`, `.stl`), `.mp4` and log under `/usr/data`
  and `/usr/prog`;
- everything in `/usr/data/logs`, `/usr/data/update` (FlashForge update
  downloads), `/usr/data/opencreator/timelapse`,
  `/usr/data/opencreator/klipper/logs` and the Entware caches;
- other mods' leftovers, old Moonraker copies, and the stock Klipper docs and
  man pages.

Git checkouts (Klipper, Moonraker, opencreator-fs and the rest), the stock
firmware's own model files, the installer's backups and its log are kept.
When it's done, it shows how much space it freed and how much is free. It
can't be undone, and OpenCreator takes no responsibility for anything it breaks
or removes. Based on
[CleanFlashforgeCreator5Pro](https://github.com/d3dorsett/CleanFlashforgeCreator5Pro).

## If recovery fails

The error page identifies whether installation, restore, rollback or cleanup
stopped, and **Log** shows the failing step. The common recovery errors are in
[Installer messages](messages.md#errors). When asking for help, send the file
from [Save logs to USB](tools.md#save-logs-to-usb).
