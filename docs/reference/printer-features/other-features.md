---
description: "The filament dryer and other smaller features OpenCreator supports on the FlashForge Creator 5."
---

# Other features

## Filament dryer (VDS)

On the SoC install, OpenCreator drives FlashForge's two-chamber VDS filament dryer the same way the stock
firmware does: over the printer's internal serial port `/dev/ttyS3` at 115200 baud. Plug the dryer in where
FlashForge says to before installing: the installer only turns the dryer controls on when a dryer answers.
It then writes `printer.accessory.dryer.cfg`, which loads `printer.dryer.cfg`. If you add a dryer later, rerun the
installer or add `[include printer.dryer.cfg]` to `printer.cfg` yourself.

| Command | What it does |
| --- | --- |
| `C5_DRYER_START CHAMBER=A\|B\|AB TEMP=45-85 HOURS=1-48` | Dry one or both chambers (`MINUTES=60-2880` works instead of `HOURS`) |
| `C5_DRYER_STOP CHAMBER=A\|B\|AB` | Stop drying |
| `C5_DRYER_PAUSE CHAMBER=A\|B\|AB` | Turn the heaters off; start again with `C5_DRYER_START` |
| `C5_DRYER_DEHUMIDIFY CHAMBER=A\|B\|AB ENABLE=0\|1` | Keep a chamber dry after drying |
| `C5_DRYER_STATUS` | Firmware version, and each chamber's state, temperature, humidity and time left |
| `C5_DRYER_PLA`, `C5_DRYER_PETG`, `C5_DRYER_ABS`, `C5_DRYER_OFF` | Presets (50, 65 and 80 °C for 6 hours) and stop; add `CHAMBER=A` or `B` for one chamber |

`CHAMBER` defaults to both. The chambers also show up as the temperature sensors **dryer_a** and **dryer_b**,
with their humidity, so Fluidd and Mainsail graph them. Macros can read `printer.creator5_dryer`
(`connected`, `firmware_version`, and per chamber `drying`, `temperature`, `humidity`, `remaining_minutes`).

The dryer's own firmware limits drying to 45-85 °C and 1-48 hours. OpenCreator doesn't update the dryer's
firmware; if `C5_DRYER_STATUS` says it is in its bootloader, update it from stock FlashForge firmware.

## Screen timeout

The touchscreen's backlight turns off after 5 minutes without a touch, and on
again at the next touch. That waking touch doesn't press anything. A keyboard
or gamepad on the printer's USB keeps it on too, and so does Sonic Mania or
DOOM while you play.

To change the time, edit `screen-timeout.conf` in the config folder from
Fluidd or Mainsail: `timeout: 300` is in seconds, and `0` keeps the screen on.
The change takes effect within a few seconds.

It runs as its own small service beside the screen app, so it works with
GrumpyScreen and HelixScreen alike.

## Maintenance reminder

Every 100 print hours a **Maintenance** dialog lists what to clean and
lubricate. It comes up within a minute after a print ends, never during one,
in Fluidd, Mainsail and on the touchscreen.

| Part | What to do |
| --- | --- |
| X shaft and Z rods | Wipe them clean, then apply a little silicone lubricant |
| Y rail and Z screws | Wipe them clean, then apply a thin film of grease |
| Fans | Clear out the dust |
| Positioning balls and rollers of the tools | Every 500 hours: clean and grease them |

- **Done** starts the count again from 0.
- **Later** asks again after 10 more print hours, or after the next print if
  Klipper was restarted.
- `C5_MAINTENANCE` opens the dialog and shows the hours at any time. It's under
  **Misc** in Fluidd, and in **Settings**, **Calibration** on HappyScreen.

The count starts at 0 when you update to a version with the reminder, and covers
all four tools together. The hours per nozzle are counted separately, see
`NOZZLE_HOURS` below.

To change the hours, edit `variable_every: 100` under `[gcode_macro C5_MAINTENANCE]`
in `printer.misc.cfg` and restart Klipper. `0` turns the reminder off.

FlashForge has a guide with a video for each part in its
[maintenance pages](https://wiki.flashforge.com/en/creator-series/creator-5-series/maintenance).
The 100 hours are OpenCreator's own choice: FlashForge gives 500 hours for the
positioning balls and rollers, and 1 to 5 months for the axes, depending on how much you print.

## Spoolman and FilaMan

Moonraker books the filament each print uses on a spool in [Spoolman](https://github.com/Donkie/Spoolman), and AFC tells
it which spool the current tool has. Uncomment `[spoolman]` in `moonraker.conf`, put in your server's address and
restart Moonraker. On an SBC, add the section yourself:

```ini
[spoolman]
server: http://192.168.1.100:7912
```

[FilaMan](https://filaman.app/) should work the same way, with no plugin on the printer. It has everything we use, but
nobody has reported trying it yet, so tell us how it goes. Install its
[Spoolman API plugin](https://docu.filaman.app/Docs/En/16-Plugin-Spoolmanapi) in FilaMan, and use its address with
`/spoolman` at the end:

```ini
[spoolman]
server: http://192.168.1.100:8000/spoolman
```

## Other macros

| Macro | What it does |
| --- | --- |
| `C5_SCREWS_TILT` | Homes if needed and measures the four bed screws (X27/X250, Y15/Y245), then shows the turns for each (`CW-M4` threads) |
| `NOZZLE_HOURS` | Print hours per nozzle, T0–T3. Counted per minute while printing and saved in `c5_misc_variables.cfg` |
| `RESET_NOZZLE_HOURS T=2` | Zero one nozzle's hours after swapping it |
| `C5_MAINTENANCE` | Print hours since the last maintenance, and what to do; see [Maintenance reminder](#maintenance-reminder) |
| `BEEP` | Sound the buzzer: `DURATION` ms (5000), `FREQUENCY` Hz (2500), `LEVEL` 0–100 (100). Silent with **quiet_mode** on |
| `PLAY_MIDI FILE=<name>` | Play a MIDI file from the `midi` folder in the config folder on the buzzer: `SPEED` (1.0), `LEVEL` (60), `TRANSPOSE` (0), `CHANNEL` (0). Without `FILE` it lists the files |
| `STOP_MIDI` | Stop the MIDI playback |
| `C5_DOORS` | Shows whether the top and front doors are open |
| `C5_TOOL_STATUS` | Shows the attached head and all four docks, without moving; see [Check the head and docks](tool-calibration.md#check-the-head-and-docks) |
| `C5_PREPARE_MACHINE` | Homes X/Y and docks an attached head |

For the dock sensor errors that can block `C5_PREPARE_MACHINE`, see
[Dock and pickup errors](tool-calibration.md#dock-and-pickup-errors).
