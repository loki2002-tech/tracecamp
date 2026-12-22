# Tracecamp | Playwright with Python

A 30-day, self-paced QA course for Selenium users. Read a lesson, edit its Python test, run it against [SauceDemo](https://www.saucedemo.com/) and review screenshots from real Chromium. The course includes line-by-line explanations, Selenium comparisons, interview practice and downloadable starter and solution projects. Feedback uses local rules and lesson material. No AI service key is required.

## Maintainer & learning focus

- **Repository:** [loki2002-tech/tracecamp](https://github.com/loki2002-tech/tracecamp)
- **Track:** Transitioning hands-on QA automation skills from **Selenium** to **Playwright with Python (`pytest` + `pytest-playwright`)** across a structured 30-day curriculum against SauceDemo:
  - **Days 1–10 (Foundations & Real Browser Interactions):** Pytest setup, contexts/pages, role- and label-based locators, auto-waiting web-first assertions, forms, frames, popups, file downloads, and failure diagnosis.
  - **Days 11–20 (Framework Design & API Isolation):** Pytest fixtures, Page Object Models, parameterization, environment configuration, `storage_state`, API checks, and request interception (`page.route`).
  - **Days 21–30 (CI, Reliability & Interview Prep):** GitHub Actions CI, cross-browser checks, `pytest-xdist` parallel workers, flakiness triage, release sign-off criteria, and end-to-end SauceDemo checkout (`smoke_test.py` runs Day 30).
- **How it works under the hood:** `course.py` serves the UI and test runner on `127.0.0.1:41239`, `recorder.py` instruments Playwright calls during pytest runs to stream line-by-line Chromium JPEG snapshots and diagnostics back into the live editor (`web/editor.js`, `web/tutor.js`, `web/instant.js`), and tests run directly against SauceDemo.

## Run on Windows

Use Python 3.14 with the `python` command on `PATH`. Extract or clone the repository to a permanent folder (such as `Documents\Tracecamp`) and double-click **setup-windows.cmd** once. It creates a virtual environment, installs the pinned packages and Chromium, adds **Tracecamp (Source)** to the desktop and starts the course. Setup requires internet access. Later launches use the shortcut.

Already using Tracecamp on this computer (for example, installed under `%LOCALAPPDATA%\Tracecamp`)? You can work with or push this checkout without running setup. The installed copy and this checkout share port `41239`, so close any existing Tracecamp server before running `course.py` or `smoke_test.py` from this repository.

## Run from a terminal

From the repository root, use the following commands on macOS or Linux.

~~~sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install chromium
python course.py
~~~

On Windows, use python in place of python3 and activate with .venv\Scripts\activate.bat in Command Prompt. On Linux, Chromium may also need system libraries. Use python -m playwright install --with-deps chromium if needed.

Open [the live editor](http://127.0.0.1:41239/#code1) and select **Run test**. The public store requires internet access. Day 26 deliberately intercepts navigation to demonstrate an outage. Stop the terminal server with Ctrl+C. The server also exits after two hours without activity.

## Safety and privacy

The editor runs Python with your operating system permissions. A temporary folder is used for each test. It does **not** isolate your files, network or environment. Only run trusted code. Keep the runner on loopback. Never expose the runner through a public server, tunnel or shared machine. GitHub Pages cannot run the Python backend.

Progress, notes and drafts live in the browser profile. They are excluded from this repository. Avoid committing credentials, browser state, recordings, progress exports or personal data.

## Project map

| Path | Purpose |
| --- | --- |
| web/ | Course interface, lessons, mentor feedback, SauceDemo walkthroughs and downloadable projects |
| course.py | Local HTTP server, session checks and pytest execution |
| recorder.py | Pytest hooks for screenshots and action replay |
| desktop.pyw | Windows launcher and window reuse |
| create_shortcut.py | Windows desktop shortcut creation |
| smoke_test.py | End-to-end Day 30 checkout through the editor |

## Verify the project

With dependencies installed, port 41239 free and the virtual environment active, run **python smoke_test.py**. It starts the server, opens the editor in a clean Chromium profile, runs the Day 30 checkout and verifies the result and Chromium runtime. The GitHub Actions workflow runs this check on pushes and pull requests.

## GitHub repository

This checkout is configured for [https://github.com/loki2002-tech/tracecamp](https://github.com/loki2002-tech/tracecamp) (with GitHub Actions CI in `.github/workflows/checkout.yml` running `smoke_test.py` on every push and pull request). To push updates from this folder:

~~~sh
git add .
git status --short
git commit -m "Update Tracecamp"
git push origin main
~~~

Review the staged file list before committing and keep `.github` and `.gitignore` intact.
