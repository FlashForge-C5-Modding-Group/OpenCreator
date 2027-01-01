---
full_title: "Creator 5 printer features"
description: "The Creator 5's tools, calibration, camera, sensors and network with OpenCreator, and the macros that control them."
---

# Printer features

OpenCreator keeps the Creator 5's four-tool hardware, calibration fixtures,
camera and sensors available through Klipper, Fluidd or Mainsail, and the
touchscreen. These pages describe the printer-facing features and the macros
that control them.

| Page | What it covers |
| --- | --- |
| [First-time setup](first-time-setup.md) | The welcome dialog, the calibration inherited from stock firmware, heater and input-shaper calibration, and the macro layout |
| [Menus](menus.md) | The Fluidd, Mainsail and touchscreen dialogs for loading filament, calibration, meshing and VFA |
| [Calibration](calibration.md) | Input-shaper graphs, the pressure-advance tests, and where to find tool and dock calibration |
| [MPC heater control](mpc.md) | Steadier nozzle temperatures with Kalico's MPC: turning it on, calibrating, and going back to PID |
| [Flow calibration](flow-calibration.md) | How the factory pressure-advance test drives the extruder, how the eBoard judges it, and how a result is selected |
| [Tool offsets and docks](tool-calibration.md) | Nozzle X/Y/Z offsets, per-tool baby stepping, dock positions and pickup errors |
| [Cartographer bed scanning](cartographer.md) | Scanning the bed with an optional Cartographer V4 eddy probe, for faster bed meshes |
| [Camera and timelapse](camera-and-timelapse.md) | MJPEG streaming, experimental ustreamer, and Moonraker Timelapse |
| [Sensors and safety](sensors-and-safety.md) | Clog detection, motion guard, MCU temperatures, and temperature- and load-controlled board fans |
| [Wired Ethernet](network.md) | Supported USB network adapters, addressing, fallback to Wi-Fi, and kernel requirements |
| [Local name](local-name.md) | Opening the printer at `opencreator.local` instead of its IP address (mDNS), off by default |
| [Power loss recovery](power-loss-recovery.md) | Going on with a print after a power cut: what is saved, what happens, and the settings |
| [USB drive](usb-drive.md) | Printing from a USB drive: formats, where the files show up, and when you can pull it out |
| [Other features](other-features.md) | The VDS filament dryer, screen timeout, maintenance reminder, buzzer and MIDI playback |

For the automated sequence that uses these features at the beginning and end
of a job, see [Print workflow](../print-workflow/index.md). For switches that
turn optional preparation and safety features on or off, see
[How to toggle features](../../cfw/toggle-features/index.md).
