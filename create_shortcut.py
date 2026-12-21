"""Create a shortcut for this checkout without replacing an existing installation."""
import os
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
script = """
$ErrorActionPreference = 'Stop'
$desktop = [Environment]::GetFolderPath('Desktop')
$path = Join-Path $desktop 'Tracecamp (Source).lnk'
$shell = New-Object -ComObject WScript.Shell
$link = $shell.CreateShortcut($path)
$link.TargetPath = $env:TC_PYTHONW
$link.Arguments = '"' + (Join-Path $env:TC_ROOT 'desktop.pyw') + '"'
$link.WorkingDirectory = $env:TC_ROOT
$link.IconLocation = (Join-Path $env:TC_ROOT 'Tracecamp.ico') + ',0'
$link.Save()
"""
if __name__ == "__main__":
    subprocess.run(
        ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", script],
        env=dict(os.environ, TC_ROOT=str(root),
                 TC_PYTHONW=str(Path(sys.executable).with_name("pythonw.exe"))),
        check=True,
    )
