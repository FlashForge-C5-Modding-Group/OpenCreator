# Status and roadmap

OpenCreator CFW is in public beta: see [what's new in Beta 1](beta-1.md). The
table shows each area and how well it has been tested on a printer. The
[feature list](cfwfeatures.md) goes into each feature.

| Area | What's there | Status |
| --- | --- | --- |
| MCU firmware | Kalico runs on all four boards: mainboard, eBoard, heaterboard and levelboard. | Finished, and open for new features. |
| Klipper host on the printer | Kalico with the Creator 5 modules, MCU protocol support and printer configs, on the printer's own computer. | Finished. |
| Toolchanging and AFC | T0 to T3 pickup and docking with dock and grab checks, filament mapping, runout handling and safety interlocks. | Finished. |
| Print start and stop | Four-tool preparation, optional flow calibration and purging, bed mesh, nozzle Z checks and the normal end of print. | Finished. |
| Flow calibration | The eBoard's pressure advance test at print start. | Finished. |
| VFA and quieter motors | Each X/Y motor's own ripple, calibrated with the accelerometer and corrected at every speed. | Testing: new in Beta 1, on one printer so far. |
| Touchscreen and web UI | Fluidd and Mainsail with full control, and GrumpyScreen on the touchscreen with all four extruders. | GrumpyScreen can't extrude yet; its macros are in development. |
| FlashForge's software removed | The stock touchscreen app, camera and print upload no longer run at all. | Finished. |
| Installer | Touchscreen installer from a USB drive, with an optional backup first and a restore: Entware, LoopScript, Kalico, Moonraker, Mainsail and Fluidd, GrumpyScreen, the root login and MCU firmware. Recovery and config updates once installed. | Finished: tested from a fully stock printer. |
| OpenCreator Updater | One "Update" merges the new config template into your live config without overwriting your own values (a conflict goes to a `.conflict` file instead), and brings Kalico and the board firmware up to date. | Finished, on the printer and on an SBC. |
| Version tracking | Every update to `main` is a numbered release, `0.1.x`, with its changes listed on GitHub. | New in Beta 1. |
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
- [x] VFA rewritten: per-motor correction at every speed (Beta 1)
- [ ] GrumpyScreen macros and extruding
- [ ] SBC support out of testing
- [ ] ACE multiplexing out of testing

## Planned

- [ ] Further detection of print failures
- [ ] Less wasted filament when a runout occurs

AI failure detection already works through any Moonraker service on an SBC.
Planned features aren't promised and may change or be dropped.
