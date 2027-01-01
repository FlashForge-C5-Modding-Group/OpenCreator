---
full_title: "Creator 5 and 5 Pro hardware: SoC, boards and motors"
description: The Creator 5 and 5 Pro hardware as OpenCreator sees it, the Linux SoC, the four MCU boards and their links, motors, toolheads and temperature limits.
---

# Hardware

This page lists the hardware OpenCreator drives and how it's connected, as
far as the configs and code show it. Pin assignments for the shared extruder
are on [MCU development and verification](../mcu-development/pins.md).

## The Linux SoC

| | |
| --- | --- |
| SoC | Ingenic X2600 (XBurst 2, MIPS32), two cores |
| RAM | 512 MB or 256 MB, depending on the unit (`MemTotal` about 484,000 or 228,000 kB). See [256 MB printers](../../getting-started/installation-and-safety/256mb-printers.md) |
| Storage | eMMC: 8 GB, or 64 GB on some units (FlashForge's partition table only uses the first 8 GB, and the installer offers to grow `/usr/data`). FlashForge's kernels run it at 25 MHz in HS200 (8-bit, 1.8 V), capped by their device tree; OpenCreator raises it to 100 MHz at boot |
| Clock | No hardware clock: every boot starts at 1970 until the clock is set from the network |
| Network | Wi-Fi only, from a USB adapter (`8821cu` module). A USB Ethernet adapter can be added (see [Wired Ethernet](../printer-features/network.md#wired-ethernet)) |
| Screen | A portrait framebuffer (`/dev/fb0`) with a Goodix touch panel (`gt9xx_touch` module) |
| Graphics | A 2D engine (Vivante GC200) that stock leaves unused. See [2D graphics engine](graphics.md) |
| Buzzer | Driven by the SoC's PWM on PC12 through stock's `cmd_pwm` |
| Camera | USB (Sunplus, `05a3:9230`), on `/dev/video0` |
| Coprocessor | A coprocessor in the SoC, which stock loads with `/usr/prog/libmcu-bare.bin` (`soc_mcu` module) |

Klippy runs pinned to one of the two cores, at the highest normal priority
(see [Boot and services](boot-and-services.md#klippy-10-klippersh)).

## The MCU boards

Four boards run Kalico firmware. Each has its own UART to the SoC:

| Board | Klipper name | MCU | UART | Baud | Role |
| --- | --- | --- | --- | --- | --- |
| MainboardGD | `mcu` | GD32H737VGT6 | `/dev/ttyS2` | 460800 | X, Y and Z motors (MCLib) and machine I/O |
| eBoard | `eboard` | N32G455CCL7 | `/dev/ttyS5` | 460800 | The shared extruder motor (TMC2209), the pressure-advance measurement, the accelerometer, the tool lock motor |
| Heaterboard | `eheaterboard` | N32G455REL7 | `/dev/ttyS4` | 230400 | Tool heaters and temperatures, the dock and grab inputs, the filament motion sensors |
| Levelboard | `levelboard` | N32G430F8S7 | `/dev/ttyS7` | 230400 | Probing and levelboard sensing |

The eBoard, heaterboard and levelboard keep FlashForge's boot stage, which
they sit in after power-on and after every reset until released;
`08-mcu-wake.sh` does that (see
[Boot and services](boot-and-services.md#startup-scripts)). The mainboard has
no boot stage; its bootloader is in the chip's ROM, entered with GPIO 50
(BOOT0) and a reset on GPIO 49 from the SoC. How each board is flashed is on
[Firmware, installer and updates](firmware-and-updates.md#mcu-firmware).

The mainboard chip, its timers and its ADCs are described on
[MCLib and motor control](motor-control.md#the-mainboard-chip).

The FlashForge VDS filament dryer, when fitted, talks to the SoC directly on
`/dev/ttyS3`.
On the Creator 5 Pro, see [ACE 2 Pro on the VDS port](../../cfw/ace/vds-port.md)
for the socket pinout and an alternative use of this port.

## Motors

| Motor | Driven by | Notes |
| --- | --- | --- |
| X, Y (CoreXY) | Mainboard, directly from its timers | BJ42D29-30V22 on X and BJ42D29-30V23 on Y, 1.8 A run and 1.5 A hold current |
| Z | Mainboard, directly from its timers | BJ42D29-30V22, 1.3 A run and 1.1 A hold current |
| Extruder | eBoard, TMC2209 | One motor for all four tools (below), 0.70 A |
| Tool lock | eBoard, through an A4988 whose current is set by PWM | The `gear_stepper` in `printer.motor.cfg` |

The X, Y and Z motors have no driver chips; their currents are measured and
controlled by the mainboard itself, which also lets it detect stalls and
skipped steps.

## One extruder motor, four tools

There is one physical extrusion motor. The four Klipper extruder contexts
select the corresponding tool heaters and state; they are not four independent
extrusion drives. A toolchange must agree with the dock and grab pins before
the selected logical extruder becomes active.

The single motor driver is configured on the eBoard as identical
`[tmc2209 extruder]` through `[tmc2209 extruder3]` sections, one for each
logical extruder for CFW.
See [MCU development and verification](../mcu-development/pins.md) for pin assignments.

## Toolheads and sensors

- **Four removable toolheads**, T0 to T3, each with its own heater and
  temperature sensor on the heaterboard.
- **Dock and grab inputs**: eight switches (`extruder_pos1..4`,
  `extruder_grab1..4`) on the heaterboard tell which tool is docked and which
  is on the toolhead. They're the only source of truth for which tool is
  mounted (see [Interfaces](interfaces.md#afc-and-tool-changing)).
- **Filament motion sensors**: one per tool (`fm_ex0` to `fm_ex3`), on the
  heaterboard.
- **Accelerometer**: a LIS2DW on the eBoard's SPI bus, used for input
  shaper and VFA calibration.
- **Probe and levelboard**: probing and the calibration measurements; the
  toolchanger's startup scan measures around the levelboard's calibration
  target in four directions.
- **MCU temperatures**: the mainboard and toolhead MCUs report their
  temperatures (see [MCU temperatures](../printer-features/sensors-and-safety.md#mcu-temperatures)).

## Creator 5 Pro only

The Creator 5 Pro adds a chamber heater, chamber fans and an aux fan. They're
in `printer.pro.cfg`, which is only included on a Pro (see
[Printer-side layout](printer-layout.md#the-config-tree)).

## Spare temperature sensor plug

The mainboard has a plug labelled `PTC-NTC` (J20) for one more temperature sensor. The
stock config calls it `ptcTemp`, so it was probably meant for the chamber
heater's heating element. Nothing was plugged into it on the one Creator 5 Pro
we checked, and OpenCreator doesn't use it, so it's free for a sensor of your own.

Stock reads it on mainboard pin `PC0` as a 100k NTC 3950 thermistor, the common
type for 3D printers. To use it, add this to
a file in [`custom/klipper/`](../../cfw/configs-guide/overrides.md#the-easy-way-the-custom-folder):

```ini
[temperature_sensor spare_sensor]
sensor_type: Generic 3950
sensor_pin: PC0
```

Change the name and `sensor_type` to match your sensor, then restart Klipper. The
temperature shows in Fluidd and Mainsail. No firmware flash is needed. With nothing
plugged in, it reads around -80 to -110 °C.

!!! warning
    We haven't tested this with a sensor plugged in. Turn the printer off and unplug
    it before opening it, and only connect a bare thermistor, never a sensor that puts
    out its own voltage. This only shows a temperature: it doesn't turn a heater off.

## Z stall detection

The config has a Z endstop on `PJ11`, but there's no plug or switch for it on the
mainboard. `PJ11` isn't a real pin: it reports when the Z motor stalls (see
[MCLib and motor control](motor-control.md)). It looks like the support for homing Z
without a switch, by running the bed to the bottom until the motor stalls, as on the
AD5X and AD5M.

The Creator 5 homes Z with the probe instead. `PJ11` is only watched during the 10 mm
the bed moves down before homing, as in stock: if the bed is already at the bottom, it
stops there instead of pushing on. The console then says
`Z hop stopped by its endstop`, and homing carries on as normal.

It's the `pin` option in `[safe_z_home]`. Keep `z_hop_speed` at 3 mm/s or more: the
motor has to turn fast enough for a stall to be noticed.

## Temperature limits

Other than the previously explained hardware for the MCU chips, the printer
has some unexplained "maximum" limits for temperature

| Hardware | Default Max | Actual Max | Safe Max |
| --- | --- | --- | --- |
| Nozzles | 320c | 350c | 350c? |
| Chamber Heater (Pro) | 65c | 80c | 70c? |
| Bed | 120 | 130 | 125? |

Safe Max temps are the maximium safe temperatures before you run into actual
hardware limitations. Anything with a `?` may mean untested.

!!! danger "Known hardware limitations"
    - Above 70 degrees chamber temperature, the grill will deform
    - Above 320 degrees, the nozzle may start recording wildly off temperatures
