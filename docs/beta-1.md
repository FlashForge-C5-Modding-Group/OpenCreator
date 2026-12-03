---
description: What's new in OpenCreator CFW Beta 1, everything since early November, and what to do after updating.
---

# What's new in Beta 1

Beta 1 is the first beta of OpenCreator CFW, and covers everything since early
November. From here on, every update gets a version number (`0.1.0`, `0.1.1`,
...) and a
[release on GitHub](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases)
listing what changed, so you can see what you're running and what an update
brings.

## After updating: recalibrate VFA

!!! danger "Recalibrate VFA once"
    Beta 1 changes how the mainboard cancels the motors' ripple, and VFA
    corrections saved before it are switched off. The printer says so at every
    start with a red error and a **RECALIBRATE VFA NOW** dialog until you do it.
    Press **Calibrate now** in the dialog, or run **VFA** from Calibrations. It
    homes, docks the tool on the toolhead itself, takes about 5 minutes, saves
    the result and restarts Klipper.

## What happens when you update

- The update brings new firmware for all four boards (mainboard, eBoard,
  heaterboard and levelboard). On the printer it's flashed by itself once
  nothing is printing.
- Your settings and calibrations are kept, except the old VFA corrections
  (above).

## Motors and VFA

- **VFA, rewritten.** One calibration, in the menus as **VFA**, measures each X
  and Y motor's own ripple with the accelerometer: five ripples instead of
  three, per direction and per speed. The mainboard sends each correction ahead
  of its current control's lag, so a correction measured at slow speed still
  holds at travel speeds. On the printer tested, the motors' ripple came down
  54% on X and 59% on Y against the earlier correction; see
  [Quieter motors](reference/motor-noise/measurements.md#measured-lag-compensated-correction).
- **Smoother motion between steps.** The mainboard follows the real move
  between steps instead of guessing from the last one, so speed changes no
  longer make the motor run ahead and snap back.
- **No more false skipped steps** at low speed and while holding still, and
  `MCLIB_SLIP_LOG` shows the motor's state at each counted slip.
- **Motion guard** (skipped step and stall detection) is off by default; see
  [Motion guard](reference/printer-features/sensors-and-safety.md#motion-guard).

## Toolchanging

- **Faster toolchanges.** Shorter waits after each check, and a shorter slow
  approach into the dock and on pickup. Each change logs how long it took.
- **More reliable docking and pickup.** A dock that doesn't release is retried
  (re-approach, then two slower attempts), a pickup that leaves the head in its
  dock grabs again, the carriage settles on the head before locking, and a dock
  can rehome and retry.
- **No stalls during toolchanges.** Klipper is pinned to one CPU core, which
  stopped step generation stalling during changes.
- **Park at print end** (optional switch in `C5_MISC`): the carriage parks when
  a print ends, and `C5_PARK_CARRIAGE` parks it any time.

## Print start, purging and prime tower

- **No prime tower needed (notower).** After a tool change the new tool purges
  into the bucket instead of a prime tower: at the print temperature, with the
  part fan on, straight out along X afterwards.
- **Print start purges every tool the print uses**, then docks it hot.
  Filament put into a tool by hand without a load is purged at the next print
  start.
- **Purge line** tries all four sides of the print, never lands on it, and
  stays on the 256 mm plate. KAMP multi-line purge is supported.
- **The bed starts heating before homing**, and print start can be cancelled.
- **`M25` pauses at a layer.**
- **Purge wipe** (optional, off by default). After every purge the nozzle
  wipes on a pad beside the purge spot, with the part fan on first to harden
  the strand. It's set up for the
  [OC Purge Bin with Wiper](https://makerworld.com/en/models/3706096-oc-purge-bin-with-wiper-for-creator5)
  mod at X265. Turn it on from `C5_MISC` or the Fluidd "On / Off" group;
  `C5_PURGE_WIPE` shows or changes the pad, and `C5_PURGE_WIPE_TRACE` runs the
  whole trip slowly with no purge so you can check it first. A pad that would
  hit the bed, the docks or the purge spot can't be saved or switched on.

## Pause and resume

- **Pause parks at the purge spot.** It saves the tool, temperatures, fan and
  position, retracts, lowers the bed 2 mm, cools the nozzle to 40 °C and parks
  over the purge bucket. The bed only ever goes down while paused, so tall
  parts are safe.
- **Resume** reheats, purges at the paused height, backs out of the bucket
  along X (clear of T3 and T4), primes and goes back to the print.
- **Runout:** loading new filament after a runout resumes with one purge of
  the new filament.
- **Print by object:** pause and resume clear the tallest finished object.
- **Motion pause** (skipped steps) cools but doesn't park, and resume homes X
  and Y first.
- Resume refuses when Z was lost or a different tool is on the carriage.

## Filament, AFC and ACE

- **Temperatures from the filament.** A built-in temperature table (up to
  320 °C, including PPS, PEBA and PETG at 250 °C) gives spools without a
  temperature one by material; loading heats to the lane's material
  temperature unless you give one, and the load menu shows each tool's.
- **Infinite spool** switches to the backup spool without pausing, and runout
  and clog detection no longer mix each other up.
- **Pause and resume** keep the extruder mode.
- Filament slots map to tools, lanes no longer get stuck half loaded after a
  restart, T0 no longer loses its filament on restart, and loading asks
  whether filament came out of the nozzle.
- **ACE Pro and ACE 2 Pro** now use upstream AFC's units: new spools are fed to
  the head by themselves (waiting for the head to heat), NFC spool tags fill in
  the lane (with the brand from the SKU), the dryer shows on the ACE's
  thermals row, ACE 2 Pro firmware can be flashed from the printer, and the
  printer starts without the ACE when it isn't plugged in; see
  [ACE Pro and ACE 2 Pro](cfw/ace/index.md).
- **ACE multiplexing** (testing): several ACE slots feed one head, with the
  filament swapped over the purge bucket; see
  [Multiplexing](cfw/ace/multiplexing.md).

## Power loss recovery

- A resumed print keeps its bed mesh, layer count, print time, estimates and
  notower settings, and runs the normal print end when it finishes.

## Offsets and baby stepping

- Baby steps are saved per nozzle (in `zoffset.json`, in the background) and
  used from there, and offset calibration with `SAVE=1` writes `extruder.json`
  instead of needing `SAVE_CONFIG`; see
  [Baby stepping](reference/printer-features/tool-calibration.md#baby-stepping).

## Fans and temperatures

- **Quieter board fans.** The mainboard and power supply fans follow the
  board's temperature and the power supply's load (with a short run-on)
  instead of running flat out whenever the printer is busy, and keep working
  through long commands; see
  [Mainboard and power supply fans](reference/printer-features/sensors-and-safety.md#mainboard-and-power-supply-fans).
- Fans are held at 50% during input shaper and VFA calibration, so they don't
  change the measurement.
- **MCU temperatures** for the mainboard and the toolhead boards show in
  Fluidd and Mainsail.
- The PCB fan runs at 80%, and print hours are tracked per nozzle.

## Screens and web UI

- **HelixScreen** as a touchscreen option next to GrumpyScreen, and
  `oc-switchscreen` to swap between them.
- **GrumpyScreen**: a Fluidd-style dark theme with a colour per heater,
  translations kept current (including Spanish, Dutch and fixed French), and
  AFC Load runs the real load and asks to home first.
- **Pop-up menus** on the touchscreen and in Fluidd and Mainsail for
  calibrations and loading.
- **Boot progress** on the screen while the printer starts.
- **Fluidd**: the brand on AFC lane cards and the OpenCreator logo; a
  **Mainsail** theme too. Timelapse frame commands no longer fill the console.

## Plugins

- **Plugin catalog** of official and unofficial plugins, with compatibility
  checks, logs, a marketplace dialog and a warning for unofficial ones; it
  also works on tunneled printers. See [Plugins](reference/plugins/index.md).
- New in the catalog: Spoolman integration, a display manager, an API server,
  auto light, OpenCreator Commander, OpenCreator Notifier, a printer log
  cleaner, a Fluidd macro importer and a low-memory Shake&Tune.

## Boot, network and updates

- **Early boot and recovery stick.** OpenCreator starts from a file FlashForge
  updates don't overwrite, and a recovery script on a USB stick runs first; see
  [Early boot and recovery stick](reference/early-boot.md).
- **Starts without waiting for Wi-Fi**; only the clock waits, set from many
  time servers at once, with offline retries backing off.
- **SSH login banner** with uptime, IP, free space, plugins and model.
- USB Ethernet and USB serial load from one startup script, cameras use the
  printer's IP directly, and nginx's access log is off.
- **Updater**: merges configs in subfolders too (`AFC/`, `KAMP_LiTE/`), never
  holds back Kalico or board firmware over a config conflict, and does nothing
  when it can't tell whether the printer is printing. Numbered releases from
  Beta 1 on.
- Tunneled (SBC) printers: `oc-tunneled` updates the printer side, the clock
  is set at boot, and plugins show where they run.

## Installer

- **Installer 0.1.0** (`OpenCreator-Beta-0.1.0.zip` on the
  [release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/tag/0.1.0)),
  with the new firmware for all four boards.
- **Tunneled printers** get the board firmware as its own download on the same
  release: `MCU-Update-Creator5-Tunneled.zip` or
  `MCU-Update-Creator5Pro-Tunneled.zip`. Unzip it to the root of a USB stick.
- **A broken Entware is repaired.** One whose `opkg` can't run (half
  installed, damaged or the wrong architecture) is moved aside to
  `/usr/data/bin/opt.broken` and installed again, and the installer uses the
  system's own tools until Entware works.
- HelixScreen option, a full rollback to stock (with the stock boot logo), and
  the boards are flashed when coming back from stock.
- Installs the early boot hook (a rollback removes it), a refreshed look, and
  prebuilt Python packages for a faster, more reliable install.

## Also

- VDS dryer presets from the sticker, its status and manual start, and a VDS
  macros group in Fluidd.
- `C5_PID_CALIBRATE` can calibrate the bed, the 24 V supply stays on, and the
  screw tilt positions are fixed.
- 24 fixes and improvements from upstream Kalico and Klipper (probing,
  step generation, MPC and more).

## Removed

- **VFA + Graphs** and `VFA_COMPENSATION`: **VFA** (`VFA_MOTORS`) replaces both.
  The stock calibration is still there for the console as
  `STEPPER_RESONANCE_FACTORY_CALIBRATE`; see
  [VFA compensation](reference/vfa-compensation/stock-calibration.md#the-stock-damping-calibration).
  **VFA + Graphs** came back in release `0.1.3` as `VFA_MOTORS_GRAPH`: the same
  calibration, which also measures each motor before and after and draws a graph
  of each to `config/vfa/` (about 8 minutes).
- Using a plugged-in USB drive as the G-code folder was tried and taken out
  again.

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
