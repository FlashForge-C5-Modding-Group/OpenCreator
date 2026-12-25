---
full_title: "Creator 5 firmware installer"
description: "The OpenCreator Installer runs on the Creator 5's touchscreen from a USB drive. It backs up the printer, installs the firmware and can undo it."
---

# OpenCreator Installer

The OpenCreator Installer is a touchscreen app that runs on the Creator 5's own
screen. It walks you through installing OpenCreator CFW from a USB drive: on the
printer itself, or tunneled to a Raspberry Pi / SBC. It backs everything up
first, so you can go back. It is also a recovery tool: the same app restores a
backup, changes your setup, frees storage and rolls the printer back to stock.
Its source is the `opencreator-installer` repository.

How it works inside (the backend script, payload steps and Entware repairs) is
in [Firmware, installer and updates](../../reference/architecture/firmware-and-updates.md#the-installer).
This section is the user's view.

| Page | What it covers |
| --- | --- |
| [Installing step by step](walkthrough.md) | Every page of the installer, with screenshots, and the start pages for updates, an installed printer and no internet |
| [What gets installed](what-gets-installed.md) | Each install step in SoC and tunneled mode, the touchscreen choice and Entware repairs |
| [Restore, rollback and clean-up](restore-and-rollback.md) | Restoring a backup, the quick and full rollback to stock, and freeing storage |
| [Tools](tools.md) | System information, the serial number, the printer model and Clean up storage |
| [Root login and SSH](root-login.md) | The `opencreator` root login, changing its password, and the SSH login banner |
| [Safety features](safety.md) | The model and kernel checks, the backup, and what keeps the printer bootable |
| [Installer messages](messages.md) | Every warning and error the installer shows, and what to do about it |

## Download

The installer is part of each [OpenCreator release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest); use the latest one.
Extract the zip to the root of a FAT32 USB drive, then follow
[Steps to install OpenCreator](../installation-and-safety/index.md#steps-to-install-opencreator).

The drive then holds:

```text
runFirmwareExe.sh            # run by the stock app_startup.sh at boot
opencreator/
  opencreator-installer      # the app
  install.sh                 # the backend that does the work
  payload/                   # the install steps, MCU and camera firmware
  backups/                   # backups and opencreator-installer.log
```

At boot, FlashForge's `app_startup.sh` runs `runFirmwareExe.sh` from a USB
drive, as it would for a FlashForge update. That starts the installer instead
of the normal boot. Unplug the drive afterwards, or the installer starts again
at the next boot.

## What you need

- [x] A Creator 5 or Creator 5 Pro on any [supported FlashForge firmware](../installation-and-safety/index.md#supported-flashforge-firmware)
- [x] A USB drive that meets the [requirements](../installation-and-safety/index.md#requirements-for-usb)
- [x] Internet on the printer (Entware, Kalico, Moonraker and the web UIs are downloaded during install)
- [x] For tunnel mode: an SBC with USB gadget mode, see [OpenCreator for SBC](../../cfw/rpi-klipper/index.md)
- [x] At least 200MB on the prog partition, and 2 GB free on `/usr/data` for a new install

## How it goes

```mermaid
flowchart TD
  W[Welcome: Get started] --> A[Check printer model<br/>and kernel package]
  A --> B{Supported?}
  B -->|no| S[Stop: nothing is changed]
  B -->|yes| N{Online?}
  N -->|no| O[Pick a Wi-Fi network]
  O --> A
  N -->|yes| E{Where should<br/>Klipper run?}
  E -->|On printer SoC| F[Choose Fluidd or Mainsail]
  E -->|Tunneled| T[Read the tunneled-mode warning]
  F --> G[Touchscreen: HappyScreen,<br/>GrumpyScreen, HelixScreen or No]
  T --> G
  G --> H[Ready to install:<br/>summary]
  H --> I[Back up, then install]
  I --> J[Reboot]
```

The installer first checks the printer model and FlashForge kernel package and
stops without changing anything if either isn't supported. Without internet it
lets you join a Wi-Fi network. You then choose where Klipper runs, the web UI
and the touchscreen, confirm the summary, and it backs up and installs. Each
page is described in [Installing step by step](walkthrough.md).

On a printer that already has OpenCreator, the installer opens on a different
start page: **Update available** for an older version, or **OpenCreator is up
to date** with *Update Configs* and *Restore or rollback*. See
[Other start pages](walkthrough.md#other-start-pages).

!!! danger "Power"
    Do not power off the printer while the installer is running, especially
    during MCU flashing. A power loss there can leave the printer needing
    firmware recovery.
