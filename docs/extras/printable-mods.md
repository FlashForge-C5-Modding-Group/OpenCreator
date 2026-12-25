---
full_title: "Printable mods for the Creator 5 and 5 Pro"
description: "Printable parts for the FlashForge Creator 5 and 5 Pro: poop buckets, nozzle wipers and more, made by the OpenCreator community."
---

# Printable Mods

Printable parts made for the Creator 5 and 5 Pro from the community of the OpenCreator project.

## Poop Buckets

[OpenCreator Creator 5 / 5 Pro Poop Bucket](https://makerworld.com/en/models/3756397-opencreator-creator-5-5-pro-poop-bucket)

A poop bucket with blocking lever to be used in OpenCreator send's notower mode, 
also a nice bucket overall without the need for outside parts. Made by @Spam N Rice

## Nozzle wiper
[T3 Nozzle Wiper using CC1/2 wipers with connector](https://makerworld.com/en/models/3762780-t3-nozzle-wipe-2mm-lower)

A wiper for the C5 that allows for use of the OpenCreator poop bucket. Remixed by @DKP

## Leveling tools

[OpenCreator FlashForge Creator 5 Leveling Tool](https://www.printables.com/model/1888811-official-opencreator-flashforge-creator-5-leveling) on Printables.

A tool for leveling the bed. Use it with `C5_SCREWS_TILT`, which probes the
bed screws and tells you how far to turn each one. Made by @SycoAniliz.

[FlashForge Creator 5 screw tilt leveling screw](https://makerworld.com/en/models/3706571-creator-5-5-pro-screw-tilt-bed-level-tool) on MakerWorld

A tool for leveling the bed. Use it with `C5_SCREWS_TILT`, which probes the
bed screws and tells you how far to turn each one. Made by @Spam N Rice.

### Using `C5_SCREWS_TILT`

Run `C5_SCREWS_TILT` from the console. It homes the printer if it isn't homed yet, then runs
Klipper's `SCREWS_TILT_CALCULATE` over the four bed screws (`[screws_tilt_adjust]` in
`printer.misc.cfg`):

| Screw | Position (X, Y) |
| --- | --- |
| rear left | 27, 245 |
| rear right | 250, 245 |
| front right | 250, 15 |
| front left | 27, 15 |

The first screw is the reference. For each of the others, the console shows which way and how far
to turn it, for example `CW 00:15` for a quarter turn clockwise (hours and minutes on a clock
face). The config sets the screws as M4 (`screw_thread: CW-M4`). Turn the screws with the tool,
run the macro again, and repeat until every screw is close to `00:00`.

## Want to list your own?

Let us know on our Discord!
