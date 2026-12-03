---
description: Building, testing and releasing the Kalico firmware for the Creator 5's four MCU boards, and the extruder details firmware work has to respect.
---

# MCU development and verification

OpenCreator has separate host software, printer configuration, and firmware for
four controller boards.

| Board | MCU | Primary role |
| --- | --- | --- |
| MainboardGD | GD32H737VGT6 | Main motion and machine I/O |
| eBoard | N32G455CCL7 | Shared extrusion drive and pressure-advance sensing |
| Heaterboard | N32G455REL7 | Tool heaters and temperature I/O |
| Levelboard | N32G430F8S7 | Probing and levelboard sensing |

UARTs, baud rates and what each board drives are on
[Hardware](architecture/hardware.md#the-mcu-boards).

The source for the MCU ports and the host is in
[kalico](https://github.com/FlashForge-C5-Modding-Group/kalico). It
replaces [klipper-c5](https://github.com/FlashForge-C5-Modding-Group/klipper-c5),
which is archived and kept for reference only. The configuration
is maintained separately in
[opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs)
and [opencreator-tunnel](https://github.com/FlashForge-C5-Modding-Group/opencreator-tunnel).

## Where the board code lives

In Kalico:

| Path | What it is |
| --- | --- |
| `src/stm32/gd32h7*.c` | The GD32H7 port: clock, GPIO, ADC, serial, watchdog |
| `src/stm32/n32g45x*.c`, `n32g455_gpio.c` | The N32G455 port (eBoard and heaterboard) |
| `src/stm32/n32g430*.c` | The N32G430 port (levelboard) |
| `src/stm32/c5_mainboardgd*.c` | Mainboard hardware layer: motor timers, ADCs, DMA, fault handler |
| `src/stm32/c5_eboard.c`, `src/c5_eboard*.c` | eBoard: the TMC2209 UART on USART3, pressure-advance sensing |
| `src/stm32/c5_levelboard.c`, `src/c5_levelboard.c` | Levelboard |
| `src/c5_mclib.c` | The motor control core that replaces FlashForge's MCLib (see [MCLib and motor control](architecture/motor-control.md#source-and-firmware)) |
| `src/c5_version.c` | The `mcu_version` report all four boards share |
| `scripts/build_c5_update.py` | Builds, checks and packages all four boards |
| `docs/Creator5_Updates.md`, `docs/Creator5_Motor_Tuning.md` | Release steps and motor tuning notes |

Each board has a Kconfig switch under the STM32 machine menu, and each needs
its chip selected first:

| Board | Chip (`CONFIG_MACH_...`) | Board switch | Clock reference | Serial |
| --- | --- | --- | --- | --- |
| MainboardGD | `GD32H737VGT6` | `CONFIG_C5_MAINBOARDGD` | 25 MHz | `GD32_SERIAL_USART0` |
| eBoard | `N32G455` | `CONFIG_C5_EBOARD` | 12 MHz | `STM32_SERIAL_USART1` |
| Heaterboard | `N32G455` | `CONFIG_C5_HEATERBOARD` | 12 MHz | `STM32_SERIAL_USART1` |
| Levelboard | `N32G430F8S7` | `CONFIG_C5_LEVELBOARD` | 8 MHz | `STM32_SERIAL_USART1` |

These are the settings `build_c5_update.py` writes into each board's
`.config`; you don't need `make menuconfig` for a release. Any `C5_*` board
switch leaves out drivers the stock boards don't use (LCDs, HX71x, extra
accelerometer and sensor drivers), and the mainboard also leaves out TMC UART,
NeoPixel, pulse counter and software SPI/I2C.

## Building

`scripts/build_c5_update.py` does one stage per command:

| Command | What it does |
| --- | --- |
| `build --board <board> --output-dir <dir>` | Builds one board (`eBoard`, `heaterBoard`, `levelBoard` or `mainBoardGD`) |
| `validate` | Checks a build (`--firmware`, `--elf`, `--dictionary`) |
| `package` | Makes stock-style update packages from existing builds |
| `inspect --input <package>` | Looks inside a package; `--decrypt` shows its contents |
| `all` | Builds, checks and packages every `--board` given, in one run |

The check compares each board's command dictionary with the commands it must
and mustn't have. For the mainboard that means the `config_mclib` family and
none of the stock library's commands, so a half-updated board fails the build
instead of the printer.

A release comes from one `all` run on a clean, committed checkout. It needs
FlashForge's update passphrase and one stock update per printer model as a
template; `--template` and `--output` pair up in order, one per model, and
`--output-dir` must be empty. The run writes the stock-style packages (for the
installer and for tunneled printers) and a `live/` folder with the four `.hex`
files, `SHA256SUMS` and `VERSION`. The full command is in
`docs/Creator5_Updates.md` in Kalico.

The boards report the build's commit hash as their version. The installer and
updater treat a board as current when the first 8 characters of that hash
match, so build from a checkout without release tags: a tagged checkout
reports `v2026...-g<hash>`. `docs/Creator5_Updates.md` suggests cloning
without tags and setting `git config core.abbrev 9`.

## Testing

The Creator 5 code has host-side tests in Kalico's `test/` folder:

| Test | Covers |
| --- | --- |
| `test_c5_mclib.py` (with `c5_mclib.c`) | The motor control core |
| `test_c5_eboard_pa.py`, `test_c5_eboard_fast_step.py` | eBoard pressure-advance sensing and stepping |
| `test_c5_levelboard.py` | Levelboard logic |
| `test_c5_tmc_uart.py` | The eBoard TMC2209 UART transport |
| `test_c5_motion_guard.py` | The motion guard |
| `test_c5_update.py` | The update maker: hex parsing, checksums, packaging |

The C cores (`src/c5_mclib.c` and the others) have no hardware registers, so
the tests compile them with the host's `gcc` (`-Wall -Wextra -Werror`) against
the C files of the same name in `test/` and run them there. Run them with
pytest from the Kalico checkout, for example
`python -m pytest test/test_c5_mclib.py`.

On the printer, check what each board runs from the Klipper log or the
`mcu_version` it reports, and compare it with `VERSION` in opencreator-fs
`mcu-firmware/`.

## Getting a build onto the printer

| You have | Do this |
| --- | --- |
| A release for everyone | Copy the four files from `live/` (plus `SHA256SUMS` and `VERSION`) into opencreator-fs `mcu-firmware/`. The updater flashes the boards whose file changed, never during a print. |
| Loose `.hex` files to test on one printer | `/usr/data/opencreator/mcu-flash/oc-mcu-flash DIR`, with any of `eBoard.hex`, `heaterBoard.hex`, `levelBoard.hex` and `mainBoardGD.hex` in `DIR`. Only boards with a file are flashed. Not during a print. |
| A stock-style package | Flash it with the installer, or from USB the stock way on a tunneled printer |

Live flashing needs eBoard, heaterboard and levelboard firmware with
`c5_reset_bootloader` (Kalico `ab62660c` or later), flashed once from USB.
Until then `C5_MCU_BOOTLOADER` stops with an error and nothing is touched; a
run with only `mainBoardGD.hex` works on any firmware. The log is
`/usr/data/logs/oc-mcu-flash.log`. The steps, the power-on fallback and
recovery are on
[Firmware, installer and updates](architecture/firmware-and-updates.md#mcu-firmware).

A failed flash can always be retried: the mainboard's bootloader is in ROM,
and a flash never touches the other boards' boot stage.

## One motor, four logical tools

T0 through T3 represent four removable toolheads, but they share one physical
extruder motor and its eBoard TMC2209 driver (see
[Hardware](architecture/hardware.md#one-extruder-motor-four-tools)). The
logical extruders share the eBoard step, direction, and enable signals. Tool
selection associates that drive with the selected heater, sensors, and
filament state; it does not switch among four independent motor drivers.

The printer and tunneled configurations have a `[tmc2209 extruder]` through
`[tmc2209 extruder3]` section, all with identical settings and all addressing
the same driver. Each logical extruder needs one so that it requests the same
step-on-both-edges (DEDGE) mode as the others. A tool without one sends
single-edge pulses, and the driver, already in DEDGE mode, counts each pulse
twice, so that tool extrudes about double.

| Setting | Value |
| --- | --- |
| UART receive (`uart_pin`) | `eboard:PB11` |
| UART transmit (`tx_pin`) | `eboard:PB10` |
| `uart_address` | 0 |
| Step / direction / enable | `eboard:PB14` / `eboard:PB15` / `eboard:PB12` |
| `run_current`, `hold_current` | 0.70 A (approximates stock) |
| `sense_resistor` | 0.110 ohm (verified working) |

The eBoard uses USART3 for this driver. The host's Creator 5 UART transport
(`c5_tmc_uart_send` in `klippy/extras/tmc_uart.py`) and the eBoard's MCU
command must both be present; ordinary GPIO UART bitbanging does not
implement this hardware path.

Each logical extruder is a separate MCU stepper on the same PB15 direction
pin. Stock Klipper toggles a stepper's direction pin relative to that
stepper's own last direction, so with four steppers on one pin the actual
level ends up as the XOR of all four. A tool then runs backwards whenever an
odd number of the other tools last moved in reverse, for example a retract
before docking. eBoard builds (`CONFIG_C5_EBOARD`) therefore write the
absolute direction at the start of every move in `src/stepper.c`. This needs
the eBoard reflashed; until then a `FIRMWARE_RESTART` resets all four to
forward.

## Shared MCUs across older printers

The eBoard, heaterboard and levelboard use Nations N32G4 chips, which the
Kalico tree supports alongside STM32. The mainboard's GigaDevice GD32H737VGT6
needed a new port (`src/stm32/gd32h7*.c`).

How MCLib drives the motors, and how Kalico's replacement for it works,
is documented in [MCLib and motor control](architecture/motor-control.md).
