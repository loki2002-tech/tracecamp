"""Start the personal course, or activate its current window."""
import ctypes, ctypes.wintypes as wt
import os, sys, time, subprocess, http.client, webbrowser, traceback
from pathlib import Path
ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
user32=ctypes.windll.user32
kernel=ctypes.windll.kernel32
kernel.CreateMutexW.restype=wt.HANDLE
mutex=kernel.CreateMutexW(None,True,"Local\\TracecampCourseLaunch41239")
if kernel.GetLastError()==183:sys.exit(0)
def check(port,path,marker):
    conn=http.client.HTTPConnection("127.0.0.1",port,timeout=1)
    try:
        conn.request("GET",path)
        r=conn.getresponse()
        return r.status==200 and marker in r.read(2048)
    except OSError:return False
    finally:conn.close()

def focus():
    found=[]
    @ctypes.WINFUNCTYPE(wt.BOOL,wt.HWND,wt.LPARAM)
    def visit(h,param):
        if user32.IsWindowVisible(h):
            title=ctypes.create_unicode_buffer(500)
            user32.GetWindowTextW(h,title,500)
            if title.value.startswith("Tracecamp Desktop") and "Automation Test" not in title.value:
                found.append(h)
        return True
    user32.EnumWindows(visit,0)
    if found:
        h=wt.HWND(found[0])
        if user32.IsIconic(h):user32.ShowWindow(h,9)
        user32.SetForegroundWindow(h)
        return True
    return False
try:
    url="http://127.0.0.1:41239/#studio"
    running=check(41239,"/health",b"tracecamp-desktop")
    if not running:
        with open(ROOT/"session.log","w",encoding="utf8") as log:
            proc=subprocess.Popen([str(Path(sys.executable).with_name("python.exe")),str(ROOT/"course.py")],cwd=ROOT,stdin=subprocess.DEVNULL,stdout=log,stderr=log,creationflags=subprocess.CREATE_NO_WINDOW)
        for i in range(60):
            if check(41239,"/health",b"tracecamp-desktop"):break
            if proc.poll() is not None:break
            time.sleep(.15)
    if not check(41239,"/health",b"tracecamp-desktop") or not check(41238,"/",b"Fieldshop"):
        raise RuntimeError("Could not start the editor and practice shop. Check whether another program is using port 41238 or 41239. Close any separate Day 1 server.py and try again.")
    if running and focus():sys.exit(0)
    chrome=Path(os.environ["ProgramFiles"])/"Google/Chrome/Application/chrome.exe"
    edge=Path(os.environ["ProgramFiles(x86)"])/"Microsoft/Edge/Application/msedge.exe"
    browser=next((b for b in [chrome,edge] if b.exists()),None)
    if browser:
        subprocess.Popen([str(browser),"--app="+url,"--window-size=1350,940"],cwd=ROOT)
    else:webbrowser.open(url)
except Exception as e:
    (ROOT/"startup.log").write_text(traceback.format_exc(),encoding="utf8")
    user32.MessageBoxW(None,str(e),"Tracecamp startup",16)



