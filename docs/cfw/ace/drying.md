---
full_title: "Drying filament with the ACE Pro"
description: Using the ACE dryer, drying automatically by humidity, rotating spools, and reading ACE temperature and humidity in the web UI.
---

# Drying

`AFC_ACE_DRY UNIT=ACE_1 TEMP=50 DURATION=240` starts the dryer. `TEMP` is capped
to `max_dryer_temperature` (70 C on the ACE 2 Pro, 55 C on the ACE Pro). The
`FAN` parameter is accepted but the ACE Pro always runs its fan at its own
speed. Stop it with `AFC_ACE_DRY_STOP UNIT=ACE_1`.

## Automatic drying (ACE 2 Pro)

The ACE 2 Pro can dry by itself when its box gets humid. It's off by default, because it turns on a heater
while nobody may be there. The ACE Pro has no humidity sensor, so it can't do this.

Turn it on in HappyScreen 0.10.1 or newer: **ACE**, **Dry**, **Dry when humid**. Or in the console:

```text
AFC_ACE_AUTO_DRY UNIT=ACE_1 ENABLE=1 HUMIDITY=40 TEMP=0
```

Both are kept over a restart. `TEMP=0`, or **Auto** on the screen, goes by the material. HappyScreen has the temperature
since 0.10.2. With only `UNIT` it says how it's set.

- **It starts** after the humidity has been at the limit or above for 10 minutes, so a briefly open lid doesn't count.
- **The temperature** follows the most delicate spool inside: 50 °C for PLA and PVA, 55 °C for TPU, 65 °C for PETG, 70 °C
  for ABS, ASA, PC and PA. With a material it doesn't know it's 45 °C, so set the material of every slot.
  You can choose a temperature instead. PLA still never gets more than 55 °C, whatever you choose.
  A material it doesn't know gets what you chose.
- **Not during a print,** and not with an empty box.
- **It rests for 2 hours** after drying, also after you stopped it by hand.
- **After 3 times** without getting below the limit it stops and says so. Check the lid and the desiccant.

| In the `[AFC_ACE2 ACE_1]` section | Default | |
| --- | --- | --- |
| `auto_dry` | `False` | On without having to turn it on. What was set on the screen or in the console wins |
| `auto_dry_humidity` | `40` | Percent, 10 to 90 |
| `auto_dry_temperature` | by material | °C, the same as `TEMP` |
| `auto_dry_duration` | `240` | Minutes |
| `auto_dry_rest` | `120` | Minutes until the next time, at least 30 |
| `auto_dry_while_printing` | `False` | |

## Rotating spools

`ROTATE=1` turns the spools while drying, so they dry evenly. It is refused
while any lane on that unit has filament loaded to the hub or the head, and
only slots with nothing in the feed gears turn. Wind the filament back first
(tip secured to the spool) to dry with rotation.

The rotation distance, speed and interval are set by `dry_rotate_length`,
`dry_rotate_speed` and `dry_rotate_interval`; see
[Unit, lanes and hubs](configuration.md#the-unit).

## Drying from the dashboard

With the `[temperature_sensor ACE_1]` section (shipped in both configs), the
ACE shows as one row on the Fluidd or Mainsail dashboard with a settable
target. Setting a target starts drying for `dryer_default_duration` minutes
(120); setting 0 stops it. From the console that is
`SET_TEMPERATURE_FAN_TARGET TEMPERATURE_FAN=ACE_1 TARGET=50 [DURATION=<minutes>]`.
`TURN_OFF_HEATERS` leaves the dryer alone, so the end of a print does not
stop a drying cycle.

## The ACE's temperature and humidity

Both shipped configs already have this section. It shows the ACE on the
Fluidd or Mainsail dashboard:

```ini
[temperature_sensor ACE_1]
sensor_type: aht2x
afc_type: ACE2        # ACE for an ACE Pro
ace_unit: ACE_1
min_temp: 0
max_temp: 85
```

`AFC_ACE_TEMP_INFO UNIT=ACE_1` reports the box, heater and room temperature
and humidity in the console. If the unit is running without an ACE connected,
its temperature sensor reads 0 C; see [Running without the ACE](troubleshooting.md#running-without-the-ace).
