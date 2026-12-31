---
full_title: "Touchscreen and plugins with a Raspberry Pi"
description: Connecting HappyScreen, GrumpyScreen or HelixScreen to an SBC tunnel, switching touchscreen apps, and tunneled plugin behavior.
---

# Touchscreen and plugins

The printer's touchscreen still runs on the printer in tunnel mode, but it
connects to Moonraker on the SBC. Select the screen during
[printer installation](printer-setup.md#installation-on-the-printer).

## The SBC's address

HappyScreen and GrumpyScreen get the SBC's address by themselves once the two are
[linked](link.md), usually a few minutes after both are on.

To set it by hand, edit `happyscreen.cfg` or `grumpyscreen.cfg` and set `host:` under
`[moonraker]` to the SBC's address. It then stays what you typed.

Check `/usr/data/opencreator/klipper/config/` for the config if you've previously
run SoC. The other one is at `/usr/data/happyscreen/` or `/usr/data/grumpyscreen/`
if you've never launched SoC before. HelixScreen's setup wizard asks for the
SBC's address itself.

## Switching touchscreens

To change the screen later, run `switchscreen` in Fluidd or Mainsail, once the two are
[linked](link.md). Or SSH into either one and run `oc-switchscreen happy`,
`oc-switchscreen grumpy` or `oc-switchscreen helix`. The screen has to be installed
already; the installer adds one. `oc-switchscreen` on its own shows which
one is on and running. The command and its safety checks are described in
[Touchscreen](../touchscreen.md).

## Plugins

`oc-plugin` is on both the SBC and the printer. Which one to use depends on the plugin:

| The plugin | Install it on |
| --- | --- |
| Adds macros, a Klipper module or something to Moonraker | **The SBC** |
| Uses the printer's own hardware, files or screen, like Creator 5 AI or Screen Mirror | **The printer** |

On the SBC, SSH in as your normal user, without `sudo`:

```sh
oc-plugin search
oc-plugin install hello
```

It refuses the official plugins that belong on the printer and says so. Unofficial plugins often don't say which
one they need: read their notes first. Many are written for the printer's folders and only work there.

From then on it works like on the printer. Plugins installed from git show up in Fluidd's update manager, their
background programs start at boot, and **Plugins** in HappyScreen or `OC_PLUGINS` lists the ones on the SBC. See
[Using plugins](../../reference/plugins/using.md).

**If you installed the SBC before plugins were supported,** update **opencreator-updater** in Fluidd, then restart
Klipper and Moonraker when nothing is printing. If `oc-plugin` still isn't found, run this once on the SBC:

```sh
sh ~/opencreator-tunnel/pi/plugin-manager/install.sh
```

To manage the plugins on both machines from one of them, or to use a plugin that needs both,
[link the SBC and the printer](link.md).

Plugins on the printer start with it at boot; see
[Tunneled printers](../../reference/plugins/writing.md#tunneled-printers).

## Display limitations and alternatives

The touchscreen might feel physically slow no matter the device unless you use HappyScreen, GrumpyScreen or
similar running locally on the printer itself. Streaming KlipperScreen to the printer's own screen
over VNC (instead of running GrumpyScreen) was attempted but is not currently working: a second,
isolated headless KlipperScreen instance (matched to the printer panel's resolution, so the VNC
feed needs no scaling) hangs indefinitely during its own window setup under cage's headless Wayland
backend, for reasons not yet root-caused. GrumpyScreen remains the supported local touchscreen option.

This could be fixed by using a touchscreen out from the SBC, such as something
[like this](https://www.aliexpress.com/item/1005007273964563.html).
