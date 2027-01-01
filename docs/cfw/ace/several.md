---
full_title: "Several ACEs on the Creator 5: ACE Pro and ACE 2 Pro together"
description: Running two or more Anycubic ACE units on one Creator 5, of one kind or both, and which tool number each slot gets.
---

# Several ACEs

One printer can have several ACE Pros, several ACE 2 Pros, or both kinds at the
same time.

!!! note "Untested"
    Nobody on the team has run two ACEs at once yet. Report how it goes on the [Discord](https://discord.gg/RsdkqDtfww).

## Adding a second ACE

1. Turn on the config of the first one, as on [Turning it on](index.md#turning-it-on).
   Include only that one file: `ace-pro.cfg` and `ace-2-pro.cfg` both name their
   unit `ACE_1`.
2. Add the second one in [your own config file](../configs-guide/overrides.md#the-easy-way-your-own-config-file).
   This example has two ACE 2 Pros, with slot 1 of each feeding T0, slot 2 feeding
   T1 and so on through an adapter per head:

    ```ini
    [AFC_ACE2 ACE_1]          # the one from ace-2-pro.cfg
    multiplex: True

    [AFC_ACE2 ACE_2]          # [AFC_ACE ACE_2] for an ACE Pro
    serial_port: auto
    ace_index: 2              # 1 if it's the only one of its kind
    mode: direct
    multiplex: True
    heads: 0, 1, 2, 3
    insert_feed_to_toolhead: True
    sensor_to_gears: 700
    sensor_to_gears_speed: 100
    sensor_to_gears_catch: 150
    load_approach_length: 50
    load_approach_speed: 25

    [temperature_sensor ACE_2]
    sensor_type: aht2x
    afc_type: ACE2            # ACE for an ACE Pro
    ace_unit: ACE_2
    min_temp: 0
    max_temp: 85
    ```

3. Restart Klipper.

The second unit makes its own lanes and hubs, `ACE_2_lane1` to `ACE_2_lane4` here.

- **Every ACE needs its own name.** Two with the same name stop Klipper with a
  message that says so.
- **A head that gets filament from two ACEs** needs an adapter and
  `multiplex: True` on both. Without multiplexing, give each ACE its own heads,
  for example `heads: 0, 1, -, -` and `heads: 2, 3, -, -`, and delete the shipped
  lanes of the slots you don't use.
- **Commands need `UNIT=`** once there is more than one, for example
  `AFC_ACE_STATUS UNIT=ACE_2`.

## Tool numbers

The first slot that feeds a head has that head's number, T0 to T3. All others
count up from T4, by `ace_index`, then the order in the config, then the slot.
In the example the first ACE has T0 to T3 and the second T4 to T7.

## Which ACE is which

`ace_index` counts each kind on its own, so an ACE Pro and an ACE 2 Pro can both
be 1. Two of one kind with the same number stop Klipper.

- **ACE 2 Pro:** they're numbered by USB port, with one on the
  [VDS port](vds-port.md) last. Moving one to another port can swap
  them, and with the first one switched off at startup the second takes its
  place. To avoid that, set `ace_uid` in each unit to the three numbers after
  `uid` in the `ACE2 autodetect` line of `AFC.log`, for example
  `ace_uid: 123, 456, 789`.
- **ACE Pro:** the number is the one the ACE itself reports.
