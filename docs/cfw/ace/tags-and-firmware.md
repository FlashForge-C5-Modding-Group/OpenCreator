---
full_title: "ACE Pro spool tags and firmware"
description: Reading NFC spool tags and flashing ACE 2 Pro firmware from the printer.
---

# Spool tags and firmware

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

The related material and raw-tag commands are listed in
[Commands](commands.md). If the flash is interrupted or the unit disappears,
see [Troubleshooting](troubleshooting.md).
