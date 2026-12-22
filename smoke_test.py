"""Run with python smoke_test.py from the project directory."""
from pathlib import Path
import subprocess
import sys
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parent
URL = "http://127.0.0.1:41239"

def main():
    server = subprocess.Popen([sys.executable, str(ROOT / "course.py")])
    try:
        for _ in range(60):
            if server.poll() is not None:
                raise RuntimeError("Close any running Tracecamp server before testing.")
            try:
                with urlopen(URL + "/health", timeout=1) as response:
                    assert b"tracecamp-desktop" in response.read()
                break
            except OSError:
                time.sleep(0.2)
        else:
            raise RuntimeError("Server failed to start")
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page()
            page.goto(URL + "/#code30")
            expect(page.locator("#connectStatus")).to_contain_text("Ready to run")
            page.locator("#runTest").click()
            expect(page.locator("#runState")).to_have_text("Passed", timeout=65000)
            expect(page.locator("#environment")).to_contain_text("Chromium ")
            print("Day 30 checkout passed:", page.locator("#environment").inner_text())
            browser.close()
    finally:
        server.terminate()
        server.wait(timeout=10)

if __name__ == "__main__":
    main()
