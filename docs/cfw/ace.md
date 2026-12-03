---
description: How to set up and control an Anycubic ACE Pro or ACE 2 Pro on an OpenCreator Creator 5.
---

# ACE Pro and ACE 2 Pro

OpenCreator runs an Anycubic ACE Pro or ACE 2 Pro through AFC's own ACE unit
(`AFC_ACE` for the ACE Pro, `AFC_ACE2` for the ACE 2 Pro). On a Creator 5 each
ACE slot feeds its own head: slot 1 feeds T0, slot 2 feeds T1, and so on. The
heads' filament switches, about 450 mm before the gears, are where a feed
stops.

## Turning it on

OpenCreator ships a config for each unit, off by default. In Fluidd or
Mainsail, open `printer.cfg`, uncomment the line for your ACE near the top and
restart Klipper (`FIRMWARE_RESTART`):

```ini
#[include ace/ace-pro.cfg]       # ACE Pro
[include ace/ace-2-pro.cfg]      # ACE 2 Pro
```

The settings are in `ace/ace-pro.cfg` or `ace/ace-2-pro.cfg` (and the shared
macros in `ace/ace-macros.cfg`), set up for one ACE with slot 1 feeding T0 to
slot 4 feeding T3; everything below is in there. Change it in Fluidd or
Mainsail and restart Klipper to apply. Updates keep the values you change.

Both files are the same apart from the unit type (`AFC_ACE` or `AFC_ACE2`)
and the temperature sensor's `afc_type` (`ACE` or `ACE2`). Include only one of
them. `ace-macros.cfg` is included by them and is not meant to be included on
its own.

With no ACE line uncommented, the heads run as AFC standalone lanes
(`extruder0` to `extruder3`, from `printer.afc-standalone.cfg`), the same as
without an ACE. See [AFC and tool changing](../reference/architecture/interfaces.md#afc-and-tool-changing)
for how AFC and the toolchanger split the work.

## What happens with filament

| You do | The printer does |
| --- | --- |
| Put a new spool in a slot | The ACE grips it, then feeds it all the way to that head's filament switch and stops. A spool put in during a print waits until the print ends. |
| Press load (Fluidd, Mainsail or GrumpyScreen) | The filament goes from the switch into the gears, the head heats to the filament's temperature and purges. |
| Press unload | The head heats first, the filament is pulled out of the head, and the ACE winds it back to just outside the unit. |
| Press eject | The ACE winds the filament fully back into the unit so you can take the spool out. |

### What the load button runs

`ace-macros.cfg` wraps two AFC commands so the UIs' buttons do the right thing
on a Creator 5:

| Macro | What it does |
| --- | --- |
| `CHANGE_TOOL LANE=<lane>` | The UIs' lane load button. When the printer is not printing or paused: a head lane (`extruder1` to `extruder3`) loads with `C5_LOAD_FILAMENT`; an ACE lane that is not in its head yet runs `_ACE_AUTOLOAD`. Otherwise it is AFC's normal head swap. |
| `TOOL_LOAD LANE=<lane> [TEMP=<C>]` | `TEMP=` first saves that spool's load temperature (`AFC_SET_SPOOL_TEMP`). A head lane loads with `C5_LOAD_FILAMENT` when idle; anything else goes to AFC's own `TOOL_LOAD`. |
| `_ACE_AUTOLOAD LANE=<lane>` | `TOOL_LOAD` (which picks the head up and feeds it), then `_ACE_PURGE`, then `_ACE_AUTOLOAD_DOCK`. |
| `_ACE_PURGE` | Sets the head's automatic nozzle Z (`C5_AUTO_NOZZLE_Z ... FIRST_LAYER_HEIGHT=0.2`), as print start does, then purges with `C5_TOOL_PURGE KEEP_Z=1`. |
| `_ACE_AUTOLOAD_DOCK` | Waits for the nozzle to cool for docking (`C5_COOL_FOR_DOCK`) if it was heated, docks the head (`AFC_UNSELECT_TOOL`) and turns its heater off. |

Loading a head lane needs X and Y homed. If they are not, `_C5_REQUIRE_HOMED`
asks you to home and stops the load.

The load temperature comes from the spool: its Spoolman temperature if it has
one, otherwise its material (`default_material_temps` in `AFC/AFC.cfg`, then a
built-in table of about 50 filament types), otherwise the `default` there.

## The unit

```ini
[AFC_ACE2 ACE_1]          # [AFC_ACE ACE_1] for an ACE Pro
serial_port: auto
mode: direct
feed_speed: 100
retract_speed: 100
insert_feed_to_toolhead: True
```

The table gives the module's default. Where OpenCreator's `ace-pro.cfg` and
`ace-2-pro.cfg` set something else, that is noted.

| Option | Default | What it does |
| --- | --- | --- |
| `serial_port` | | `auto` finds the ACE on USB, or give the device path. With `auto`, an ACE 2 Pro is any CH34x serial device (USB vendor `1a86`) and an ACE Pro is an `ANYCUBIC` device link. |
| `ace_index` | 1 | Which ACE this is, when there is more than one. |
| `mode` | `combined` | `direct`: each slot feeds its own head (the Creator 5 setup). `combined`: slots share a hub. |
| `feed_speed` / `retract_speed` | 100 | Feed and wind-back speed in mm/s. Capped at `max_feed_speed`. |
| `max_feed_speed` | 100 | Upper limit for the speeds above. Stock ACE firmware refuses feeds faster than 100; raise it only on firmware that allows more. |
| `unload_head_first` | 50 | On unload the head pulls back at least this many mm on its own before the ACE starts winding. |
| `prep_ready_timeout` | 90 | Seconds to wait for the unit's own load cycle to finish. |
| `feed_departure_timeout` | 3 | Seconds a feed or wind-back may take to start moving before it counts as not started. |
| `insert_feed_to_toolhead` | False | Feed a new spool to its head's switch on insert (on in the Creator 5 config). Off: it is only parked `dist_hub` out of the unit. |
| `insert_feed_step` | 10 | The last part of that feed goes in steps of this many mm, checking the switch after each. |
| `insert_feed_extra` | 250 | How far past the expected switch position it keeps stepping before giving up and winding back. |
| `load_approach_length` / `load_approach_speed` | 30 / 50 | The last stretch before the switch goes this far at this slower speed, so the rollers don't grind the filament. 0 feeds the whole way at `feed_speed`. The Creator 5 config sets 50 / 25. |
| `load_retry_pulse` / `load_retry_timeout` | 100 / 10 | If the switch has not triggered after the feed, pulse this many mm for up to this many seconds. |
| `sensor_to_gears` | 0 | After the switch, push this far on to the gears. The Creator 5 config sets 700. |
| `sensor_to_gears_speed` | 25 | Speed for that push. The Creator 5 config sets 100. |
| `sensor_to_gears_catch` | 0 | The last this-many mm of it run with the extruder turning at the head's `tool_load_speed`, so the gears catch the tip. The Creator 5 config sets 150. |
| `use_feed_assist` | True | The ACE keeps feeding while the active head prints, so the extruder does not drag filament through the tube. |
| `assist_watchdog` | True | Turns feed assist back on if it drops out during a print. |
| `stuck_spool_detection` | True (ACE 2), False (ACE Pro) | Pause the print on a tangle. The ACE Pro trips when feed assist has run non-stop for `stuck_time`; the ACE 2 Pro trips on its firmware's own stuck, tangled, assist or motor error for the active slot. |
| `stuck_time` | 4 | Seconds before that counts as stuck (ACE Pro). At least 2. |
| `eject_buffer` | 475 | Extra mm to wind back on eject, past `dist_hub`, to pull the filament fully into the unit. |
| `max_dryer_temperature` | 70 (ACE 2), 55 (ACE Pro) | The highest dryer temperature. Higher `TEMP=` values are capped to it. |
| `dryer_default_duration` | 120 | Minutes a drying cycle runs when you start it from the dashboard's temperature row, which has no duration of its own. |
| `dry_rotate_length` / `dry_rotate_speed` / `dry_rotate_interval` | 150 / 15 / 300 | With `AFC_ACE_DRY ROTATE=1`: every `dry_rotate_interval` seconds each empty slot winds back `dry_rotate_length` mm at `dry_rotate_speed` mm/s, so the spool turns. |
| `fallback_without_ace` | True | With no ACE on USB, start without it (the heads work as their own lanes) instead of failing. |
| `missing_ace_wait` | 20 | Seconds to wait for the ACE to appear after a boot before running without it. |
| `serial_log` | False | Log every ACE message to `AFC_ACE_serial.log`. Only for debugging: the ACE is polled several times a second, so the log grows by about 10 MB every few hours and costs Klipper CPU time. |
| `baud_rate` | 230400 (ACE 2), 115200 (ACE Pro) | Serial speed. |
| `feed_check_length` / `feed_error_length` | 200 / 185 | ACE 2 only: the feed check the firmware runs against its encoder. `feed_error_length` must be smaller than `feed_check_length`. `AFC_ACE_FEED_INFO` helps tune them. |

## The lanes, hubs and heads

Each slot is a lane, with a hub (the tube to its head) and the head itself:

```ini
[AFC_lane lane1]
unit: ACE_1:1          # unit and slot
extruder: extruder0    # the head this slot feeds
hub: ACE_1_hub1
map: T0
dist_hub: 60           # mm from the slot to the park point just out of the unit

[AFC_hub ACE_1_hub1]
switch_pin: virtual
afc_bowden_length: 900          # park point to the head's switch
afc_unload_bowden_length: 900   # how far to wind back on unload

[AFC_extruder extruder0]
tool_stn: 70           # switch/gears to the nozzle on load
tool_stn_unload: 100   # how far the head pulls back on unload
tool_load_speed: 6
tool_unload_speed: 10
```

`afc_bowden_length` can be on the short side: the load pulses on until the
switch triggers. To measure it, run `AFC_ACE_CALIBRATE UNIT=ACE_1 LANE=lane1`
with the head empty. It feeds until the switch triggers and saves the length.

The hubs use `switch_pin: virtual`: there is no sensor where the tubes leave
the ACE. That is why `dist_hub` is a fixed 60 mm in the shipped config, and why
`AFC_ACE_CALIBRATE_HUB` refuses to run on it.

## Commands

All take `UNIT=ACE_1` (your unit's name).

| Command | What it does |
| --- | --- |
| `AFC_ACE_STATUS` | The unit's status and each slot's state. |
| `AFC_ACE_DRY [TEMP=<C>] [DURATION=<minutes>] [ROTATE=1]` | Start the dryer. Defaults: 50 C for 90 minutes. See [Drying](#drying). |
| `AFC_ACE_DRY_STOP` | Stop the dryer. |
| `AFC_ACE_TEMP_INFO` | Box, heater and room temperature and humidity. |
| `AFC_ACE_FAN [SPEED=<0-100>]` | The unit's fan in percent, default 100. ACE 2 only; the ACE Pro's firmware ignores it. |
| `AFC_ACE_CALIBRATE LANE=<lane>` | Measure the park point to switch distance (`afc_bowden_length`). |
| `AFC_ACE_CALIBRATE_HUB LANE=<lane>` | Measure the slot to hub sensor distance (`dist_hub`). Needs a real hub sensor; with `switch_pin: virtual`, as shipped, it refuses. |
| `AFC_ACE_LANE_RESET LANE=<lane>` | Wind a lane's filament back into the unit. |
| `AFC_ACE_FEED_ASSIST ENABLE=0\|1 LANE=<lane>` (or `SLOT=<n>`, from 0) | Start or stop feed assist for one slot. `ENABLE=0` keeps it off, also against `assist_watchdog`, until it is started again or the lane is loaded. |
| `AFC_ACE_STUCK_SPOOL_DETECTION ENABLE=0\|1 [STUCK_TIME=<s>]` | Turn tangle detection on or off until the next restart. |
| `AFC_ACE_SET_MATERIAL SLOT=<n> NAME=<text>` | Store a material name in a slot, counted from 0 (ACE 2). It is kept in the unit and read back to confirm. |
| `AFC_ACE_MATERIAL_INFO [SLOT=<n>]` | Read the material name stored in a slot (from 0, default 0). |
| `AFC_ACE_RFID_RESCAN LANE=<lane>` | Read a lane's spool tag again; see [NFC spool tags](#nfc-spool-tags). |
| `AFC_ACE_BUFFER_STATE` | Each slot's buffer and filament sensors, for troubleshooting. |
| `AFC_ACE_SENSOR_STATE` | The ACE 2's raw filament sensor bits, for troubleshooting. |
| `AFC_ACE_FEED_INFO` | ACE 2: per-slot feed steps, commanded length and encoder reading, for tuning `feed_check_length`. |
| `AFC_ACE_FEED_TEST [SLOT=<n>] [LENGTH=100] [START=10] [END=250] [STEP=20]` | Feeds at a range of speeds to see whether the speed setting changes the feed rate. Moves filament. |
| `AFC_ACE_RFID_DUMP [SLOT=<n>] [LANE=<lane>]` | The full raw tag read for a slot. |
| `AFC_ACE_CMD METHOD=<method> [PARAMS=...]` | Send a raw ACE protocol command and print the reply, for example `METHOD=get_status`. For debugging only. |
| `AFC_ACE_FLASH [FILE=<file>]` | Flash ACE 2 Pro firmware; without `FILE` it lists the firmware you've uploaded. See below. |

The normal AFC commands work too: `TOOL_LOAD LANE=lane1`, `TOOL_UNLOAD`,
`LANE_UNLOAD LANE=lane1` (eject), `SET_MATERIAL`, `SET_COLOR`, and
`SET_FILAMENT_INFO LANE=lane1 VENDOR="Polymaker" NAME="PolyTerra PLA"` for the
brand and filament name.

## Drying

`AFC_ACE_DRY UNIT=ACE_1 TEMP=50 DURATION=240` starts the dryer. `TEMP` is capped
to `max_dryer_temperature` (70 C on the ACE 2 Pro, 55 C on the ACE Pro). The
`FAN` parameter is accepted but the ACE Pro always runs its fan at its own
speed. Stop it with `AFC_ACE_DRY_STOP UNIT=ACE_1`.

`ROTATE=1` turns the spools while drying, so they dry evenly. It is refused
while any lane on that unit has filament loaded to the hub or the head, and
only slots with nothing in the feed gears turn. Wind the filament back first
(tip secured to the spool) to dry with rotation.

With the `[temperature_sensor ACE_1]` section (shipped in both configs), the
ACE shows as one row on the Fluidd or Mainsail dashboard with a settable
target. Setting a target starts drying for `dryer_default_duration` minutes
(120); setting 0 stops it. From the console that is
`SET_TEMPERATURE_FAN_TARGET TEMPERATURE_FAN=ACE_1 TARGET=50 [DURATION=<minutes>]`.
`TURN_OFF_HEATERS` leaves the dryer alone, so the end of a print does not
stop a drying cycle.

## Multiplexing

!!! note "Testing"
    Multiplexing works in the code but has had little printing yet. Report how
    it goes on the [Discord](https://discord.gg/RsdkqDtfww).

With a multiplexing adapter, several ACE slots (from one or more ACEs) feed the
same head. A tool change between two slots of one head swaps the filament
instead of the head: the head goes to the purge bucket (Z never goes down), the
old filament is pulled out and wound back past the adapter, the new one is fed
in and the flush is purged into the bucket, then the print carries on.

Turn it on per unit with `multiplex: True`, and list in `heads` which head
(0–3) each of its four slots feeds, `-` for an unused slot:

```ini
# Slots 1-2 into T0's head, slot 3 into T1's, slot 4 unused
[AFC_ACE2 ACE_1]
serial_port: auto
ace_index: 1
mode: direct
multiplex: True
heads: 0, 0, 1, -
```

The unit makes the lanes and hubs for those slots. Each head keeps its own
number for its first slot, and every other slot counts up from T4, so one ACE
with all four slots into T0's head gives T0, T4, T5 and T6. In the slicer, each
slot is a filament by its T number; pass the flush with
`T[next_extruder] PURGE_LENGTH=[flush_length]` in the change-filament G-code.
Measure each path through the adapter with `AFC_ACE_CALIBRATE`.

| Option (ACE unit) | Default | What it does |
| --- | --- | --- |
| `multiplex` | False | Swap filament between slots of one head and give every slot its own tool number. |
| `heads` | | The head each slot feeds, `-` for unused. |
| `multiplex_park_distance` | 100 | mm past the head's switch an unloaded slot waits; must reach past the adapter's merge point. |
| `multiplex_purge_length` | toolchanger's | Flush in mm when the tool change gives no `PURGE_LENGTH`. |

Kalico's `docs/Creator5_ACE_Multiplex.md` has every step and option.

## NFC spool tags

When you put a spool with an NFC tag into the ACE, the lane fills in by itself:
material, colour, temperatures and brand. The ACE's firmware reads the tag;
the stock firmware only reads Anycubic's tags, while
[OpenCubic](https://github.com/Jupsi/OpenCubic) also reads Bambu Lab, Elegoo,
TigerTag, OpenSpool and OpenPrintTag (flash it with `AFC_ACE_FLASH`, below).
The tag often only passes the reader once the ACE turns the spool, so it can
take up to about 20 seconds after you insert it. The brand comes from the
tag's SKU (Anycubic and Bambu Lab so far); for other tags, or spools without
one, set it with `SET_FILAMENT_INFO`. A temperature the tag gets wrong is
ignored, and the lane loads at its material's usual temperature instead.
`AFC_ACE_RFID_RESCAN UNIT=ACE_1 LANE=<lane>` reads a lane's tag again.

## Flashing ACE 2 Pro firmware

You can flash an ACE 2 Pro from the printer with a firmware file you supply,
for example AFC's `AFC_ACE2PRO.bin` (RFID passthrough and 140 mm/s feeds) or
Anycubic's stock image to go back. A Kobra S1 `.swu` update package works too:
the updater takes the ACE firmware out of it.

1. Run `AFC_ACE_FLASH UNIT=ACE_1`. It creates an `ace_firmware` folder next to
   `printer.cfg`; upload your `.bin` or `.swu` into it from Fluidd or Mainsail.
   Running it again lists what's there.
2. Optional: `AFC_ACE_FLASH UNIT=ACE_1 FILE=AFC_ACE2PRO.bin DRY_RUN=1` reads the
   unit's current version and checks the file without writing anything.
3. `AFC_ACE_FLASH UNIT=ACE_1 FILE=AFC_ACE2PRO.bin` flashes it. It takes about a
   minute, with progress in the console. AFC lets go of the ACE meanwhile, so
   don't print or restart Klipper.
4. When the console says so, switch the ACE off, then on again. It only runs
   the new firmware after a power cycle. AFC reconnects by itself once it's
   back; the `ACE device info` line in the AFC log shows the version it runs
   (`AFCACE2PRO` for AFC's build, `V1.1.31` for stock).

It won't run during a print or a pause. It skips a flash when the unit already
reports the `VERSION=` you give (default `1.0.0`); add `FORCE=1` to flash
anyway, for example after an interrupted flash. An interrupted flash leaves the
ACE in its loader, from which it can be flashed again: power cycle it and run
the same command with `FORCE=1`. If AFC never found the unit, give its port
with `PORT=/dev/ttyACM0`. Keep a copy of the stock firmware before you start.

## The ACE's temperature and humidity

Both shipped configs already have this section. It shows the ACE on the
Fluidd or Mainsail dashboard (see [Drying](#drying) for its target):

```ini
[temperature_sensor ACE_1]
sensor_type: aht2x
afc_type: ACE2        # ACE for an ACE Pro
ace_unit: ACE_1
min_temp: 0
max_temp: 85
```

## Running without the ACE

Unplug the ACE and restart Klipper: with `fallback_without_ace: True` the
printer starts without it, and each head works as its own lane again (load by
hand at the head). Plug it back in and restart Klipper (`RESTART` or
`FIRMWARE_RESTART`) to use it.

At startup the unit looks for its ACE on USB. Within the first 2 minutes after
a boot it waits up to `missing_ace_wait` seconds for it to show up; later it
checks once. When it is missing:

- The console says `ACE_1: no ACE found, running without it`.
- The ACE lanes and hubs are not added, and AFC keeps the heads' own lanes
  (`extruder0` to `extruder3`) and T0 to T3.
- The ACE lanes' saved spools, colours and maps are kept in `AFC/AFC.var.unit`
  and come back with the ACE.
- The ACE temperature sensor reads 0 C.

With `fallback_without_ace: False` a missing ACE is an error instead.

## Troubleshooting

| You see | What it means and what to do |
| --- | --- |
| `ACE_1: no ACE found, running without it` | The ACE was not on USB at startup. Check the cable and power, then restart Klipper. With an explicit `serial_port`, check that the path exists. |
| `ACE not connected` from an `AFC_ACE_*` command | Klipper has no connection to the unit right now, for example while it runs without the ACE, or during `AFC_ACE_FLASH`. |
| `Missing dock confirmation for T0,...; motion blocked` | The toolchanger does not see every head docked or attached, so it blocks motion. Right after a Klipper restart this can last a few minutes. Wait, check that every head sits in its dock, then home again. A load or autoload stops here too, because it picks a head up. |
| A home prompt when you press load | X and Y are not homed. Home, then load again. |
| `AFC_ACE_DRY: ROTATE disabled ... still has filament loaded` | A lane on that unit has filament loaded to the hub or head. Drying runs without rotation; wind the filament back to rotate. |
| `Hub calibration requires a physical hub sensor, not virtual` | `AFC_ACE_CALIBRATE_HUB` on the shipped config. Keep `dist_hub` as it is, or set it by hand. |
| The print pauses for a stuck spool | Tangle detection tripped. Free the spool and resume. Turn it off until the next restart with `AFC_ACE_STUCK_SPOOL_DETECTION UNIT=ACE_1 ENABLE=0`. |
| A load stops short of the gears | Raise `sensor_to_gears`, or run `AFC_ACE_CALIBRATE` for that lane if it stops before the switch. |

For a support request, run `support-zip.sh` (GrumpyScreen runs the same
script from its menu). It writes `support.zip` to the config folder with
`printer.log`, `AFC.log`, the logs in `/tmp`, and the configs in the config
folder and `AFC/`. It does not include the `ace/` folder, so attach your
`ace/ace-pro.cfg` or `ace/ace-2-pro.cfg` as well. For a communication problem,
turn on `serial_log` for one session and attach `AFC_ACE_serial.log`. See
[Logs](../reference/architecture/printer-layout.md#logs) for where each log lives.
