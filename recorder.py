"""Local pytest observer. Never sends test data over the Internet."""
import base64, inspect, json, os, sys
from pathlib import Path
import pytest
import importlib.metadata
runtime = "Python "+sys.version.split()[0]+" · Playwright "+importlib.metadata.version("playwright")+" · pytest "+pytest.__version__
from playwright.sync_api import Page, Locator, BrowserContext

root = Path(__file__).resolve().parent
test = str(root / "test_practice.py")
events = root / "events.ndjson"
last_page = None
seq = 0
last_line = 0
lines = Path(test).read_text(encoding="utf-8").splitlines()

def emit(line, label, page=None, problem=False):
    global seq,runtime
    if seq >= 100 and not problem:
        return
    seq += 1
    data = dict(line=line, label=label, problem=problem,runtime=runtime)
    if page is not None:
        try:
            if not page.is_closed() and page.url != "about:blank":
                if "Chromium " not in runtime and page.context.browser:
                    runtime+=" · "+page.context.browser.browser_type.name.capitalize()+" "+page.context.browser.version
                    data["runtime"]=runtime
                data["url"] = page.url[:240]
                shot = original_shot(page, type="jpeg", quality=65, timeout=1800, scale="css")
                if len(shot) < 380000:
                    data["shot"] = base64.b64encode(shot).decode()
        except Exception:
            pass
    with events.open("a",encoding="utf-8") as out:
        out.write(json.dumps(data)+"\n")

def location():
    f = sys._getframe(1)
    while f:
        if os.path.normcase(f.f_code.co_filename)==os.path.normcase(test):
            return f.f_lineno
        f=f.f_back
    return 0

original_shot = Page.screenshot

def instrument(cls, name):
    original = getattr(cls, name, None)
    if not original:
        return
    def observed(obj,*args,**kwargs):
        global last_page, last_line
        line = location()
        if not line:
            return original(obj,*args,**kwargs)
        last_line=line
        page = obj if isinstance(obj,Page) else obj.page if isinstance(obj,Locator) else last_page
        if page is not None:
            last_page=page
        if name in ("goto","click","fill","check","select_option","get","evaluate"):
            emit(line,"Running "+name.replace("_"," "))
        result=original(obj,*args,**kwargs)
        if name=="new_page":
            last_page=page=result
        if name=="click" and page is not None:
            pages=page.context.pages
            if pages and pages[-1]!=page and len(pages)>1:
                last_page=page=pages[-1]
        title=name.replace("_"," ").capitalize()
        if name=="get" and hasattr(result,"status"):
            title+=" · HTTP "+str(result.status)
        emit(line,title,page)
        return result
    setattr(cls,name,observed)

from playwright.sync_api import LocatorAssertions, PageAssertions, APIRequestContext, APIResponseAssertions, Download
for typ,names in [
    (Page,"goto click fill check select_option screenshot set_viewport_size route unroute evaluate reload press type wait_for_timeout"),
    (Locator,"click dblclick fill check uncheck select_option inner_text press hover type focus"),
    (BrowserContext,"new_page add_cookies storage_state cookies"),
    (LocatorAssertions,"to_have_text to_be_visible to_be_hidden to_have_value to_have_count to_be_checked to_be_enabled to_contain_text"),
    (PageAssertions,"to_have_title to_have_url"),
    (APIRequestContext,"get post"),(APIResponseAssertions,"to_be_ok"),(Download,"save_as")]:
    for method in names.split():
        instrument(typ,method)

def pytest_runtest_setup(item):
    global last_page
    last_page=None
    emit(item.location[1]+1,item.name)

@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    result=yield
    report=result.get_result()
    if report.failed:
        relevant=[f for f in call.excinfo.traceback if Path(str(f.path)).name=="test_practice.py"] if call.excinfo else []
        line=relevant[-1].lineno+1 if relevant else 0
        emit(line,"Failed · "+item.name,last_page,True)
    elif report.when=="call":
        emit(item.location[1]+1,"Passed · "+item.name,last_page)

