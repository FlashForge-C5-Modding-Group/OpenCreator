---
description: "The checks the OpenCreator Installer makes on a Creator 5 before it changes anything, and what it does when a step fails."
---

# Installer safety features

The installer checks the printer before changing it, keeps a bootable stock
launcher until the end, and records what it did. The practical precautions for
installing and updating are in [Installation safety](../installation-and-safety/safety.md).

<div class="grid cards" markdown>

-   :material-printer-3d-nozzle-alert: **Model check**

    ---

    Only a Creator 5 (PID 0028) or Creator 5 Pro (PID 0029) on a supported
    kernel package is accepted. Otherwise installing is blocked.

-   :material-backup-restore: **Backup first**

    ---

    Before anything changes, FlashForge's `firmwareExe`, Moonraker, the
    `opencreator` folder (Klipper and your config), the web UI folders, the
    nginx config, the boot logo, `app_startup.sh` and the stock timelapse
    frames are archived to the USB drive.

-   :material-restore: **Restore**

    ---

    If a backup exists, the installer offers *Restore backup*, also right after
    a failed install. Folders that did not exist before are removed again. MCU
    firmware is not rolled back, and Entware stays installed.

-   :material-alert-circle-check: **Preflight warnings**

    ---

    Warns when there is less than 256 MB free on the printer or the USB drive,
    or the backup folder is missing or read-only.

-   :material-text-box-search: **Log**

    ---

    The *Log* button shows everything the installer did. The same log is saved
    to the USB drive as `opencreator-installer.log`, with timestamps.

-   :material-shield-check: **Stock until the end**

    ---

    OpenCreator's launcher, boot logo and early boot hook are switched in by
    the last install step. After every step the installer checks that stock's
    `app_startup.sh` is still there and executable.

</div>

During the install, the eMMC runs at 100 MHz instead of FlashForge's 25 MHz,
and `/usr/data` and `/usr/prog` are remounted without the `sync` option, so
package installs don't wait for the flash on every write. The `sync` option
comes back when the installer exits, however it exits.

When the install finishes, it records what was installed (installer version,
model and PID, kernel package, mode, web UI, touchscreen, backup location and
time) in `/usr/data/opencreator/install.json`. The next run shows that as the
previous install.

!!! danger "Power"
    Do not power off the printer while the installer is running, especially
    during MCU flashing. A power loss there can leave the printer needing
    firmware recovery.

## Supported kernel packages

Entware needs *legacy NaN*, which is switched on with one byte written at an
address that depends on the FlashForge kernel package. The installer
recognises the running kernel by its build banner in `/proc/version`, not by
the folders in `/usr/prog/PROGRAM/kernel/`, since after a FlashForge update
those can still hold the old package.

| Kernel package | FlashForge firmware | Address |
| --- | --- | --- |
| 2.0.1 to 2.0.6 | 1.7.8 to 1.9.8 | `0x00a130d1` |
| 2.0.7 | 1.9.9 | `0x00B330D1` |
| 2.0.8 | 2.0.0 and 2.0.2 | `0x00B030D1` |

On any other package the installer opens on *Unsupported FlashForge firmware*
and stops without changing anything. The mapping from FlashForge releases to
kernel packages is in
[Supported FlashForge firmware](../installation-and-safety/index.md#supported-flashforge-firmware).
