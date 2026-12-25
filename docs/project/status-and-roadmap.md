---
description: "What works, what is still being tested and what is planned for OpenCreator on the Creator 5 and 5 Pro."
---

# Status and roadmap

OpenCreator CFW is in public beta: see [what's new in Beta 2](../beta-2.md). The
table shows each area and how well it has been tested on a printer. The
[feature list](../cfw/cfwfeatures.md) goes into each feature.

| Area | What's there | Status |
| --- | --- | --- |
| MCU firmware | Kalico runs on all four boards: mainboard, eBoard, heaterboard and levelboard. | Finished, and open for new features. |
| Klipper host on the printer | Kalico with the Creator 5 modules, MCU protocol support and printer configs, on the printer's own computer. | Finished. |
| Toolchanging and AFC | T0 to T3 pickup and docking with dock and grab checks, filament mapping, runout handling and safety interlocks. | Finished. |
| Print start and stop | Four-tool preparation, optional flow calibration and purging, bed mesh, nozzle Z checks and the normal end of print. | Finished. |
| Flow calibration | The eBoard's pressure advance test at print start. | Finished. |
| VFA and quieter motors | Each X/Y motor's own ripple, calibrated with the accelerometer and corrected at every speed. | Testing: new in Beta 1, on one printer so far. |
| Touchscreen and web UI | Fluidd and Mainsail with full control. On the touchscreen, HappyScreen (recommended), GrumpyScreen or HelixScreen. Switch between them with `oc-switchscreen`. | HappyScreen is new and hasn't run on many printers yet. GrumpyScreen can't extrude yet; its macros are in development. HelixScreen isn't the recommended option and full support for it may not be possible: it uses a lot of the printer's CPU and memory, so Klipper can stop a print with "Timer too close". |
| FlashForge's software removed | The stock touchscreen app, camera and print upload no longer run at all. | Finished. |
| Installer | Touchscreen installer from a USB drive, with an optional backup first and a restore: Entware, LoopScript, Kalico, Moonraker, Mainsail and Fluidd (the one you choose is served on port 80), GrumpyScreen or HelixScreen, the root login and MCU firmware. Recovery and config updates once installed. | Finished: tested from a fully stock printer. |
| OpenCreator Updater | One "Update" merges the new config template into your live config without overwriting your own values (a conflict goes to a `.conflict` file instead), and brings Kalico and the board firmware up to date. | Finished, on the printer and on an SBC. |
| Version tracking | Every update to `main` of opencreator-fs is a numbered release, `0.1.x`, with its changes listed on GitHub. | New in Beta 1. |
| Early boot and recovery stick | OpenCreator starts from a boot hook FlashForge updates don't overwrite, shows boot progress on the screen, and runs a `runRecovery.sh` from a USB stick. | Finished. See [Early boot](../reference/early-boot.md). |
| Zero purge printing | Switches to turn off flow calibration and purging; only a short purge line primes the nozzle. Under runout in Fluidd, Misc in Mainsail. | Finished. |
| Print farms and automation | Anything that talks to Moonraker can send and start prints. | Finished. |
| SBC (Raspberry Pi) host | Klipper on an SBC, with the printer's boards tunnelled over USB. Needs good USB cables. | Testing. |
| ACE Pro and ACE 2 Pro | Each slot feeds its own head, with auto feed, auto load and feed assist during prints. | Finished. |
| ACE multiplexing | Several ACE slots feeding one head, swapped over the purge bucket. | Testing. |
| Power loss recovery | Resumes an interrupted print without homing Z into the part, and keeps the bed hot until you resume or discard it. | Finished. |

## Milestones

- [x] All four MCU boards on Kalico
- [x] Toolchanging and AFC standalone
- [x] Print start and stop sequences
- [x] FlashForge's software fully removed
- [x] Installer verified end to end on a printer
- [x] OpenCreator Updater, on the printer and on an SBC
- [x] Zero purge printing
- [x] Flow calibration
- [x] Power loss recovery
- [x] ACE Pro with auto feed and auto load
- [x] Version tracking (Beta 1)
- [x] Print failure detection on the printer (Creator 5 AI plugin)
- [x] VFA rewritten: per-motor correction at every speed (Beta 1)
- [ ] GrumpyScreen macros and extruding
- [ ] SBC support out of testing
- [ ] ACE multiplexing out of testing

## Planned

- [ ] Further detection of print failures
- [ ] Less wasted filament when a runout occurs

Print failure detection runs on the printer itself with the Creator 5 AI plugin, on both SoC and SBC installs; see the [plugin catalog](../reference/plugins/catalog.md).
Planned features aren't promised and may change or be dropped.

## Which version you have

The status above is for the current `main` branches. To see what your printer
runs:

| What | Where |
| --- | --- |
| opencreator-fs (configs, startup scripts, updater) | Fluidd's or Mainsail's update manager, or `git -C /usr/data/opencreator/opencreator-fs log -1 --oneline` over SSH. Match the commit to the [releases](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases). |
| Kalico | the update manager, or `git -C /usr/data/opencreator/klipper/klipper log -1 --oneline` |
| The installer that set the printer up, and your choices | `/usr/data/opencreator/install.json`: installer version, printer model, kernel package, mode, web UI and touchscreen |

When you report a problem, say which of these you're on. `support-zip.sh`
collects all three for you; see [Early boot](../reference/early-boot.md#troubleshooting).

Printers follow `main` through the update manager, so every commit reaches
them, whether it got a release number or not.
