---
full_title: "Creator 5 with 256 MB RAM or a 64 GB eMMC"
description: Some Creator 5 units have 256 MB of RAM instead of 512 MB, and some a 64 GB eMMC instead of 8 GB. What OpenCreator does differently on them, and how to keep them from running out of memory.
---

# 256 MB printers, higher and lower eMMC values

Not every Creator 5 or 5 Pro has the same hardware, whatever its age or
model. Five variants are known:

| RAM | eMMC |
| --- | --- |
| 512 MB | 7.65 GB |
| 512 MB | 8 GB |
| 512 MB | 64 GB |
| 256 MB | 64 GB |
| 256 MB | 7.65 GB (one unit so far) |

A 256 MB unit doesn't have all of its 256 MB to use. Linux reports a total of
228,128 kB, about 223 MB, and the rest is set aside before it starts.

With Klipper,
Moonraker, the web UI, the camera and the touchscreen running, a 256 MB unit
has about 115 MB free when idle and under 90 MB during a paused print, with no
swap. Anything that grows past that makes Linux evict Klippy's code from
memory, which freezes the printer for minutes and can shut down the MCUs
(`Missed scheduling of next digital out event`) if a heater is on.

!!! note "Credit"
    The 256 MB units and the memory freezes on them were found and researched
    by **@ni** on Discord: the measurements, the cause of the update freezes
    and the fixes on this page come from that work.

## Variants not seen yet

RAM and eMMC are separate parts, so other combinations probably exist. One 256 MB
unit with the 7.65 GB eMMC, the smallest of both, has been reported. A 256 MB unit
with the 8 GB eMMC hasn't been reported so far.
OpenCreator handles them the same way: the RAM decides the touchscreen
advice, the eMMC whether the installer offers to grow `/usr/data`. If you have
one, tell us on Discord with the output of the two commands in
[Which one do I have?](#which-one-do-i-have).

## Which one do I have?

Over SSH:

```sh
grep MemTotal /proc/meminfo
```

| `MemTotal` | Printer |
| --- | --- |
| about 228,000 kB (223 MB) | 256 MB unit |
| about 484,000 kB | 512 MB unit |

OpenCreator treats anything under 384 MB as a 256 MB unit. The installer's
log shows it too: `MEMORY <MB>` right after the printer check.

For the eMMC size:

```sh
cat /sys/block/mmcblk0/size
```

It counts 512-byte sectors:

| Sectors | eMMC |
| --- | --- |
| 14,942,208 | 7.65 GB |
| 15,307,776 | 8 GB |
| about 122,000,000 | 64 GB |

The installer only offers to grow `/usr/data` on an eMMC bigger than 8 GB, so
never on the two small sizes. With a
64 GB eMMC, the installer's log shows
`eMMC: <size> GB, <free> GB of it unallocated` at the end of an install.

## What OpenCreator does differently

| | 256 MB unit | 512 MB unit |
| --- | --- | --- |
| Touchscreen | HappyScreen recommended, or GrumpyScreen. HelixScreen may use up to 60 MB more during memory-heavy tasks, which the printer can barely spare: allowed after a warning | HappyScreen, GrumpyScreen or HelixScreen |
| Plugins | A plugin that says it needs 512 MB is refused here (`needs a 512 MB printer, this one has 256 MB`); `--force` installs it anyway | Every plugin |
| Updater | Same low-memory updater on both (below) | |

Storage goes by the eMMC, not the RAM: on any unit with the 64 GB eMMC, 256 MB
or 512 MB, the installer offers to grow `/usr/data` onto all of it. An 8 GB
eMMC has nothing to grow.

### HelixScreen

- In SoC mode the installer labels HelixScreen *not advised*. Choosing it shows
  **HelixScreen on a 256 MB printer**: it may use up to 60 MB more than
  GrumpyScreen during memory-heavy tasks, can freeze the printer for minutes
  and stop a print with an MCU shutdown when memory runs out, may leave no room
  for plugins to run, and you may get no support from OpenCreator for problems
  it causes. *Install anyway* unlocks after 5 seconds. If you insist, it's
  installed, and the log notes it.
- `oc-switchscreen helix` refuses unless you add `--force`.
- Tunneled, none of this applies: Klipper and Moonraker run on the SBC, so the
  printer has room for HelixScreen.
- Nothing blocks it at boot: once installed, it runs.

See [Touchscreen](../../cfw/touchscreen.md).

### The whole eMMC

FlashForge's image carries the partition table made for its 8 GB eMMC, so on
a 64 GB unit (256 MB or 512 MB of RAM) about 54 GB is unallocated. At the end of an install or *Update
Configs*, the installer offers to grow `/usr/data` onto all of it. Read the
warning on that page: **only expand with a reliable source of power**. If the
printer loses power or is turned off while the partition table and filesystem
are written, it will brick the unit. **Skip** is always safe: OpenCreator
works the same without it. See
[Installing step by step](../installer/walkthrough.md#the-first-install).

### The updater

The [OpenCreator updater](../../cfw/configs-guide/updates.md) is built for
256 MB units, and runs the same way on 512 MB ones:

- It isn't resident. A small shell loop checks for work every minute and only
  starts Python (about 17 MB, for a few seconds) when there is some.
- Files Klippy rewrites during prints (the save_variables file, AFC's state)
  don't wake it.
- While a print runs or is paused, it waits with one small request to
  Moonraker per minute instead of starting Python.
- Kalico and the MCU firmware are only updated with the printer idle **and
  every heater off**.
- Its Kalico update is a `--depth 1` fetch (about 9 MB), run with small git
  caches, a 64 MB memory limit and the first place in line if the kernel has
  to kill something, so a fetch that grows fails in seconds instead of
  freezing Klippy.
- Its temporary files go to the eMMC, not to `/tmp`, which is RAM.

## Keeping a 256 MB unit safe

Moonraker's own update manager can still use far more memory than a 256 MB
unit has: when Kalico's branch gets a large merge, a plain **Check for
updates** of **klipper** has used about 220 MB and frozen printers for
minutes. Until that's fixed:

- Don't press **Check for updates** or **Update all** in Fluidd or Mainsail
  while printing, paused or with a heater on.
- To update, use **opencreator**'s own *Update* button, not *Update all*. The
  OpenCreator updater then brings Kalico along with its low-memory fetch (at
  once with `mode: auto`, or when you run `OC_UPDATE` with `mode: manual`).
- Avoid installing large plugins or rendering timelapses while a print is
  paused.
