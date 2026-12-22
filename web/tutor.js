const examples=lessons.map(d=>d.rows.map(r=>r[0]).join('\n'))
const days=lessons.map((d,i)=>[d.name,'',d.concept,examples[i],null,null,d.q,d.a])
const book=lessons.map(d=>d.rows.map(([s,t],j)=>[j+1,s,'','',t]))
const guide=lessons.map(d=>[d.concept,d.sel,d.rows.at(-1)[0],'Compare the same user action.',0,0,0,0,0,0,d.watch])
const drills=lessons.map(d=>['Run the example unchanged first. '+d.watch,d.edit,d.answer])
const fileName=i=>'test_day_'+(i+1)+'.py'
const shopLink='<a class="secondary" href="https://www.saucedemo.com/" target="_blank" rel="noopener noreferrer">Open SauceDemo ↗</a>'
const parts=['See it','Read the code','Run together','Review']
const mapTags={
brand:['Browser tab','Swag Labs','page.title()'],
user:['placeholder','Username','page.get_by_placeholder("Username")'],
password:['aria-label','Password','page.get_by_label("Password")'],
login:['type="submit"','value="Login"','page.get_by_role("button", name="Login")'],
error:['Message text','Username is required','page.get_by_text("Username is required")'],
add:['id','add-to-cart-sauce-labs-backpack','page.locator("#add-to-cart-sauce-labs-backpack")'],
bag:['Product name','Sauce Labs Backpack','cards.filter(has_text="Sauce Labs Backpack")'],
products:['Visible text','Products','page.get_by_text("Products", exact=True)'],
cart:['data-test','shopping-cart-badge',`page.locator('[data-test="shopping-cart-badge"]')`],
basket:['Item text','Sauce Labs Backpack','page.get_by_text("Sauce Labs Backpack")'],
sort:['combobox','Sort products','page.get_by_role("combobox", name="Sort products")'],
info:['placeholder','First Name','page.get_by_placeholder("First Name")'],
total:['data-test','total-label',`page.locator('[data-test="total-label"]')`],
finish:['Visible text','Thank you for your order!','page.get_by_text("Thank you for your order!")']}
function photo(i){
 let d=lessons[i],k=i===13?'login':d.pic,[attr,value,line]=mapTags[k]
 return `<div class="proof"><div><small>From SauceDemo · ${k==='brand'?'page logo':'screen detail'}</small><br><img alt="${esc(value).replaceAll('"','&quot;')}" src="${shots[k]}"></div><div><small>${esc(attr)}</small><h3>${esc(value)}</h3><code>${esc(line)}</code></div></div>`
}
function recipe(i){
 let d=lessons[i]
 return '<div class="recipe">'+d.rows.map(([s,t],n)=>`<div><small>Line ${n+1}</small><pre>${esc(s)}</pre><p>${esc(t)}</p></div>`).join('')+'</div>'
}
function walk(i,n=0){
 let d=lessons[i]
 return `<div class="walk"><div class="listing">${d.rows.map(([s],j)=>`<button class="${j===n?'hot':''}" onclick="stepLine(${i},${j})"><span>${j+1}</span><code>${esc(s)}</code></button>`).join('')}</div><div class="why"><small>Line ${n+1} of ${d.rows.length} · in plain English</small><p>${esc(d.rows[n][1])}</p><div class="spread"><button class="secondary" ${n?'':'disabled'} onclick="stepLine(${i},${n-1})">Previous line</button>${n+1<d.rows.length?`<button class="primary" onclick="stepLine(${i},${n+1})">Next line →</button>`:`<button class="primary" onclick="stageTo(${i},2)">Run together →</button>`}</div></div></div>`
}
function stepLine(i,n){$('.walk').outerHTML=walk(i,n);const row=$('.listing .hot');row.parentNode.scrollTop=Math.max(0,row.offsetTop-row.parentNode.offsetTop-90)}
function stageTo(i,n){state.lessonPart??={};state.lessonPart[i]=n;save();render()}
function compare(i){return '<div class="why"><small>Your Selenium connection</small><p>'+esc(lessons[i].sel)+'</p></div>'}
function setup(){return `<details><summary>How do I install this in my own project?</summary><p>The Tracecamp editor is ready. Skip this if you are using it. For a separate Windows project, install Python with PATH enabled, open Command Prompt in a new folder and run one line at a time.</p>${code('python --version\npython -m venv .venv\n.venv\\Scripts\\activate.bat\npython -m pip install pytest-playwright\npython -m playwright install chromium','Command Prompt')}<ol><li>Confirm Python is available.</li><li>Create a private package folder for the project.</li><li>Activate that environment in this terminal.</li><li>Install pytest’s Playwright integration.</li><li>Download the matching Chromium browser.</li></ol><p>Save the example as test_day_1.py in this folder. Run <b>python -m pytest test_day_1.py --headed</b> to see Chromium open. The test file and function names begin with test_ so pytest can discover them.</p></details>`}
function startHere(i){
 const d=lessons[i]
 return `<h2>First, look at the screen</h2>${i===0?'<p><b>Start here.</b> You only need to read and look. I’ll show the full code before you type. The lesson runs on your computer and the test visits the public store.</p>':''}<p>${esc(d.manual)}</p><div class="actions">${shopLink}<span>Public demo · internet required</span></div>
 ${i>=6?'<p>For the catalog, sign in with <b>standard_user</b> and <b>secret_sauce</b> unless this lesson specifies another user. The editor starts its own fresh session.</p>':''}
 ${photo(i)}<h3>What you’re learning</h3><p>${esc(d.concept)}</p>
 ${i===0?'<div class="flow"><b>Python<br>Read the steps</b>→<b>Playwright<br>Drive a tab</b>→<b>expect<br>Check the result</b></div><p>The picture shows the logo. The tab title comes from &lt;title&gt; in the HTML head. On this page they happen to match. You do not need a locator to check a tab title.</p>'+setup():''}
 ${i===1?code('page.goto("https://www.saucedemo.com/")\n# page = who   . = choose   goto = method\n# ( ) = call it    "..." = text input','Read the punctuation'):''}
 ${i===2||i===3?locatorTrainer():''}
 ${i===17||i===18?'<div class="flow"><b>Chromium</b>→<b>Session A<br>Tab 1 · Tab 2</b><b>Session B<br>Guest tab</b></div><p>The two tabs in A share cookies for the same site. B has its own cookie jar.</p>':''}
 ${i>=27?framework(i):''}${compare(i)}`
}
function locatorTrainer(){return `<h3>Turn Inspect into Python</h3><p>Right-click Login → Inspect → Elements. Here is the useful part of the highlighted HTML. The browser turns a submit input into a button. Its value is the name on the button.</p>${code('<input type="submit" value="Login" id="login-button">','HTML · shortened')}<div class="flow"><b>type="submit"<br>role → button</b><b>value="Login"<br>name → Login</b></div><p>Build the locator. Pick a role and a name. This exercise only describes the control.</p><div class="row"><select id="rolePick" aria-label="Role" onchange="buildLocator()"><option>textbox</option><option>button</option><option>link</option></select><select id="namePick" aria-label="Name" onchange="buildLocator()"><option>Username</option><option>Login</option><option>Password</option></select></div><div id="built" class="why" aria-live="polite">Choose button and Login to see how they fit together.</div>`}
function buildLocator(){let a=$('#rolePick').value,b=$('#namePick').value;$('#built').innerHTML=code('page.get_by_role("'+a+'", name="'+b+'")')+(a!=='button'?'A submit input acts like a button. Pick button.':b!=='Login'?'Look at value in the tag. It says Login.':'Correct. This finds the Login button. Adding .click() would press it.')}
function framework(i){return `<details open><summary>How the files fit together</summary>${code('tests/test_checkout.py   → user journey\npages/login_page.py      → controls and actions\ntests/conftest.py        → shared setup\nrequirements.txt         → Python dependencies\n.github/workflows/qa.yml → automated run','Project layout')}<p>In a pull request, show the requirement, explain the locator choice and attach the actual test result. If it fails, reproduce it with the same input and compare the screenshot to the expected screen.</p>${download('solution','Download the worked project')}</details>`}
function guided(i){
 let d=lessons[i],n=state.lessonPart?.[i]||0
 let content=[()=>startHere(i),()=>`<h2>Read one line at a time</h2><p>Select any line to see what it does. Keep the spaces at the start of each Python step.</p>${walk(i)}<details><summary>Show every explanation</summary>${recipe(i)}</details>`,()=>`<h2>Watch the working example first</h2><ol><li>Open the live editor. The example is already written. If you edited it before, save your draft before using Reset.</li><li>Press <b>Run test</b>. Follow the replay and read the result.</li><li>Return using <b>Day ${i+1} lesson</b>. Compare what you saw with the result below.</li></ol><div class="why"><small>Expected result</small><p>${esc(d.watch)}</p></div><div class="actions">${codeLink(i)}</div>${code(examples[i])}<h3>Optional · change one thing</h3><p>${esc(d.edit)}</p><details><summary>Show me how to fix it</summary><p>${esc(d.answer)}</p></details>`,()=>`<h2>${esc(d.q)}</h2><details open><summary>Mentor’s explanation</summary><p>${esc(d.a)}</p></details><p>${esc(d.watch)}</p>${note(i)}<div class="actions"><button class="secondary" onclick="finish(${i})">${done.includes(i)?'Completed · undo':'Mark this lesson complete'}</button><a class="primary" href="${i<29?'#day'+(i+2):'#interview'}">${i<29?'Day '+(i+2)+' →':'Interview prep'}</a></div>`][n]()
 return `<div class="spread">${back}<a href="#study">Method guide</a></div><div class="lessonTop"><small>Day ${i+1} of 30 · SauceDemo · Python</small><h1>${esc(d.name)}</h1>${i?'<a href="#day'+i+'">← Previous lesson · '+esc(lessons[i-1].name)+'</a>':''}</div><div class="stepsNew">${parts.map((p,j)=>`<button class="${j===n?'primary':'secondary'}" onclick="stageTo(${i},${j})">${j+1}. ${p}</button>`).join('')}</div><section class="card pad tutor">${content}<div class="spread footstep">${n?`<button onclick="stageTo(${i},${n-1})">← Back</button>`:'<span></span>'}${n<3?`<button class="primary" onclick="stageTo(${i},${n+1})">Next · ${parts[n+1]} →</button>`:''}</div></section>`
}
function lab(){return back+'<h1>Find your first locator</h1><p>Use the public SauceDemo login screen. The browser you open manually and the test browser have separate sessions.</p>'+shopLink+photo(2)+locatorTrainer()+'<div class="actions"><a href="#day3">Read Day 3</a>'+codeLink(2)+'</div>'}
function library(){return back+`<h1>Methods & study notes</h1><p>Search by what you want to do, or by a Python name like fill or to_have_title. Expand a lesson to read its code and explanations.</p><input class="methodSearch" type="search" placeholder="Search click, button, title, cart…" aria-label="Search methods" oninput="searchNotes(this.value)"><p id="hitCount" aria-live="polite"></p>${methodShelf()}${lessons.map((d,i)=>`<details class="chapter"><summary>Day ${i+1} · ${esc(d.name)}</summary><p>${esc(d.concept)}</p>${photo(i)}${recipe(i)}${compare(i)}<p>${esc(d.a)}</p><div class="actions"><a href="#day${i+1}">Read lesson</a><a href="https://playwright.dev/python/docs/${d.doc}" target="_blank" rel="noopener">Playwright Python docs ↗</a></div></details>`).join('')}`}
function searchNotes(q){document.getElementById("methodList").open=!q.trim();let n=0;document.querySelectorAll('.chapter').forEach(el=>{el.hidden=!el.textContent.toLowerCase().includes(q.toLowerCase().trim());if(!el.hidden)n++});$('#hitCount').textContent=n?n+' matching lessons':'No matches yet. Try title, role or fill.'}


function methodShelf(){
 const entries=[
 ['Open an address','goto',1],['Check the browser tab','to_have_title',1],['Read the current title','page.title()',2],['Identify a named button','get_by_role',3],['Check visibility','to_be_visible',3],['Press a control','click()',4],['Find visible words','get_by_text',4],['Find a field by its hint','get_by_placeholder',5],['Replace text','fill(',5],['Check an input','to_have_value',5],['Find a labeled field','get_by_label',6],['Use CSS or an id','locator(',7],['Count matching controls','to_have_count',8],['Narrow a search','filter(',9],['Check the full text','to_have_text',10],['Check an address','to_have_url',11],['Pick an option','select_option',13],['Check part of a message','to_contain_text',14],['Check absence or invisibility','to_be_hidden',14],['Open a tab','new_page',18],['Separate users','new_context',19],['Read an HTTP response','request.get',25],['Intercept one request','page.route',26],['Capture evidence','screenshot(',27]]
 return '<details id="methodList" open><summary>What do you want to do?</summary>'+entries.map(([verb,m,num])=>{
 let [s,t]=lessons[num-1].rows.find(([s])=>s.includes(m))||['','']
 return '<details><summary>'+verb+' · <code>'+m.replace(/[(]$/,'')+'</code></summary>'+code(s.trim())+'<p>'+esc(t)+'</p><a href="#day'+num+'">Open Day '+num+'</a></details>'
 }).join('')+'</details>'
}
