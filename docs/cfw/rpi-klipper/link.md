---
full_title: "Link the Creator 5 and its SBC"
description: A tunneled Creator 5 and its Raspberry Pi as one machine. They link by themselves, update together, share settings, and Klipper can move between them. With the API for plugin authors.
---

# Link the SBC and the printer

With OpenCreator for SBC there are two computers: the SBC runs Klipper and Moonraker, and the printer's own
board has the camera, the screen and the buzzer. Linked, they work as one machine:

- **[One update](#updating-both)** for both.
- **[The screen and the camera](#screen-and-camera)** set themselves up.
- **[The settings](#keeping-the-settings-the-same)** are the same on both.
- **[Klipper moves](#moving-klipper)** from one to the other with a macro.
- **Plugins** can be [managed on both](#managing-plugins-on-both) from either one, and [use both](#api-for-plugins).

The buzzer uses the link too, when the USB cable's own buzzer port isn't there or doesn't answer. Printing doesn't
need it: that goes over the USB cable.

!!! note "Testing"
    All of this is new and has had little use on real SBCs. If something goes wrong, tell us on the
    [Discord](https://discord.gg/RsdkqDtfww).

## Linking them

**They link by themselves,** a few minutes after both are on, whichever of them runs Klipper. They recognise each other over the USB cable and need to
be on the same network. There's nothing to type.

If yours were set up before this existed:

1. Run `oc-tunneled` on the printer over SSH, and update **opencreator-updater** on the SBC.
2. Restart both when nothing is printing.

If the SBC asks for a password when you use `sudo`, the updater can't install the new USB script. It says so in its log. Run
`sh ~/opencreator-tunnel/pi/plugin-manager/install.sh` once, then restart the SBC.

`oc-plugin link` on either one shows whether they're linked.

**After the first time they don't need the cable for it.** Both keep the key, so the link goes on over the network when you
unplug the USB cable, for example while the printer runs Klipper itself. It also survives restarts and new addresses: if
the printer can't reach the SBC, it looks for it on the network with the same key, less and less often, up to every 30
minutes, and in SoC mode only while nothing prints. Klipper on the SBC still needs the cable.

### By hand

If the USB cable can't do it, for example with your own USB setup:

1. On the printer, over SSH:

    ```sh
    oc-plugin link
    ```

    It shows a command and a key.

2. On the SBC, as your normal user, run the command it showed, and paste the key when it asks:

    ```sh
    oc-plugin link 192.168.1.50
    ```

It answers `Linked with the printer: ...`.

### Undoing it

Run `oc-plugin link --remove` on both. They don't link by themselves again until you run `oc-plugin link` on both.

Plugins that were running before the two were linked notice it after `oc-plugin restart`.

## Updating both

Update **opencreator-updater** in Fluidd or Mainsail, and the printer updates itself right after, as
[`oc-tunneled`](printer-setup.md#updating-the-printer-side) does. It isn't started during a print.

The console says when something is left to do: restart the printer, or switch it off and on so its
[boards get their new firmware](printer-setup.md#board-firmware). If the printer's update fails, the console says why and it
tries again after six hours.

## Screen and camera

- **HappyScreen and GrumpyScreen** show the SBC, also when its address changes. An address you typed yourself is left alone.
  HelixScreen still asks for the address in its own setup.
- **The printer's camera** is added to Fluidd and Mainsail on the SBC as **Printer**. It's added once, so if you delete or
  change it, it stays that way.

## Moving Klipper

Run `switchhost` in Fluidd or Mainsail to move Klipper to the other machine. It asks first. Then:

1. The settings and calibrations go along.
2. The printer restarts, and the heaters turn off.
3. After a few minutes Klipper runs on the other one. Its web page is at that machine's address, which the
   dialog shows.

| Macro | Over SSH | What it does |
| --- | --- | --- |
| `switchhost host=printer` | `oc-switchhost printer` | The printer runs Klipper itself. The SBC can be switched off |
| `switchhost host=sbc` | `oc-switchhost sbc` | The SBC runs Klipper through the tunnel |
| | `oc-switchhost` | Shows where Klipper runs |

- **Run it where Klipper is now.** The other machine can't take it away.
- **The printer needs both kinds of install.** Install OpenCreator once with *On printer SoC* and once with *Tunneled*. The
  second one keeps the first. If one is missing, `switchhost` says which.
- **Not during a print,** and to the SBC only when it answers and its USB cable is in.
- **The macro** shows up at the first Klipper start after the two were linked. On the SBC, the tunnel must have worked once
  too.
- **After a long time on the SBC,** the printer's own Klipper is out of date. It updates itself in the first minutes.

**If the SBC is broken,** SSH into the printer and run `oc-switchhost printer`. It works without the SBC and uses the
settings that were copied last.

## Managing plugins on both

Put `--on printer` or `--on sbc` in front of the command:

```sh
oc-plugin --on printer list
oc-plugin --on printer install sep-ai
oc-plugin --on sbc logs hello
```

This works for `list`, `search`, `status`, `logs`, `install`, `update`, `remove`, `enable`, `disable`, `start`, `stop`
and `restart`. The output comes when the command is done, so an install can be quiet for a few minutes. Only
plugins from the [catalog](../../reference/plugins/catalog.md) can be installed this way. For a git URL or a
folder, use SSH.

## Keeping the settings the same

Klipper runs on the SBC, so that's where you calibrate and change configs. Once linked, the SBC copies those changes
to the config the printer has for running Klipper itself, so nothing is lost when Klipper [moves](#moving-klipper). It
does this within a few minutes of a change, and never during a print.

**Nothing is copied until the tunnel has worked once**: Klipper on the SBC has to have been ready with the printer
connected. Before that, an SBC only has example settings.

Run `OC_CONFIG_SYNC` in Fluidd or Mainsail to see when it last copied something, and to do it by hand. The macro
shows up at the first Klipper start after the tunnel worked.

| Macro | What it does |
| --- | --- |
| `OC_CONFIG_SYNC TO=PRINTER` | Copies the SBC's settings to the printer now |
| `OC_CONFIG_SYNC FROM=PRINTER` | Takes over the printer's settings, for example on a new SBC. Klipper has to restart after it |
| `OC_CONFIG_SYNC AUTO=0` or `AUTO=1` | Turns the copying by itself off or on |

Over SSH on the SBC, `oc-config-sync` shows the same, and `oc-config-sync to-printer`, `from-printer` and
`auto on` or `off` do it.

- **What goes over:** what you changed in the configs, your own `.cfg` files, saved calibrations (`SAVE_CONFIG`), the
  switches, AFC's lanes and the tool offsets. Only your changes are copied, so each machine keeps its own version of
  OpenCreator's files.
- **What stays:** serial ports, paths and anything else that only fits one of the two machines. `OC_CONFIG_SYNC` lists it.
- **The first time**, if the printer has settings of its own, nothing is copied until you choose which to keep.
- **Backups:** the files as they were are kept in the config folder, in `.oc-config-sync`. The last 10 copies stay there.

## API for plugins

A program on either machine reaches the other one at an address on its own machine, without a key:

```text
http://127.0.0.1:7135/peer/
```

Plugins get it as `OC_PEER_URL`, without the last `/`. It's empty when the two aren't linked. A Klipper module or a
Moonraker component doesn't get that variable and uses the address itself.

| Request | Answer |
| --- | --- |
| `GET /peer/status` | The other machine: `host` (`printer` or `sbc`), `name`, `model`, `uptime` (seconds), `memory_mb`, `memory_free_mb`, `disk_free_mb` and `moonraker` |
| `GET /peer/plugins` | A list of its plugins: `id`, `name`, `version`, `enabled` and `link_port` |
| Any method, `/peer/plugin/<id>/<path>` | Passed on to that plugin's own web server on the other machine, with its answer |
| `GET /peer/config` | The settings the other machine changed: `files`, `offsets` and `plain`, the files as OpenCreator ships them. It's read only |
| `POST /peer/screen` | From the SBC: switches the touchscreen. JSON with `screen`: `happy`, `helix`, `grumpy` or `status`. Answers with `code` (0 when it worked) and `output` |
| `POST /peer/beep` | From the SBC: sounds the printer's buzzer. JSON with `duration` (ms, 300), `frequency` (Hz, 2500) and `level` (0-100, 100). It answers once the tone is over, and doesn't look at quiet mode |

```sh
curl http://127.0.0.1:7135/peer/status
curl -d '{"duration": 200, "frequency": 1000}' http://127.0.0.1:7135/peer/beep
```

The first one answers:

```json
{"host": "printer", "name": "Creator5Pro", "model": "Creator5Pro", "uptime": 86400,
 "memory_mb": 472, "memory_free_mb": 310, "disk_free_mb": 4100, "moonraker": "http://192.168.1.60:7125",
 "klipper": false}
```

`klipper` is `true` on the machine that runs Klipper. The printer also sends `stock_totals`: the print minutes and mm of
filament that FlashForge's firmware counted.

For Klipper and Moonraker themselves, use Moonraker's API at `OC_MOONRAKER_URL`. While the SBC runs Klipper, that is the
SBC's on both machines.

### While the printer runs Klipper itself

The link and all of `/peer/` also work in SoC mode, for example after `switchhost host=printer` or with an SBC that
only runs plugins. What's different:

- `OC_MOONRAKER_URL` is each machine's own Moonraker. On the SBC, use `moonraker` from `/peer/status`.
- `/peer/beep` goes through Klipper, so it waits for the G-code before it.
- The printer's settings count. The SBC can read them, but doesn't copy its own over them, and leaves its Klipper off.

A printer in SoC mode that has no SBC doesn't run any of this, so it takes no memory there.

### A plugin on both machines

This plugin reads something on the printer and uses it on the SBC. Its manifest gives the port of its web server:

```json
{
  "id": "board-temp",
  "name": "Board temperature",
  "version": "1.0.0",
  "link_port": 8790,
  "startup": [{ "name": "main", "exec": "main.sh" }]
}
```

`main.sh` starts the right half:

```sh
#!/bin/sh
if [ "$OC_HOST" = printer ]; then
    exec python3 printer.py
fi
exec python3 sbc.py
```

`printer.py` answers on that port, only to its own machine:

```python
import json
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        with open("/sys/class/thermal/thermal_zone0/temp") as f:
            body = json.dumps({"temp": int(f.read()) / 1000}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


HTTPServer(("127.0.0.1", 8790), Handler).serve_forever()
```

`sbc.py` asks it:

```python
import json
import os
import time
import urllib.error
import urllib.request

URL = "%s/plugin/%s/temp" % (os.environ["OC_PEER_URL"], os.environ["OC_PLUGIN_ID"])
while True:
    try:
        with urllib.request.urlopen(URL, timeout=45) as r:
            print(json.load(r)["temp"], flush=True)
    except urllib.error.HTTPError as e:
        print("no answer:", json.load(e)["error"], flush=True)
    except OSError as e:
        print("not linked:", e, flush=True)
    time.sleep(10)
```

Install it on both machines. The other half can be off or missing at any time, so always handle an error.

### Updating both halves

A plugin updates its other half with `oc-plugin --on printer update <id>` or `--on sbc`, not through `/peer/`. See
[Updating from inside a plugin](../../reference/plugins/writing.md#updating-from-inside-a-plugin).

### Errors

An error from the link itself is JSON with an `error` text:

| Status | Meaning |
| --- | --- |
| `403` | The request came from a web page or another machine. Only programs on the same machine can use `/peer/` |
| `404` | No such address, or the plugin isn't installed and enabled there, or it has no `link_port` |
| `413` | The request is over 4 MB |
| `502` | The other machine or the plugin's web server didn't answer |

A connection that's refused means this machine isn't linked. Any other status comes from the plugin itself.

### Limits

- A request and an answer can be 4 MB each, and an answer has to come within 30 seconds.
- No WebSockets or streams. For video, use the camera's own address.
- Of the headers, only `Content-Type` and the status are passed on.
- Each request takes two round trips over Wi-Fi. It isn't made for anything that has to happen on time during a
  print.

## Security

- Port 7135 is open on both. Until they're linked, every request but the one to link is refused.
- To link by themselves, the SBC puts a random code on the USB cable, new at every start. Only the printer at the other end
  can read it, and with it they agree on a key.
- Every request and answer is signed with the key, and a copied one can't be sent again. The key itself is never
  sent over the network.
- **It isn't encrypted.** Others on your network could read what's sent, so don't send passwords through it.
- **Whoever has the key can manage the plugins on both machines,** and plugins on the printer run as root. If you
  shared it by accident, remove the link on both and link them again: that makes a new key.
- Don't forward port 7135 on your router.
- Any program on the SBC can reach the plugins on the printer that have a `link_port`, so a plugin shouldn't offer
  anything there that it wouldn't offer to other programs on its own machine.

## If it doesn't work

| Message | What to do |
| --- | --- |
| `couldn't reach the printer (...)` or `the SBC (...)` | Check that it's on and on the same network. `oc-plugin status` there shows if plugins run, and its link log is `oc-plugin-_link-server.log`, in `/tmp` on the printer and in `~/opencreator-plugins/.logs` on the SBC |
| `... doesn't have the same key; link them again` | One of them was linked again or removed. Run `oc-plugin link --remove` on both and start over |
| `not linked with ... yet` | Give them a few minutes after a start. If they still don't link, check that both are up to date and on the same network, or link them [by hand](#by-hand) |
| `the printer has no Klipper of its own yet` or `no tunnel yet` | The printer needs [both kinds of install](#moving-klipper) for `switchhost` |
| `the SBC isn't on the printer's USB port` | Check that the SBC is on and that its USB cable is in the printer |
| `the printer is busy with an update or another command` | Try again in a few minutes |
| `another command from the other machine is still running there` | Wait for the earlier `--on` command to finish |
| `the printer runs Klipper itself now, so its own settings count` | Settings go to the printer only while the SBC runs Klipper. `oc-config-sync from-printer` brings them the other way |
