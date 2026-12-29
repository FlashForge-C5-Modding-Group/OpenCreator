---
full_title: "HappyScreen filament, AFC and Happy Hare"
description: "Spools, lanes, loading filament and drying in HappyScreen, with AFC, Happy Hare or Spoolman."
---

# Filament

The filament page shows every head and lane with what is in it. HappyScreen looks at
what Klipper has and picks the right page by itself:

| On the printer | What you get |
| --- | --- |
| AFC | Every lane and head, with loading, unloading and tool mapping |
| Happy Hare | Every gate, the same way |
| Neither, with Spoolman in Moonraker | The Spoolman page, to choose the active spool |
| None of them | No filament page. Load and unload are on the **Extruder** page |

<div class="oc-shots" markdown>

[![ACE lanes and heads](../assets/images/happyscreen/filament.png){  loading=lazy }](../assets/images/happyscreen/filament.png)
[![One spool with its buttons](../assets/images/happyscreen/spool.png){  loading=lazy }](../assets/images/happyscreen/spool.png)

</div>

## Direct feed and multiplex

On a printer with several heads the page is a drawing of how the filament gets there:

- **Direct feed:** the head has a spool of its own.
- **Multiplex:** several slots of an ACE share the head. A line goes from each slot to the
  head, and the one that is loaded is lit up in its colour.

Every head keeps its own filament loaded. With more than four ACE slots each head becomes a
column with its slots above it, so four ACEs fit on one page. `4-2` is slot 2 of the fourth ACE. A head with more than two
ACEs has a page to itself with all of them on it, and the other heads are on the next page.

[![Four ACEs feeding four heads, all of them loaded](../assets/images/happyscreen/filament-aces.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/filament-aces.png)

## Set what is loaded

Tap a spool, then **Edit**. It asks for the material, the brand, the colour and how much
is left. It also offers the filaments you used recently.

When you put filament in while the printer is idle, it asks by itself.

## Load, unload and map

Tap a spool for its buttons:

- **Load** and **Unload** move its filament.
- **Eject** pushes it out of the unit.
- **Spoolman** links the spool to one in Spoolman.
- The button with a tool number chooses which tool prints from it.
- **Backup** picks another spool that takes over when this one runs out.

## Drying

With an ACE or a VDS there is a tab for drying. It shows the temperature, the humidity
and the time left, and warns when the heat could soften a spool that is loaded.
With several ACEs each has its own card, and they can dry at the same time.

[![The ACE tab with humidity, temperature and Dry](../assets/images/happyscreen/dryer.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/dryer.png)
