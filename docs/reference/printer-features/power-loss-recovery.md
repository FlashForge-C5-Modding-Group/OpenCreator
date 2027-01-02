---
full_title: "Power loss recovery on the Creator 5"
description: "How OpenCreator goes on with a print after a power cut: it keeps the bed hot, never homes into the part, and asks first."
---

# Power loss recovery

A power cut, a pulled plug or a Klipper error in the middle of a print doesn't have to end it. When the printer is
back, it offers to go on from where it was. It's on for every print, and there's nothing to set up.

![The touchscreen after a power cut, with Discard, Later and Resume print](../../assets/images/happyscreen/power-loss.png){ .oc-shot loading=lazy }

## What happens

1. **While it prints**, the printer saves its state every 10 seconds and soon after each new layer, from the first
   layer on.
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
- **It never skips a piece.** Klipper plans up to seconds ahead of the nozzle, so a save only counts once the nozzle has
  got there. What was printed after it is printed again.
- **Another power cut while it resumes** doesn't lose the print: the save is kept until the next one replaces it.
- **The hotends heat two at a time**, so the power supply isn't overloaded.

## Does it wear out the storage?

Hardly. A save rewrites one small block in a file that keeps its size and place, about 7 KB with everything the file
system adds. That's around 2 to 5 MB for an hour of printing. Until January 2027 each save made a new file, which wrote 103 KB,
or 37 MB an hour. Two copies take turns, so a power cut in the middle of a save leaves the one before it.

## What it can't do

- The last seconds before the power cut are printed twice, usually up to 13. You may see a small mark there.
- If the power goes in the middle of a hop between two lines, or right after a layer change, the rest of the print can sit
  that bit too high, and the seam is weaker there.
- If the power is off long enough for the bed to cool down, the part can come loose. Check it before you resume.
- Don't move the bed by hand and don't start another print before you've decided. A new print replaces the saved one.
- The file has to be unchanged. If it was deleted or uploaded again with another size, it can't go on.

## Commands and settings

| Command | What it does |
| --- | --- |
| `C5_RECOVERY_PROMPT` | Shows the question again |
| `RECOVER_PRINT` | Resumes without asking |
| `CLEAR_POWER_LOSS_RECOVERY` | Forgets the interrupted print, and turns the heaters off if the bed was kept hot for it |

These go into `[power_loss_recovery]` in your [own config file](../../cfw/configs-guide/overrides.md):

| Option | Default | What it does |
| --- | --- | --- |
| `save_interval` | `10` | Seconds between two saves |
| `keep_bed_hot` | `True` | Heats the bed until you've decided |
| `min_z_clearance` | `5` | How far the bed is lowered before X and Y are homed, in mm |
| `home_delay` | `5` | Seconds to wait after that |
