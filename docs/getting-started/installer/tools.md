---
full_title: "Installer tools: logs, serial number, printer model"
description: "The installer's tools for the Creator 5: system information, saving logs to USB, serial number, printer model and storage clean-up."
---

# Tools

The installer's start pages (first install, update, already installed and
unsupported kernel) have a **Tools** button. Without internet, connect the
printer first. None of these tools install OpenCreator.

[![Tools: System information, Clean up storage, Serial number and Printer model](../../assets/images/installer/tools.png){ .oc-shot loading=lazy }](../../assets/images/installer/tools.png)

| Tool | What it does |
| --- | --- |
| [System information](#system-information) | Shows the printer's model, serial number, RAM, storage and versions, and saves them to the USB drive. Also [saves the logs](#save-logs-to-usb) |
| [Serial number](#serial-number) | Sets the serial number the stock firmware reports |
| [Printer model](#printer-model) | Switches the printer between Creator 5 and Creator 5 Pro |
| [Clean up storage](restore-and-rollback.md#clean-up-storage) | Deletes print files, videos, logs and leftovers to free space |

## System information

Lists, read from the printer:

- the model and its PID (`Creator5Pro (PID 0029)` or `Creator5 (PID 0028)`);
- the serial number, or *not set*;
- the RAM (256 MB or 512 MB, and how much of it is usable);
- the eMMC size, and the free space on `/usr/data`;
- the FlashForge firmware version, kernel package and MCU firmware;
- the installed OpenCreator version and mode, or *not installed*;
- the printer's IP addresses.

**Refresh** reads them again. Each time, the same list is saved to the USB
drive as `opencreator/backups/system-info.txt`, so you can attach it when
asking for help.

### Save logs to USB

**Save logs to USB** on the same page packs what we need to help you into one
file, `opencreator/backups/support-<date>.tar.gz` on the USB drive. It works
even when the printer doesn't get past the boot logo. It holds:

- the Klipper, Moonraker, AFC, boot, MCU flashing and installer logs (the last
  2 MB of each);
- your configs, with passwords, tokens and URLs removed;
- the system information above, including the serial number, plus the kernel
  log, running programs and free space.

Look through it before posting it in public.

### Without the installer

For a printer you don't want to install anything on, download the stand-alone
printer info tool: [OpenCreator-Printer-Info.zip](../../assets/downloads/OpenCreator-Printer-Info.zip).

1. Copy `runFirmwareExe.sh` from the zip to the root of a FAT32 USB drive.
2. Plug the drive in and turn the printer on. FlashForge's boot script runs
   `runFirmwareExe.sh` from the drive, the same way it would for a FlashForge
   USB update.
3. When the printer finishes starting, unplug the drive and open
   `printer-info.txt` on it. It lists the model and PID, serial number, RAM,
   eMMC size, FlashForge firmware and control versions, kernel, `mmcblk0`
   partitions and mounted storage.

It installs nothing, changes nothing on the printer, and lets the normal boot
continue.

## Serial number

!!! danger "Changing the serial number is dangerous"
    The stock firmware sends the serial number with cloud print jobs, and
    slicers on the network connect with it and the check code. A wrong one can
    break FlashForge's app, cloud printing and slicer connections on the stock
    firmware, and the installer can't check that it's right. Only enter the
    serial number on the label on the back of **this** printer, and never copy
    another printer's.

Use it when the serial number is wrong, for example after a mod or a repair
reset it. A warning page comes first; **I understand** unlocks after 10
seconds. Then type the serial number on the screen's keyboard and press ✓.

- It takes 4 to 32 letters, digits or dashes.
- It's written as `serial_num` under `[DEVICE]` in
  `/usr/data/firmwareRes/config/device_config.conf`, where the stock firmware
  keeps it. The file's other lines, such as the hours of the filament dryer, stay as they were.
- The old file is copied to the USB drive first, as
  `opencreator/backups/device_config.conf.<date>`. If it can't be, nothing is
  changed.
- The stock firmware reads it at its next start.

## Printer model

Switches a printer between **Creator 5** and **Creator 5 Pro**, for hardware
that was converted. The model is `MACHINE` and `PID` in FlashForge's boot
script, `/usr/prog/app_startup.sh`, which the installer, OpenCreator and
FlashForge's USB updates all read.

!!! warning
    Only change this if the hardware really is the other model. The wrong
    model drives hardware that isn't there, or leaves fitted hardware unused.

A warning page with the change comes first; **Change to …** unlocks after 10
seconds. It:

- sets `MACHINE` and `PID` (`Creator5Pro` / `0029` or `Creator5` / `0028`) and
  the USB update file name it looks for (`Creator5Pro-*.tgz` or
  `Creator5-*.tgz`) in `app_startup.sh`, and in its OpenCreator legacy copy and
  `/usr/prog/PROGRAM/runFirmwareExe.sh` where those exist;
- copies each of those files to `opencreator/backups/` on the USB drive first,
  and changes none of them if any copy fails.

Restart the printer afterwards. At its next start OpenCreator loads that
model's config: the chamber heater, chamber fans and aux fan on a Pro, none of
them on a Creator 5 (`printer.model.cfg`). A
[Full rollback](restore-and-rollback.md#restore-and-rollback) then downloads
that model's firmware. FlashForge's own firmware program stays the old model's
until then.
