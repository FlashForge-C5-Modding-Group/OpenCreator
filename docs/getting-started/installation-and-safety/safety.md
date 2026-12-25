---
description: "Precautions before installing, updating or rolling back custom firmware on a FlashForge Creator 5 or 5 Pro."
---

# Installation safety

Read this page before installing, updating or rolling back. The installer's
internal checks and supported kernel table are in
[Installer safety features](../installer/safety.md).

- **Don't power off while the installer runs**, especially while it flashes the
  MCU boards. A power loss there can leave the printer needing firmware
  recovery. The same applies to the first boot after a full rollback, while
  the stock firmware flashes the boards.
- **Keep the backup.** Before changing the printer, the installer can archive
  the stock launcher, configs, web UIs and other replaced files to the USB
  drive. [Restore and rollback](../installer/restore-and-rollback.md) explains
  what that backup can and cannot restore.
- **Every step checks the boot script.** After each install step, and after a
  failure, the installer makes sure stock's `/usr/prog/app_startup.sh` is still
  there and executable, so the printer can always boot.
- **OpenCreator's launcher is switched in last.** An install that stops before
  the final step still has the stock launcher. See
  [What changes on the printer](what-changes.md).
- **A broken startup can be fixed from outside.** OpenCreator's
  [early boot hook](../../reference/early-boot.md) boots it even if
  `app_startup.sh` breaks, and runs a recovery script from a USB stick.
- **Change the default root password.** Every install gets the same one; see
  [Root login](../installer/root-login.md).
- **Leave the USB drive out after installing.** Unplug it before power-cycling
  the printer, or the stock startup can launch the installer again.

The current release is a beta. Keep a way back to stock, and report problems
with a log or support zip as described in
[Troubleshooting](troubleshooting.md#asking-for-help).
