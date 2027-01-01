---
full_title: "Creator 5 Pro custom firmware features"
description: "Every OpenCreator feature for the Creator 5 and 5 Pro, how it is implemented, and whether it is finished, in testing or not working yet."
---

# OpenCreator CFW Full Feature Set

<span class="oc-status ok">Finished</span> works on a printer &nbsp;
<span class="oc-status partial">Semi-Finished</span> partly done &nbsp;
<span class="oc-status test">Testing</span> in testing or untested &nbsp;
<span class="oc-status bad">Broken</span> not working yet

## Touchscreen, plugins and AI

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Touchscreen choice | <span class="oc-status ok">Finished</span> | Pick HappyScreen (recommended), GrumpyScreen, HelixScreen or no screen in the installer, and switch later with the `switchscreen` macro or `oc-switchscreen` over SSH, no reboot. Only the chosen screen runs, even after an update. See [Touchscreen](touchscreen.md). |
| Touchscreen plugins and apps | <span class="oc-status ok">Finished</span> | [HappyPlugins](../happyscreen/plugins.md) add tiles, pages, games and apps to HappyScreen, in Lua, Python or native code. Install them on the touchscreen |
| Plugins | <span class="oc-status ok">Finished</span> | Add-ons with their own Klipper modules, macros, Moonraker components and background programs, installed on the touchscreen, from Fluidd and Mainsail, or with `oc-plugin` over SSH, from a catalog of official and unofficial plugins or any git URL. Plugins say which printers they're made for, and their logs are kept in check; see [Plugins](../reference/plugins/index.md). |
| AI print monitoring | <span class="oc-status ok">Finished</span> | The [Creator 5 AI](https://github.com/FlashForge-C5-Modding-Group/c5-ai) plugin watches the camera during a print on the printer's own X2600 RISC-V core, warns on the screen and in Fluidd/Mainsail, and can pause the print. Its page is on port 7180; sharing photos to improve the model is optional and off until you turn it on. Install it with `oc-plugin install sep-ai`. |
| GrumpyScreen Toolchanger Support | <span class="oc-status partial">Semi-Finished</span> | GrumpyScreen now properly shows all extruders and currently in use extruder, but you cannot extrude yet. |

</div>

## Printing

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| [Power Loss Recovery](../reference/printer-features/power-loss-recovery.md) | <span class="oc-status ok">Finished</span> | Allows to resume a print from power loss or MCU errors. The resumed print keeps its bed mesh, layer count, print time and estimates, and its notower purge settings. Until you resume or discard it, the bed is kept at the print's temperature so the part stays stuck down; discarding turns the heaters off. |
| USB drive | <span class="oc-status ok">Finished</span> | Plug in a USB drive and print from it, in Fluidd, Mainsail and on the touchscreen. The file is copied to the printer first, so the drive can be pulled out while it prints. See [USB drive](../reference/printer-features/usb-drive.md). |
| 3MF uploads | <span class="oc-status ok">Finished</span> | Upload a sliced `.gcode.3mf` from OrcaSlicer or Bambu Studio straight to Fluidd or from the slicer; the first sliced plate is extracted with its thumbnail. SBC installs. |
| Timelapse | <span class="oc-status ok">Finished</span> | Moonraker Timelapse records a frame per layer from the printer camera and renders the video when the print ends; see [Timelapse](../reference/printer-features/camera-and-timelapse.md#timelapse). Installed by the OpenCreator Installer. |
| Make Camera Better / Faster | <span class="oc-status ok">Finished</span> | Uses the pre-installed MJPEG streamer over stock camera control in the touchscreen executable, making it efficient and fast, with white balance, saturation, contrast and hue set at boot. `ustreamer` can be chosen instead in `camera.conf` (experimental); see [Camera streamer](../reference/printer-features/camera-and-timelapse.md#camera-streamer-experimental-option). |
| Cancel during print start | <span class="oc-status ok">Finished</span> | Cancelling while print start is still running no longer waits for the whole start sequence: a heat-up being waited for stops at once, and print start stops at its next step. The `opencreator_cancel` Moonraker component sends the interrupt ahead of the cancel. |
| Dock on cancel | <span class="oc-status ok">Finished</span> | With the **dock_on_cancel** switch (on by default), cancelling an active print docks the attached tool; turn it off to leave the tool on the head and skip carriage parking. Normal print end still docks. |
| ZMax on Print End | <span class="oc-status ok">Finished</span> | With the **lower_bed_on_end** switch, the bed drops after the print for easy grabbing, to `lower_bed_z` (Z246 by default; Z256 is the very bottom), a suggestion from @josemyab. See [How to toggle features](toggle-features/index.md). |
| Park carriage on print end | <span class="oc-status ok">Finished</span> | With the **park_carriage_on_end** switch, the empty carriage moves to the back left (`park_x` / `park_y`) after docking, away from the docks. |
| Allow for near zero purge printing | <span class="oc-status ok">Finished</span> | You can turn off purging to have almost zero purge on start, a half suggestion from @josemyab |
| Purge line toggle | <span class="oc-status ok">Finished</span> | The purge line in front of the print has its own **purge_line** switch (on by default), separate from the bucket purge; see [How to toggle features](toggle-features/index.md). |
| Purge wipe | <span class="oc-status ok">Finished</span> | With the **purge_wipe** switch, the nozzle is wiped on a pad beside the purge bucket after each purge. Set for the X265 wiper mod; `C5_PURGE_WIPE` moves the pad and refuses spots the head can't reach. See [Purge wipe pad](toggle-features/purge-wipe-and-doors.md#purge-wipe-pad). |
| Door open notification | <span class="oc-status ok">Finished</span> | With `C5_MISC_DOOR_NOTIFY_ON` (or the door_notify switch in Fans & Outputs), opening the top or front door during a print, or starting a print with one open, shows an error pop-up in Fluidd and Mainsail and beeps (unless quiet mode is on). Uncomment `[notifier door_open]` in `moonraker.conf` to also get it on your phone. `C5_DOORS` shows whether each door is open. |
| Motion guard | <span class="oc-status test">Testing</span> | Skipped step and stall detection for X, Y and Z, off by default; see [Motion guard](../reference/printer-features/sensors-and-safety.md#motion-guard). |

</div>

## Filament and tool changes

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| AFC Toolchanger | <span class="oc-status ok">Finished</span> | Allows for the use of AFC filament system, but with toolchangers. Should be fully functional except for "loaded" filament buttons. |
| Allow to switch toolheads arbitrarily | <span class="oc-status ok">Finished</span> | You can send commands T0-T3 or click the buttons to pick up the toolheads. |
| Allow to load multiple toolheads simultaneously | <span class="oc-status ok">Finished</span> | You can send the load command for multiple tools, which changes them, loads, then docks. |
| Filament runout and switchover support | <span class="oc-status test">Untested</span> | Give a tool a backup in AFC ("Infinite Spool") and a runout switches to it by itself, with the run-out tool's Tx commands sent to the backup. With no backup, it pauses and asks: switch to another loaded tool, or load new filament. |
| ACE Pro auto feed and auto load | <span class="oc-status ok">Finished</span> | Each ACE slot feeds its own head. A new spool is fed to the head's filament sensor by itself, and pressing load takes it into the gears and purges. Feeds made during a print wait until it ends. |
| ACE Pro multiplexing | <span class="oc-status test">Testing</span> | Several ACE slots feed one head, with the filament swapped over the purge bucket on a tool change; see [Multiplexing](ace/multiplexing.md). |
| VDS filament dryer (SoC) | <span class="oc-status ok">Finished</span> | Start, stop and pause FlashForge's two-chamber dryer from Fluidd or macros, with each chamber graphed as a temperature sensor; see [Filament dryer](../reference/printer-features/other-features.md#filament-dryer-vds). |
| Filament sync | <span class="oc-status ok">Finished</span> | Syncs your filaments (material and colour) into OrcaSlicer. Needs a current OrcaSlicer development build; older releases had a bug that broke it. |
| Allow for reading colour information and material information on Orca | <span class="oc-status ok">Finished</span> | OrcaSlicer syncs the filament list from the printer like an AMS: material and colour for every tool. Needs a current OrcaSlicer development build. |
| Spoolman | <span class="oc-status ok">Finished</span> | Each tool books its filament on its own spool, with one address in `moonraker.conf`. FilaMan should work the same way, but hasn't been tried yet; see [Spoolman and FilaMan](../reference/printer-features/other-features.md#spoolman-and-filaman). |

</div>

## Calibration and motors

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Quieter motors and VFA | <span class="oc-status ok">Finished</span> | The mainboard follows the real move between steps and cancels each X/Y motor's own ripple, sent ahead of its current control's lag so one calibration holds at every speed. **VFA** in Calibrations calibrates it in about 5 minutes; 54–59% less motor ripple on the printer tested. New in Beta 1: recalibrate VFA after updating from an earlier version. See [Quieter motors](../reference/motor-noise/index.md). |
| Input shaper graphs | <span class="oc-status ok">Finished</span> | `CALIBRATE_INPUT_SHAPER_GRAPH` calibrates input shaper and draws Klipper's frequency response graph for each axis on the printer itself, no PC needed; see [Input shaper graphs](../reference/printer-features/calibration.md#input-shaper-graphs). |
| Cartographer bed scanning | <span class="oc-status ok">Finished</span> | Add a Cartographer V4 eddy probe and the official plugin to scan the bed instead of tapping it, for faster and denser bed meshes; see [Cartographer bed scanning](../reference/printer-features/cartographer.md). |
| Bed warp stabilization (bed soak) | <span class="oc-status ok">Finished</span> | Optionally waits at bed temperature for a [configurable number of minutes](toggle-features/print-start-and-defaults.md#bed-soak-time) before homing Z and the bed mesh, letting the plate finish warping/expanding so the mesh reflects its settled shape instead of its heat-up transient. Skipped when the bed target is below 45 °C. |
| Saved baby stepping per tool | <span class="oc-status ok">Finished</span> | Baby stepping Z during a print is saved to that tool's Z offset, so the next print starts from it. `LIST_BABYSTEP` shows each tool's value and `CLEAR_BABYSTEP TOOL=` resets one or all; see [Baby stepping](../reference/printer-features/tool-calibration.md#baby-stepping). |
| Allow for calibration of only one toolhead | <span class="oc-status ok">Finished</span> | You don't need to calibrate all offsets to update z-offset of a nozzle, for switching nozzles. |
| Allow for configuration of nozzle calibration | <span class="oc-status ok">Finished</span> | If your nozzle doesn't fit the min mm for levelboard, you can set it higher. |

</div>

## Chamber and fans

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Chamber heats with the bed (Pro Only) | <span class="oc-status ok">Finished</span> | Print start turns the chamber heater on together with the bed, without waiting for it, using the chamber temperature from the slicer's filament settings. |
| Chamber heat wait toggle | <span class="oc-status ok">Finished</span> | Controls whether M191 blocks until the chamber actually reaches target, or just sets the target and lets the print start heating in the background while early layers print (M141-like). Toggle with C5_MISC_CHAMBER_WAIT_ON / OFF. |
| Chamber filter (Pro Only) | <span class="oc-status test">Testing</span> | With the **chamber_filter** switch, the chamber loop fan runs at 100% during prints with ABS, ASA, PC, nylon and the like, and for 10 minutes after them and after heated-chamber prints. Off by default. From @Talasarian. See [How to toggle features](toggle-features/index.md#switches). |
| Automatic Fan control for Heated Chamber (Pro Only) | <span class="oc-status ok">Finished</span> | Removes user fan control, and makes it automatically turn on when the chamber is set to something. |
| Turn off cooling fan when chamber heater is on (Pro Only) | <span class="oc-status ok">Finished</span> | While the chamber heater has a target, `M106 P2` runs only the chamber loop fan and leaves the chamber cooling fan off, saying `Chamber heater is on; chamber cooling fan left off` in the console, so cold air won't mess with the heated chamber. |
| Chamber fan follows the heater | <span class="oc-status ok">Finished</span> | The chamber heater fan turns off as soon as the chamber heater's target is cleared, instead of running until the chamber cools below 50 °C. |
| Chamber heater fan full speed toggle (Pro Only) | <span class="oc-status ok">Finished</span> | The chamber heater fan normally slows to half speed once the chamber is near its target. Turn on **chamber_heat_fan_full** in Fans & Outputs (or C5_MISC_CHAMBER_HEAT_FAN_FULL_ON / OFF) to keep it at 90% whenever the chamber heater is on. The setting survives restarts. |
| Quieter board fans | <span class="oc-status ok">Finished</span> | The mainboard and power supply fans ramp with the board's temperature and the power supply's load instead of running at full speed whenever the printer is busy; see [Mainboard and power supply fans](../reference/printer-features/sensors-and-safety.md#mainboard-and-power-supply-fans). |
| MCU temperatures | <span class="oc-status ok">Finished</span> | The mainboard and toolhead board chips' temperatures show in Fluidd and Mainsail; see [MCU temperatures](../reference/printer-features/sensors-and-safety.md#mcu-temperatures). |

</div>

## Web interface and network

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Full WebUI support | <span class="oc-status ok">Finished</span> | You can avoid using the touchscreen, and don't even need it in general. |
| OpenCreator Fluidd theme | <span class="oc-status ok">Finished</span> | An extra-dark Fluidd theme with the OpenCreator logo. Installed and updated with the config. |
| Sorted macros | <span class="oc-status ok">Finished</span> | OpenCreator's macros come in categories in Fluidd and Mainsail, on the printer and on an SBC, and new ones join them after an update. A layout of your own stays; see [Macro layout](../reference/printer-features/first-time-setup.md#macro-layout-and-switches). |
| Wired Ethernet | <span class="oc-status ok">Finished</span> | The printer only has Wi-Fi, but a USB Ethernet adapter (or Android USB tethering) gives it a wired connection, used instead of Wi-Fi while the cable is in; see [Wired Ethernet](../reference/printer-features/network.md#wired-ethernet). |
| Local name (mDNS) | <span class="oc-status ok">Finished</span> | Opens Fluidd or Mainsail at `opencreator.local` instead of the IP address. Off by default; see [Local name](../reference/printer-features/local-name.md). |
| SFTP over SSH | <span class="oc-status ok">Finished</span> | Transfer and manage files over SSH using SFTP, unlike stock firmware, which requires SCP for file transfers. |
| SSH login banner | <span class="oc-status ok">Finished</span> | Logging in over SSH shows the OpenCreator logo with the uptime, IP address, free space, installed plugins and printer model, and a coloured prompt that shows the current folder; see [Login banner](../getting-started/installer/root-login.md#login-banner). |

</div>

## Klipper on a Raspberry Pi or other SBC

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Raspberry Pi Host support | <span class="oc-status ok">Finished</span> | Allowing to use a Raspberry Pi over the stock MIPS32 CPU, by tunneling the MCUs through the SoC through gadget mode USBs. |
| One machine: the SBC and the printer | <span class="oc-status test">Testing</span> | They link by themselves over the USB cable. The printer's screen and camera set themselves up, and an update of the SBC updates the printer too; see [Link the SBC and the printer](rpi-klipper/link.md). |
| Move Klipper | <span class="oc-status test">Testing</span> | The `switchhost` macro moves Klipper from the printer to the SBC or back, with its settings and without the installer; see [Moving Klipper](rpi-klipper/link.md#moving-klipper). |
| Same settings on the SBC and the printer | <span class="oc-status test">Testing</span> | Once linked, the SBC copies its config changes, calibrations and tool offsets to the printer, so nothing is lost when Klipper moves. It starts after the tunnel has worked once, and never copies during a print; see [Keeping the settings the same](rpi-klipper/link.md#keeping-the-settings-the-same). |
| Plugins on the SBC and the printer | <span class="oc-status ok">Finished</span> | Manage the plugins on both from either one, and let a plugin use both through a local API; see [Link the SBC and the printer](rpi-klipper/link.md). |
| Wi-Fi beep fallback | <span class="oc-status ok">Finished (Pi-tunnel)</span> | On a board pinned to 4 tunnel ports (no buzzer port on the USB cable), or when that port doesn't answer, beeps go over the network once the SBC and the printer are [linked](rpi-klipper/link.md). |

</div>

## Installing, updating and support

<div class="oc-features" markdown>

| Feature | Status | Description |
| --- | --- | --- |
| Every FlashForge firmware version | <span class="oc-status ok">Finished</span> | Installs on any FlashForge release, 1.7.8 up to the latest 2.0.2 (kernel 2.0.8), with no need to update or downgrade first. See [Supported FlashForge firmware](../getting-started/installation-and-safety/index.md#supported-flashforge-firmware). |
| Stock Feature Parity | <span class="oc-status ok">Finished</span> | Should have feature parity. |
| Kalico Support | <span class="oc-status ok">Finished</span> | On all installs, you install Kalico, a beefed up Klipper fork with features such as [MPC heater control](../reference/printer-features/mpc.md). |
| Removal of FlashForge services | <span class="oc-status ok">Finished</span> | You can completely disable FlashForge's things, and make it like it never existed. Full Orcaslicer with Moonraker Agent. |
| First-time setup dialog | <span class="oc-status partial">In development</span> | After installing, Fluidd, Mainsail and the screen walk you through pressure advance calibration, purging, Clog Detection and bed heat soak, point out the calibrations worth running (VFA on the printer; offsets, input shaper and VFA on an SBC), then point you to the Discord. Input shaper and PID come from FlashForge's calibration, imported on a first install. Shown until finished once; `C5_FIRST_SETUP` shows it again. |
| OpenCreator Updater | <span class="oc-status ok">Finished</span> | Updating **opencreator** in Moonraker's update manager pulls opencreator-fs; the updater on the printer (checking every 60 seconds) then merges the new config templates into your live config without clobbering values you've customized, updates OpenCreator's own files, brings Kalico to its branch's newest commit and flashes changed MCU firmware once the printer is idle. Uses a real three-way merge, so a conflicting change is left for you to resolve by hand (`<file>.conflict`) instead of guessed at or silently overwritten. Restart Klipper afterwards. Tunnel SBCs run the same updater each time Moonraker pulls opencreator-tunnel. See [Making the configs yours](configs-guide/updates.md#how-updates-treat-your-changes). |
| Updater self-repair | <span class="oc-status test">Untested</span> | `repair.sh` fixes "No git repo detected" in the update manager: starts git where it is missing, syncs to the official main branch, fixes `moonraker.conf`. |
| Early boot and recovery stick | <span class="oc-status ok">Finished</span> | OpenCreator boots from a file FlashForge updates don't overwrite, so it still starts (with Wi-Fi and SSH) when `app_startup.sh` breaks, and a `runRecovery.sh` on a USB stick runs before anything else to fix a printer that won't boot. A FlashForge update or rollback still boots stock. Safer than stock, where a broken `app_startup.sh` means opening the printer; see [Early boot and recovery stick](../reference/early-boot.md). |
| Support zip | <span class="oc-status ok">Finished</span> | A button on the touchscreen (or one command) packs recent logs, configs with secrets removed and system details into `support.zip` in the config folder; see [Getting help](support.md#getting-help). |
| Maintenance reminder | <span class="oc-status ok">Finished</span> | Every 100 print hours, after a print, a dialog lists what to clean and lubricate, in Fluidd, Mainsail and on the touchscreen; see [Maintenance reminder](../reference/printer-features/other-features.md#maintenance-reminder). |

</div>
