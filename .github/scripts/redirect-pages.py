"""Turns a built site into redirects to the real one, page by page.

Keeps old Read the Docs links working, on https://opencreatorcfw.github.io/.
Usage: redirect-pages.py site
"""
import pathlib
import re
import sys

HOME = "https://opencreatorcfw.github.io/"
PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to {url}</title>
<link rel="canonical" href="{url}">
<script>location.replace("{url}" + location.hash)</script>
<meta http-equiv="refresh" content="0; url={url}">
</head>
<body>
<p>This page has moved to <a href="{url}">{url}</a>.</p>
</body>
</html>
"""

for path in pathlib.Path(sys.argv[1]).rglob("*.html"):
    canonical = re.search(r'<link rel="canonical" href="([^"]+)"', path.read_text(encoding="utf-8"))
    path.write_text(PAGE.format(url=canonical.group(1) if canonical else HOME), encoding="utf-8")
