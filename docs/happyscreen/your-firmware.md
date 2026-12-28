---
full_title: "Use HappyScreen on your own Klipper firmware"
description: "How to run HappyScreen on another Klipper printer, and how to ship it with your own firmware."
---

# Use it on your own firmware

HappyScreen is not tied to OpenCreator. It needs a Linux framebuffer, a touchscreen and
Moonraker. It finds nozzles, the bed, fans, lights, AFC and Happy Hare by asking Klipper.

!!! note "Versions"
    The first setup, and starting without a config file, come after version 0.5.1. Version
    0.5.1 and older stop when `happyscreen.cfg` is missing.

!!! warning "Not tried on every board"
    The ARM builds have only been run in an emulator so far. If you try one on a real board,
    tell us how it went on [Discord](https://discord.gg/RsdkqDtfww).

## What it needs

| Part | What for |
| --- | --- |
| `/dev/fb0` | The screen. No X, Wayland or desktop, and nothing else may be drawing on it |
| A touch device in `/dev/input` | Touch |
| Moonraker | Everything about the printer. It can be on another machine |
| `languages/` next to the program | Languages. Without it the screen is in English |
| `wpa_supplicant` | Only for joining Wi-Fi from the screen |
| Python 3 | Only for [plugins](plugins.md) with a Python app. Lua ones need nothing |

HappyScreen sends no API key. When it runs on another machine than Moonraker, that
machine has to be in Moonraker's `trusted_clients`:

```ini
[authorization]
trusted_clients:
    192.168.1.0/24
```

`[history]` in Moonraker gives it the print history and the last print on the home screen.

## Which build

The [releases](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/releases) have three:

| File | For |
| --- | --- |
| `happyscreen` | The Creator 5 and 5 Pro (Ingenic X2600). It won't run on other processors |
| `happyscreen-arm64.tar.gz` | 64-bit ARM, such as a Raspberry Pi 3 or newer with a 64-bit system |
| `happyscreen-arm32.tar.gz` | 32-bit ARMv7 or newer, so not the Pi 1 or the first Zero |

The ARM builds are static: they need no libraries. For another processor,
[build it yourself](building.md). One build fits every screen size, and it scales
itself to the screen it finds.

## Install it on a board with systemd

1. Unpack it:

    ```sh
    curl -LO https://github.com/FlashForge-C5-Modding-Group/HappyScreen/releases/latest/download/happyscreen-arm64.tar.gz
    sudo tar xzf happyscreen-arm64.tar.gz -C /opt
    ```

2. Turn off anything else that uses the screen, for example
   `sudo systemctl disable --now KlipperScreen`.

3. Create `/etc/systemd/system/happyscreen.service`:

    ```ini
    [Unit]
    Description=HappyScreen
    After=network.target

    [Service]
    ExecStart=/opt/happyscreen/happyscreen
    Environment=LVGL_EVDEV_DEV=/dev/input/event0
    Restart=always
    RestartSec=3

    [Install]
    WantedBy=multi-user.target
    ```

4. Start it with `sudo systemctl enable --now happyscreen`.

If touching does nothing, the touchscreen is another `/dev/input/event` number. `cat
/proc/bus/input/devices` lists them. If the boot messages or a cursor show through, take
the text console off the screen before starting:

```sh
for v in /sys/class/vtconsole/vtcon*; do
    grep -q "frame buffer" "$v/name" && echo 0 > "$v/bind"
done
```

To update an ARM build, unpack the new one over the old one. Keep a copy of
`happyscreen.cfg` when you go from 0.5.1 or older, as those archives had one in them.

## The first setup

Without a `happyscreen.cfg`, HappyScreen writes one and asks a few things: the language,
where Moonraker is, and which of the nozzles, fans and lights to show. A filament changer is
found by itself.

<div class="oc-shots" markdown>

[![Step 1: the language](../assets/images/happyscreen/setup-language.png){  loading=lazy }](../assets/images/happyscreen/setup-language.png)
[![Step 2: the printer's address](../assets/images/happyscreen/setup-printer.png){  loading=lazy }](../assets/images/happyscreen/setup-printer.png)
[![Step 3: nozzles and bed](../assets/images/happyscreen/setup-heaters.png){  loading=lazy }](../assets/images/happyscreen/setup-heaters.png)

</div>
<div class="oc-shots" markdown>

[![Step 4: fans and lights](../assets/images/happyscreen/setup-fans.png){  loading=lazy }](../assets/images/happyscreen/setup-fans.png)
[![Step 5: the filament changer, if there is one](../assets/images/happyscreen/setup-changer.png){  loading=lazy }](../assets/images/happyscreen/setup-changer.png)
[![The last step](../assets/images/happyscreen/setup-done.png){  loading=lazy }](../assets/images/happyscreen/setup-done.png)

</div>

**Skip** takes everything it found. If there is no printer yet, the setup comes back when there is one.
A config that is already there is never changed by it.

## Ship it with your firmware

If your firmware is for a known printer, your users shouldn't have to set anything up.

- **Ship your own `happyscreen.cfg`** with your heaters, fans, lights and macros. HappyScreen
  sees that it is set up already and skips the setup. To be explicit, you can also add:

    ```ini
    [ui]
    first_setup: false
    ```

- **Keep the user's changes apart from yours.** Set `CONFIG_OVERRIDE_FILE` to a second file.
  Everything changed on the screen is then saved there, and you can replace your own config in
  an update without losing it.

- **Name your macros** in `[default_macros]`. Without them, Extrude and Retract use plain
  G-code, and Load and Unload are off:

    ```ini
    [default_macros]
    cooldown: TURN_OFF_HEATERS
    extrude: MY_EXTRUDE TEMP={} LENGTH={} SPEED={}
    retract: MY_RETRACT TEMP={} LENGTH={} SPEED={}
    load_filament: LOAD_FILAMENT TEMP={}
    unload_filament: UNLOAD_FILAMENT TEMP={}
    ```

    The values are filled in from left to right. Speed is in mm per minute.

- **Ask questions with prompts.** HappyScreen shows Klipper's `action:prompt` messages, the same
  ones Fluidd and Mainsail show, with groups of buttons and footer buttons. Your macros need nothing
  special for the screen.

- **Update it through Moonraker.** A single file from a GitHub release works with Moonraker's
  `executable` type. This is what OpenCreator adds:

    ```ini
    [update_manager happyscreen]
    type: executable
    channel: stable
    repo: FlashForge-C5-Modding-Group/HappyScreen
    path: /usr/data/happyscreen
    is_system_service: False
    ```

    It downloads the Creator 5's file. For your own build, publish it in your own repository.
    HappyScreen sees that its file was replaced and restarts itself.

## Environment variables

| Variable | What it does |
| --- | --- |
| `CONFIG_FILE` | The config file. Default: `happyscreen.cfg` next to the program |
| `CONFIG_OVERRIDE_FILE` | A second config on top of it. Changes from the screen are saved here |
| `LVGL_EVDEV_DEV` | The touch device. Default: `/dev/input/event0` |
| `DISPLAY_ROTATE` | Turns the picture: 0 to 3, in quarter turns. Goes before `display_rotate` |
| `INVERT_Z_ICON` | `true` swaps the Z arrows, for a bed that moves instead of the head |
| `TZ` | The time zone the clock uses |
| `WPA_SUPPLICANT_SOCKET` | wpa_supplicant's socket folder. Default: `/var/run/wpa_supplicant` |

## Licence

HappyScreen is under the [GPL 3.0](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/LICENSE). You can use it, change it and ship it with your
firmware. If you give others a changed version, you have to give them its source code too.
