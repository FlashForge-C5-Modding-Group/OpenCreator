---
full_title: "What's new in Beta 2: Creator 5 custom firmware"
description: What's new in OpenCreator CFW Beta 2, everything since Beta 1, what to do after updating, and who contributed.
---

# What's new in Beta 2

Beta 2 is the Christmas release. It covers everything since Beta 1: opencreator-fs releases `0.1.1` to
`0.1.18` and `0.2.0` to `0.2.3`, Kalico and the board firmware, and the
installer from `0.1.0` to **Public Beta 0.2.3**. Each opencreator-fs release
still lists its own changes on
[GitHub](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases).

## After updating

- **Your settings and calibrations are kept.** Only VFA may need calibrating: if the
  X or Y motor has no VFA calibration for this firmware, every start shows a
  **CALIBRATE VFA NOW** dialog until you run it (about 5 minutes, loud). See
  [Ripple correction](reference/motor-noise/ripple-correction.md).
- **Turn the printer off and on once** after updating GrumpyScreen, or the old
  version keeps running. After that it restarts by itself when it's updated.
- **Cancelling a print now docks the tool** (**dock_on_cancel**, on by
  default). Turn it off to leave the tool on the head; see
  [Switches](cfw/toggle-features/index.md).
- **Flow calibration is disabled for now.** Print start ignores it, first setup
  no longer asks about it, and its On/Off macros are gone; the Kalico switch
  remains for later.
- **Unloading a head is by hand.** AFC's Unload on a head lane shows what to do
  instead of moving: cut the filament where it enters the head, then pull it
  back out of the tube. Lanes on an ACE still unload on their own; see
  [ACE Pro and ACE 2 Pro](cfw/ace/index.md#what-happens-with-filament).

## FlashForge firmware and the boards

- **FlashForge 2.0.2 is supported** (kernel package 2.0.8, the same as 2.0.0);
  see [Supported FlashForge firmware](getting-started/installation-and-safety/index.md#supported-flashforge-firmware).
- **No more 198 Hz tone from the X/Y motors.** The mainboard's control loop now
  runs above its step events (board firmware `a55a2a146` and later, since 0.1.9).
- **Going back to stock 2.0.2 works.** The Beta 2 board firmware (`0e7985bd2` and later),
  in the normal update, the installer and the tunneled MCU updates, answers
  stock 2.0.2's `boot_restart`, so a FlashForge 2.0.2
  update can flash the boards again instead of failing until a power cycle.
- **Steadier nozzle probing.** The toolhead board waits longer before it zeroes its
  sensor again (500 samples instead of 200, like stock 2.0.2), so a slowly building
  contact is less likely to be missed (board firmware `f0665968f`, since 0.2.1).
- **Softer stops after fast moves.** Above about 380 mm/s the X/Y motors can't get their
  full current, and slowing down from there used to overshoot it. That gave a knock at the
  end of the move (board firmware `3bc29d9b9`, since 0.2.2).
- On stock kernels, board firmware updates wait for the next power-on instead
  of flashing live, and the eMMC runs at 100 MHz.

## Fan speeds

Since 0.2.3, "The gift that keeps on giving". It needs the board firmware `dee45d6a3` that comes with it.

- **Real RPM** for the part cooling fan and both board fans, and on a Pro for the chamber fan, the loop and
  cooling fans and the chamber heater's fan. It shows in Fluidd and in HappyScreen 0.6.3 or later. The four
  heatbreak fans have no speed signal at the board.
- **A warning when one of these fans stops.** Each fan is only watched once its speed signal has worked on
  your printer.
    - **Chamber heater fan:** the chamber heater turns off too. A print that is still waiting for the chamber
      to warm up stops; a print that is already running goes on without chamber heat.
    - **Mainboard fan:** a print pauses if the mainboard reaches 80 °C.
- **The Pro's chamber loop fan no longer gets stuck.** Below about 30% power it could stop, and then stay
  stopped even at 60%.

Type `C5_FAN_WATCH` in the console to see every fan's speed and state. After replacing a fan with one that has
no speed wire, run `C5_FAN_WATCH FORGET=1`. `C5_FAN_WATCH ENABLE=0` turns the warnings and the chamber heater
cutoff off until Klipper restarts.

## Print start and meshing

- **MaskMesh**: an adaptive mesh shaped to the print, including the prime tower,
  with the rounding-boundary `KeyError` fixed.
- **Chamber wait before homing.** With **chamber_wait** on, a Pro heats the
  chamber and waits for it before homing, so Z is homed at chamber temperature,
  like the mesh; see [Print start](reference/print-workflow/print-start.md).
- Z is homed at the bed centre before the print tool is picked up, and re-zeroed
  before the mesh rather than after it.
- **Bed soak** runs on its own switch, with or without print bed leveling.
- **Purge line for every tool** (`PURGE_LINE_ALL_TOOLS`) draws each used tool's
  purge line once, even with the normal purge line off.
- Cancelling during print start stops it.

## Notower and OpenCreator Send

- **Notower** purges at each tool's print temperature and slicer volumetric
  speed (`FLOW<n>`), retracts that tool's slicer tool-change length
  (`RETRACT<n>`), can wipe on the pad after each purge (off by default),
  runs the part fan at `purge_fan`, and leaves the bucket the same way as every
  other purge; see [Notower](reference/print-workflow/notower.md).
- **[OpenCreator Send](https://github.com/FlashForge-C5-Modding-Group/opencreator-send)**
  (the OrcaSlicer plugin, v0.5.0) has a new setup window: a card per sliced
  filament with its lane, auto match by material and colour, and options behind
  a **Print options** sheet. Notower's grams are set there, and the window
  warns that it needs a poop bucket while it's on. It sends the purge wipe and
  runout delay switches, per-tool `RETRACT<n>` and `FLOW<n>`, the per-print bed
  leveling choice (kept across Refresh), and recovers a missing first-layer
  height from Orca's trailing metadata.

## HappyScreen

[HappyScreen](https://github.com/FlashForge-C5-Modding-Group/HappyScreen) is a new
touchscreen, and the installer's recommended one. GrumpyScreen and HelixScreen
are still there, and your current screen stays until you change it.

- **Get it** with `oc-switchscreen happy` over SSH, or in the installer; see
  [Touchscreen](cfw/touchscreen.md#happyscreen).
- **Arrange the home screen**: hold a widget to move, remove or add widgets and
  pages.
- **Filament page** with every head and ACE lane, its spool, material and colour.
- **Printing progress** in the sidebar, the finish time, and a summary at the end.
- **Switches** in Settings turns the printer's options on and off: purge, bed
  leveling, gentle tool changes, dock on cancel and the rest.
- **Print again** on the home screen, with a picture of the last print.
- **Bed map**: tap where the head should go, with the docks marked off.
- **Turns the light off after a print**, if you want it to; a touch or a new
  print turns it back on.
- **Sort and search files**, and see how each one's last print went.
- **Exclude objects** by tapping them on a picture of the bed.
- **Dark and light mode**, your own accent colour, and animated backgrounds that
  follow the season and pause while printing.
- **11 languages**, with Japanese, Polish and Russian new.
- Everything below for GrumpyScreen is in HappyScreen too.

## GrumpyScreen

- **Setting filament is step by step**: tap a spool, then **Set filament**, and
  pick the material, the colour by name and how much is left (Full to 1/4,
  3 kg, or **Custom** in grams). There are 40 materials to choose from, each
  with a loading temperature in AFC.
- **It asks when you put filament in** while the printer is idle, and offers
  what was there before, with the amount that was left.
- **Tools are matched to your filament before a print**: each tool gets the
  closest colour of the right material, and **Match colours** does it again. It
  warns when the material differs or a spool holds less than the print needs.
- **Print tool** on a spool's screen changes which tool prints from it. Set it
  before starting a print from the slicer or the web interface; it can't be
  changed during a print. **Reset all tools** puts them back, and so does the
  end of a print.
- ACE slots and heads have clear names (**ACE 1**, **Head T1**). Unload on a
  spool's screen unloads that spool, and picking an extruder brings that head
  even when tools are mapped differently.
- The Extruder tab's **Unload** button works again.
- Tap a file to open it; it no longer has to be held down.
- The new screens are translated into all seven languages.

## Runout, AFC and ACE

- **runout_delay** (off by default) keeps printing on the filament between the
  tool's runout sensor and the nozzle, then docks the tool and waits for a
  refill; see [Switches](cfw/toggle-features/index.md). Runout and infinite
  spool recovery keep the hotter pre-pause print temperature, refuse targets
  below 150 °C, and wait for at least the target. The runout switch ignores
  wheel events once a pause is requested.
- AFC's core is upstream 1.3.0, and its config writes no longer stall Klipper.
- **ACE**: an ACE 2 Pro no longer keeps a stale spool tag after a swap, its lane
  LEDs show which slots hold filament, and a spool removed while the ACE is busy
  is no longer missed.

## Toolchanging, heaters and motion

- **Gentle toolchange** (off by default) makes tool changes softer: about 4
  seconds instead of 3, with a third of the acceleration and slower moves into
  and out of the docks. Turn it on with `C5_MISC_GENTLE_TOOLCHANGE_ON` in Fluidd
  or Mainsail, even during a print; see [Switches](cfw/toggle-features/index.md).
- Toolchanges keep the short 0.1 s start lead after each stop-and-check.
- **MPC**: the heater blocks are opt-in again in `printer.mpc.cfg`, an
  uncalibrated MPC heater refuses to heat, and `M109 T<n>` with a slicer
  comment works.
- Offset calibration heats the tool to 120 °C and the bed to 50 °C, at most two
  hotends at once, and turns the heads off afterwards.
- The extruders run in spreadCycle.
- The bed heater's `verify_heater` thresholds are fixed.
- **VFA** calibrates at the worst speeds from a quick sweep, and refits from
  every measurement.

## Pause, resume and recovery

- Resume and power-loss recovery heat the hotends two at a time instead of all
  four at once.
- Power loss recovery no longer saves snapshots during a toolchange, follows
  the bed while paused, and routes back to the print past the docks.

## Performance and 256 MB printers

- **Klipper spends about half the CPU time on each line of a print**, measured
  on the printer: bed mesh, reading commands and skipping comments are all
  faster. The moves it makes are the same. It helps most on small, detailed
  parts.
- Klipper's logs stay on the eMMC, its MCU and serial statistics log every
  5 seconds instead of every second, the bed mesh is no longer dumped at
  startup, and saving variables, nozzle hours, AFC config rewrites and ACE flags
  no longer stalls Klipper.
- With ustreamer (experimental), the camera drops to 1 fps while nobody is
  watching. mjpg_streamer, the default, always streams at full rate.
- **256 MB printers**: HappyScreen or GrumpyScreen is recommended; HelixScreen needs `--force`
  or the installer's warning when Klipper runs on the printer, is unrestricted
  on tunneled printers, and plugins that need 512 MB are refused. See
  [256 MB printers](getting-started/installation-and-safety/256mb-printers.md).

## Updates, network and plugins

- **Update mode** in `updates.conf`: off, manual or auto (the default);
  `OC_UPDATE` installs on request. The updater backs off network failures,
  stops a git fetch that doesn't answer, skips the automatic check while a print
  is paused, and refuses a config merge that would break a macro.
  `FORCE=all` resets every config.
- Moonraker checks for updates once a day, and only trusts private networks
  and the printer's own subnet.
- The plugin catalog moved to the
  [plugin-catalog](https://github.com/FlashForge-C5-Modding-Group/plugin-catalog)
  repo, with a folder and manifest per plugin under `official/` and
  `unofficial/`; the bundled copy stays as the offline fallback. The catalog
  now includes Creator 5 AI, eMMC expand, OpenCreator Config Sync, OpenCreator
  Filaman Connector, OpenCreator mDNS, OpenCreator Power Manager, OpenCreator
  WireGuard and OpenCreator WLED. Plugin updates follow rewritten histories.
- **[Creator 5 AI](https://github.com/FlashForge-C5-Modding-Group/c5-ai) 2.1.0**, the
  plugin that watches your prints, gives far fewer false alarms: trained on photos
  from printers that share them, it went from 37% to 4% on printers it had not seen.
  It can send you a message with the photo through Apprise (Discord, Telegram, ntfy
  and many more).
- **Tunneled (SBC) printers** get every config change: the tunnel configs are
  now generated from opencreator-fs and kept in step automatically, and
  `oc-tunneled` updates the socat bridge from opencreator-tunnel. Since 0.2.2 it also
  updates the [board firmware](cfw/rpi-klipper/printer-setup.md#board-firmware), without a USB drive.

## Installer 0.2.3

- **Tools** on the start pages: System information (also saved to the USB
  drive), Serial number and Printer model, with warnings before changing the
  serial number or printer model, and Clean up storage. **Save logs to USB**
  packs the logs and configs into one file for support, even when the printer
  doesn't start; see [Tools](getting-started/installer/tools.md).
- **Full rollback** installs FlashForge's stock software for the model (its
  program, Klipper and configs, and boot logo) and stages its control package
  so the next boot flashes the matching board firmware, so a rolled back printer
  no longer sticks on the FlashForge logo. It saves the files it replaces to the
  USB drive first, and puts them back if a step fails.
- **256 MB printers and bigger eMMCs**: HelixScreen is warned against on 256 MB
  printers that run Klipper themselves, a bigger eMMC can be grown into
  `/usr/data`, and the info line shows the RAM and eMMC size.
- Backups are streamed to the USB drive and compressed as they're written
  (timelapse frames are stored uncompressed).
- Entware installs fall back to GitHub and a package snapshot when its server
  is down, and always reinstall into a clean tree.
- Fluidd and Mainsail are offered as equals, the web interface and touchscreen
  pages have a Back button, and the tunneled warning unlocks after 15 seconds.
- `OpenCreator-Beta-0.2.3.zip` on the
  [release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest);
  tunneled printers get the board firmware as `MCU-Update-Creator5-Tunneled.zip`
  or `MCU-Update-Creator5Pro-Tunneled.zip`.

## Contributors

Thank you to everyone whose work is in Beta 2:

- [Cartrigger](https://github.com/cartrigger)
- [bytesoverflow](https://github.com/bytesoverflow): chamber wait and Z
  re-zero at print start, MPC `M109 T<n>` fix
- [zanchovi](https://github.com/zanchovi): updater update modes, network
  backoff and base detection, Moonraker trusted networks
- [pappicio](https://github.com/pappicio): OpenCreator mDNS, Config Sync, WLED
  and Power Manager plugins, and plugin catalog entries
- [russellshigeoka](https://github.com/russellshigeoka): notower per-tool
  retraction, wipe, purge fan and per-tool purge flow
- [ni4223](https://github.com/ni4223): OpenCreator Send's new setup window,
  notower bucket exit, ACE spool removal fix
- [wondercrash](https://github.com/wondercrash): `boot_restart` for stock 2.0.2
- [FizzyPandora](https://github.com/FizzyPandora): notower purge temperature
- [JosemyAB](https://github.com/JosemyAB): bed soak independent of bed leveling,
  runout delay
- [tazhis](https://github.com/tazhis): per-print bed leveling and first-layer
  height in OpenCreator Send

## Reporting problems

It's a beta: report anything odd on the [Discord](https://discord.gg/RsdkqDtfww),
with the version number of the release you're on.

To find the version, look at the opencreator-fs entry in Fluidd's or
Mainsail's update manager, or see
[Which version you have](project/status-and-roadmap.md#which-version-you-have).
For logs, run `sh /usr/data/opencreator/startup/commands/support-zip.sh` over
SSH: it writes `support.zip` with the recent logs, your configs (with tokens
and passwords removed) and the versions to the config folder, where you can
download it from the web UI. See
[Early boot](reference/early-boot.md#troubleshooting) for what it contains.
For the installer, [System information](getting-started/installer/tools.md#system-information)
saves the printer's details to the USB drive.
