# OpenCreator CFW

OpenCreator full custom firmware, or CFW, is the deeper Creator 5 integration
effort. It aims to make the printer's host software, MCU behavior, toolchanging,
and configuration maintainable as one community-developed stack. The goal is more features
and more stable software overall compared to stock.
CFW is in public beta ([what's new in Beta 1](../beta-1.md)); get the [latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest). The mostly stock alternative is
[OpenCreator Legacy](../legacy/index.md).

The work is split between
[kalico](https://github.com/FlashForge-C5-Modding-Group/kalico) for
Klipper and MCU integration (it replaces klipper-c5, which is archived), and
[opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs)
for printer files, configuration, and installation helpers.

## What the newer path aims to support

| Full custom firmware area | Goal | Status |
| --- | --- | --- |
| Base software | Maintain Creator 5 stock behavior in a community-developed Klipper host and MCU stack. | <span class="oc-status ok">Finished</span> |
| Installation and updates | Provide a tested CFW installation. | <span class="oc-status ok">Finished</span> |
| Tool selection | Configure T0 to T3 pickup, docking, and safety in host-side modules and macros. | <span class="oc-status ok">Finished</span> |
| Filament control | Integrate AFC standalone for toolchanger filament mapping, loading, and runout handling. | <span class="oc-status ok">Finished</span> |
| ACE Pro | Use an ACE Pro as another filament system, each slot feeding its own head, with auto feed and auto load. | <span class="oc-status ok">Finished</span> |
| ACE Pro multiplexing | Feed several ACE slots into one head and swap between them. | <span class="oc-status test">Testing</span> |
| Web and touchscreen | Allow for switching filaments on the web. | <span class="oc-status partial">Partial</span> |
| Raspberry Pi host | Use USB gadget mode to tunnel Klipper communication from a Raspberry Pi running the Klipper host to the printer. | <span class="oc-status test">Testing</span> |
| Extend stock features | Better VFA testing, stallguard and other similar improvements to software | <span class="oc-status partial">Partial</span> |

To see more features that are directly implemented in detail look at [CFW Features](cfwfeatures.md).

These are goals, and not all of them are finished. The ACE Pro works with auto
feed and auto load, [multiplexing](ace.md#multiplexing) is in testing, and the Raspberry Pi tunnel is in testing (see
[OpenCreator for SBC](rpi-klipper.md)).

Gadget mode Klipper / RPI Klipper is very close to what AnyCubic's modding scene calls [Tunneled Vanilla Klipper](https://github.com/Kobra-S1/vanilla-klipper-swu/blob/main/tunneled-klipper.md)
and a lot of initial inspiration was taken to go this route over direct MCU soldering,
as it may not be possible on this board, as there has been no direct way (yet) to
solder and allow USB passthrough for the MCUs.

## What's on the printer

OpenCreator CFW replaces FlashForge's printer software with a standard
Klipper-style stack. The [Architecture](../reference/architecture/index.md) section covers
each part in depth.

| Part | What it is | More |
| --- | --- | --- |
| Kalico | The Klipper host, plus OpenCreator's Creator 5 modules (toolchanger, motor control, dryer, power loss recovery) | [Interfaces](../reference/architecture/interfaces.md#kalicos-creator-5-modules) |
| MCU firmware | Kalico firmware on all four boards: mainboard, eBoard, heaterBoard and levelBoard | [Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#mcu-firmware) |
| Moonraker, Fluidd, Mainsail | The API and web UIs, mainstream versions with an OpenCreator theme | [Interfaces](../reference/architecture/interfaces.md#klipper-moonraker-and-the-web-ui) |
| Touchscreen | GrumpyScreen or HelixScreen, one at a time (see [below](#touchscreen)) | [Interfaces](../reference/architecture/interfaces.md#touchscreen) |
| Startup scripts | Bring up the clock, SFTP, USB, the MCUs, Klipper, Moonraker, the camera and the screen at boot | [Boot and services](../reference/architecture/boot-and-services.md#startup-scripts) |
| Configs | Plain Klipper configs in `/usr/data/opencreator/klipper/config`, merged on update | [Making the configs yours](configs-guide.md) |
| Updater | Keeps configs, startup files, Kalico and MCU firmware current | [Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#the-updater) |
| Plugins | Optional add-ons, installed with `oc-plugin` | [Plugins](../reference/plugins.md) |

How it's installed is in [OpenCreator Installer](../getting-started/installer.md). What the
installer chose is recorded in `/usr/data/opencreator/install.json`: the
installer version, printer model, install mode, web UI, touchscreen, backup and
install time. A later install or update reads it to keep your choices.

## Updates

Updates come through Moonraker's update manager in Fluidd or Mainsail.
Updating **opencreator** pulls the newest opencreator-fs; within a minute the
updater on the printer then:

- merges the new config templates into your configs, keeping your edits and
  calibration (see [How updates treat your changes](configs-guide.md#how-updates-treat-your-changes));
- updates OpenCreator's own files (startup scripts, Moonraker components,
  Fluidd layout, plugin manager);
- brings Kalico to the newest commit of its branch, unless a print is running;
- flashes the MCU boards live when their firmware changed, only once
  Moonraker confirms the printer is idle.

It doesn't restart Klipper. Restart Klipper after an update so the new
configs and code load. New startup scripts run from the next reboot.
Kalico, Moonraker, Mainsail and Fluidd also have their own entries in the
update manager, and each plugin adds one.

## Commands over SSH

Log in over SSH (see [Root login](../getting-started/installer.md#root-login)). These are on the
path after the printer has booted once with OpenCreator:

| Command | What it does |
| --- | --- |
| `oc-switchscreen` | Shows which touchscreen is on and whether it's running |
| `oc-switchscreen grumpy` / `helix` | Switches the touchscreen, see [below](#touchscreen) |
| `oc-plugin` | Finds, installs and manages plugins, see [Plugins](../reference/plugins.md) |
| `oc-tunneled` | Tunneled printers only: updates OpenCreator's files on the printer, see [OpenCreator for SBC](rpi-klipper.md) |

These scripts are in `/usr/data/opencreator/startup/commands/`. GrumpyScreen
runs them from its menus too:

| Script | What it does |
| --- | --- |
| `support-zip.sh` | Packs logs, configs and system details into `support.zip`, see [Getting help](#getting-help) |
| `restart-klipper.sh` | Stops Klippy; `10-klipper.sh` starts it again |
| `restart-gui.sh` | Stops the touchscreen; its startup script starts it again |
| `restart-wifi.sh` | Asks the Wi-Fi network for a new address |

Run them with `sh`, for example
`sh /usr/data/opencreator/startup/commands/support-zip.sh`.

## Touchscreen

Only one touchscreen UI runs at a time. Which one is the `"touchscreen"` value
in `/usr/data/opencreator/install.json`:

| Value | Screen |
| --- | --- |
| `yes` | GrumpyScreen |
| `helix` | HelixScreen |
| `no` | None |

The installer writes it, and `oc-switchscreen` changes it. At every boot,
`40-grumpyscreen.sh` and `41-helixscreen.sh` read it, and the screen that
wasn't chosen has its binary made non-executable and isn't started. That boot
check matters: an update from Moonraker's update manager unpacks a screen's
binary as executable again, which would otherwise start both screens.

`oc-switchscreen grumpy` or `oc-switchscreen helix` switches right away, with
no reboot, and the choice stays after one. It stops both screens and their
startup loops, then starts the chosen one. It refuses with:

| Message | Why |
| --- | --- |
| `a print is running; switch after it ends` | A print is running or paused. HelixScreen needs about 60 MB more memory than GrumpyScreen |
| `<screen> isn't installed. Install it with the OpenCreator Installer (touchscreen setting).` | That screen was never installed |
| `run it as root` | You aren't logged in as root |

If the command isn't found yet, run it as
`sh /usr/data/opencreator/startup/commands/oc-switchscreen`.

## Getting help

Ask in the Discord (linked on the [home page](../index.md)) and attach a support
zip. To make one, use the support zip command in GrumpyScreen's menu, or run
over SSH:

```sh
sh /usr/data/opencreator/startup/commands/support-zip.sh
```

It writes `support.zip` to the config folder, so you can download it from
Fluidd or Mainsail's config file list. It holds:

- the last 2 MB of `printer.log`, `moonraker.log`, `AFC.log` and every log in
  `/tmp` (the startup scripts, the updater, the launcher);
- every `.cfg` in the config folder and `AFC/`, and `moonraker.conf`, with
  URLs, passwords, tokens, secrets and keys replaced by `<removed>`;
- system details: date, kernel, `install.json`, the Kalico and opencreator-fs
  commits, free space, memory and running processes.

Logs in `/tmp` are lost on reboot, so make the zip before you restart the
printer. Where each log comes from is in
[Printer layout](../reference/architecture/printer-layout.md#logs).

## Common messages

| Message | What it means |
| --- | --- |
| `Missing dock confirmation for T0,T1,T2,T3; motion blocked` | A head is neither seen in its dock nor on the carriage. Right after a Klipper restart this can show for a few minutes while the boards settle; wait and home again. If it stays, check that every head sits fully in its dock |
| `Multiple heads appear attached; motion blocked` | More than one head reads as picked up. Check the heads and docks before moving anything |
| `Conflicting dock/grab sensors; motion blocked` | A head reads as both docked and picked up |
| `<file>.conflict` in the config folder | An update changed lines you also changed; see [Resolving a conflict](configs-guide.md#resolving-a-conflict) |
| `Creator 5 bed soak skipped: bed target ... is below 45 C` | Bed soak is on, but the bed target is too low to need it |
