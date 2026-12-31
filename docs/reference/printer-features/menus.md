---
description: "The calibration, load and unload menus OpenCreator adds to Fluidd, Mainsail and the Creator 5's touchscreen."
---

# Menus in Fluidd and on the touchscreen

These macros open a dialog in Fluidd, Mainsail and on the touchscreen, so a
calibration can be started with a confirmation instead of a typed command. The
calibration ones refuse to run during a print (`Not while printing`). Where
the printer must be homed first, they offer to home.

| Macro | What it does |
| --- | --- |
| `LOAD_MENU` | Pick a tool to load. Each tool loads at its AFC lane's temperature (the spool's own, else its material preset), 220 °C if that's outside 150–320 °C. `TEMP=` sets one temperature for all |
| AFC **Unload** (`TOOL_UNLOAD`) | A Creator 5 head is unloaded by hand: the prompt says to cut the filament where it enters the head, then pull it back out of the tube. Nothing moves. Lanes on an [ACE](../../cfw/ace/index.md) are unloaded by the ACE |
| `C5_COLD_PULL` | Pick a tool to clean with a [cold pull](#cold-pull) |
| `CAL_DOCK_MENU` | Pick a tool for [dock calibration](tool-calibration.md#toolhead-dock-calibration) |
| `TOOL_OFFSETS_MENU` | The [offset calibration](tool-calibration.md#offset-calibration) wizard |
| `LEVEL_SAVE_MENU` | Pick a bed temperature (cold, 50, 60, 80 or 100 °C) and a soak time (none, 2, 5, 10 or 20 minutes), then probe a full mesh |
| `SHAPER_MENU`, `SHAPER_GRAPH_MENU` | `CALIBRATE_INPUT_SHAPER`, or with [graphs](calibration.md#input-shaper-graphs) |
| `VFA_MENU`, `VFA_GRAPH_MENU` | `VFA_MOTORS` (about 5 minutes) or `VFA_MOTORS_GRAPH` (about 8), see [VFA compensation](../vfa-compensation/index.md) |
| `switchscreen` | Pick the [touchscreen](../../cfw/touchscreen.md#switching-screens): HappyScreen, HelixScreen or GrumpyScreen |
| `OC_PLUGINS`, `OC_PLUGIN_MARKET` | The installed [plugins](../plugins/using.md#without-ssh), or the ones you can get |
| `switchhost` | With an SBC: [moving Klipper](../../cfw/rpi-klipper/link.md#moving-klipper) to it, or back to the printer |
| `OC_CONFIG_SYNC` | On a linked SBC: [the printer's own settings](../../cfw/rpi-klipper/link.md#keeping-the-settings-the-same), when they were last copied, and copying them by hand |

`LEVEL_SAVE BED=60 MINUTES=5` does the same as the level menu without the
dialog: it homes if needed, heats the bed and soaks it, probes a full mesh,
saves it as the `default` profile and restarts Klipper (`SAVE_CONFIG`). Print
start loads that mesh when **bed_leveling** is off.

The shaper, VFA and level menus save their result and restart Klipper when
they're done.

## Cold pull

A cold pull clears a partly clogged nozzle: the filament cools until it's firm,
then comes out in one piece with the dirt stuck to it. Load PLA or nylon in the
tool first. Don't use TPU, it stretches instead of pulling. If nothing comes
out of the nozzle at all, a cold pull may not help.

Run `C5_COLD_PULL` and pick the tool, or give it directly with
`C5_COLD_PULL T=1`. The printer has to be homed and not printing. It then:

1. picks up the tool, heats it over the purge bucket and pushes 40 mm through;
2. cools it to 90 °C with the fan;
3. pulls the filament 100 mm back, out of the nozzle and the gears;
4. asks you to pull the filament out of the tube. If it's stuck, press
   **Stuck** to try again 10 °C warmer. Otherwise press **Finish**, which turns
   the heater off and docks the tool.

Look at the tip. If there's dirt on it, cut it off, load the filament again and
repeat until it comes out clean.

| Parameter | Default | |
| --- | --- | --- |
| `T=` | asks | Tool, 0 to 3 |
| `HOT=` | the lane's temperature, at least 250 | Melting temperature, 180 to 320 °C. Use the temperature of the filament that clogged it if that's higher |
| `PULL=` | 90 | Pulling temperature, 60 to 150 °C. Stiffer filaments than PLA and nylon need more |

With an [ACE](../../cfw/ace/index.md) lane the filament can't be taken out at
the head. Press **Finish**, then unload and eject the lane, and check the tip
at the ACE.

The first-run dialog and the macro groups these entries belong to are described
in [First-time setup](first-time-setup.md).
