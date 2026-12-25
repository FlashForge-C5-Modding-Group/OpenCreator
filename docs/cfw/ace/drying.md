---
full_title: "Drying filament with the ACE Pro"
description: Using the ACE dryer, rotating spools, and reading ACE temperature and humidity in the web UI.
---

# Drying

`AFC_ACE_DRY UNIT=ACE_1 TEMP=50 DURATION=240` starts the dryer. `TEMP` is capped
to `max_dryer_temperature` (70 C on the ACE 2 Pro, 55 C on the ACE Pro). The
`FAN` parameter is accepted but the ACE Pro always runs its fan at its own
speed. Stop it with `AFC_ACE_DRY_STOP UNIT=ACE_1`.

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
