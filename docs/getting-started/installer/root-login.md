---
full_title: "Creator 5 root access and SSH"
description: "How to get root access and SSH or SFTP into a FlashForge Creator 5 or 5 Pro with OpenCreator, and change the password."
---

# Root login and SSH

The installer adds a root login named `opencreator`, so you can SSH and SFTP
into the printer:

```sh
ssh opencreator@<printer IP>
```

On Windows, run it in Windows Terminal; nothing extra has to be installed.

Its default password is `FlashForge2026`. The installer's log shows it too
(the *Root login added* line): tap **Log** on the installer, or open
`opencreator/backups/opencreator-installer.log` on the USB drive.

!!! warning "Change the password"
    Everyone who installs OpenCreator gets the same default password. To set
    your own, log in over SSH and run:

    ```sh
    passwd opencreator
    ```

    Type the new password twice. Running the installer again keeps the
    password you set: an existing `opencreator` login is left alone.

The same login works for SFTP. [Commands over SSH](../../cfw/support.md#commands-over-ssh)
lists the printer-side commands available after logging in.

## Login banner

Logging in over SSH shows the OpenCreator logo next to some details about the
printer, with the model underneath:

```text
        ▄▄▄▄▄▄▄▄      ▄▄▄▄▄▄▄▄▄
    ▗▟████████████▙▞▜███████████▄       OpenCreator
   ▟██▛▘        ▝▜██▙▝       ▝▜███▄     -----------
  ▐██▌            ███▌                  Uptime   2d 13h 22m
  ▐██▌            ███▌                  IP       <printer IP> (wlan0)
  ▐██▌            ███▌                  Storage  1.8 GB free of 5.5 GB in /usr/data
  ▐██▙▖           ▜██▙        ▄▄▄▄▖     Host     flashforge
   ▝▜█████████████▄▀████████████▀       Plugins  1 installed (oc-plugin list)
      ▝▀▀▀▀▀▀▀▀▀▀     ▀▀▀▀▀▀▀▀▀
            Creator 5 Pro

root@flashforge:/usr/data/opencreator#
```

The Plugins line counts the installed [plugins](../../reference/plugins/index.md);
with none it points to `oc-plugin search`. The prompt is coloured and shows
the folder you're in. It works in the printer's own shell, so nothing extra
needs installing. If bash is installed through Entware, the login uses bash
instead.

- Only interactive logins get it. SFTP, `scp` and `ssh <printer> <command>`
  aren't affected, so scripts and file transfers work as before.
- The logo needs a terminal that can show Unicode symbols. Windows Terminal and the
  macOS and Linux terminals do. We don't recommend PuTTY: some of the symbols are
  missing there.
- With bash, your own `~/.bashrc` can still set a different prompt.
- Rolling back to stock removes it. It also turns itself off if FlashForge's
  firmware is put back any other way, such as a FlashForge update.

To turn it off on your printer, delete `/etc/profile.d/opencreator.sh` and
`/usr/data/opencreator/startup/scripts/03-login.sh`.
