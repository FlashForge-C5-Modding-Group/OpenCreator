---
full_title: "AFC commands for the Creator 5"
description: AFC commands to clear or set a tool's loaded status, load, unload and eject filament, clear errors and fix tool mapping.
---

# AFC commands

AFC keeps track of which filament is in which tool. Type these in the Fluidd or
Mainsail console. Commands with **moves filament** in the table can feed or
retract it.

## Which lane name to use

- **Without an ACE**, each head is its own lane: `extruder0` for T0 to
  `extruder3` for T3.
- **With an ACE**, the lanes are `lane1` to `lane4` for slots 1 to 4, unless
  you renamed them in your ACE config.

## Fix the loaded status

Use these when AFC and the printer disagree about what's loaded. They only
change what AFC remembers. They don't load or unload anything.

| Problem | Command |
| --- | --- |
| AFC says a tool is loaded, but it's empty | `UNSET_LANE_LOADED` |
| Filament is in the tool, but AFC says it's empty | `SET_LANE_LOADED LANE=<lane>` |

Both work on the **tool that's picked up**, so home the printer and switch to
the right tool first. To clear T1:

```
T1
UNSET_LANE_LOADED
```

`UNSET_LANE_LOADED` takes no lane name. It does nothing if no tool is picked up,
or if AFC already has that tool as empty. `SET_LANE_LOADED` needs the lane to
detect filament.

Without an ACE, a head's lane shows empty by itself once its filament switch
clears.

!!! warning
    Check that the filament really is out of the head before you clear the
    status. If it's still in there, unload it with `TOOL_UNLOAD` instead.

## Load, unload and eject

| Command | What it does |
| --- | --- |
| `TOOL_LOAD LANE=<lane>` | Loads a lane into its tool. **Moves filament** |
| `TOOL_UNLOAD LANE=<lane>` | Unloads a lane from its tool. Without `LANE`, the loaded one. An ACE lane **moves filament**; a head lane only shows how to cut it and pull it out by hand |
| `LANE_UNLOAD LANE=<lane>` | ACE lanes: ejects the filament back into the unit so you can take the spool out, and clears the lane's spool. Refuses during a print or while the lane is loaded in a tool. **Moves filament** |
| `AFC_ACE_LANE_RESET UNIT=ACE_1 LANE=<lane>` | ACE lanes: winds the filament back into the unit, for when it's out of the head but still in the tube. Don't use it while the head still grips the filament. **Moves filament** |

## Clear errors and messages

| Command | What it does |
| --- | --- |
| `RESET_FAILURE` | Clears AFC's error state. It also forgets the saved print position, so in a paused print fix the problem and use **Resume** instead, which clears the error itself |
| `AFC_CLEAR_MESSAGE` | Clears one AFC message from the web interface. Run it again for the next one |

## Tool mapping

| Command | What it does |
| --- | --- |
| `SET_MAP LANE=<lane> MAP=T<n>` | Makes `T<n>` use that lane. The two lanes swap tool numbers |
| `AFC_RESET_MAPPING` | Puts the mapping back to the one in the config and clears the runout lanes. `RUNOUT=no` keeps the runout lanes |

## More

- [ACE commands](ace/commands.md): status, drying, calibration and spool tags.
- [ACE troubleshooting](ace/troubleshooting.md)
- [Commands and support](support.md): SSH commands and how to send us your logs.
