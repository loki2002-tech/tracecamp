const endpoint=location.origin,onDevice=true
let pairKey='',studio=null
const currentStudio=()=>document.getElementById('studio')
const codeLink=i=>'<a class="primary codecta" href="#code'+(i+1)+'">'+icon('code',18)+' Live editor</a>'
function workspace(i){
const draft=localStorage.getItem('tc-draft-'+i)??examples[i]
studio={i,native:true,src:draft,frames:[],pos:-1,running:false,follow:true}
return `<section id="studio"><div class="spread studiohead"><a href="#day${i+1}">${icon('book')} Day ${i+1} lesson</a><div class="row"><label for="switchDay">Exercise</label><select id="switchDay" onchange="location.hash='code'+this.value">${days.map((d,j)=>'<option value="'+(j+1)+'" '+(i===j?'selected':'')+'>Day '+(j+1)+' · '+esc(d[0])+'</option>').join('')}</select></div></div>
<div class="spread worktitle"><h1>Live editor</h1><span id="connectStatus" class="secondary" role="status">Starting Python…</span></div>
<p class="taskline">${drills[i][0]}</p>
<div id="runtimeBar"><b>${icon('code',20)} Playwright Python</b><span id="environment">pytest · Chromium on this computer</span></div>
<div class="bench"><section class="desk"><div class="filebar spread"><b>🐍 &nbsp;${fileName(i)}</b><span id="saved">Saved locally</span></div>
<div class="editbox"><div class="gutter" aria-hidden="true"><div id="numbers"></div></div><div class="paper"><pre id="highlight" aria-hidden="true"></pre><textarea id="source" aria-label="Python source code" autocorrect="off" autocapitalize="off" autocomplete="off" spellcheck="false" wrap="off"></textarea></div></div>
<div class="commands spread"><div class="row"><button id="runTest" class="primary" onclick="launchTest()">${icon('play',15)}Run test</button><button id="stopTest" hidden onclick="stopTest()">Stop</button><button onclick="resetSource()" id="resetTest">Reset</button><button onclick="downloadDraft()" title="Download your code">${icon('down',17)}Save .py</button></div><span>Ctrl + Enter</span></div></section>
<section class="watch"><div class="spread filebar"><b>${icon('lab',18)} <span id="playTitle">Chromium replay</span></b><span id="runState">Ready</span></div><div class="viewport" id="viewport"><img class="avatar" src="robot.svg" alt=""><b>${i===1?'Python only · no browser needed':'Your test will appear here'}</b><p>Run the test to inspect each recorded step.</p></div><div class="transport"><div class="spread"><button onclick="seekFrame(-1)" aria-label="Previous action">‹</button><button id="replay" onclick="toggleReplay()">Replay</button><button onclick="seekFrame(1)" aria-label="Next action">›</button><input id="scrub" aria-label="Recorded step" type="range" min="0" max="0" value="0" oninput="selectFrame(+this.value)"><span id="counter">0 / 0</span></div><div id="caption">Waiting for your first run</div></div></section></div>
<section id="coachMsg" class="card pad" aria-live="polite"><h3>Mentor feedback</h3><p>Try the example, then change one thing. The on-device classifier uses your error and the failing line to suggest a fix. Ask about any line or course topic. Generative answers are optional on supported browsers.</p></section>
<div class="bench extras"><details><summary>Today's challenge</summary><p>${drills[i][1]}</p><details><summary>Hint and expected result</summary><p>${drills[i][2]}</p></details></details><details><summary>Reference code</summary>${code(examples[i],fileName(i))}</details></div>
<details id="outputPane"><summary>Test output and action history</summary><div id="events"></div><pre id="consoleOut">Run a test to see output.</pre></details>
<p class="muted">Python runs on your computer. The replay shows screenshots from the actual browser. Recording can affect timing. Tests stop after 90 seconds. Only run trusted code.</p></section>`}
function startStudio(){
let e=$('#source')
e.value=studio.src
e.oninput=()=>{studio.src=e.value;localStorage.setItem('tc-draft-'+studio.i,e.value);$('#saved').textContent='Saved locally';paint();if(studio.ran&&!studio.running&&e.value!==studio.atRun)$('#saved').textContent='Edited since run'}
e.onscroll=()=>{$('#highlight').style.transform='translate('+-e.scrollLeft+'px,'+-e.scrollTop+'px)';$('#numbers').style.transform='translateY('+-e.scrollTop+'px)'}
e.onkeydown=ev=>{
if((ev.ctrlKey||ev.metaKey)&&ev.key==='Enter'){ev.preventDefault();launchTest();return}
if(e.readOnly)return
let a=e.selectionStart,b=e.selectionEnd
if(ev.key==='Tab'){ev.preventDefault();if(ev.shiftKey){let left=e.value.lastIndexOf('\n',a-1)+1,match=e.value.slice(left).match(/^ {1,4}/);if(match)e.setRangeText('',left,left+match[0].length,'end')}else e.setRangeText('    ',a,b,'end');e.oninput()}
if(ev.key==='Enter'&&!ev.ctrlKey&&!ev.metaKey){let row=e.value.slice(0,a).split('\n').pop();ev.preventDefault();e.setRangeText('\n'+row.match(/^ */)[0]+(row.trimEnd().endsWith(':')?'    ':''),a,b,'end');e.oninput();let y=e.value.slice(0,e.selectionStart).split('\n').length*24;if(y>e.scrollTop+e.clientHeight-20)e.scrollTop=y-e.clientHeight+30}
}
paint();ensureReady()
}
function colorize(s){let out='',j=0
for(let m of s.matchAll(/#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:from|import|def|as|assert|class|for|in|if|not|return|with|try|finally|lambda|True|False|None|is|and|or|else|elif|while|pass|raise|except|yield|expect|print|range|len|self)\b|\b\d+\b/g)){
let t=m[0],k=t[0]==='#'?'comment':/^["']/.test(t)?'str':/^\d/.test(t)?'num':'kw'
out+=esc(s.slice(j,m.index))+'<span class="'+k+'">'+esc(t)+'</span>';j=m.index+t.length}
return out+esc(s.slice(j))}
function paint(line=0,bad=false){let rows=$('#source').value.split('\n');$('#numbers').innerHTML=rows.map((x,k)=>'<div class="'+(k+1===line?'active':'')+'">'+(k+1)+'</div>').join('');$('#highlight').innerHTML=rows.map((r,k)=>'<div class="'+(line===k+1?(bad?'wrongline':'active'):'')+'">'+(colorize(r)||' ')+'</div>').join('');$('#source').onscroll()}
function resetSource(){let e=$('#source');if(e.readOnly)return;if(e.value!==examples[studio.i]&&!confirm('Replace this draft with the original example?'))return;e.value=examples[studio.i];e.oninput()}
function downloadDraft(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('#source').value],{type:'text/plain'}));a.download=fileName(studio.i);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function api(path,data={},token=pairKey){
let r=await fetch(endpoint+'/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-Tracecamp':token},body:JSON.stringify(data),signal:AbortSignal.timeout(9000),referrerPolicy:'no-referrer'})
let v=await r.json();if(!r.ok)throw Error(v.error||'Runner rejected the request. Check the code size and pairing.');return v}

let pendingConnection
function statusReady(ok){
 const v=$('#connectStatus')
 if(v){v.textContent=ok?'● Ready to run':'Reopen Tracecamp from your desktop';v.classList.toggle('linked',ok)}
}
async function ensureReady(){
 if(!pendingConnection)pendingConnection=(async()=>{
  try{
   if(!pairKey)pairKey=(await api('session',{},'local')).token
   try{await api('ping')}catch{pairKey=(await api('session',{},'local')).token;await api('ping')}
   statusReady(true);return true
  }catch{pairKey='';statusReady(false);return false}
 })().finally(()=>{pendingConnection=null})
 return pendingConnection
}
setInterval(()=>{if(!document.hidden)ensureReady()},45000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensureReady()})
window.addEventListener('focus',()=>ensureReady())
function selectFrame(n,follow=false){
if(!studio.frames.length)return
if(!follow)pauseReplay()
let a=studio.frames;studio.pos=Math.min(Math.max(0,n),a.length-1)
let f=a[studio.pos],shot=a.slice(0,studio.pos+1).reverse().find(v=>v.shot)
$('#scrub').max=a.length-1;$('#scrub').value=studio.pos;$('#counter').textContent=(studio.pos+1)+' / '+a.length
$('#caption').textContent=(f.line?'Line '+f.line+' · ':'')+f.label
if(shot){$('#viewport').innerHTML='<button class="capture" aria-label="Expand browser snapshot" onclick="zoomShot()"><img alt="Recorded Chromium page" src="data:image/jpeg;base64,'+shot.shot+'"></button>'}
else $('#viewport').innerHTML='<img class="avatar" src="robot.svg" alt=""><b>'+esc(f.label)+'</b><p>'+(studio.i===1?'This lesson uses Python without a browser.':'No screenshot at this point.')+'</p>'
if($('#source').value===studio.atRun){paint(f.line,f.problem)
if(f.line){let e=$('#source');e.scrollTop=Math.max(0,(f.line-1)*24-e.clientHeight/2);e.onscroll()}}
}
function zoomShot(){let d=document.createElement('dialog');d.className='zoomshot';d.innerHTML='<button class="secondary" onclick="this.parentElement.close()">Close snapshot</button>';d.append($('#viewport img').cloneNode());d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
function pauseReplay(){clearInterval(studio.timer);studio.follow=false;$('#replay').textContent='Replay'}
function seekFrame(k){selectFrame(studio.pos+k)}
function toggleReplay(){
if($('#replay').textContent==='Pause'){pauseReplay();return}
if(!studio.frames.length)return
if(studio.running){studio.follow=true;selectFrame(studio.frames.length-1,true);$('#replay').textContent='Pause';return}
if(studio.pos===studio.frames.length-1)selectFrame(0)
$('#replay').textContent='Pause';studio.timer=setInterval(()=>{if(studio.pos>=studio.frames.length-1)pauseReplay();else selectFrame(studio.pos+1,true)},900)}
function explain(result){
let out=result.output,problem=studio.frames.find(f=>f.problem),line=problem?.line||Number(out.match(/test_practice\.py:(\d+)/)?.[1]||0),src=studio.atRun.split('\n')[line-1]||'',i=studio.i
let title,body,more='',evidence=''
let details=out.split('\n').filter(v=>/^E\s+|^(SyntaxError|IndentationError|TabError)|fixture .* not found/.test(v)).slice(0,6).map(v=>v.replace(/^E\s+/,'')).join('\n').slice(0,850)
let passed=result.passed
if(passed){
let checks=studio.atRun.split('\n').filter(s=>/^\s*(assert\s|expect\s*\()/.test(s))
let summary=out.match(/\d+ passed[^\n]*/)?.[0]||'pytest passed'
title=summary
body=checks.length?'Your run passed. '+guide[i][0]:'pytest returned success, but I did not spot a direct assert or expect check. An action alone can pass even if the page shows the wrong result.'
let expected=examples[i].split('\n').filter(s=>/^\s*(assert\s|expect\s*\()/.test(s)).pop()?.trim()
if(expected&&!studio.atRun.includes(expected))more='Compare your final check with the lesson goal. A different assertion can be valid, but pytest only checks what you wrote. Reference: '+expected
else more='Next challenge · '+drills[i][1]
}else{
title=line?'Check line '+line:'Let’s diagnose the run'
body='Read the earliest error below. Check the highlighted line against the reference, then retry one change at a time.'
if(/Stopped/.test(out))body=out
else if(/IndentationError|TabError|unexpected indent/.test(out))body='Python uses indentation to group steps. Use four spaces inside a function and another four inside a loop or with block. Align the next independent statement with the block opener.'
else if(/SyntaxError/.test(out))body='Python could not read the file. Check the marked line and the one above it for a missing colon, unmatched parentheses or an unclosed string.'
else if(/no tests ran|no tests collected/.test(out))body='pytest did not discover a test. Start the function name with test_ and put it at the top level of this file.'
else if(/fixture .* not found/.test(out))body='pytest treats each test parameter as a fixture or an input row. Check spelling. For a browser tab request page, or define your custom fixture above the test.'
else if(/ModuleNotFoundError|ImportError/.test(out))body='Check the import spelling. The runner includes the Playwright Python sync API, pytest and pytest-xdist. Imports from your separate local project are unavailable in this isolated working folder.'
else if(/NameError/.test(out))body='Python cannot find this name. Check capitalization, quotes around text, imports and whether the variable was assigned before this line.'
else if(/AttributeError/.test(out))body='Check which object owns the method. Python Playwright uses snake_case such as get_by_role. A Page opens URLs, while a Locator targets a control.'
else if(/strict mode violation/.test(out))body='The locator matched multiple elements. Read the matching elements in pytest output. Scope the lookup to the right region or add the accessible name. Avoid picking the first by accident.'
else if(/ERR_CONNECTION_REFUSED/.test(out))body='The page address did not answer. Check that you used http://127.0.0.1:41238/ and that the runner is still open.'
else if(/Executable doesn't exist/.test(out))body='The runner environment is missing its Chromium binary. Restart the launcher and check the browser installation log.'
else if(/TimeoutError|Timeout .*exceeded/.test(out)&&!/AssertionError/.test(out))body='The action never became ready. Check the previous screenshot for the correct page, then compare the control’s visible name, frame and enabled state. A longer timeout will not fix a wrong selector.'
else if(/AssertionError|assert /.test(out)){
body=src.includes('to_have_title')?'The title is the text in the browser tab. Compare capitalization and spaces with the actual title. The shop title is Fieldshop.':src.includes('status')?'Look at the status in the last shop snapshot. Check cart, email, consent and delivery in order. A mocked stock response can also change this message.':src.includes('count')?'Compare the number of clicks with the expected quantity. If you read Updating…, use a retrying expectation on the locator.':'The observed result differed from your prediction. Read the actual and expected values before changing the assertion. Decide whether setup, application behavior or expectation is wrong.'}
let ref=book[i].find(r=>r[0]===line)
if(ref&&src.trim()===ref[1].trim())more='What this line does · '+ref[4]
else if(src.trim())more='Your code · '+src.trim()
evidence=details||out.slice(-550)}
$('#coachMsg').className='card pad '+(passed?'goodrun':'badrun')
$('#coachMsg').innerHTML='<small>Mentor feedback</small><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>'+(evidence?'<pre>'+esc(evidence)+'</pre>':'')+(more?'<p>'+esc(more)+'</p>':'')+(line&&!passed?'<button class="secondary" onclick="jumpLine('+line+')">Go to line '+line+'</button>':'')
if(!/^Stopped/.test(out))mentor(result,line,src);$('#consoleOut').textContent=out
$('#events').innerHTML=studio.frames.map((f,k)=>'<button onclick="selectFrame('+k+');document.querySelector(\'.bench\').scrollIntoView()">'+(f.line?'Line '+f.line+' · ':'')+esc(f.label)+'</button>').join('')
}
function jumpLine(line){let e=$('#source'),rows=e.value.split('\n'),p=rows.slice(0,line-1).reduce((n,s)=>n+s.length+1,0);e.focus();e.setSelectionRange(p,p+(rows[line-1]?.length||0));e.scrollTop=Math.max(0,(line-1)*24-e.clientHeight/2)}
async function stopTest(){if(studio?.id&&studio.running){$('#stopTest').disabled=true;try{await api('stop',{id:studio.id})}catch{}finally{if($('#stopTest'))$('#stopTest').disabled=false}}}
async function launchTest(){

let j=studio
if(!j||j.running)return
if(!$('#source').value.trim()){$('#coachMsg').textContent='Write a test function first, or choose Reset to restore today’s example.';return}
if(!await ensureReady()){if(j===studio)$('#coachMsg').textContent='Open Tracecamp from the desktop shortcut to restore this session.';return}
if(j!==studio||j.running)return
j.running=true;j.atRun=$('#source').value;j.frames=[];j.pos=-1;j.follow=true;j.ran=true;j.id=null
clearInterval(j.timer)
$('#runTest').disabled=true;$('#stopTest').hidden=false;$('#source').readOnly=true;$('#resetTest').disabled=true;$('#runState').textContent='Starting pytest';$('#counter').textContent='0 / 0';$('#caption').textContent='Launching your test…';$('#viewport').innerHTML='<b>Starting Python…</b>';$('#consoleOut').textContent='Running…';$('#events').innerHTML='';$('#replay').textContent='Pause';$('#coachMsg').className='card pad';$('#coachMsg').textContent='Watching your test. You can pause playback without stopping pytest.';paint()
try{
j.id=(await api('run',{code:j.atRun})).id
while(studio===j&&currentStudio()){
let r=await api('result',{id:j.id,offset:j.frames.length})
if(studio!==j||!currentStudio())return
j.frames.push(...r.frames)
let stats=j.frames.slice().reverse().find(f=>f.runtime)
if(stats)$('#environment').textContent=stats.runtime
if(r.frames.length&&j.follow)selectFrame(j.frames.length-1,true)
$('#runState').textContent=r.done?(r.passed?'Passed':'Failed'):'Running'
if(r.done){if(!j.frames.length){$('#viewport').innerHTML='<b>No browser steps captured</b>';$('#caption').textContent='Read the feedback below.'}
explain(r);break}
await new Promise(resolve=>setTimeout(resolve,240))
}
}catch(err){if(studio===j&&currentStudio()){$('#runState').textContent='Unable to run';$('#connectStatus').textContent='Check connection';$('#connectStatus').classList.remove('linked');$('#coachMsg').textContent=err.message+' Reopen Tracecamp using the desktop shortcut if the connection was lost.';$('#viewport').innerHTML='<b>Check runner connection</b>'}}
finally{j.running=false;if(studio===j&&currentStudio()){$('#runTest').disabled=false;$('#stopTest').hidden=true;$('#source').readOnly=false;$('#resetTest').disabled=false;$('#replay').textContent='Replay'}}
}


