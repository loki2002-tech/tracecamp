@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    python -m venv .venv || goto fail
)
".venv\Scripts\python.exe" -m pip install -r requirements.txt || goto fail
".venv\Scripts\python.exe" -m playwright install chromium || goto fail
".venv\Scripts\python.exe" create_shortcut.py || goto fail
start "" ".venv\Scripts\pythonw.exe" "desktop.pyw"
exit /b 0
:fail
echo Setup failed. Check the error above and ensure Python is on PATH.
pause
exit /b 1
