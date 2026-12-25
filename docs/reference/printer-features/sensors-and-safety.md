---
description: "Clog and runout detection, door sensors and other safety features on a Creator 5 with OpenCreator."
---

# Sensors and safety

## Clog detection

With the **clog_detection** switch on, a print pauses when the printing
tool's filament wheel stops turning while its filament presence switch still
sees filament:

```
E0163: Paused. T1 clog detected: filament is present but the wheel stopped moving. Clear the filament path before resuming.
```

Before it pauses, it waits 1 second (`clog_confirm_ms`) and checks the
presence switch once more, so the tail of a running-out spool isn't taken for
a clog. When the switch is empty, it's a runout instead and AFC's runout
handling takes over. Docked tools are never checked, and nothing is checked
during a tool change. If you get false pauses, turn the switch off.

## Motion guard

The motion guard watches the X, Y and Z motors for skipped steps and stalls
during a print, from the mainboard's own motor control. It is off by default,
as it reported too many false alarms while the motors were crawling or
holding still. `C5_MOTION_GUARD ENABLE=1` turns it on until the next restart
(`ACTION=pause` to pause the print instead of warning), and
`C5_MOTION_STATUS` shows what it has counted.

The mainboard-side detection is described in
[MCLib and motor control](../architecture/motor-control.md#stall-and-slip-detection).

## Mainboard and power supply fans

The mainboard has two fans of its own: one cooling the board and the X/Y/Z
motor drivers, and one in the power supply. Stock runs both at full speed
whenever the motors are powered or a hotend is heating. OpenCreator only runs
them as fast as the printer needs, so they are much quieter most of the time.

- **Mainboard fan:** follows the mainboard chip's own temperature. Off below
  54.5 °C, from 30% at 54.5 °C up to full speed at 65 °C, and at least 40%
  while the motors are powered, for the drivers.
- **Power supply fan:** follows the power supply's estimated load, from the
  hotends' heater power and the motors. 30% at light load, at least 50% while
  a hotend is heating, full speed at about 120 W. It never runs slower than
  the mainboard fan. Once the load is gone it keeps running for a minute at
  most 80%, then stops.

Both ramp up and down smoothly instead of switching between off and full. They
are checked every second on their own timer, so long commands such as PID
calibration, heat-up waits or homing don't stop them.

During input shaper, VFA and ripple calibration both fans are held at 50%,
so their vibration stays the same through the measurement.

`C5_BOARD_FANS` shows both speeds, the mainboard temperature and the
estimated load. `C5_BOARD_FANS HOLD=0.5` holds both fans at 50% (`HOLD=-1`
releases them), and any setting can be changed until the next restart, e.g.
`C5_BOARD_FANS MAX_TEMP=65`. To keep a change, edit `[c5_board_fans]` in
`printer.base.cfg`.

## MCU temperatures

Fluidd and Mainsail show the temperature of the mainboard chip
(`mainboard_mcu`) and of the toolhead board's chip (`toolhead_mcu`). They are
only for keeping an eye on things; the mainboard one also drives the
mainboard fan.

The sensor names and board connections are listed in
[Hardware](../architecture/hardware.md#temperature-limits).
