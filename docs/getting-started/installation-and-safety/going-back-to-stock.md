---
full_title: "Creator 5: go back to stock firmware"
description: "How to put a FlashForge Creator 5 or 5 Pro back on stock firmware from OpenCreator, with a quick or a full rollback."
---

# Going back to stock

Launch the [OpenCreator Installer](../installer/index.md) from the USB drive
and choose **Restore or rollback**. It offers two kinds of rollback:

| | Quick rollback | Full rollback |
| --- | --- | --- |
| Offered | When a stock `firmwareExe` copy is on the printer | Always, once the model is detected |
| `firmwareExe` | FlashForge's, from the copy OpenCreator kept | FlashForge's newest for your model, downloaded |
| FlashForge's Klipper, configs and system files | Left as they are | FlashForge's newest for your model, downloaded with `firmwareExe` so they match the MCU firmware; `printer.cfg` and its calibration are kept |
| Boot logo | Stays OpenCreator's | Stock logo put back |
| MCU firmware | Left as it is | FlashForge's newest for your model is downloaded and flashed by the stock firmware at the next boot (a few minutes) |
| Needs internet | No | Yes |
| Early boot hook and login banner | Removed | Removed |

Full rollback downloads from the FlashForge-C5-Modding-Group firmware archive
for your model and checks every file against its hash before anything changes.
Use it to go back to bone stock. After it, unplug the USB drive, reboot, and
don't power off while the stock firmware flashes the boards.

Both rollbacks rename `install.json` to `install.json.rolled-back`, so the next
installer run offers a fresh install. OpenCreator's files stay on the printer;
install again to go back. When you do, the installer notices that
`firmwareExe` is back to stock and runs a full install, flashing the MCUs again.

The same page has **Restore backup**, which unpacks the installer's last backup from
the USB drive. That puts back FlashForge's `firmwareExe`, Moonraker, the
`opencreator` folder, the web UIs, nginx and the boot logo as they were before
the install, and removes folders that didn't exist then. It does not roll back
MCU firmware, and Entware stays. The recovery actions are compared in
[Restore, rollback and clean-up](../installer/restore-and-rollback.md).

!!! warning "Files left over"
    Some files are left over after uninstalling. They can be removed manually:
    `/usr/data/opencreator`, `/usr/data/happyscreen`, `/usr/data/grumpyscreen`, `/usr/data/helixscreen`
    and `/usr/data/python-hf`.

    Moonraker is also updated by OpenCreator, so if you go back to stock you'll need
    to reinstall FlashForge's original version from their download.

    If you picked Fluidd during install, you'll also need to revert Nginx to the stock config.

The [SSH login banner](../installer/root-login.md#login-banner) doesn't need
cleaning up: a rollback removes it, and it turns itself off whenever
FlashForge's firmware is back in place.

## Restoring the stock boot logo

The OpenCreator boot logo will be removed when you use the full-rollback
option. Here's a way if you do it via normal software updates.

1. Download the [stock logo](../../assets/images/stock-boot-logo.jpeg).
2. Copy it over `/usr/prog/logo.jpeg` on the printer, keeping that file name.
3. Reboot the printer.

[![Stock FlashForge boot logo](../../assets/images/stock-boot-logo.jpeg){ loading=lazy width=160 }](../../assets/images/stock-boot-logo.jpeg)

OpenCreator also keeps the original as `/usr/data/opencreator/logo.jpeg.stock`.
