from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

class Shop(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/":
            self.path = "/shop.html"
        if self.path == "/stock.json":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b'{"available": true}')
        elif self.path in ("/shop.html", "/help.html"):
            super().do_GET()
        else:
            self.send_error(404)

if __name__ == "__main__":
    import os
    os.chdir(Path(__file__).parent)
    ThreadingHTTPServer(("127.0.0.1", 41238), Shop).serve_forever()
