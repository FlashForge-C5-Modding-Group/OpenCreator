---
description: Connecting GrumpyScreen or HelixScreen to an SBC tunnel, switching touchscreen apps, and tunneled plugin behavior.
---

# Touchscreen and plugins

The printer's touchscreen still runs on the printer in tunnel mode, but it
connects to Moonraker on the SBC. Select the screen during
[printer installation](printer-setup.md#installation-on-the-printer).

## Change GrumpyScreen to the tunneled address

Tunneled addresses do not get automatically changed in GrumpyScreen. Edit
`grumpyscreen.cfg` and set `host:` under `[moonraker]` to the SBC's address.

Check `/usr/data/opencreator/klipper/config/` for the GrumpyScreen config if
you've previously run SoC. The other one is at `/usr/data/grumpyscreen/` if
you've never launched SoC before. HelixScreen's setup wizard asks for the
SBC's address itself.

## Switching touchscreens

To change between GrumpyScreen and HelixScreen later, SSH into the printer and run
`oc-switchscreen grumpy` or `oc-switchscreen helix`. `oc-switchscreen` on its own shows which
one is on and running. The command and its safety checks are described in
[Touchscreen](../touchscreen.md).

## Plugins

Plugins with startup items for tunneled printers run on the printer at boot. See
[Plugins](../../reference/plugins/writing.md#tunneled-printers).

## Display limitations and alternatives

The touchscreen might feel physically slow no matter the device unless you use GrumpyScreen or
similar running locally on the printer itself. Streaming KlipperScreen to the printer's own screen
over VNC (instead of running GrumpyScreen) was attempted but is not currently working: a second,
isolated headless KlipperScreen instance (matched to the printer panel's resolution, so the VNC
feed needs no scaling) hangs indefinitely during its own window setup under cage's headless Wayland
backend, for reasons not yet root-caused. GrumpyScreen remains the supported local touchscreen option.

This could be fixed by using a touchscreen out from the SBC, such as something
[like this](https://www.aliexpress.com/item/1005007273964563.html).
