---
description: Keeping your own Klipper and Moonraker settings in the custom folder, moving your existing changes there, and editing OpenCreator's shipped templates safely.
---

# Your own overrides

## The easy way: the custom folder

Instead of editing the shipped files, put your changes in files of your own in
the `custom` folder, inside the config folder. Klipper and Moonraker read a
section that appears twice as one, and the value they read last wins.
OpenCreator includes the `custom` folder last, after the shipped files and the
plugins, so your values override theirs without changing them. Updates never
touch the folder, so they never conflict with your settings.

| Folder | What goes in it | Restart after a change |
| --- | --- | --- |
| `custom/klipper/` | Klipper settings and macros, in files ending in `.cfg` | Klipper |
| `custom/moonraker/` | Moonraker settings, in files ending in `.conf` | Moonraker |

On the printer, OpenCreator makes both folders and adds their include lines to
`printer.cfg` and `moonraker.conf` before Klipper and Moonraker start. It
changes nothing else in either file, and it doesn't move anything for you (see
[Moving what you already have](#moving-what-you-already-have)). On a tunneled
printer you add the lines yourself, once: see [On an SBC](#on-an-sbc).

Keep one file per feature, named after what it changes, like
`toolchanger.cfg`, `bed_mesh.cfg` or `macros.cfg`. That way you can see at a
glance what you've changed, and drop one change by deleting one file. Every
file in a folder is read, in name order: when two of your files set the same
option, the one whose name sorts last wins. Put a number in front, like
`10-toolchanger.cfg`, only when the order matters.

### Klipper settings

1. In the web UI's config editor, open the `custom/klipper` folder and create a
   file in it, named after what you're changing, for example `toolchanger.cfg`.
2. Put the options you want to change in it, under their section name.
3. Press **Save & Restart**.

Only the options you list change; everything else keeps the shipped value. For
example, three files:

```ini
# custom/klipper/toolchanger.cfg

[creator5_toolchanger]
# Slower final approach into the docks
dock_approach_speed: 80
# Soak the bed longer, and leave it a little higher at print end
bed_soak_minutes: 5
lower_bed_z: 240
```

```ini
# custom/klipper/bed_mesh.cfg

# A coarser, faster bed mesh (10 x 10 shipped)
[bed_mesh]
probe_count: 7, 7
```

```ini
# custom/klipper/macros.cfg

# Your own macro
[gcode_macro PARK_FRONT]
description: Park the toolhead at the front
gcode:
    G90
    G1 X130 Y10 F12000
```

A macro you define again here replaces the shipped one, since its `gcode` is just
another option. To see which value Klipper actually used, open
`http://<printer-ip>:7125/printer/objects/query?configfile=settings` in a
browser, or check the config dump near the top of `printer.log` after a restart.
A mistake in one of your files stops Klipper with a config error; fix the file
and restart.

!!! warning "Leave calibration to SAVE_CONFIG"
    Don't put values that calibration saves, like input shaper, PID, the bed
    mesh or the probe `z_offset`, in your own file. `SAVE_CONFIG` refuses to save
    an option whose value comes from an included file. Run the calibration and
    let `SAVE_CONFIG` store the result at the bottom of `printer.cfg`.

!!! note
    You can't remove a section from another file this way, only change its
    options. To turn a section off, comment it out where it is. Updates keep
    that edit like any other.

### Moonraker settings

1. Create a file in the `custom/moonraker` folder, named after what you're
   changing, for example `job_queue.conf`.
2. Put the sections and options you want in it.
3. Restart Moonraker from the power menu in Fluidd or Mainsail.

```ini
# custom/moonraker/job_queue.conf

# Load the job queue when Moonraker starts (False shipped)
[job_queue]
load_on_startup: True
```

Leave `00-keep.conf` in the folder. Moonraker refuses an include that matches
no file at all, so the folder always needs one. If it's missing, OpenCreator puts
it back when the printer boots, not when you restart Moonraker from the menu.

If one of your files has a mistake, Moonraker starts with the last configuration
that worked and shows a warning in the web UI; fix the file and restart
Moonraker.

## Moving what you already have

Nothing is moved for you: what works today keeps working. Move your changes
into the `custom` folder when you want updates to stop conflicting with them.

### A file of your own you included

If you made a file like `my-printer.cfg` and included it from `printer.cfg`
(an earlier version of this page showed how):

1. Delete its `[include my-printer.cfg]` line from `printer.cfg`.
2. Move the file into `custom/klipper/`. You can split it into one file per
   feature while you're at it.
3. Restart Klipper.

Do both before you restart: an include that names a file that isn't there
stops Klipper with `Include file ... does not exist`.

### Edits in the shipped files

Some differences can't move, so leave them where they are:

- in `printer.cfg`, the `[include plugins/*.cfg]` and
  `[include custom/klipper/*.cfg]` lines (OpenCreator adds them) and the
  `SAVE_CONFIG` block (your calibration);
- a line or section you commented out, since an override can't remove anything.

1. Find your edits. The template each file came from is kept in
   `.opencreator-updater/base/<file>`; what differs from it is yours. Over SSH:

    ```sh
    cd /usr/data/opencreator/klipper/config
    diff -u .opencreator-updater/base/printer.creator5.cfg printer.creator5.cfg
    ```

    Lines starting with `+` are yours, lines starting with `-` the shipped ones.
    The web UI's file browser may hide the `.opencreator-updater` folder, since
    its name starts with a dot; turn on hidden files in its settings, or use SSH.

2. For each option you changed, copy it, with its section name above it, into a
   file in `custom/klipper/` named after the feature: a change in
   `[creator5_toolchanger]` goes in `toolchanger.cfg`.
3. Put the shipped value back in the shipped file. In `printer.cfg`, only put
   back the lines you changed: never copy the base over it, since that replaces
   your calibration with the shipped one and removes the include lines. For any
   other file, once you've moved every edit, you can copy
   `.opencreator-updater/base/<file>` over it instead.
4. Restart Klipper and check the values with the `configfile` query above.

### Sections you added to moonraker.conf

`moonraker.conf` isn't a template, so there's no base to compare with. Sections
you know you added, like a `[power]` device, can move: cut them from
`moonraker.conf`, paste them into a file in `custom/moonraker/`, and restart
Moonraker. Leave the `[opencreator_...]` sections, which OpenCreator adds back
if they're missing.

Leave `[webcam ...]` sections there too: OpenCreator only corrects camera addresses
in `moonraker.conf` itself when the printer's address changes.

### Files that stay where they are

| File | Why it stays |
| --- | --- |
| `camera.conf` | `30-camera.sh` reads it from the config folder at boot |
| `updates.conf` | The updater reads its update mode from there |
| `c5_misc_variables.cfg` | Klipper writes the switch states there |
| Files a plugin or another tool made, like `oc-spoolman.conf` | The tool reads them where it made them, and may make them again |
| `plugins/` | The plugin manager's folder: it replaces what's in it, and deletes `.conf` files in `plugins/moonraker/` it didn't write |
| `printer.model.cfg`, `AFC/AFC.var.*` and the others in [Files written by the printer](index.md#files-written-by-the-printer) | The printer writes them |

## On an SBC

On a tunneled printer, Klipper and Moonraker run on the SBC, and OpenCreator
doesn't add the include lines there. Set it up once, in `~/printer_data/config`:

1. Make the folders `custom/klipper` and `custom/moonraker`.
2. In `printer.cfg`, add this line just above the `SAVE_CONFIG` block, below
   `[include plugins/*.cfg]` if that's there:

    ```ini
    [include custom/klipper/*.cfg]
    ```

3. At the end of `moonraker.conf`, add:

    ```ini
    [include custom/moonraker/*.conf]
    ```

4. Put a `.conf` file in `custom/moonraker` (one with just a comment is enough),
   since Moonraker refuses an include that matches no file. Then restart
   Klipper and Moonraker.

If you set up the plugin manager later, it adds its include lines below yours and
the plugins' values win; move your two lines below them again.

## Editing the shipped files

Editing a template directly is fine too. Updates keep your change unless they
change the same lines. It's the better choice for small fixes in place, like
commenting out a line, where an override file can't help.

If an update changes the same lines you edited, your live file stays untouched
and the merged version is written beside it. Follow
[Resolving a conflict](updates.md#resolving-a-conflict), or move the setting to
the [custom folder](#the-easy-way-the-custom-folder) to avoid future conflicts.
See [What's in each file](index.md#whats-in-each-file) for the shipped
templates and generated files.
