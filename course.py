"""Tracecamp personal runner. Run only code you trust."""
import ast, json, os, re, secrets, shutil, subprocess, sys, tempfile, threading, time, webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
from shop_server import Shop
ROOT=Path(__file__).resolve().parent
WEB=ROOT/"web"
LOCAL="http://127.0.0.1:41239"
key=secrets.token_urlsafe(24)
lock=threading.Lock()
active=None
run=None
last_used=time.monotonic()

def end_process(p):
    if p and p.poll() is None:
        if os.name=="nt":
            subprocess.run(["taskkill","/F","/T","/PID",str(p.pid)],capture_output=True)
        else:
            import signal
            try: os.killpg(p.pid,signal.SIGKILL)
            except ProcessLookupError: pass

def execute(job,source):
    global active
    try:
        try:
            ast.parse(source)
        except SyntaxError as e:
            job["frames"]=[dict(line=e.lineno or 1,label=type(e).__name__,problem=True)]
            job["output"]=f"{type(e).__name__} on line {e.lineno}: {e.msg}"
            return
        with tempfile.TemporaryDirectory(prefix="tracecamp-") as folder:
            d=Path(folder)
            (d/"test_practice.py").write_text(source,encoding="utf-8")
            shutil.copyfile(ROOT/"recorder.py",d/"conftest.py")
            log=d/"log.txt"
            events=d/"events.ndjson"
            with log.open("wb") as out:
                env=dict(os.environ,PYTHONIOENCODING="utf-8",PYTHONUTF8="1",PYTEST_DISABLE_PLUGIN_AUTOLOAD="1")
                env.pop("PYTEST_ADDOPTS",None)
                env.pop("PYTEST_PLUGINS",None)
                command=[sys.executable,"-m","pytest","-p","pytest_base_url.plugin","-p","pytest_playwright.pytest_playwright","test_practice.py","-q","-s","-x","--tb=short","--disable-warnings","--color=no"]
                active=subprocess.Popen(command,cwd=d,stdout=out,stderr=subprocess.STDOUT,env=env,start_new_session=os.name!="nt",stdin=subprocess.DEVNULL)
                started=time.monotonic()
                offset=0
                while True:
                    code=active.poll()
                    if events.exists():
                        with events.open("rb") as stream:
                            stream.seek(offset)
                            for row in stream:
                                if not row.endswith(b"\n"):
                                    break
                                offset+=len(row)
                                job["frames"].append(json.loads(row))
                    if code is not None:
                        break
                    if job["cancel"] or time.monotonic()-started>90 or log.stat().st_size>2000000:
                        end_process(active)
                        job["output"]="Stopped by you." if job["cancel"] else "Stopped at the 90 second or output limit. Check loops and waits."
                        return
                    time.sleep(.09)
            job["output"]=log.read_text(encoding="utf-8",errors="replace")[-14000:]
            job["passed"]=code==0
    except Exception as e:
        job["output"]=str(e)
    finally:
        end_process(active)
        active=None
        job["done"]=True

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def reply(self,body,status=200,mime="application/json"):
        if not isinstance(body,bytes):
            body=json.dumps(body).encode()
        self.send_response(status)
        self.send_header("X-Frame-Options","SAMEORIGIN")
        self.send_header("Content-Security-Policy","frame-ancestors 'self'; object-src 'none'; base-uri 'none'")
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Content-Type",mime)
        self.send_header("Content-Length",str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def valid(self):
        return self.headers.get("Host")=="127.0.0.1:41239"
    def do_OPTIONS(self):
        self.reply({},403)
    def do_GET(self):
        if not self.valid():return self.reply({},403)
        if self.path=="/health":return self.reply({"app":"tracecamp-desktop"})
        name=urlsplit(self.path).path[1:] or "index.html"
        if not re.fullmatch(r"[a-zA-Z0-9_-]+\.(?:html|js|css|json|svg|zip)",name) or not (WEB/name).is_file():
            return self.reply({},404)
        mime="text/javascript" if name.endswith(".js") else mimetypes.guess_type(name)[0] or "application/octet-stream"
        self.reply((WEB/name).read_bytes(),200,mime)
    def do_POST(self):
        global run,last_used
        origin=self.headers.get("Origin")
        if not self.valid() or origin!=LOCAL or self.headers.get("Content-Type")!="application/json":
            return self.reply({},403)
        if origin==LOCAL and self.path=="/session" and self.headers.get("X-Tracecamp")=="local":
            return self.reply({"token":key})
        if not secrets.compare_digest(self.headers.get("X-Tracecamp","").encode(),key.encode()):
            return self.reply({"error":"Pairing code rejected. Use the code in your current runner window."},403)
        try:
            length=int(self.headers["Content-Length"])
            if not 0<length<=70000:return self.reply({},413)
            data=json.loads(self.rfile.read(length))
            if not isinstance(data,dict):raise ValueError()
        except Exception:return self.reply({},400)
        last_used=time.monotonic()
        if self.path=="/ping":return self.reply({"ok":True})
        if self.path=="/run":
            source=data.get("code")
            if not isinstance(source,str) or not source.strip():return self.reply({"error":"Write a test first."},400)
            with lock:
                if run and not run["done"]:return self.reply({"error":"Another run is in progress. Wait for it to finish."},409)
                run=dict(id=secrets.token_hex(12),passed=False,done=False,frames=[],output="",cancel=False)
                threading.Thread(target=execute,args=(run,source),daemon=True).start()
                return self.reply({"id":run["id"]})
        if not run or data.get("id")!=run["id"]:return self.reply({"error":"This run has expired."},404)
        if self.path=="/stop":
            run["cancel"]=True
            return self.reply({})
        if self.path=="/result":
            start=data.get("offset",0)
            if not isinstance(start,int) or start<0:return self.reply({},400)
            done=run["done"]
            return self.reply(dict(done=done,frames=run["frames"][start:],passed=run["passed"],output=run["output"] if done else ""))
        self.reply({},404)

if __name__=="__main__":
    os.chdir(WEB)
    try:
        server=ThreadingHTTPServer(("127.0.0.1",41239),Handler)
        shop=ThreadingHTTPServer(("127.0.0.1",41238),Shop)
    except OSError:
        sys.exit("Close any other Tracecamp runner or Day 1 server.py first, then restart.")
    threading.Thread(target=shop.serve_forever,daemon=True).start()
    server.timeout=1
    try:
        while time.monotonic()-last_used<7200:server.handle_request()
    except KeyboardInterrupt:pass
    finally:
        end_process(active)
        shop.shutdown()
        server.server_close()


