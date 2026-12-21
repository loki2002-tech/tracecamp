const paths={map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',lab:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',chat:'M21 12a9 9 0 1 0-16 6l-2 4 6-2a9 9 0 0 0 12-8M8 10h8M8 14h5',note:'M5 3h14v18H5zM3 8h4M3 16h4M10 8h5M10 12h4',cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M8 15h2M14 15h2',play:'M6 4l13 8-13 8z',down:'M4 16v4h16v-4M12 3v12M7 10l5 5 5-5',chev:'M6 9l6 6 6-6',go:'M9 6l6 6-6 6',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',box:'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10',check:'M4 12l5 5L20 6',bulb:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4',target:'M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4M12 12l9-9M17 3v4h4',copy:'M8 8h13v13H8zM4 15H3V3h12v1'}
function icon(k,n=19){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const $=s=>document.querySelector(s),main=$('main'),modules=['Playwright foundations','Real browser interactions','Framework design','API testing & isolation','CI & reliability','Capstone & interviews'],icons=['book','code','box','lab','target','chat'],esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),state=JSON.parse(localStorage.getItem('campV1')||'{"done":[],"notes":{}}'),save=()=>localStorage.setItem('campV1',JSON.stringify(state)),done=state.done
$('#notes').innerHTML=icon('note')+'My notes'
const download=(file,label)=>`<a class="secondary" href="${file}.zip" download>${icon('down',17)}${label}</a>`
function home(){
let next=days.findIndex((_,i)=>!done.includes(i)),pct=Math.round(done.length/30*100),n=next<0?29:next
return `<section class="hero"><div class="tag">${icon('cal',17)}30 days · Python · pytest</div><h1>Playwright with Python</h1><p>Learn Python automation with pytest, visual code walkthroughs and hands-on Selenium comparisons.</p><div class="actions"><a class="primary" href="#day${n+1}">${icon('play',16)}${next<0?'Review day 30':done.length?'Continue day '+(n+1):'Start day 1'}</a>${codeLink(n)}</div><img src="robot.svg" alt="A friendly robot learning Python at a laptop"></section>
<div class="grid"><section><div class="spread section"><h2>Course roadmap</h2><button onclick="expand(this)">Expand all</button></div>
${modules.map((m,j)=>`<details class="mod" ${Math.floor(n/5)==j?'open':''} ontoggle="sync()"><summary class="spread"><div class="row"><span class="badge" style="${['','background:#dcf7f1;color:#108778','background:#ffeedb;color:#cb7717','background:#e3efff;color:#3471d5','background:#ffe7ef;color:#bb487b',''][j]}">${icon(icons[j],24)}</span><div><h3>${m}</h3><div class="muted">Days ${j*5+1}–${j*5+5} &nbsp; · &nbsp; ${done.filter(i=>Math.floor(i/5)==j).length} of 5 complete</div></div></div><span class="chev">${icon('chev')}</span></summary>
${days.slice(j*5,j*5+5).map(([t],k)=>{let i=j*5+k;return `<a class="day ${i==next?'current':''}" href="#day${i+1}">${done.includes(i)?'<span class="done">'+icon('check')+'</span>':'<span class="circle"></span>'}<span class="muted">Day ${i+1}</span>${t}<span class="end">${i==next?'<span class="pill">'+(i?'Next up':'Start here')+'</span>':''}${icon('go',16)}</span></a>`}).join('')}</details>`).join('')}</section>
<aside><div class="card pad"><h3>Your progress</h3><div class="row progress"><div class="ring" style="background:conic-gradient(#6b48eb ${pct}%,#eeebfc 0)"><strong>${pct}%</strong></div><div><div class="stat">${done.length} / 30</div><div class="muted">Days completed</div></div></div><div class="line">Daily study goal <b>60–90 min</b></div></div><div class="card pad tip"><h3 class="row">${icon('bulb',22)}Mentor tip</h3><p>${['Type your first test by hand. Change one word to make it fail, then read the error before you fix it.','Start with the user’s goal. Decide what you need to see before writing a click.','Keep the test easy to read. Extract a helper when the same steps repeat.','Run at least one real request alongside mocked cases.','Save the first failure trace before trying again.','Show one decision you made and the evidence behind it.'][Math.floor(n/5)]}</p></div><a class="card pad" href="#lab">${icon('lab')}Explore the practice lab</a></aside></div>`}
function sync(){let b=$('.section button');if(b)b.textContent=$('.mod:not([open])')?'Expand all':'Collapse all'}
function expand(b){const open=b.textContent=='Expand all';document.querySelectorAll('.mod').forEach(d=>d.open=open);sync()}
function code(s,label='Python'){return `<div class="code"><div class="spread">${label}<button onclick="copy(this)">${icon('copy',16)}Copy</button></div><pre>${esc(s)}</pre></div>`}
async function copy(b){let p=b.parentNode.nextElementSibling;try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copied'}catch{window.getSelection().selectAllChildren(p);b.textContent='Selected · Ctrl+C'}}
const back='<a href="#home">Course roadmap</a>',note=i=>`<h3>Day ${i+1} notes</h3><textarea aria-label="Day ${i+1} notes" placeholder="What did you try? What failed? How did you fix it?" oninput="state.notes[${i}]=this.value;save()">${esc(state.notes[i]||'')}</textarea><div class="muted">Saved automatically in this browser</div>`
function finish(i){if(done.includes(i))done.splice(done.indexOf(i),1);else done.push(i);save();render(false)}
function lab(){return `${back}<h1>Practice lab</h1><div class="actions">${codeLink(0)}</div><p>Try the shop by hand here. For real Python and Chromium, use Live editor. For the full Chromium project, download the starter and follow <a href="#day1">day 1</a>. Run your tests on your computer against the local shop.</p><div class="actions">${download('starter','Starter project')}${download('solution','Reference solution')}</div><div class="card pad"><small>Checkout challenge</small><h3>Can you get an Express receipt?</h3><p>Try an empty cart, then a missing email. Finally add a bag, enter qa@example.test, choose Express, accept the terms and place the order. Use made-up details only.</p><button class="secondary" onclick="$('iframe').src='shop.html'">Reset shop</button></div><iframe title="Practice shop" src="shop.html"></iframe><div class="card pad"><h3>A typical QA workday</h3><ol><li>Review overnight failures. Keep the trace, revision and failing test name.</li><li>In stand-up, report what changed, your next check and any blocker.</li><li>Read the ticket with the developer. Clarify empty-cart behavior and explore it manually.</li><li>Write a failing check for a confirmed defect. Share minimal steps and sanitized evidence.</li><li>Review the fix, rerun related cases and submit a pull request. Include coverage gaps in your release note.</li></ol><a href="#day26">Start the simulated sprint</a></div>`}
function interviews(){return `${back}<h1>Interview prep</h1><p>Answer out loud before opening a card. Give one example from your own tests. Use the button for a six-question mock interview.</p><div class="actions"><button class="primary" onclick="mock()">Start mock interview</button><button class="secondary" onclick="render()">All 30 questions</button></div><div id="questions">${cards(days.map((_,i)=>i))}</div>`}
function cards(list){return list.map(i=>`<details><summary><small>Day ${i+1}</small><br>${days[i][6]}</summary><p>${days[i][7]}<br><a href="#day${i+1}">Review lesson</a></p></details>`).join('')}
function mock(){$('#questions').innerHTML='<p>Allow 90 seconds each. Give yourself one point for a correct explanation and another for a real example.</p>'+cards(modules.map((_,j)=>j*5+Math.floor(Math.random()*5)))+'<label>Points out of 12 <input type="number" min="0" max="12" oninput="if(this.validity.valid){state.score=this.value;save()}"></label>'+(state.score?' · Last score '+state.score+'/12':'')}
function notes(){return back+'<a class="secondary" href="#study">Read course notes</a>'+'<h1>My notes</h1><p>Write notes inside any lesson. Download a copy before changing browsers or clearing site data.</p><div class="actions"><button class="secondary" onclick="exportNotes()">Download study journal</button><label class="secondary" style="cursor:pointer">Import saved progress<input type="file" hidden accept=".json" onchange="bringBack(this)"></label></div>'+days.map(([t],i)=>state.notes[i]?'<div class="card pad"><a href="#day'+(i+1)+'">'+t+'</a>'+note(i)+'</div>':'').join('')+(!Object.values(state.notes).some(Boolean)?'<div class="card pad">Your journal is empty. <a href="#day1">Start day 1</a></div>':'')}
function exportNotes(){let a=document.createElement('a');a.download='Tracecamp.txt';a.href=URL.createObjectURL(new Blob([days.map(([t],i)=>(done.includes(i)?'[x] ':'[ ] ')+(i+1)+' '+t+'\n'+(state.notes[i]||'')).join('\n\n')]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function render(reset=true){
if(studio){clearInterval(studio.timer);if(studio.running&&studio.id)api('stop',{id:studio.id}).catch(()=>{});studio=null}
if(location.hash==='#studio'){
 const nr=Number(localStorage.getItem('tracecamp-day'))
 const next=days.findIndex((_,i)=>!done.includes(i))
 const day=Number.isInteger(nr)&&nr>0&&nr<31?nr:next===-1?30:next+1
 history.replaceState(null,'','#code'+day)
}
let match=location.hash.match(/^#code([1-9]|[12][0-9]|30)$/)
let key=location.hash.slice(1),i=Number(key.slice(3))-1,day=/^day\d+$/.test(key)&&days[i];if(!['notes','interview','lab','study'].includes(key)&&!day)key='home'
if(match||day)localStorage.setItem('tracecamp-day',match?match[1]:String(i+1))
const editorDay=Number(localStorage.getItem('tracecamp-day'))||1
$('nav').innerHTML=[['home','map','Roadmap'],['code'+editorDay,'code','Live editor'],['study','book','Study notes'],['lab','lab','Practice lab'],['interview','chat','Interview prep']].map(([k,ic,t])=>`<a class="${(match?k.startsWith('code'):key==k||day&&k=='home')?'active':''}" href="#${k}">${icon(ic,18)}${t}</a>`).join('')
main.innerHTML=match?workspace(+match[1]-1):key=='home'?home():'<div class="inner">'+(day?guided(i):key=='study'?library():key=='lab'?lab():key=='notes'?notes():interviews())+'</div>';if(match)startStudio();if(reset)window.scrollTo(0,0);if(document.querySelector('.fullcode')){let b=document.querySelector('.fullcode'),a=b.querySelector('.lit');b.scrollTop=a.offsetTop-b.offsetTop-b.clientHeight/2+a.clientHeight/2}}
window.onhashchange=()=>render();render();ensureReady()
function mini(){return `<div class="mini"><small>Try it here · No setup</small><h3>Does the tab title match?</h3><div class="window">🌐 &nbsp; Fieldshop &nbsp; ×<div>🛍️ &nbsp; Canvas bag · $20</div></div><p>The tab says <b>Fieldshop</b>. Our prediction has a capital S. Run the check, then change the S to a small s and try again.</p><label>Expected title<input id="prediction" value="FieldShop" autocomplete="off"></label><button class="primary" onclick="compareTitle()">Check title</button><p aria-live="polite" id="result"></p><div class="muted">This is a simulation. Run the real Python test below.</div></div>`}
function compareTitle(){let v=$('#prediction').value,r=$('#result');r.textContent=v==='Fieldshop'?'Passed! Both strings match, letter for letter.':'Failed. You expected “'+v+'”. The actual title is “Fieldshop”. Check spelling, spaces and capital letters.';r.style.color=v==='Fieldshop'?'#086950':'#a33532'}



async function bringBack(input){
 try{
 const file=input.files[0];if(!file)return
 if(file.size>6000000)throw Error('File too large')
 const payload=JSON.parse(await file.text())
 if(payload.app!=='Tracecamp'||!Array.isArray(payload.state?.done))throw Error('Choose a Tracecamp progress export.')
 const old=payload.state
 for(const n of old.done)if(Number.isInteger(n)&&n>=0&&n<30&&!done.includes(n))done.push(n)
 state.steps??={};state.correct??={};state.lineAt??={}
 for(let i=0;i<30;i++){
 const note=old.notes?.[i]
 if(typeof note==='string'&&note&&!state.notes[i]?.includes(note))state.notes[i]=[state.notes[i],note].filter(Boolean).join('\n\n')
 const step=old.steps?.[i]
 if(Number.isInteger(step)&&step>=0&&step<=8)state.steps[i]=Math.max(state.steps[i]||0,step)
 if(old.correct?.[i]===true)state.correct[i]=true
 const draft=payload.drafts?.[i]
 if(typeof draft==='string'&&draft.length<70000){
 const existing=localStorage.getItem('tc-draft-'+i)
 if(existing===null)localStorage.setItem('tc-draft-'+i,draft)
 else if(existing!==draft&&!state.notes[i]?.includes(draft))state.notes[i]=(state.notes[i]||'')+'\n\nImported draft\n'+draft
 }
 }
 state.fullCourse=true
 if(state.score==null&&old.score!=null&&Number.isInteger(+old.score)&&+old.score>=0&&+old.score<=12)state.score=String(+old.score)
 save();render();alert('Progress merged. Existing drafts were kept. Any different imported versions appear in My notes.')
 }catch{alert('Import failed. Choose the original Tracecamp progress JSON file.')}
}

