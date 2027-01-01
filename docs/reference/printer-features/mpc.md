---
full_title: "MPC heater control on the Creator 5"
description: "Turn on and calibrate Kalico's MPC for the Creator 5's hotends, for steadier nozzle temperatures, and go back to PID."
---

# MPC heater control

MPC (model predictive control) is another way for Kalico to control the hotends. It works with a model of
the heater, the part fan and the filament, so the temperature stays steadier when the flow or the fan changes.
It's off by default and replaces PID for the hotends. It works the same on the printer and on an SBC.

## Turn it on

!!! warning "Calibrate before you print"
    Kalico refuses to heat a hotend on MPC until it's calibrated.

1. Open `printer.mpc.cfg` in Fluidd or Mainsail and uncomment the four `[extruder]` blocks at its end.
   `printer.cfg` includes that file already, and a PID calibration saved earlier can stay.
2. Save and restart Klipper.
3. Run `C5_MPC_CALIBRATE`. It picks up each tool in turn, calibrates it over the bucket, docks it and saves
   once at the end.

| Parameter | Default | |
| --- | --- | --- |
| `TOOL=<n>` | all | Only this tool, `0` to `3` |
| `TARGET=<temperature>` | `250` | The temperature to calibrate at |
| `T0=` to `T3=` | `TARGET` | The temperature for one tool |
| `SAVE=0` | `1` | Don't save; run `SAVE_CONFIG` yourself |

To go back to PID, comment the blocks out again, restart Klipper and run `C5_PID_CALIBRATE`.

## Heater power

`heater_power` is 36 W: the nozzle heaters give less power the hotter they get, and this is about what they give
at 250 °C, measured on a Creator 5 Pro. Calibrate again if you change it, because the other values come from it.

## Filament material

The model also uses the filament's density and heat capacity. A print sets them for all four tools from the
filament types in the slicer, with nothing to change in OrcaSlicer. An unknown type uses the defaults.

If you start prints with your own `C5_PRINT_START` line, add `MATERIAL0=` to `MATERIAL3=`, for example
`MATERIAL0=PLA MATERIAL1=PETG`. See [its parameters](../print-workflow/print-start.md#c5_print_start-parameters).

The values for each material, and where they come from, are in
[CREATOR5_MPC.md](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/blob/main/config-docs/CREATOR5_MPC.md#material-defaults).
To use your own, edit the table of `_SET_MPC_MATERIAL` in `printer.mpc.cfg`.

## Waiting for a temperature

With MPC the sensor can stay a few degrees from the target, so `M109` goes on from 2 °C below to 5 °C above it.
