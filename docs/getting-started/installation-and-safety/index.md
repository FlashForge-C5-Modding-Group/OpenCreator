---
full_title: "Install Klipper on the Creator 5 and 5 Pro: requirements and steps"
description: "What you need to install OpenCreator on a Creator 5 or 5 Pro: supported FlashForge firmware, the USB drive, the steps and the risks."
---

# Installation and safety

OpenCreator CFW is in public beta ([what's new in Beta 3](../../beta-3.md)). Download the
[latest release on GitHub](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest).

!!! warning "Beta"
    This is a beta. Expect the odd bug, keep a backup, and know how to go back to stock.
    Report problems on the [Discord](https://discord.gg/RsdkqDtfww).

CFW is installed with the [OpenCreator Installer](../installer/index.md), a touchscreen app
that backs up the printer before changing anything. If you want a mostly stock printer
instead, use the [Legacy path](../../legacy/index.md) and its own instructions.

| Page | What it covers |
| --- | --- |
| [What changes on the printer](what-changes.md) | The launcher, writable partitions, MCU firmware and stock files that are kept |
| [Updating OpenCreator](updating.md) | Web UI updates, installer updates and what happens to your configs |
| [Going back to stock](going-back-to-stock.md) | Quick and full rollback, restore, and files left after uninstalling |
| [Safety](safety.md) | Power, backups, startup recovery and the default root password |
| [Troubleshooting](troubleshooting.md) | Install failures, Entware repairs, motion and touchscreen problems, and support zips |

## Supported FlashForge firmware

OpenCreator supports every FlashForge firmware version released for the Creator 5 and Creator 5 Pro,
from 1.7.8 up to the latest, 2.0.2. You don't need to update or downgrade before installing.

| FlashForge firmware | Kernel package |
| --- | --- |
| 1.7.8 to 1.9.7 | 2.0.1 to 2.0.5 |
| 1.9.8 | 2.0.6 |
| 1.9.9 | 2.0.7 |
| 2.0.0 and 2.0.2 | 2.0.8 |

A newer FlashForge release with a new kernel needs an installer update first; until then the installer
stops on *Unsupported FlashForge firmware* without changing anything. See
[Supported kernel packages](../installer/safety.md#supported-kernel-packages).

On kernel package 2.0.8 (FlashForge 2.0.0 and 2.0.2) the MCU boards aren't flashed during
the install. The firmware is left in `/usr/data/opencreator/mcu-flash-pending/`
and flashed at the next power-on, before anything wakes the boards. It tries on
up to 3 boots and logs to `/usr/data/logs/oc-mcu-flash-pending.log`.

## Requirements for USB

- [x] FAT32 Partition
- [x] At least 4GB in size
- [x] USB is recommended to have at least 8GB for the backup step

The backup goes to the USB drive, in `opencreator/backups/`, next to the
installer's log. The installer warns when the drive has less than 256 MB free,
or when the backup folder is missing or read-only. The stock timelapse frames
(`/usr/data/firmwareRes/camera/jpeg`) can be large; if the drive has no room
for them, they're skipped with a warning and the rest is still backed up.

## Requirements for printer

- [x] A Creator 5 (PID 0028) or Creator 5 Pro (PID 0029)
- [x] At least 200MB on the prog partition
- [x] At least 2 GB free on `/usr/data` for a new install. Updates and setup changes don't need this.
- [x] An active and stable internet connection of at least 1 mbps. Everything except the MCU firmware is downloaded during the install.

If `/usr/data` is short of space, the *Ready to install* page says
*Not enough free space* and offers **Check again** and
[Clean up storage](../installer/restore-and-rollback.md#clean-up-storage). The space taken by other
custom firmware that the installer removes counts as free.

A wired connection is more reliable than Wi-Fi for the downloads. If the
printer has no internet, the installer lists the Wi-Fi networks it can see so
you can join one from the screen.

## Steps to install OpenCreator

1. Download the zip from the [latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest) and extract it to the root of the USB drive.
   The root of the drive should then hold `runFirmwareExe.sh` and an `opencreator/` folder.
2. Reboot the printer with the USB drive plugged in. The stock startup runs
   `runFirmwareExe.sh` from the drive, as it would for a FlashForge update, and
   that starts the installer.
3. Tap **Get started** and follow the on-screen steps. If you're not sure what "tunneled" means, choose *On printer SoC*.
4. **Walk away.** It takes 30 minutes or more, and it doesn't need you: once it's
   installing, it asks nothing until it's done. Just don't turn the printer off or
   unplug the drive, even if a step seems slow. The MCU firmware is flashed last.
5. **Use the whole eMMC?** might show up at the end. Some printers have 64 GB of storage,
   but FlashForge only uses 8 GB of it. *Expand* gives you the rest, and your files stay.
   Losing power while it expands bricks the printer, so if your power isn't reliable, tap
   *Skip*: OpenCreator works the same without it. If you don't see this page, there's
   nothing to expand. See [the page in the installer](../installer/walkthrough.md#the-first-install).
6. When it finishes, unplug the USB drive, then turn the printer off and on
   with its power switch. Unplug first: a drive left plugged in can be picked
   up again on the next start.
7. After it starts you'll see the new boot logo, the touchscreen UI you chose,
   and Fluidd or Mainsail in your browser at the printer's IP address.
8. Work through the [first-time setup](../../reference/printer-features/first-time-setup.md) dialog in the web UI.
9. Set up your slicer for OpenCreator: follow [Slicer Configuration](../slicer-config/index.md) before your first print.

Each choice in the installer, and what it installs, is described on the
[OpenCreator Installer](../installer/index.md) page. Read [Safety](safety.md)
before starting, and keep the installer USB drive until you know the printer
works as expected.
