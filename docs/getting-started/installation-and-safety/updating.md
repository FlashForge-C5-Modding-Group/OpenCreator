---
full_title: "Update Creator 5 custom firmware"
description: "The two ways to update OpenCreator on a Creator 5 or 5 Pro: from Fluidd or Mainsail, or with a new installer from USB."
---

# Updating OpenCreator

There are two ways to update. Smaller updates come through Fluidd or Mainsail;
a new installer release handles updates that can't be distributed that way.
Check [what's new in Beta 3](../../beta-3.md) for any extra steps required by
the current beta.

## Way 1: Fluidd/Mainsail

Fluidd and Mainsail have a way for smaller updates that don't affect most
packages on the printer.

1. Navigate to the software update section.
2. Update **opencreator**. Kalico appears as **klipper**; the updater below
   brings it to the newest commit of its branch anyway, so updating **klipper**
   too is optional.
3. Reboot via switch or host restart.

Updating **opencreator** pulls the opencreator-fs repository. Within a minute
the printer's updater merges the new config templates into your configs,
keeping your edits, updates OpenCreator's startup scripts, brings Kalico to the
newest commit of its branch (not while printing) and flashes new MCU firmware
once the printer is idle. It doesn't restart Klipper for you. Details are in
[The updater](../../reference/architecture/firmware-and-updates.md#the-updater)
and [Making the configs yours](../../cfw/configs-guide/updates.md).

!!! warning "256 MB printers"
    On a printer with 256 MB of RAM, don't press **Check for updates** or
    **Update all** while printing, paused or with a heater on: Moonraker's own
    Kalico check can need more memory than the printer has. See
    [256 MB printers](256mb-printers.md#keeping-a-256-mb-unit-safe).

The update manager's entries come from `moonraker.conf` and the installer:
**opencreator**, **mainsail** and **fluidd** (in the shipped `moonraker.conf`),
**timelapse**, **happyscreen**, **grumpyscreen** or **helixscreen** (added by
their install steps), plus Moonraker's own **klipper** and **moonraker** entries and any
[plugins](../../reference/plugins/index.md) you installed.

Moonraker looks for updates by itself once a day. It skips that check while a
print is running or paused, so a slow download can't stall the printer
mid-print; the check runs again once the printer is idle. **Check for
updates** still works any time you press it.

## Way 2: OpenCreator Installer Update

Sometimes an update can't be distributed like that; this is the other way for
more major updates.

1. Load the update by copying files over the existing files on the installer
   USB drive.
2. Plug in the USB drive and reboot.
3. The installer opens on **Update available**. Tap **Update**. *Back up
   first* copies everything to the USB drive before it, which isn't needed for
   an update and makes it take much longer.
4. Restart when it prompts you.

An update keeps your configs and files. OpenCreator files you changed are kept
aside in `/usr/data/opencreator/no-backup` on the printer, or in the backup if
you made one. *Change setup* on the same page lets you pick the mode, web UI
and touchscreen again. See [Update available](../installer/walkthrough.md#update-available).

## After updating

Few updates need the whole printer to restart. When one does, a **Restart needed** dialog opens in Fluidd,
Mainsail and on the touchscreen, with a button that does it. It waits for a
print to finish. If you close it, a warning stays in Fluidd, Mainsail and under
the bell in HappyScreen until it's done. New firmware for the printer's boards
needs the power switch instead, and the dialog says so.

For new configs or Klipper code there is only a line in the console: restart
Klipper when you want to use them.

Then check the release notes for calibration or other one-off steps. Do not power off while new MCU
firmware is being flashed. If the update leaves the printer unable to start
normally, the [early boot recovery stick](../../reference/early-boot.md#recovery-stick)
can run a repair script from USB.
