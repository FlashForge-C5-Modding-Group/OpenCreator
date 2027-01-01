---
full_title: "ACE Pro commands for the Creator 5"
description: ACE-specific AFC commands for status, calibration, feeding, materials, sensors and troubleshooting.
---

# Commands

With more than one ACE, all of these commands need `UNIT=ACE_1` (the unit's name). With a
single ACE you can leave it out.

| Command | What it does |
| --- | --- |
| `AFC_ACE_STATUS` | The unit's status and each slot's state. |
| `AFC_ACE_DRY [TEMP=<C>] [DURATION=<minutes>] [ROTATE=1]` | Start the dryer. Defaults: 50 C for 90 minutes. See [Drying](drying.md). |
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
| `AFC_ACE_RFID_RESCAN LANE=<lane>` | Read a lane's spool tag again; see [NFC spool tags](tags-and-firmware.md#nfc-spool-tags). |
| `AFC_ACE_BUFFER_STATE` | Each slot's buffer and filament sensors, for troubleshooting. |
| `AFC_ACE_SENSOR_STATE` | The ACE 2's raw filament sensor bits, for troubleshooting. |
| `AFC_ACE_FEED_INFO` | ACE 2: per-slot feed steps, commanded length and encoder reading, for tuning `feed_check_length`. |
| `AFC_ACE_FEED_TEST [SLOT=<n>] [LENGTH=100] [START=10] [END=250] [STEP=20]` | Feeds at a range of speeds to see whether the speed setting changes the feed rate. Moves filament. |
| `AFC_ACE_RFID_DUMP [SLOT=<n>] [LANE=<lane>]` | The full raw tag read for a slot. |
| `AFC_ACE_CMD METHOD=<method> [PARAMS=...]` | Send a raw ACE protocol command and print the reply, for example `METHOD=get_status`. For debugging only. |
| `AFC_ACE_FLASH [FILE=<file>]` | Flash ACE 2 Pro firmware; without `FILE` it lists the firmware you've uploaded. See [Flashing ACE 2 Pro firmware](tags-and-firmware.md#flashing-ace-2-pro-firmware). |

## Normal AFC commands

The normal AFC commands work too: `TOOL_LOAD LANE=lane1`, `TOOL_UNLOAD`,
`LANE_UNLOAD LANE=lane1` (eject), `SET_MATERIAL`, `SET_COLOR`, and
`SET_FILAMENT_INFO LANE=lane1 VENDOR="Polymaker" NAME="PolyTerra PLA"` for the
brand and filament name. To fix a wrong loaded status or clear an error, see
[AFC commands](../afc-commands.md).

The web UI load buttons are wrapped by OpenCreator's ACE macros. Their exact
behavior is described under [What the load button runs](index.md#what-the-load-button-runs).
Feed distances, timeouts and speeds are configured on
[Unit, lanes and hubs](configuration.md).
