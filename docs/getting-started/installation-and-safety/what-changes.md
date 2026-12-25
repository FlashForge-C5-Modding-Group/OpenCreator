---
description: "Which files and partitions OpenCreator uses on the Creator 5, the one FlashForge file it replaces, and what is backed up."
---

# What changes on the printer

Almost everything goes on the writable `/usr/prog` and `/usr/data` partitions,
next to the stock software. In FlashForge's own program folder only one file is
replaced: the launcher `/usr/prog/PROGRAM/software/firmwareExe`. The stock one
is kept as `/usr/data/opencreator/firmwareExe.stock`, and the installer's
backup has another copy.

`/usr/prog` is under 1 GB, so every install also backs up and removes
FlashForge's leftover update archives and all but the newest version folders
in `/usr/prog/PROGRAM` (the stock startup runs the newest). Restore backup puts
them back.

The new launcher is switched in by the very last install step. Until then the
printer still boots FlashForge's firmware, so an install that stops halfway
leaves a working stock printer. See
[Boot and services](../../reference/architecture/boot-and-services.md) for
what the launcher starts, and
[Printer-side layout](../../reference/architecture/printer-layout.md) for
where everything lives.

A few other files change too:

| What | Why | How it goes back |
| --- | --- | --- |
| `/usr/prog/logo.jpeg` | OpenCreator boot logo | Full rollback, or [by hand](going-back-to-stock.md#restoring-the-stock-boot-logo) |
| `/usr/prog/module/driver.sh` | The [early boot hook](../../reference/early-boot.md) | Both rollbacks remove it |
| `/etc/passwd` and `/etc/profile.d/opencreator.sh` | The [root login](../installer/root-login.md) and the [login banner](../installer/root-login.md#login-banner) | Both rollbacks remove the banner hook; the login stays |

The installer also flashes OpenCreator's firmware onto the four MCU boards and
updates the camera to FlashForge's camera firmware 1226. See
[MCU firmware](../../reference/architecture/firmware-and-updates.md#mcu-firmware).

For the complete component list and the differences between SoC and tunneled
installs, see [What gets installed](../installer/what-gets-installed.md). To
undo these changes, use [Going back to stock](going-back-to-stock.md).
