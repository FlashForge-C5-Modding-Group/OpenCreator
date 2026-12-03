# Restore, rollback and clean-up

The [OpenCreator Installer](index.md) is also the recovery tool for an install.
Run it from the USB drive again; its start page offers the actions available
for the printer's current state. For a guided uninstall, including files that
remain afterwards, see [Going back to stock](../installation-and-safety/going-back-to-stock.md).

## Restore and rollback

| Action | Where | What it does |
| --- | --- | --- |
| **Restore backup** | Start pages and the error page after a failed install, when a backup exists | Puts back FlashForge's `firmwareExe`, Moonraker, the `opencreator` folder, the web UIs, nginx, the tunnel bridge, the boot logo and the stock timelapse frames from the newest backup, and removes folders that didn't exist before. MCU firmware isn't rolled back, and Entware stays. |
| **Quick rollback** | *Rollback to stock*, when a stock `firmwareExe` copy is on the printer | Puts only FlashForge's `firmwareExe` back. The printer boots as stock; MCU firmware and the boot logo stay. No internet needed. |
| **Full rollback** | *Rollback to stock* | Puts FlashForge's `firmwareExe` back (downloaded if the printer has none), the stock boot logo, and FlashForge's newest MCU firmware for the model, which the stock firmware flashes at the next boot (a few minutes). Every download is checked against its hash first. |

Both rollbacks remove the early boot hook and the login banner hook, and
rename `install.json` to `install.json.rolled-back`. OpenCreator's files stay
on the printer; install again to go back. When you do, the installer notices
that `firmwareExe` is stock and runs a full install, including flashing the
MCUs again.

!!! warning "After a full rollback"
    Unplug the USB drive and reboot. Do not power off during the next boot,
    while stock firmware flashes the boards.

## Clean up storage

Every start page (first install, update, already installed, no internet and
unsupported kernel) has **Clean up storage**. Its confirmation page warns that
nothing can be brought back, and *Yes, delete* only works after a 10-second
countdown. It deletes:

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
[Installer messages](messages.md#errors). Keep
`opencreator/backups/opencreator-installer.log` from the USB drive when asking
for help.
