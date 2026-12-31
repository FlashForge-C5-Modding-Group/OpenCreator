---
full_title: "Open the Creator 5 by name: opencreator.local (mDNS)"
description: "How to turn on mDNS in OpenCreator, so Fluidd or Mainsail open at opencreator.local instead of the printer's IP address."
---

# Local name (mDNS)

With mDNS on, `http://opencreator.local/` opens Fluidd or Mainsail, and you don't need to know the
printer's IP address. **It's off by default.** Moonraker has it built in, so there is nothing to install.

## Turn it on

1. Open `moonraker.conf` in Fluidd or Mainsail, with the other config files.
2. Find these lines and remove the `#` in front of them. If they aren't there, add them at the end:

    ```ini
    [zeroconf]
    mdns_hostname: opencreator
    ```

3. Save, and restart Moonraker, not during a print.
4. Open `http://opencreator.local/`.

To turn it off, put the `#` back and restart Moonraker.

## Good to know

- **With two printers,** give each its own name, for example `mdns_hostname: opencreator2` for
  `http://opencreator2.local/`.
- **On a Raspberry Pi or other SBC,** change the SBC's `moonraker.conf`. The name opens the SBC, because the
  web page is there. Many SBC systems already answer to their own host name too, such as
  `http://raspberrypi.local/`.
- **It only works on the same network,** not over a VPN or on a guest Wi-Fi that keeps devices apart.
- **If the name doesn't open,** write `http://` in front of it, so the browser doesn't search for it. Some
  devices, mostly older Android phones, don't look up `.local` names: use the IP address there.
