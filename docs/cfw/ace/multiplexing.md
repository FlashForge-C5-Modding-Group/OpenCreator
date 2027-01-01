---
full_title: "ACE Pro multiplexing on the Creator 5"
description: Feeding several ACE slots into one Creator 5 toolhead and swapping filament on a tool change.
---

# Multiplexing

!!! note "Testing"
    Multiplexing works in the code but has had little printing yet. Report how
    it goes on the [Discord](https://discord.gg/RsdkqDtfww).

With a multiplexing adapter, several ACE slots (from one or more ACEs) feed the
same head. A tool change between two slots of one head swaps the filament
instead of the head: the head goes to the purge bucket (Z never goes down), the
old filament is pulled out and wound back past the adapter, the new one is fed
in and the flush is purged into the bucket, then the print carries on.

## Configuration

Turn it on per unit with `multiplex: True`, and list in `heads` which head
(0–3) each of its four slots feeds, `-` for an unused slot:

```ini
# Slots 1-2 into T0's head, slot 3 into T1's, slot 4 unused
[AFC_ACE2 ACE_1]
serial_port: auto
ace_index: 1
mode: direct
multiplex: True
heads: 0, 0, 1, -
```

The unit makes the lanes and hubs for those slots. A slot that already has an
`[AFC_lane]` keeps it, and its `heads` entry does nothing: to feed several slots
of a shipped config into one head, first delete their `[AFC_lane lane…]`
sections from `ace/ace-pro.cfg` or `ace/ace-2-pro.cfg`. Each head keeps its own
number for its first slot, and every other slot counts up from T4, so one ACE
with all four slots into T0's head gives T0, T4, T5 and T6. In the slicer, each
slot is a filament by its T number; pass the flush with
`T[next_extruder] PURGE_LENGTH=[flush_length]` in the change-filament G-code.
Measure each path through the adapter with `AFC_ACE_CALIBRATE`.

## Options

| Option (ACE unit) | Default | What it does |
| --- | --- | --- |
| `multiplex` | False | Swap filament between slots of one head and give every slot its own tool number. |
| `heads` | | The head each slot feeds, `-` for unused. |
| `multiplex_park_distance` | 100 | mm past the head's switch an unloaded slot waits; must reach past the adapter's merge point. |
| `multiplex_purge_length` | toolchanger's | Flush in mm when the tool change gives no `PURGE_LENGTH`. |

Kalico's `docs/Creator5_ACE_Multiplex.md` has every step and option. The
single-head lane and hub settings that multiplexing builds on are in
[Unit, lanes and hubs](configuration.md#the-lanes-hubs-and-heads).
