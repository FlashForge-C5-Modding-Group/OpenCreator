---
full_title: "Link the Creator 5 and its SBC"
description: Linking a tunneled Creator 5 with its Raspberry Pi, so oc-plugin and plugins can use both, and the API for plugin authors.
---

# Link the SBC and the printer

With OpenCreator for SBC there are two computers: the SBC runs Klipper and Moonraker, and the printer's own
board has the camera, the screen and the buzzer. Linking them lets you manage the plugins on both from either
one, and lets a plugin use both.

The buzzer uses it too, when the USB cable's own buzzer port isn't there or doesn't answer.

It's off until you link them, and Klipper doesn't need it.

## Linking them

Both need a current OpenCreator: run `oc-tunneled` on the printer and update **opencreator-updater** on the SBC.
They have to be on the same network.

1. On the printer, over SSH:

    ```sh
    oc-plugin link
    ```

    It shows a command and a key.

2. On the SBC, as your normal user, run the command it showed, and paste the key when it asks:

    ```sh
    oc-plugin link 192.168.1.50
    ```

It answers `Linked with the printer: ...`. `oc-plugin link` on either one shows whether the link works. It starts at
boot and keeps working when an address changes, as long as one of the two keeps its own. The plugins on the
printer also get the SBC's Moonraker address from it.

Run `oc-plugin restart` on both once, so plugins that are already running notice the link.

To undo it, run `oc-plugin link --remove` on both.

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
| `POST /peer/beep` | From the SBC: sounds the printer's buzzer. JSON with `duration` (ms, 300), `frequency` (Hz, 2500) and `level` (0-100, 100). It answers once the tone is over, and doesn't look at quiet mode |

```sh
curl http://127.0.0.1:7135/peer/status
curl -d '{"duration": 200, "frequency": 1000}' http://127.0.0.1:7135/peer/beep
```

The first one answers:

```json
{"host": "printer", "name": "Creator5Pro", "model": "Creator5Pro", "uptime": 86400,
 "memory_mb": 472, "memory_free_mb": 310, "disk_free_mb": 4100, "moonraker": "http://192.168.1.60:7125"}
```

For Klipper and Moonraker themselves, use Moonraker's API at `OC_MOONRAKER_URL`. It's the SBC's on both machines.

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

- Nothing listens until you link the two. After that, port 7135 is open on both.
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
| `not linked with ... yet` | Finish both steps above |
| `another command from the other machine is still running there` | Wait for the earlier `--on` command to finish |
| `only a tunneled printer and its SBC can be linked` | The printer runs Klipper itself, so there is only one machine |
