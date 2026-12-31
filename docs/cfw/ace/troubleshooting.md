---
full_title: "ACE Pro troubleshooting on the Creator 5"
description: Running with an ACE disconnected and diagnosing ACE connection, loading, drying and toolchanger messages.
---

# Troubleshooting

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

## Common messages and symptoms

| You see | What it means and what to do |
| --- | --- |
| `ACE_1: no ACE found, running without it` | The ACE was not on USB at startup. Check the cable and power, then restart Klipper. `printer.log` lists what was on USB instead (`On USB now:`). An ACE 2 Pro is `1a86:55d3 USB Single Serial (ttyACM0)` or `1a86:7523 USB Serial (ttyUSB0)`: if it's missing there, the printer doesn't see it at all, and if it's there without a `tty`, its driver isn't loaded. With an explicit `serial_port`, check that the path exists. |
| `ACE not connected` from an `AFC_ACE_*` command | Klipper has no connection to the unit right now, for example while it runs without the ACE, or during `AFC_ACE_FLASH`. |
| `Missing dock confirmation for T0,...; motion blocked` | The toolchanger does not see every head docked or attached, so it blocks motion. Right after a Klipper restart this can last a few minutes. Wait, check that every head sits in its dock, then home again. A load or autoload stops here too, because it picks a head up. |
| A home prompt when you press load | X and Y are not homed. Home, then load again. |
| `AFC_ACE_DRY: ROTATE disabled ... still has filament loaded` | A lane on that unit has filament loaded to the hub or head. Drying runs without rotation; wind the filament back to rotate. |
| `Hub calibration requires a physical hub sensor, not virtual` | `AFC_ACE_CALIBRATE_HUB` on the shipped config. Keep `dist_hub` as it is, or set it by hand. |
| The print pauses for a stuck spool | Tangle detection tripped. Free the spool and resume. Turn it off until the next restart with `AFC_ACE_STUCK_SPOOL_DETECTION UNIT=ACE_1 ENABLE=0`. |
| AFC says a tool is loaded, but it's empty | Check that the filament is out of the head, switch to that tool and run `UNSET_LANE_LOADED`; see [AFC commands](../afc-commands.md#fix-the-loaded-status). |
| A load stops short of the gears | Raise `sensor_to_gears`, or run `AFC_ACE_CALIBRATE` for that lane if it stops before the switch. |

## What to send for support

For a support request, make a support zip: tap **Settings**, **Tools**, **Support ZIP**
in HappyScreen, use GrumpyScreen's menu, or run `support-zip.sh`. It writes `support.zip` to the config folder with
`printer.log`, `AFC.log`, the logs in `/tmp`, and the configs in the config
folder and `AFC/`. It does not include the `ace/` folder, so attach your
`ace/ace-pro.cfg` or `ace/ace-2-pro.cfg` as well. For a communication problem,
turn on `serial_log` for one session and attach `AFC_ACE_serial.log`. See
[Logs](../../reference/architecture/printer-layout.md#logs) for where each log lives.

`AFC_ACE_BUFFER_STATE`, `AFC_ACE_SENSOR_STATE` and `AFC_ACE_FEED_INFO` provide
additional sensor and encoder detail; see [Commands](commands.md). Enable
`serial_log` only while diagnosing a problem because it grows quickly and
uses Klipper CPU time.
