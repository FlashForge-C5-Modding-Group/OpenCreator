---
full_title: "What's new in Beta 3: Creator 5 custom firmware"
description: What's new in OpenCreator CFW Beta 3, everything since Beta 2. A touchscreen that runs plugins and games, the printer's graphics chip, printing from USB, a new installer in French, and an SBC that works as one with the printer.
---

# What's new in Beta 3

**Your Creator 5, unlocked.** Beta 3 is the New Year's release, and the biggest one so far. It covers everything
since Beta 2 came out on December 24: opencreator-fs `0.2.1` to `0.3.0`, Kalico and the board firmware, 26 releases of
HappyScreen (`0.4.1` to `0.10.0`), the plugins, the tunnel for SBCs, and the installer up to **Public Beta 0.3.0**.

The highlights:

- **[The touchscreen runs plugins](#happyplugins)**: pages, tiles, whole apps, and DOOM.
- **[The printer's graphics chip works](#the-graphics-chip)**, for the first time. Scrolling is more than twice as smooth.
- **[Your printer in your pocket](#on-your-phone-and-other-printers)**: HappyScreen is an Android app, and runs on other
  Klipper printers too.
- **[Print from a USB drive](#printing)**.
- **[The fans tell you their speed](#fans)**, and the printer warns you when one stops.
- **[Softer and more careful motion](#motion-and-the-boards)**, with new board firmware.
- **[A new installer](#installer-030)**, with a new look and in French.
- **[An SBC and the printer work as one](#sbc-and-printer-as-one)**: they link, update and share settings by themselves.

## After updating

- **Restart the printer once**, when nothing is printing. The graphics chip and the memory fix start with it.
- **Update HappyScreen too.** It's its own entry in the update manager, and most of this page needs 0.10.0.
- **Your settings and calibrations are kept.** If the X or Y motor was never calibrated for VFA on this firmware, a dialog
  asks for it at every start until you do. It takes about 5 minutes and helps against fine vertical lines on walls.
- **Coming from 0.2.0, 0.2.1 or 0.2.2, there is new board firmware.** Switch the printer off and on when it asks, and leave
  it on for the few minutes the flash takes. From 0.2.3 nothing is flashed: it's the same one.
- **Turn your HappyPlugins on again** if you used them in HappyScreen 0.8.0. They ask first now.
- **OpenCreator mDNS, Config Sync, Macro Importer and Display Manager are built in** and gone from the catalog. If you
  have these plugins they keep working, and `oc-plugin list` says you can remove them.
- **With an SBC:** run `oc-tunneled` on the printer once more, and update **opencreator-updater** on the SBC. From then on
  one update does both. See [Link the SBC and the printer](cfw/rpi-klipper/link.md).

## The graphics chip

The Creator 5 has a 2D graphics chip that FlashForge's firmware never turns on. OpenCreator has its own driver for it now.

- **The file list scrolls at about 54 pictures a second instead of 22**, measured on a Creator 5 Pro.
- **It works on every FlashForge kernel.** Nothing of the kernel is replaced, and a printer that can't load the driver
  leaves it out by itself.
- **It's open source**, with a demo you can run and a video: see [Graphics](reference/architecture/graphics.md).

## HappyScreen

### HappyPlugins

- **Your own pages, tiles, games and apps on the screen**, written in Lua or Python, or as native apps. One plugin runs
  on everything HappyScreen runs on.
- **A plugin can't take the screen down.** Each is a program of its own, and one that crashes or hangs is stopped.
- **They ask first.** You see what a plugin uses before you turn it on. Python and native apps can't be checked, and it
  says so.
- **Get them on the screen:** **Settings**, **HappyPlugins**, **Get plugins**. Official and unofficial ones are apart.
- **[DOOM](happyscreen/plugins.md#doom)** is one of them, with touch controls, sound on the buzzer and saved games.
- **Without plugins nothing of this runs** or takes memory.

See [HappyPlugins](happyscreen/plugins.md).

### Filament

- **See what feeds what.** The Filament page draws your heads, the ACE slots and the lines between them, and tells direct
  feed from multiplexing.
- **Up to eight ACEs.** All slots of a head are on one page, and each ACE dries by itself.

### Preheat

- **Choose the toolheads, the bed and the chamber**, together or alone.
- **Your own materials:** add, rename, move and remove them. **PC/HT** is new, with 275° for the nozzle, 110° for the bed
  and 65° for the chamber.
- **Infinite preheat** keeps the heaters on until you turn them off. Don't leave the printer alone with it.

### Calibrate and look back

- **A Calibration page** has bed mesh, bed screws, tool offsets, docks, input shaper, motor ripple, nozzle temperature and
  cold pull in one place, each with a line on what it's for. Choose which ones are there, and in what order.
- **Print history** lists every print with its result, time and filament. Tap one to print it again.
- **A maintenance reminder** every 100 print hours lists what to clean and lubricate.

### Your own look

- **Every tile in the colour you like**: hold it and choose one of nine, or mix your own. There's a second accent colour too.
- **Gradients can be turned off** for a flat look.
- **Fireworks** on December 31 and January 1. Tap the screen to set one off.

### On your phone and other printers

- **[HappyScreen is an Android app](happyscreen/index.md).** It finds the printers on your network by itself, draws with the
  phone's graphics chip, keeps the screen on, and says when there's a new version. It doesn't take anything from the printer.
- **It works on other Klipper printers**, with a first setup that asks for what it can't find out: a Raspberry Pi with its
  own screen, or [Anycubic Kobra printers with Rinkhals](happyscreen/rinkhals.md).
- **As many printers as you like** on one screen.

### Everything else

- **A bell for notifications**, with Klipper's and Kalico's warnings.
- **The Fans tile lists every fan** with its own percentage.
- **The console shows the time** of each line.
- **Spool brands come from Spoolman** when AFC or Happy Hare doesn't have them.
- **13 languages.** Ukrainian and Indonesian are new, Canada has its own English, and the French is better, thanks to people
  who use it. Languages now come with HappyScreen itself.
- **Less memory**, and newer libraries underneath with about two years of fixes.

## Fans

- **Real RPM** for the part cooling fan and both board fans, and on a Pro for the chamber's fans too, in HappyScreen, Fluidd
  and Mainsail. Their speed signals had been wired up all along. The four heatbreak fans have none at the board.
- **A warning when one of these fans stops.** On a Pro the chamber heater turns off with its fan, and a print pauses when the
  mainboard gets too hot without its own.
- **The Pro's chamber loop fan no longer gets stuck.** Below about 30% it could stop, and stay stopped even at 60%.

## Motion and the boards

- **Softer stops after fast moves**: no more knock when the head stops or turns around at high speed.
- **More careful probing.** A nozzle that touches slowly is no longer taken for the new zero.
- **The Z hop stops at the bottom** instead of pushing the bed into it.
- **Board firmware updates are safer.** The heaters are turned off first, and a flash that hangs is stopped.
- **M220** (the print speed) applies to gentle tool changes.
- **MPC:** the heater power is right for the PTC nozzle heaters, and differential calibration works.

## Printing

- **[Print from a USB drive.](reference/printer-features/usb-drive.md)** Plug it in, and its files show up in the file list.
  The file is copied first, so you can pull the drive out once the print has started.
- **[Power loss recovery](reference/printer-features/power-loss-recovery.md)** has a page of its own now: what is saved, and
  how a print goes on.
- **[Chamber filter](cfw/toggle-features/index.md)** (Pro, off by default) runs the loop fan while the chamber heats up and
  during prints with high-temperature filament, and filters for 10 minutes afterwards. It's new, so tell us how it goes.
- **Notower** no longer retracts at a tool's first use, and doesn't purge for the tool that is already active.
- **MaskMesh** stays lined up with the probe's grid.

## ACE and filament

- **An ACE 2 Pro is found** when it shows up as `ttyUSB`, and a missing ACE no longer freezes Klipper.
- **A slot is empty when you pull the filament out**, also from a head that is on the carriage.
- **The head goes back to its dock** after an ACE lane is loaded or unloaded outside a print.
- **PET-GF** is a material, and loads at 270 °C.
- **An ACE 2 Pro with the open [ace2k](https://github.com/ni4223/opencreator-plugin-ace2k) firmware** has a plugin.
- **The VDS dryer's settings** are all in Fluidd.

## SBC and printer as one

For [OpenCreator for SBC](cfw/rpi-klipper/index.md), where Klipper runs on a Raspberry Pi or similar board. All of this is
new and has had little use on real SBCs, so please report what goes wrong.

- **They link by themselves** over the USB cable. There's nothing to type.
- **One update** in Fluidd or Mainsail does both.
- **The touchscreen and the camera set themselves up.** No more addresses in config files.
- **The settings stay the same on both**: calibrations, tool offsets, switches and your own changes.
- **Move Klipper** to the SBC or back with the `switchhost` macro, without the installer.
- **Plugins** can be managed on both from either one, and [use both](cfw/rpi-klipper/link.md#api-for-plugins).

## Plugins, macros and the web interface

- **Install plugins without SSH**, with **Plugin Marketplace** or the `OC_PLUGIN_INSTALL` macro. Not during a print, and
  only from the catalog.
- **`switchscreen`** changes between HappyScreen, GrumpyScreen and HelixScreen from Fluidd or Mainsail.
- **Macros are sorted** in Fluidd and Mainsail, also on an SBC. A layout of your own is left alone.
- **[Open the printer by name](reference/printer-features/local-name.md)**, `http://opencreator.local/`, once you turn it on.
- **[Screen Mirror](https://github.com/FlashForge-C5-Modding-Group/screen-mirror)**, a new plugin, shows the printer's
  touchscreen in your browser from anywhere, and lets you touch it. It needs a small relay of your own, free on Cloudflare.
- **[Creator 5 AI](https://github.com/FlashForge-C5-Modding-Group/c5-ai) 2.3.0** gives far fewer false alarms, sends you a
  message with the photo, takes a closer look at doubtful ones, and lets the graphics chip prepare its pictures.
- **Sonic Mania** runs with HappyScreen as well.

## Under the hood

- **64 MB of memory that seemed used is free again** on 512 MB printers. The kernel held it back after updates.
- **Klipper is no longer the first to go** when memory runs out.
- **The boot screen is live** and shows what the printer does, including board firmware updates.
- **Python packages are never built on the printer**, where they take very long and can fail.
- **Logs have a limit**, and the plugin catalog stays out of `printer.log`.
- **A damaged `c_helper.so`** is built again instead of stopping Klipper.

## Installer 0.3.0

- **A new look**, drawn by the graphics chip where it can: large cards to choose from, one page at a time, and a ring that
  shows how far the install is.
- **In French.** Choose it on the first page, and it's remembered on the USB drive. The log stays in English, for the ones
  who help you.
- **The last page says what's left to do**, step by step.
- **You can walk away.** Once it's installing, it asks nothing until it's done.
- `OpenCreator-Beta-0.3.0.zip` is on the
  [release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest). Printers with an SBC get the board
  firmware as `MCU-Update-Creator5-Tunneled.zip` or `MCU-Update-Creator5Pro-Tunneled.zip`, the same as in 0.2.3.
- **SBC printers can also get it without a USB drive**, with `oc-tunneled`.

## Contributors

Thank you to everyone whose work is in Beta 3:

- [Cartrigger](https://github.com/cartrigger)
- [Talasarian](https://github.com/Talasarian): the chamber filter
- [wondercrash](https://github.com/wondercrash): MPC heater power and differential calibration, board firmware
- [noobydp](https://github.com/noobydp): MaskMesh's grid
- [russellshigeoka](https://github.com/russellshigeoka): notower's first use and repeated tools
- [ni4223](https://github.com/ni4223): docking after an ACE load, module names in plugins, the ace2k plugin
- [KidCe](https://github.com/KidCe): the PC/HT preheat idea, and how to connect an ACE 2 Pro
- [pappicio](https://github.com/pappicio): the plugins whose ideas are built in now, and plugin catalog entries

And to everyone who tested, reported and translated.

## Reporting problems

It's a beta: report anything odd on the [Discord](https://discord.gg/RsdkqDtfww), with the version you're on and a support
zip. HappyScreen makes one under **Settings**, **Tools**, **Support ZIP**; see [Getting help](cfw/support.md#getting-help) for
the other ways. For the installer, [System information](getting-started/installer/tools.md#system-information) saves the
printer's details to the USB drive.

Coming from Beta 1? See [what was new in Beta 2](beta-2.md) as well.
