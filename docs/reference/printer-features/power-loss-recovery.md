---
full_title: "Power loss recovery on the Creator 5"
description: "How OpenCreator goes on with a print after a power cut: it keeps the bed hot, never homes into the part, and asks first."
---

# Power loss recovery

A power cut, a pulled plug or a Klipper error in the middle of a print doesn't have to end it. When the printer is
back, it offers to go on from where it was. It's on for every print, and there's nothing to set up.

[![The touchscreen after a power cut, with Discard, Later and Resume print](../../assets/images/happyscreen/power-loss.png){ .oc-shot loading=lazy }](../../assets/images/happyscreen/power-loss.png)

## What happens

1. **While it prints**, the printer saves its state every 10 seconds, from the first layer on.
2. **When the power is back**, it heats the bed to the print's temperature again by itself, so the part stays stuck
   down. That goes on until you decide, also if you're only home hours later.
3. **It asks you**, on the touchscreen and in Fluidd or Mainsail:

| Button | What it does |
| --- | --- |
| **Resume print** | Goes on with the print |
| **Later** | Closes the question and keeps the bed hot. Run `C5_RECOVERY_PROMPT` to get it back |
| **Discard** | Forgets the print and turns the heaters off |

It never starts by itself: something could have fallen onto the bed meanwhile. Check that only the part is on it.

## Why it doesn't ruin the part

- **Z is never homed.** That would press the nozzle into your print. The bed stays where it stopped, so the saved
  height is used instead. The bed is lowered first, then only X and Y are homed.
- **It comes back past the docks**, the same way as after a tool change, so it doesn't run into a parked tool.
- **Everything is as it was:** the tool, all temperatures, the bed mesh, fan, speed and flow, the layer count, print
  time and estimates, and the notower purge settings.
- **The hotends heat two at a time**, so the power supply isn't overloaded.

## What it can't do

- Up to 10 seconds of the print are printed twice, because that's how often it saves. You may see a small mark there.
- If the power is off long enough for the bed to cool down, the part can come loose. Check it before you resume.
- Don't move the bed by hand and don't start another print before you've decided. A new print replaces the saved one.
- The file has to be unchanged. If it was deleted or uploaded again with another size, it can't go on.

## Commands and settings

| Command | What it does |
| --- | --- |
| `C5_RECOVERY_PROMPT` | Shows the question again |
| `RECOVER_PRINT` | Resumes without asking |
| `CLEAR_POWER_LOSS_RECOVERY` | Forgets the interrupted print, and turns the heaters off if the bed was kept hot for it |

These go into `[power_loss_recovery]` in a file in [`custom/klipper/`](../../cfw/configs-guide/overrides.md#the-easy-way-the-custom-folder):

| Option | Default | What it does |
| --- | --- | --- |
| `save_interval` | `10` | Seconds between two saves |
| `keep_bed_hot` | `True` | Heats the bed until you've decided |
| `min_z_clearance` | `5` | How far the bed is lowered before X and Y are homed, in mm |
| `home_delay` | `5` | Seconds to wait after that |
