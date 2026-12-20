"""Serve the compiled interface and SAM-built Python package on loopback only."""

from __future__ import annotations

import argparse
import os
import sys
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / ".aws-sam/build/Planner"
WEB = ROOT / "frontend/dist"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8787)
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()
    if sys.version_info < (3, 12):  # noqa: UP036 - check the standalone launcher before importing
        sys.exit("Please use Python 3.12 or newer.")
    if not (PACKAGE / "handler.py").is_file() or not (WEB / "index.html").is_file():
        sys.exit("Extract the entire demo ZIP or rebuild both packages as described in START_HERE.md.")
    os.environ.pop("SUNPOCKET_TABLE", None)
    os.environ["SUNPOCKET_DATA_DIR"] = str(ROOT / "data")
    sys.path.insert(0, str(PACKAGE))
    from aws_lambda_powertools import __version__

    from local_server import Handler, get_store

    class Demo(Handler, SimpleHTTPRequestHandler):
        def do_GET(self):
            if self.path.startswith("/api/"):
                self.path = self.path[4:]
                self._serve()
            else:
                SimpleHTTPRequestHandler.do_GET(self)

        def do_POST(self):
            if not self.path.startswith("/api/"):
                self.close_connection = True
                return self.send_error(404)
            self.path = self.path[4:]
            self._serve()

        def list_directory(self, path):
            self.send_error(404)

    get_store()
    with ThreadingHTTPServer(("127.0.0.1", args.port), partial(Demo, directory=str(WEB))) as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"SunPocket | {url} | Ctrl+C to stop", flush=True)
        print(f"Local Python | SAM package: .aws-sam/build/Planner | AWS Lambda Powertools {__version__}")
        print("Metrics below are local. No cloud services are contacted.", flush=True)
        if not args.no_open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
