const app=document.querySelector('#app');
let completed=[];
try{const saved=JSON.parse(localStorage.getItem('lp-completed'));if(Array.isArray(saved)) completed=lessons.map(l=>l[0]).filter(id=>saved.includes(id));}catch{}
const tracks=['Cloud systems','Operations','Data & AI'];
const group=i=>i<4?0:i<7?1:2;
let filter='All lessons',step=0,practice=0;
const link=(id,label,cls='btn')=>`<a class="${cls}" href="#${id}">${label}</a>`;
const crumb=label=>`<div class="crumb"><a href="#home">Playground</a> &nbsp;/&nbsp; ${label}</div>`;
const nextLesson=()=>lessons.find(l=>!completed.includes(l[0]))||lessons[0];
function art(i){
 const id=lessons[i][0];
 return `<div class="topicPicture pic-${id}">${illustration(id)}</div>`;
}
function heroArt(){
 return `<div class="coverScene">${illustration('cloud')}<div class="coverCaption"><span>Your device</span><i aria-hidden="true"></i><span>A rented computer</span></div></div>`;
}
function card(l,i){return `<article class="card"><a class="pictureLink" href="#${l[0]}" aria-label="Open ${l[1]}">${art(i)}</a><div class="cardcopy"><span class="tag">${tracks[group(i)]}</span><h3><a href="#${l[0]}">${l[1]}</a></h3><p>${l[2]}</p><div class="cardbottom"><span>Lesson ${String(i+1).padStart(2,'0')}</span><a href="#${l[0]}"><b>${completed.includes(l[0])?'✓ Completed':'Open lesson'}</b></a></div></div></article>`;}
function home(){
 const grid=lessons.map((l,i)=>filter==='All lessons'||filter===tracks[group(i)]?card(l,i):'').join('');
 return crumb('Overview')+`<section class="hero"><div class="herocopy"><span class="eyebrow">Interactive field guide</span><h1>Systems, layer<br>by layer.</h1><p>Trace an exam submission through the cloud. Learn how the pieces fit, then explain the decisions in an interview.</p><div class="actions">${link(nextLesson()[0],completed.length?'Resume learning':'Start learning','primary')}${link('map','Explore system map','light')}</div></div><div class="heroart">${heroArt()}</div></section><section><div class="sectionhead"><div><h2>Your learning path</h2><p>11 short lessons across three tracks.</p></div><div class="filters">${['All lessons',...tracks].map(f=>`<button class="chip ${filter===f?'on':''}" aria-pressed="${filter===f}" data-filter="${f}">${f}</button>`).join('')}</div></div><div class="grid">${grid}</div></section><div class="actions">${link('path','Open study schedule')}</div>`;
}
function lesson(l){
 const i=lessons.indexOf(l),st=l[4].split('|'),r=window.studyResources[l[0]],done=completed.includes(l[0]);
 return crumb(tracks[group(i)])+`<h1>${l[1]}</h1><div class="layout"><div><article class="panel">${visualLesson(l[0],step)}${deeperLesson(l)}${experiment(l[0])}</article><section class="panel"><span class="tag">Interview rehearsal</span><h3>${l[6]}</h3>${answerScene(l[0],0)}<details id="lessonAnswer"><summary>Reveal a sample answer</summary><p>${l[7]}</p>${guidedAnswer(l[0])}</details><h3>Try it yourself</h3><p>${l[9]}</p><div class="actions"><button class="primary" data-done="${l[0]}">${done?'✓ Completed · undo':'Mark complete'}</button>${link(lessons[i+1]?.[0]||'practice',i===10?'Practice interview':'Next lesson')}</div></section></div><aside class="panel aside"><span class="tag">Watch & read</span><h3>${r.title}</h3><p>${r.channel} · ${r.note}</p><a href="${r.url}" target="_blank" rel="noopener">▶ Watch on YouTube</a><a href="${r.docUrl}" target="_blank" rel="noopener">${r.docTitle} ↗</a><h3>Learning path</h3>${lessons.map((x,n)=>link(x[0],(completed.includes(x[0])?'✓ ':n+1+'. ')+x[1],'row')).join('')}</aside></div>`;
}
const routes=[
 ['Live submission','A candidate sends an answer. Follow the answer until the screen can safely show Saved.',['cloud','security','storage'],'The app checks whose exam it is before storing the answer. If the database is slow, the candidate waits longer for the receipt.'],
 ['Score asynchronously','A saved submission triggers scoring while the API remains responsive.',['storage','events','reliability'],'The candidate can receive a receipt before the score is ready. A growing pile of tickets means a longer wait for results.'],
 ['Ship a release','A change to the scoring worker travels from review to production.',['infra','delivery','reliability'],'A reviewed infrastructure plan supplies the queue. CI tests the worker. An SLO helps decide whether the rollout continues.'],
 ['Learn from events','Historical submissions become an analytical dataset and a forecast.',['storage','data','spark','ml'],'Late or duplicated events can bias training data. Replayable partitions and a held-out evaluation set make the result easier to trust.'],
 ['Answer a policy question','A candidate asks for a rule from the current exam handbook.',['storage','security','rag','reliability'],'A new handbook version must reach the index. Retrieval must respect access rights. Monitor grounded answers as well as response latency.']
];
let route=0;
function mapView(){const [name,desc,ids,note]=routes[route];return crumb('System map')+`<h1>System map</h1><p class="muted">Choose a journey, then open any layer to inspect it.</p><div class="steps">${routes.map((r,i)=>`<button class="step ${i===route?'on':''}" data-route="${i}">${r[0]}</button>`).join('')}</div><div class="panel"><h2>${name}</h2><p>${desc}</p><ol class="journey">${ids.map((id,n)=>{const topic=lessons.find(l=>l[0]===id);return `<li><a href="#${id}"><div class="pic-${id}">${illustration(id)}</div><small>Step ${n+1} · ${topic[1]}</small><b>${journeyLabels[route][n]}</b></a></li>`}).join('')}</ol><p class="explain">${note}</p></div>`;}
function rehearsal(){const l=lessons[practice];return crumb('Practice')+`<h1>Interview practice</h1><div class="layout"><section class="panel"><span class="tag">Question ${practice+1} / 11 · ${l[1]}</span><h2>${l[6]}</h2><p>Speak for 60 seconds. Name the mechanism, a trade-off and one way to check your design.</p>${answerScene(l[0],0)}<details id="practiceAnswer"><summary>Compare with a sample answer</summary><p>${l[7]}</p>${guidedAnswer(l[0])}</details><div class="actions"><button class="primary" data-question="${(practice+1)%11}">Next question</button>${link(l[0],'Review concept')}</div></section><div class="panel aside"><h3>Choose a topic</h3>${lessons.map((l,i)=>`<button class="chip" data-question="${i}">${l[1]}</button>`).join(' ')}</div></div>`;}
function pathView(){return crumb('Study schedule')+`<h1>Your study schedule</h1><div class="sectionhead"><h2>Before Monday</h2></div><div class="timeline">${[['Friday','Trace a submission',0,4],['Saturday','Deploy and support it',4,7],['Sunday','Explain data and AI',7,11]].map(([day,title,a,b])=>`<div class="panel"><span class="tag">${day} · about 25–35 min</span>${art(a)}<h3>${title}</h3>${lessons.slice(a,b).map(l=>link(l[0],l[1],'row')).join('')}</div>`).join('')}</div>${scheduleProjects()}`;}
const currentPage=()=>location.hash.slice(1)||'home';
const openSections=()=>Array.from(app.querySelectorAll('details[open]'),el=>el.id).filter(Boolean);
function reopen(ids){for(const id of ids){const el=document.getElementById(id);if(el)el.open=true;}}
function pageSnapshot(){
 return {page:currentPage(),label:document.title.replace(' · Learning Playground',''),step,deepStep,answerStep,experimentChoice,scheduleStep,practice,route,requestMode,open:openSections(),scroll:window.scrollY};
}
function restore(s){
 step=s.step;deepStep=s.deepStep;answerStep=s.answerStep;experimentChoice=s.experimentChoice;scheduleStep=s.scheduleStep;practice=s.practice;route=s.route;requestMode=s.requestMode;
}
function render(move=false){
 closeHint();
 const page=currentPage(),[base,key]=page.split('/'),l=lessons.find(x=>x[0]===page),sections=move?[]:openSections();
 const names={home:'Overview',map:'System map',practice:'Interview practice',path:'Study schedule',glossary:'Glossary'};
 app.innerHTML=l?lesson(l):base==='glossary'?glossaryView(key):page==='map'?mapView():page==='practice'?rehearsal():page==='path'?pathView():home();
 document.title=(l?.[1]||vocabulary.get(key)?.name||names[base]||'Overview')+' · Learning Playground';
 annotateTerms(app,l?.[0]||(page==='practice'?lessons[practice][0]:vocabulary.get(key)?.lesson));
 document.querySelector('#progress').textContent=completed.length+' / 11 complete';
 document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+base);if(a.hash==='#'+base)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 reopen(sections);
 if(move){app.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
let pendingOrigin=null,pendingRestore=null;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(a.hash.startsWith('#glossary')){
   const snapshot=pageSnapshot();
   pendingOrigin=currentPage().startsWith('glossary')?history.state?.origin:snapshot;
   history.replaceState({...history.state,snapshot},'');
 }
},true);
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.node!==undefined){
   const figure=b.closest('figure'),[id,n]=figure.dataset.frame.split(':'),idx=Number(d.node);
   const row=teachingFrames[id][Number(n)],[,name,value]=row[idx+1].split('|');
   figure.querySelectorAll('[data-node]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   const out=figure.querySelector('output');out.textContent=['Start with','Action','Result'][idx]+' · '+name+' · '+value;annotateTerms(out,id);return;
 }
 if(d.return){pendingRestore=history.state?.origin;if(pendingRestore)location.hash=pendingRestore.page;return;}
 if(d.filter)filter=d.filter;
 else if(d.request)requestMode=d.request;
 else if(d.step!==undefined)step=Number(d.step);
 else if(d.deep!==undefined)deepStep=Number(d.deep);
 else if(d.answer!==undefined)answerStep=Number(d.answer);
 else if(d.experiment!==undefined)experimentChoice=Number(d.experiment);
 else if(d.schedule!==undefined)scheduleStep=Number(d.schedule);
 else if(d.conceptStep!==undefined)conceptStep=Number(d.conceptStep);
 else if(d.route!==undefined)route=Number(d.route);
 else if(d.question!==undefined){practice=Number(d.question);answerStep=0;document.getElementById('practiceAnswer').open=false;}
 else if(d.done){completed=completed.includes(d.done)?completed.filter(x=>x!==d.done):[...completed,d.done];try{localStorage.setItem('lp-completed',JSON.stringify(completed));}catch{}}
 else return;
 render();
 const attr=b.getAttributeNames().find(k=>k.startsWith('data-'));if(attr)app.querySelector('['+attr+'="'+b.getAttribute(attr)+'"]')?.focus({preventScroll:true});
});
function refreshGlossary(){closeHint();document.getElementById('lexResults').innerHTML=glossaryResults();}
app.addEventListener('input',e=>{if(e.target.id==='lexSearch'){glossarySearch=e.target.value;refreshGlossary();}});
app.addEventListener('change',e=>{if(e.target.id==='lexGroup'){glossaryGroup=e.target.value;refreshGlossary();}});
window.addEventListener('hashchange',()=>{
 const page=currentPage();
 if(pendingOrigin&&page.startsWith('glossary'))history.replaceState({...history.state,origin:pendingOrigin},'');
 pendingOrigin=null;
 const s=pendingRestore||history.state?.snapshot;
 pendingRestore=null;
 step=deepStep=answerStep=experimentChoice=conceptStep=0;requestMode='save';
 if(s?.page===page)restore(s);
 render(true);
 if(s?.page===page){reopen(s.open);window.scrollTo({top:s.scroll,behavior:'instant'});}
});
startHints();render();
