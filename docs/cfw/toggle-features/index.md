# How to toggle features

Most OpenCreator CFW features are switches you can turn on or off. They are
virtual switches: they look like outputs in the web UI, but they drive no pin.
Print start, print end and the rest of the firmware read them. Each one keeps
its setting across Klipper restarts and reboots.

[![Fluidd with the OpenCreator macro groups and the switches under Fans & Outputs](../assets/images/fluidd-macros-switches.png){ .oc-side-shot loading=lazy }](../assets/images/fluidd-macros-switches.png)

## Ways to change a switch

=== "Fluidd"

    Open the dashboard and find the **Fans & Outputs** card. Every switch is
    listed there by name.

=== "Mainsail"

    The switches are on the dashboard under **Miscellaneous**.

=== "Macros"

    Each switch has a pair of macros, for example `C5_MISC_PURGE_ON` and
    `C5_MISC_PURGE_OFF`. In Fluidd they are grouped under *Misc* on the Macros
    card. They print every switch's state when they finish (the chamber heater
    fan pair is the exception; it only answers for itself).

=== "Console"

    Any switch can be set from the console with `SET_PIN`:

    ```
    SET_PIN PIN=purge_line VALUE=0
    ```

    Klipper answers `Creator 5 purge_line disabled` (or `enabled`). Any
    `VALUE` above 0 turns a switch on. `C5_MISC` lists the state of every
    switch, then the doors.

## Switches { style="clear: both" }

| Switch | Default | Macros | What it does |
| --- | --- | --- | --- |
| **flow_calibration** | On | `C5_MISC_FLOW_CALIBRATION_ON` / `_OFF` | FlashForge PA calibration, known to be extremely inaccurate. Recommended off on first setup. See [Flow Calibration](../reference/printer-features.md#flow-calibration-in-the-creator-5-factory-firmware). |
| **purge** | On | `C5_MISC_PURGE_ON` / `_OFF` | Purges each prepared tool into the bucket at print start. With this and flow calibration both off, tool preparation is skipped. |
| **purge_line** | On | `C5_MISC_PURGE_LINE_ON` / `_OFF` | The KAMP purge line drawn in front of the print, just before it starts. Separate from **purge**. |
| **purge_line_all_tools** | Off | `C5_MISC_PURGE_LINE_ALL_TOOLS_ON` / `_OFF` | With **purge_line** on, every tool the print uses draws its own purge line at its own temperature, not only the first. This puts a thin layer at the front of the plate. Needs Kalico. See [Print Workflow](../reference/print-workflow.md). |
| **purge_wipe** | Off | `C5_MISC_PURGE_WIPE_ON` / `_OFF` | Wipes the nozzle on a pad beside the purge spot after each purge. The pad ships set for the X265 wiper mod. See [Purge wipe pad](#purge-wipe-pad). |
| **bed_leveling** | On | `C5_MISC_BED_LEVEL_ON` / `_OFF` | Probes a fresh bed mesh before each print. Uses KAMP if slicer settings are correct. Off loads the saved `default` mesh instead. |
| **bed_soak** | Off | `C5_MISC_BED_SOAK_ON` / `_OFF` | Waits at bed temperature before a fresh mesh (`bed_soak_minutes`, 2 in the shipped config), so the plate stops warping first. Skipped when the bed target is below 45 °C. |
| **clog_detection** | Off | `SET_PIN PIN=clog_detection` | Pauses the print when a tool's filament wheel stops turning while filament is loaded. If you get false positives, turn it off. It has no macro pair. |
| **lower_bed_on_end** | Off | `C5_MISC_LOWER_BED_ON_END_ON` / `_OFF` | After docking at print end, lowers the bed to `lower_bed_z` (246 shipped; 256 is the bottom) at `lower_bed_speed` (10 mm/s), so the plate is easy to take out. |
| **park_carriage_on_end** | Off | `C5_MISC_PARK_CARRIAGE_ON_END_ON` / `_OFF` | After docking at print end, moves the empty carriage to `park_x` / `park_y` (5, 250: back left), away from the docks. It first moves inboard of the docks. |
| **chamber_wait** | Off | `C5_MISC_CHAMBER_WAIT_ON` / `_OFF` | On: `M191` waits for the chamber to reach temperature. Off: it sets the target and the print carries on while the chamber heats. |
| **door_notify** | Off | `C5_MISC_DOOR_NOTIFY_ON` / `_OFF` | When a door is opened during a print, or a print starts with one open, shows an error pop-up in Fluidd and Mainsail and beeps. See [Door notifications](#door-notifications). |
| **quiet_mode** | Off | `C5_MISC_QUIET_MODE_ON` / `_OFF` | Silences the buzzer for anything that uses `BEEP` (startup, print start and print end tunes, door notifications). |
| **chamber_heat_fan_full** (Pro) | Off | `C5_MISC_CHAMBER_HEAT_FAN_FULL_ON` / `_OFF` | Keeps the chamber heater fan at 90% while the chamber heater is on, instead of dropping it to 50% within 1.5 °C of the target. |
| **host_pressure_advance** (PA BRANCH ONLY INDEV) | Off | `C5_MISC_HOST_PRESSURE_ADVANCE_ON` / `_OFF` | Runs the host pressure advance test at print start, see [Host pressure-advance test](../reference/printer-features.md#host-pressure-advance-test-opencreator-experimental). |

A switch that can't be turned on right now refuses with the reason. For
example, **purge_wipe** refuses when the saved pad is outside the area the head
can reach.

## For one print only

A switch applies to every print until you change it. To change print start
for a single job, add the setting to `C5_PRINT_START` in the slicer's start
G-code instead. A value there wins over the switch for that print only.

| Parameter | Overrides |
| --- | --- |
| `FLOW_CALIBRATION=0` or `1` | **flow_calibration** |
| `PURGE=0` or `1` | **purge** |
| `PURGE_LINE=0` or `1` | **purge_line** |
| `PURGE_LINE_ALL_TOOLS=0` or `1` | **purge_line_all_tools** |
| `BED_LEVELING=0` or `1` | **bed_leveling** |
| `HOST_PRESSURE_ADVANCE=0` or `1` | **host_pressure_advance** (PA branch only) |
| `BUILDPLATE_CHECK=0` | Skips the build plate check (no switch) |
| `POOP=<grams>` | Turns on notower for a multi-tool print (no switch), see [Print workflow](../reference/print-workflow.md#notower-no-prime-tower) |

For example, a print with no bucket purge and no purge line:

```
C5_PRINT_START TOOL=0 BED=60 HOTEND=220 PURGE=0 PURGE_LINE=0
```

!!! note
    Putting `C5_PRINT_START` in the start G-code replaces the one OpenCreator
    builds for you, which fills in each tool's material, the used tools and the
    idle temperatures from the file. Leave it out unless you need a per-print
    override, see [Slicer Configuration](../getting-started/slicer-config.md).

## Purge wipe pad

The **purge_wipe** switch needs a wiper pad beside the purge bucket. The pad
ships set for the X265 wiper mod: X265.5 Y246 to X267 Y258, wiped with strokes
along Y. `C5_PURGE_WIPE` shows the pad, or changes it:

| Parameter | What it sets |
| --- | --- |
| *(none)* | Shows the pad corners, passes and speed, and why it won't wipe, if it won't |
| `X1= Y1= X2= Y2=` | Two opposite corners of the pad, in G-code X/Y. Give all four |
| `PASSES=` | Number of passes, 1 to 25. An even number is rounded up, since it must be odd |
| `SPEED=` | Wipe speed, 300 to 12000 |

The values are saved with the switches, so they survive restarts. The pad must
fit where the head can reach:

- X between 263 and 276. Further left is over the bed (`Pad too far left`),
  further right hits the back wall (`Pad too far right`).
- Y 251 or more, or 246 or more within X264 to X267, the mod's strip. Lower
  hits the docked T3 (`Pad too close to the docks`).
- At least 2 mm one way and 1 mm the other (`Pad too small`).

These limits are `purge_wipe_min_x`, `purge_wipe_max_x` and `purge_wipe_min_y`
in `[creator5_toolchanger]`. You can narrow them, not widen them.

## Door notifications

With **door_notify** on, OpenCreator checks the top and front door switches:

- Opening a door while a print is running or paused gives `The top door was
  opened during the print` (or `front`).
- Starting a print with a door open gives `The front door is open at print
  start` (or both doors).

Each one is a console error, which Fluidd and Mainsail show as a pop-up, and a
300 ms beep unless **quiet_mode** is on. The print isn't paused. To get it on
your phone too, uncomment `[notifier door_open]` in `moonraker.conf`.
`C5_DOORS` shows whether each door is open or closed right now.

## Where switches are stored

The switches are defined by Kalico's `[creator5_toolchanger]` (and, for the Pro
fan switch, `[heater_fan_throttled chamber_heat_fan]`). Their macros are in
`printer.misc.cfg`. Each switch's current value is saved as `c5_<switch>` (for
example `c5_purge_line`) in `c5_misc_variables.cfg` in the config folder, the
`[save_variables]` file. At startup a saved value wins over the default.

## Changing the defaults

A switch's default is only used until you change it the first time. Once a
value is saved in `c5_misc_variables.cfg`, the default is ignored. The defaults
are options in `printer.creator5.cfg` under `[creator5_toolchanger]`:

| Option | Shipped value |
| --- | --- |
| `flow_calibration_default` | True |
| `purge_default` | True |
| `purge_line_default` | True |
| `bed_leveling_default` | True |
| `bed_soak_default` | False |
| `clog_detection_default` | False |
| `lower_bed_on_end_default` | False |
| `chamber_wait_default` | False |
| `park_carriage_on_end_default`, `purge_wipe_default` | False (commented out, shown for reference) |

`purge_line_all_tools_default`, `quiet_mode_default` and `door_notify_default`
aren't in the shipped file; they default to False. The Pro chamber fan switch
uses `full_speed_default` in `printer.pro.cfg`.

You shouldn't need to change a default, since flicking the switch once does the
same and lasts. If you do, put it in your own config file, see
[Making the configs yours](configs-guide.md#the-easy-way-your-own-config-file).
