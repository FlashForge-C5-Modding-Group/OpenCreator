# Menus in Fluidd and on the touchscreen

These macros open a dialog in Fluidd, Mainsail and on the touchscreen, so a
calibration can be started with a confirmation instead of a typed command. The
calibration ones refuse to run during a print (`Not while printing`). Where
the printer must be homed first, they offer to home.

| Macro | What it does |
| --- | --- |
| `LOAD_MENU` | Pick a tool to load. Each tool loads at its AFC lane's temperature (the spool's own, else its material preset), 220 °C if that's outside 150–320 °C. `TEMP=` sets one temperature for all |
| AFC **Unload** (`TOOL_UNLOAD`) | A Creator 5 head is unloaded by hand: the prompt says to cut the filament where it enters the head, then pull it back out of the tube. Nothing moves. Lanes on an [ACE](../../cfw/ace/index.md) are unloaded by the ACE |
| `CAL_DOCK_MENU` | Pick a tool for [dock calibration](tool-calibration.md#toolhead-dock-calibration) |
| `TOOL_OFFSETS_MENU` | The [offset calibration](tool-calibration.md#offset-calibration) wizard |
| `LEVEL_SAVE_MENU` | Pick a bed temperature (cold, 50, 60, 80 or 100 °C) and a soak time (none, 2, 5, 10 or 20 minutes), then probe a full mesh |
| `SHAPER_MENU`, `SHAPER_GRAPH_MENU` | `CALIBRATE_INPUT_SHAPER`, or with [graphs](calibration.md#input-shaper-graphs) |
| `VFA_MENU`, `VFA_GRAPH_MENU` | `VFA_MOTORS` (about 5 minutes) or `VFA_MOTORS_GRAPH` (about 8), see [VFA compensation](../vfa-compensation/index.md) |

`LEVEL_SAVE BED=60 MINUTES=5` does the same as the level menu without the
dialog: it homes if needed, heats the bed and soaks it, probes a full mesh,
saves it as the `default` profile and restarts Klipper (`SAVE_CONFIG`). Print
start loads that mesh when **bed_leveling** is off.

The shaper, VFA and level menus save their result and restart Klipper when
they're done.

The first-run dialog and the macro groups these entries belong to are described
in [First-time setup](first-time-setup.md).
