#!/usr/bin/env python3
"""Fret Lab local server:  python3 serve.py [port]   (nothing to install)"""
import http.server, os, sys, functools

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8420
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    # Explicit types: Windows registries sometimes map .js to text/plain,
    # which makes browsers refuse ES modules.
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8",
        ".json": "application/json", ".woff2": "font/woff2",
        ".webmanifest": "application/manifest+json", ".png": "image/png",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        # YouTube's player needs to see an origin (error 153 without it).
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    # Bound to this computer only, so other machines on your network can't reach it.
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Handler, directory=ROOT))
    print(f"Fret Lab is running: http://localhost:{PORT}   (Ctrl+C to stop)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
