---
description: "The software the OpenCreator Installer puts on a Creator 5: Kalico, Moonraker, Fluidd or Mainsail, Entware and a touchscreen."
---

# What gets installed

The [installer](index.md) installs only the components needed by the mode you
choose. Both modes keep FlashForge's current firmware files and replace its
launcher last, after the other steps have succeeded.

=== "Printer (SoC)"

    | Step | What happens |
    | --- | --- |
    | Entware | The Entware package manager in `/usr/data/bin/opt`, with git, gcc, Python and Moonraker's build dependencies. A broken Entware is repaired; see [Entware repairs](#entware-repairs). |
    | LoopScript | OpenCreator's startup system from [opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs): it replaces FlashForge's `firmwareExe` (a copy of the original is kept) and starts everything below at boot. It also installs the [early boot hook](../../reference/early-boot.md) (`/usr/prog/module/driver.sh`), which boots OpenCreator even if `app_startup.sh` breaks and runs a recovery script from a USB stick, and replaces the boot logo with the OpenCreator one (the original is backed up). These are switched in by the last step, so a failed install leaves the stock ones. A rollback to stock removes the hook. |
    | Python | A hard-float Python in `/usr/data/python-hf`, which Kalico, Moonraker and `oc-plugin` run on. |
    | Klipper | [Kalico](https://github.com/FlashForge-C5-Modding-Group/kalico) with the OpenCreator printer config, including the [first-time setup dialog](../../reference/printer-features/first-time-setup.md) and the OpenCreator Fluidd theme, in `/usr/data/opencreator/klipper`. A first install takes the printer's input shaper and hotend and bed PID tuning from FlashForge's config; a config you already have there is kept. |
    | Moonraker | The latest Moonraker, replacing FlashForge's older one. Its update manager lists Kalico, Moonraker, Mainsail, Fluidd and **opencreator** (the OpenCreator configs). Updating *opencreator* merges the new config templates into yours within a minute, keeping your own edits. Restart Klipper afterwards to load them. |
    | Timelapse | moonraker-timelapse, kept current by Moonraker's update manager. |
    | Web UI | The latest Mainsail and Fluidd; the printer's web page (port 80) shows the one you chose. |
    | Touchscreen | The latest [HappyScreen](https://github.com/FlashForge-C5-Modding-Group/HappyScreen) or [GrumpyScreen](https://github.com/FlashForge-C5-Modding-Group/grumpyscreen) release, or HelixScreen, if chosen. |
    | Root login and SFTP | Adds the root login `opencreator` (password `FlashForge2026`) for SSH, and SFTP on the same login. See [Root login](root-login.md). |
    | Dryer | Turns on the dryer config only when a VDS dryer answers. See [Filament dryer](../../reference/printer-features/other-features.md#filament-dryer-vds). |
    | MCU firmware | Last of all: flashes all four boards (eBoard, heaterBoard, levelBoard, mainBoardGD) from the package on the USB drive, after checking its checksum. Skipped if the boards already run that firmware. On kernel 2.0.8 the boards are flashed at the next power-on instead. |
    | Camera firmware | Updates the camera to FlashForge's camera firmware 1226 from their 2.0.0 update, which they ship but don't flash. Only an older camera is flashed; any problem is only a warning. |

=== "Tunneled (SBC)"

    | Step | What happens |
    | --- | --- |
    | Entware | The Entware package manager, with git, gcc and socat. |
    | LoopScript | Same as SoC mode; in tunnel mode it starts the bridge instead of Klipper. |
    | Python | The hard-float Python in `/usr/data/python-hf`, for `oc-plugin` and `oc-tunneled`. |
    | Bridge | Installs the socat bridge in `/usr/prog/c5-tunnel-socat` and switches the printer's board to bridge-only mode, so it forwards the four boards to your SBC over USB. |
    | Touchscreen | The latest [HappyScreen](https://github.com/FlashForge-C5-Modding-Group/HappyScreen) or [GrumpyScreen](https://github.com/FlashForge-C5-Modding-Group/grumpyscreen) release, or HelixScreen, if chosen. Point HappyScreen or GrumpyScreen at your SBC afterwards: set `host` under `[moonraker]` in `/usr/data/happyscreen/happyscreen.cfg` or `/usr/data/grumpyscreen/grumpyscreen.cfg`. |
    | Root login and SFTP | Same as SoC mode. |
    | MCU firmware | Same as SoC mode. |
    | Camera firmware | Same as SoC mode. |
    | SBC | Not done by the installer: after rebooting the printer, run the SBC installer from [OpenCreator for SBC](../../cfw/rpi-klipper/sbc-setup.md#installation). |

The full list of payload steps, with their file names, is in
[The install](../../reference/architecture/firmware-and-updates.md#the-install).

## Touchscreen choice

Your touchscreen choice is saved as `"touchscreen"` in
`/usr/data/opencreator/install.json`: `happy` for HappyScreen, `yes` for
GrumpyScreen, `helix` for HelixScreen, `no` for none. At boot,
`40-grumpyscreen.sh`, `41-helixscreen.sh` and `42-happyscreen.sh` read it and only
start their own screen; the ones you didn't choose stay on the printer but aren't
started. Each screen is also added
to Moonraker's update manager.

To switch later, use *Update Configs* in the installer, the `switchscreen` macro in Fluidd
or Mainsail, or `oc-switchscreen` over SSH (no reboot needed):

| Command | Does |
| --- | --- |
| `oc-switchscreen` | Shows which screen is on and whether it's running |
| `oc-switchscreen happy` | HappyScreen on; downloads it first if it isn't installed |
| `oc-switchscreen grumpy` | GrumpyScreen on |
| `oc-switchscreen helix` | HelixScreen on |

`oc-switchscreen` refuses while a print is running or paused (HelixScreen
needs about 60 MB more memory), and apart from HappyScreen can't switch to
a screen that was never installed. It updates `install.json`, so a later install or update keeps the
choice. See also [Touchscreen](../../reference/architecture/interfaces.md#touchscreen).

## Entware repairs

The installer only puts Entware's tools ahead of the system's while they work,
so a half-installed Entware can't break the backup or later steps. The Entware
step then repairs what it finds:

- an Entware whose `opkg` can't run is moved aside to `/usr/data/bin/opt.broken`
  and installed again (delete the old copy once everything works);
- damaged packages, from an interrupted download for example, are reinstalled;
- a tool in `/opt/bin` that doesn't run gets its package reinstalled, or is
  moved to `/opt/bin/<tool>.broken` when no package owns it.

Entware's server sometimes answers busy, so it tries up to five times. See
[Entware](../../reference/architecture/firmware-and-updates.md#entware) for how
the updater handles it afterwards.
