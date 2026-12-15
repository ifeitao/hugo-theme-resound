#!/usr/bin/env python3
"""Tiny local static server for tests and Lighthouse CI."""
import functools
import http.server
import sys

if len(sys.argv) < 2:
    raise SystemExit("usage: serve.py <directory> [port]")

directory = sys.argv[1]
port = int(sys.argv[2]) if len(sys.argv) > 2 else 4173
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=directory)
server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
print("ready", flush=True)
server.serve_forever()
