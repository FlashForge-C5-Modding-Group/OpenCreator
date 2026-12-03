# SBC Installation and Configuration

SBC / RPI Klipper for replacing the Mips32 Host that comes with the printer.
The printer's own board keeps only a serial bridge that forwards its four MCUs
to the SBC over one USB cable. Klipper, Moonraker and Fluidd run on the SBC.

```mermaid
flowchart LR
  subgraph SBC["SBC (Raspberry Pi or similar)"]
    K[Kalico / Klipper] --- M[Moonraker] --- F[Fluidd]
  end
  subgraph P["Creator 5 SoC"]
    B[c5-tunnel bridge]
  end
  SBC <-->|USB gadget, 4-5 serial ports| B
  B --- MB[mainBoardGD]
  B --- HB[heaterBoard]
  B --- EB[eBoard]
  B --- LB[levelBoard]
```

## Why go SBC

### Reasons to go OpenCreator SBC over stock

<div class="grid cards" markdown>

-   :material-flash: **More power**

    ---

    Run fun projects, add more cameras, add monitoring with AI, etc.

-   :material-timer-sand-complete: **Faster toolchanges**

    ---

    Toolchanges are half a second to a second faster, since Klipper runs on
    the SBC's much faster CPU instead of the printer's.

-   :material-shield-lock: **Security**

    ---

    Airgap the printer's old kernel version and potentially insecure packages,
    so they are only reached through the SBC.

-   :material-monitor: **Your choice of touchscreen**

    ---

    Use different touchscreen apps, such as KlipperScreen instead of GrumpyScreen.

-   :material-tools: **Standard tooling**

    ---

    Use KIAUH to install utilities instead of manually, run ShakeTune natively,
    and have all the support of a good architecture.

</div>

### What is the reason for development?

On the stock system, you have amazing MCUs, but the worst SOCs, to the point of encountering issues.
That wouldn't be normally an issue, manufacturers would put the minimum spec SOC, but FlashForge
demanded too much for how slow and not powerful the stock SOC is (Ingenic x2600). It frequently
runs into weirdness: even completely stock, with the stock touchscreen, you can't really print too
fast with toolchanges and no prime tower, as it will hit **Timer Too Close**, which happens when the
host (the SOC) can't catch up and falls behind. On 1.9.9 they even forced it to slow down to prevent this.

On OpenCreator SBC, Timer Too Close becomes a thing of the past, and you can run almost anything, as you're
running on a Raspberry Pi or similar microcomputer that has several times the power of the stock board.

## Requirements

- [x] A SBC that has USB Gadget Mode support (Pi Zero 2 W, Pi 4/5 on its USB-C power port, etc)
- [x] If using an external power supply on a Pi 4/5, a USB power and data splitter
- [x] If using an external power supply on a Pi 4/5, a USB-A power blocker for the USB data in/out port on the splitter
- [x] A recent Debian / Raspberry Pi OS Lite with up-to-date packages (headless / server installs recommended)
- [x] If running a slow device (1 GHz Pi Zero 2 W), an overclock to 1.2 GHz or above
- [x] Some type of cooling
- [x] At least 4GB of storage
- [x] At least 512MB of RAM
- [x] Internet on at least the SBC

## Caveats

!!! warning "Camera"
    The camera will not work if you airgap the MCUs. You will have to make a custom connector or add
    your own camera (in testing to rectify). The camera may also slow down during fast movements due to
    the USB bus being overloaded; if that persists it may need to be restarted.

!!! warning "Cables"
    A USB to spec cable is recommended, and as short as possible to keep signal integrity. Even if a
    cable looks good, that doesn't mean it actually is.

!!! note "Wi-Fi on the printer"
    Unplugging / restarting the Pi causes the FlashForge printer's SoC to disconnect from Wi-Fi. It
    selects the virtual interface as internet and dies when it loses it.

!!! note "No FlashForge integration"
    Obviously, no FlashForge cloud or app integration at all.

??? info "4 or 5 tunnel ports"
    The USB gadget tunnel normally runs 5 ports (4 MCUs + a dedicated beep channel). Not every board's
    USB controller tolerates this under sustained traffic: it is confirmed stable on a Raspberry Pi 4
    (dwc2), but an Orange Pi Zero 2W's own controller destabilized the whole bus, and was stable at 4.

    The gadget script falls back to 4 ports automatically if the 5-port bind fails outright at boot,
    and pins that choice for future boots. A failure that only shows up at runtime isn't detectable
    that way and still needs a manual pin:

    ```sh
    echo 4 | sudo tee /etc/c5-tunnel-ports
    ```

    Pinned to 4 ports, `C5_BUZZER` can optionally fall back to sending the beep over the network
    instead of going silent; see `network_host` in `[creator5_remote_beeper]`.

### Known Working SBCs
| Company | SBC | Port | Caviats |
| --- | --- | --- | --- |
| Raspberry Pi | RPI Zero 2w | Micro-USB Power | Needs to be overclocked by 200 MHZ, unknown GP |
| Raspberry Pi | RPI 4b | USB-C Power | Must have a power blocker and OTG to get full performance, has full 5GP | 
| Raspberry Pi | RPI 5 | USB-C Power | Same as Pi 4, has full 5GP |
| Mellow | Fly Pi Lite v2.1 | Right USB-A | Must use [FlyBian](https://github.com/0dysseusRex/fly-bian) and is slowest out of the bunch, 4GP only |
| OrangePi | OPI Zero 2w | ??? | Unofficial support, should work out of the box, 4GP only | 
| OrangePi | OPI Zero 3w | ??? | Unofficial support, comes with fixes, has full 5GP |
| Radxa | RPI Zero 3w | ??? | Unofficial support, comes with fixes, has full 5GP |

## Installation

### On the printer

1. Make sure the printer is on any FlashForge firmware, then plug in the
   [OpenCreator Installer](../getting-started/installer.md) media as outlined on the [installation page](../getting-started/installation-and-safety.md)
2. Click to use "Tunneled". A warning asks you to read this page and have an SBC with USB
   gadget mode ready; **I understand** unlocks after 30 seconds. Then choose the touchscreen:
   GrumpyScreen, HelixScreen or none
3. Wait for installation to finish. The printer needs internet: it installs Entware, LoopScript,
   a hard-float Python (which `oc-tunneled` and `oc-plugin` run on) and the socat bridge
   ([details](../getting-started/installer.md#what-gets-installed)). No Klipper, Moonraker or web UI is installed on
   the printer in this mode
4. Restart your printer
5. If you installed GrumpyScreen, it opens up for a Moonraker printer. Edit
   `/usr/data/grumpyscreen/grumpyscreen.cfg` and set `host:` under `[moonraker]` to your
   Pi's IP address. HelixScreen's setup wizard asks for the SBC's address itself

What the tunnel step does:

1. Downloads opencreator-tunnel and copies its `printer-socat` folder (`c5_socat.py` and
   `identify_monitor.c`) to `/usr/prog/c5-tunnel-socat`.
2. Copies the bundled usb-serial modules there too, unless the kernel has usb-serial built in.
   FlashForge's kernel 2.0.8 has none; `c5_socat.py` loads them only there.
3. Checks `c5_socat.py` with the printer's Python 3.8 and builds `identify_monitor` with
   Entware's gcc.
4. Makes `/usr/data/opencreator/tunneled/tunneled.sh` executable. That's the switch: from the
   next boot, `firmwareExe` runs it instead of the normal startup, so the printer only runs the
   bridge and its touchscreen. What it starts is on
   [Boot and services](../reference/architecture/boot-and-services.md#tunneled-printers).

Installing in SoC mode again over a tunneled printer makes `tunneled.sh` non-executable, which
switches the printer back to running Klipper itself.

### On the SBC

1. Plug in the SBC through the Gadget Mode port (USB-C on RPi 4/5, power micro USB for Zero 2 W).
2. Install the software:

=== "Automatic (recommended)"

    As your normal user (not root):

    ```sh
    curl -fsSL https://raw.githubusercontent.com/FlashForge-C5-Modding-Group/opencreator-tunnel/main/pi/install.sh | sh
    ```

    This installs, in order: the tunnel repository, Fluidd, Moonraker, Kalico, the printer config,
    the [OpenCreator Updater](#opencreator-updater) and the USB gadget service. An existing
    `printer.cfg` is left alone. On a first install, reboot afterwards so the USB gadget comes up.

=== "Manual"

    1. Set up Klipper (or Kalico), Moonraker, and Fluidd/Mainsail (Fluidd recommended).
    2. Clone [opencreator-tunnel](https://github.com/FlashForge-C5-Modding-Group/opencreator-tunnel).
    3. Run `sudo sh pi/setup-gadget.sh` to install the gadget service if on RPi 3B+, 4, 5 or Zero 2 W.
       On another SBC, set up a gadget tunnel based on that service.
    4. Copy the configs from `pi/config` into `~/printer_data/config` (plus `pi/kalico` if you use Kalico).
    5. Reboot, then restart the firmware for Klipper. It should connect if you did the printer first.

## What you get on SBC

### OpenCreator Updater

An "opencreator-updater" entry in Fluidd's update manager. One click pulls the latest config and
Klipper, and merges config changes into yours without overwriting values you customized. A
change that conflicts with yours is written next to the file as `<file>.conflict` for you to
look at, never into the live config.

!!! tip "Fluidd says \"No git repo detected\" for opencreator-updater"
    Run the repair script as your normal user:

    ```sh
    sh ~/opencreator-tunnel/pi/opencreator-updater/repair.sh
    ```

    It works wherever the repository is, starts git in a copied folder that has none, syncs to
    the official `main` branch (local edits are stashed, not deleted), fixes the
    `moonraker.conf` section and restarts Moonraker.

### Updating the printer side

The update manager only updates the SBC. To update OpenCreator on the printer itself (the
bridge's startup scripts, the launcher, GrumpyScreen's files), SSH into the printer and run:

```sh
oc-tunneled
```

It pulls the latest opencreator-fs and puts the new files in place. They're used from the
next reboot. Klipper's config and the MCU firmware aren't touched. On a printer that hasn't
rebooted since the update that added the command, run
`sh /usr/data/opencreator/tunneled/oc-tunneled` instead.

What `oc-tunneled` does, in order:

1. If the clock still says 1970 (the printer has no clock battery), starts setting it from the
   network and waits up to 60 s, since git refuses HTTPS certificates until then.
2. Pulls opencreator-fs in `/usr/data/opencreator/opencreator-fs` (local changes there are
   overwritten) and prints the old and new commit.
3. Pulls opencreator-tunnel into `/usr/data/opencreator/opencreator-tunnel` and updates the socat
   bridge in `/usr/prog/c5-tunnel-socat` when it changed: `c5_socat.py` only if it passes a
   Python 3.8 check, `identify_monitor` only if it builds. The running bridge isn't restarted,
   since nothing on the printer can tell whether the SBC is printing; reboot the printer to run
   the new one.
4. Runs the OpenCreator updater for OpenCreator's own folders.

A new `oc-tunneled` arrives through that last step, so a change to the command itself only
takes effect from the run after.

| Message | What to do |
| --- | --- |
| `oc-tunneled: run it as root` | log in as root |
| `oc-tunneled: git not found (Entware)` | Entware is missing or broken; run the installer again |
| `the clock still says ...; check the network, or set it with date -s` | the printer has no network; fix Wi-Fi, or set the date by hand |
| `fetch failed (no network?)` | the printer can't reach GitHub |
| `this printer isn't in tunnel mode; its own updater already does this every minute` | a SoC install; nothing to do |
| `the new c5_socat.py fails the Python 3.8 check; the bridge is left as it is` | the old bridge keeps running; try again after the next opencreator-tunnel update |
| `identify_monitor didn't build; the old one is kept` | same as above |

### OpenCreator Fluidd theme

An extra-dark Fluidd theme with the OpenCreator logo and orange accents is installed into
`~/printer_data/config/.fluidd-theme/`. It is made for Fluidd's dark mode. To go back to stock
Fluidd, delete or rename `.fluidd-theme/custom.css` and reload the page.

## Fixes required

### Change GrumpyScreen to tunneled IP
Tunneled IPs do not get automatically changed in GrumpyScreen.

Check `/usr/data/opencreator/klipper/config/` for the GrumpyScreen config if you've previuosly run SoC.

The other one is at `/usr/data/grumpyscreen/` for the GrumpyScreen one if you've never launched SoC before.

### Switching touchscreens

To change between GrumpyScreen and HelixScreen later, SSH into the printer and run
`oc-switchscreen grumpy` or `oc-switchscreen helix`. `oc-switchscreen` on its own shows which
one is on and running.

### Plugins

Plugins with startup items for tunneled printers run on the printer at boot. See
[Plugins](../reference/plugins.md#tunneled-printers).

## Extra notes

The touchscreen might feel physically slow no matter the device unless you use GrumpyScreen or
similar running locally on the printer itself. Streaming KlipperScreen to the printer's own screen
over VNC (instead of running GrumpyScreen) was attempted but is not currently working: a second,
isolated headless KlipperScreen instance (matched to the printer panel's resolution, so the VNC
feed needs no scaling) hangs indefinitely during its own window setup under cage's headless Wayland
backend, for reasons not yet root-caused. GrumpyScreen remains the supported local touchscreen option.

This could be fixed by using a touchscreen out from the SBC, such as something
[like this](https://www.aliexpress.com/item/1005007273964563.html).
