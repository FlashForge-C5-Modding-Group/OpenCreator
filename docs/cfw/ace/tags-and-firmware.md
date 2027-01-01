---
full_title: "ACE Pro spool tags and firmware"
description: Reading NFC spool tags, recognizing spools by their tag, and flashing ACE Pro and ACE 2 Pro firmware from the printer.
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

### Spoolman by the tag's UID

Every NFC tag has a number of its own, its UID. With firmware that reports it,
a spool is recognized again: pick its Spoolman spool once, in Fluidd, Mainsail
or with `SET_SPOOL_ID`, while it sits in the ACE. From then on that spool is
set by itself whenever you insert it, in any slot of any of your ACEs. This
also works with tags the ACE can't read anything else from.

- **Needs** [Spoolman](../../reference/printer-features/other-features.md) and
  OpenCubic's NFC beta: 1.0.8 or newer on an ACE 2 Pro, 1.1.3 or newer on an
  ACE Pro. Other firmware works as before, without this.
- **To change it,** pick another spool while the tag is in the ACE.
- **Two tags on one spool** each have their own UID. Pick the spool once for
  each of them.
- `AFC_ACE_RFID_RESCAN` shows a tag's UID. They are kept in
  `AFC.tag_spools.json` in the config folder's `AFC` folder.

## Flashing ACE firmware

You can flash an ACE Pro or an ACE 2 Pro from the printer. We use
[OpenCubic](https://github.com/Jupsi/OpenCubic), custom firmware that reads the
spool tags of more brands. Download the file for your ACE from its
[releases](https://github.com/Jupsi/OpenCubic/releases/latest):

| Your ACE | File |
| --- | --- |
| ACE Pro | starts with `ACE_`, such as `ACE_V1.3.863_20261103.bin` |
| ACE 2 Pro | starts with `ACE2_`, such as `ACE2_V1.0.7_20261103.bin` |

The wrong one would stop an ACE from working, so OpenCreator looks inside the
file and refuses it.

!!! note "New for the ACE Pro"
    Flashing an ACE Pro from the printer hasn't been tried on many units yet.
    Tell us how it goes on the [Discord](https://discord.gg/RsdkqDtfww).

To go back, flash Anycubic's own firmware the same way. OpenCubic keeps it in
[`originalFirmware`](https://github.com/Jupsi/OpenCubic/tree/main/originalFirmware).
For an ACE 2 Pro, a Kobra S1 `.swu` update package works too: the updater takes
the ACE firmware out of it.

1. Run `AFC_ACE_FLASH UNIT=ACE_1`. It creates an `ace_firmware` folder next to
   `printer.cfg`; upload your file into it from Fluidd or Mainsail.
   Running it again lists what's there.
2. Optional: `AFC_ACE_FLASH UNIT=ACE_1 FILE=ACE2_V1.0.7_20261103.bin DRY_RUN=1`, with
   your file's name, reads the unit's current version and checks the file without writing anything.
3. `AFC_ACE_FLASH UNIT=ACE_1 FILE=ACE2_V1.0.7_20261103.bin` flashes it. It
   takes about a minute, with progress in the console. AFC lets go of the ACE meanwhile, so
   don't print or restart Klipper.
4. An ACE Pro restarts into the new firmware by itself. Switch an **ACE 2 Pro**
   off, then on again when the console says so: it only runs the new firmware
   after that. AFC reconnects by itself; the `ACE device info` line in the AFC
   log shows the version it runs.

It won't run during a print or a pause. If AFC never found the unit, give its
port with `PORT=/dev/ttyACM0`. Keep a copy of the stock firmware before you start.

If it's interrupted:

- **ACE Pro:** it checks the whole file before it replaces anything, so until
  then it keeps the firmware it had. Switch it off and on, and run the same
  command again.
- **ACE 2 Pro:** it stays in its loader, from which it can be flashed again.
  Power cycle it and run the same command with `FORCE=1`. Without `FORCE=1` it
  skips a flash when the unit already reports the `VERSION=` you give (default
  `1.0.0`).

The related material and raw-tag commands are listed in
[Commands](commands.md). If the flash is interrupted or the unit disappears,
see [Troubleshooting](troubleshooting.md).
