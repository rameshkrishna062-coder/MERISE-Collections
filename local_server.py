import http.server
import os
import socketserver
from pathlib import Path
from urllib.parse import urlparse

PORT = int(os.environ.get("PORT", "4173"))
ROOT = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
COLLECTION_FILE = PUBLIC_DIR / "collection.html"


class MeriseHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def do_GET(self):
        path = urlparse(self.path).path

        if path == "/":
            self.send_response(302)
            self.send_header("Location", "/collection")
            self.end_headers()
            return

        if path in ("/collection", "/collection.html"):
            data = COLLECTION_FILE.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        local_file = PUBLIC_DIR / path.lstrip("/")
        if local_file.is_file():
            super().do_GET()
            return

        self.send_response(302)
        self.send_header("Location", f"https://www.merise.ae{self.path}")
        self.end_headers()


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", PORT), MeriseHandler) as httpd:
        print(f"Serving MERISE Collection at http://127.0.0.1:{PORT}/collection", flush=True)
        httpd.serve_forever()
