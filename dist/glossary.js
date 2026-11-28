// Entries are course-authored, never derived from user input.
const vocabulary = new Map();
const spellings = new Map();
let termPattern;
const htmlEscape = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function registerTerms(source) {
  for (const line of source.trim().split('\n')) {
    const [lesson, name, names, definition, ...stages] = line.split('|').map(x => x.trim());
    if (!name || !definition || stages.length !== 3) throw Error('Incomplete glossary entry: '+name);
    const key = name.toLowerCase().replace(/\*/g,'star').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const entry = vocabulary.get(key)||{key, lesson, name, definition, stages};
    vocabulary.set(key, entry);
    for (const alias of [name,...names.split(',')].filter(Boolean)) {
      const lower=alias.trim().toLowerCase();
      if(!spellings.has(lower) || lower===name.toLowerCase()) spellings.set(lower,entry);
    }
  }
}
function compileTerms() {
 const escaped=[...spellings.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 termPattern=new RegExp('(?<![a-zA-Z0-9_])(?:'+escaped.join('|')+')(?![a-zA-Z0-9_])','gi');
}
function lookupWord(word,context){
 const key=word.toLowerCase();
 if(['get','put','from','select','where','it','as','in'].includes(key)&&word!==word.toUpperCase())return null;
 if((key==='tokens'||key==='token')&&context==='rag'){
  return [...vocabulary.values()].find(e=>e.lesson==='rag'&&/token/i.test(e.name))||spellings.get(key);
 }
 return spellings.get(key);
}
function annotateTerms(root,context){
 if(!termPattern)compileTerms();
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode()){
   const node=walker.currentNode;
   if(node.parentElement.closest('a,button,summary,svg,select,textarea,input,[data-skip-terms],.tag,.eyebrow,.crumb'))continue;
   nodes.push(node);
 }
 for(const node of nodes){
   const raw=node.nodeValue;
   const matches=[...raw.matchAll(termPattern)];
   if(!matches.length)continue;
   const fragment=document.createDocumentFragment();let offset=0;
   for(const match of matches){
     const before=raw.slice(0,match.index).toLowerCase();
     if((/^memory$/i.test(match[0])&&before.endsWith('from '))||
        (/^model$/i.test(match[0])&&before.endsWith('mental '))||
        (/^path$/i.test(match[0])&&/(learning|study|submission|data|request) $/.test(before)))continue;
     const entry=lookupWord(match[0],context);
     if(!entry||location.hash==='#glossary/'+entry.key)continue;
     fragment.append(raw.slice(offset,match.index));
     const a=document.createElement('a');a.className='glossWord';a.href='#glossary/'+entry.key;
     a.dataset.term=entry.key;a.textContent=match[0];fragment.append(a);
     offset=match.index+match[0].length;
   }
   if(offset){fragment.append(raw.slice(offset));node.replaceWith(fragment);}
 }
 // Keep ordinary links and buttons usable. Give their vocabulary separate targets.
 for(const control of root.querySelectorAll('button.station, .journey a, aside a[target], .cloudRoute')){
   if(control.closest('[data-skip-terms]'))continue;
   const raw=Array.from(control.querySelectorAll('small,b,text')).map(x=>x.textContent).join(' ')||control.textContent, found=new Map();
   for(const match of raw.matchAll(termPattern)){const e=lookupWord(match[0],context);if(e)found.set(e.key,e);}
   if(!found.size)continue;
   const host=control.closest('.card')||control.closest('.station')||control;
   if(control.matches('.wire code')||control.matches('.card .cardcopy'))continue;
   const nav=document.createElement('div');nav.className='diagramTerms';
   for(const e of found.values()){let a=document.createElement('a');a.href='#glossary/'+e.key;a.dataset.term=e.key;a.className='glossWord';a.textContent=e.name;nav.append(a);}
   host.after(nav);
 }
}
const symbolPaths={
 folder:'M3 8h7l2 3h10v10H3z M3 8V5h7l2 3h8v3',page:'M6 2h9l4 4v16H6z M14 3v5h5 M9 12h7m-7 4h6',
 key:'M14 9a5 5 0 1 0-4 5l7 7h4v-4h-3v-3z',gear:'M5 5h14v14H5z M8 1v4m4-4v4m4-4v4M8 19v4m4-4v4m4-4v4M1 9h4m-4 5h4m14-5h4m-4 5h4 M9 9h6v6H9z',
 chart:'M3 3v18h19 M6 15l4-5 4 2 7-8',message:'M2 5h20v14H2z M3 6l9 7 9-7',check:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M7 12l4 4 6-8',
 lens:'M3 9a6 6 0 1 0 12 0 6 6 0 1 0-12 0 M14 14l7 7',filter:'M2 4h20l-8 10v6l-4 2v-8z',clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M12 6v6l4 3',
 layers:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',database:'M4 6c0-5 16-5 16 0s-16 5-16 0z M4 6v12c0 5 16 5 16 0V6 M4 12c0 5 16 5 16 0',
 split:'M3 12h6c6 0 3-7 9-7h3m-3-3 3 3-3 3 M9 12c6 0 3 7 9 7h3m-3-3 3 3-3 3',book:'M12 5c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1z M12 5v15'
};
function conceptSymbol(label,fallback){
 const rules=[[/permission|key|token|owner|identity|badge|denied|encrypt|pass|lock/i,'key'],[/queue|stack|pile|rows|batch|copies/i,'layers'],[/document|handbook|citation|page|passage/i,'book'],[/clock|wait|delay|latency|time|hour/i,'clock'],[/database|store|table|save|record|write/i,'database'],[/look|inspect|find|search|compare|query|check/i,'lens'],[/split|route|distribute|fan|parallel/i,'split'],[/clean|select|filter|remove|dedup/i,'filter'],[/rate|score|average|trend|predict|metric|total/i,'chart'],[/file|folder|archive|bucket/i,'folder'],[/request|send|message|reply|event|ticket/i,'message'],[/success|ready|pass|accept|ok|done|valid/i,'check']];
 return (rules.find(([re])=>re.test(label))||[null,fallback])[1];
}
function glyph(label,fallback){return '<svg class="termGlyph" viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbolPaths[conceptSymbol(label,fallback)]+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
function termDiagram(entry,active=-1){
 return '<ol class="termDiagram" aria-label="Worked example">'+entry.stages.map((label,i)=>'<li class="'+(i===active?'lit':'')+'">'+glyph(label,['page','gear','check'][i])+'<span>'+htmlEscape(label)+'</span></li>').join('')+'</ol>';
}
let glossarySearch='',glossaryGroup='',conceptStep=0;
function filteredEntries(){
 const q=glossarySearch.trim().toLowerCase();
 return [...vocabulary.values()].filter(e=>(!glossaryGroup||e.lesson===glossaryGroup)&&(!q||e.name.toLowerCase().includes(q)||e.definition.toLowerCase().includes(q)||[...spellings].some(([alias,target])=>target===e&&alias.includes(q)))).sort((a,b)=>a.name.localeCompare(b.name));
}
function glossaryResults(){
 const entries=filteredEntries();
 return '<p class="muted" role="status">'+entries.length+' concepts</p><div class="lexList">'+entries.map(e=>'<a href="#glossary/'+e.key+'" class="lexItem" data-term="'+e.key+'">'+glyph(e.stages[1],'gear')+'<span><b>'+htmlEscape(e.name)+'</b><small>'+htmlEscape(e.definition)+'</small></span></a>').join('')+'</div>'+(entries.length?'':'<p>Try a shorter word or choose another lesson.</p>');
}
function glossaryView(key){
 const entry=vocabulary.get(key);
 const previous=history.state?.origin;
 const back=previous?'<button class="btn" data-return="true">Back to '+htmlEscape(previous.label)+'</button>':'';
 if(!entry)return crumb('Glossary')+`<h1>Illustrated glossary</h1><p>Find a term and follow one example from start to finish.</p>${back}<div class="lexFilters"><label>Find a concept<input id="lexSearch" type="search" placeholder="Try Lambda or 200 OK" value="${htmlEscape(glossarySearch)}"></label><label>Lesson<select id="lexGroup"><option value="">All lessons</option>${lessons.map(l=>'<option value="'+l[0]+'" '+(glossaryGroup===l[0]?'selected':'')+'>'+l[1]+'</option>').join('')}</select></label></div><section id="lexResults" data-skip-terms>${glossaryResults()}</section>`;
 const lesson=lessons.find(l=>l[0]===entry.lesson);
 return crumb('Glossary')+`<div class="actions lexBack">${back}${link('glossary','Browse glossary')}</div><article class="panel conceptPage"><span class="tag">${lesson[1]}</span><h1 data-skip-terms>${htmlEscape(entry.name)}</h1><p>${htmlEscape(entry.definition)}</p><h3>See how it works</h3>${termDiagram(entry,conceptStep)}<div class="steps" data-skip-terms>${['Start','Action','Result'].map((s,i)=>'<button class="step '+(i===conceptStep?'on':'')+'" aria-pressed="'+(i===conceptStep)+'" data-concept-step="'+i+'">'+s+'</button>').join('')}</div><p class="explain" aria-live="polite">${['Start with','What happens','What you get'][conceptStep]} · ${htmlEscape(entry.stages[conceptStep])}</p>${link(entry.lesson,'Open '+lesson[1])}</article>`;
}
let activeHint=null;
function closeHint(){if(activeHint)activeHint.removeAttribute('aria-describedby');activeHint=null;document.querySelector('#wordHint')?.remove();}
function showHint(anchor){
 const e=vocabulary.get(anchor.dataset.term);if(!e||anchor===activeHint)return;
 closeHint();activeHint=anchor;
 const hint=document.createElement('div');hint.id='wordHint';hint.className='wordHint';hint.role='tooltip';
 hint.innerHTML='<strong>'+htmlEscape(e.name)+'</strong><p>'+htmlEscape(e.definition)+'</p>'+termDiagram(e)+'<small>Open the term for a closer look.</small>';
 document.body.append(hint);anchor.setAttribute('aria-describedby','wordHint');
 const r=anchor.getBoundingClientRect(),h=hint.getBoundingClientRect();
 hint.style.left=Math.max(8,Math.min(r.left,innerWidth-h.width-8))+'px';
 hint.style.top=(r.bottom+h.height+10<innerHeight?r.bottom+6:Math.max(6,r.top-h.height-6))+'px';
}
let tipTimer;
function startHints(){
 function cancel(){clearTimeout(tipTimer);}
 function later(){cancel();tipTimer=setTimeout(closeHint,150);}
 document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const a=e.target.closest('[data-term]');if(a){cancel();showHint(a);}else if(e.target.closest('#wordHint'))cancel();});
 document.addEventListener('pointerout',e=>{if(e.target.closest('[data-term],#wordHint')&&!e.relatedTarget?.closest?.('[data-term],#wordHint'))later();});
 document.addEventListener('focusin',e=>{const a=e.target.closest('[data-term]');if(a)showHint(a);else closeHint();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeHint();});
 window.addEventListener('resize',closeHint);window.addEventListener('scroll',closeHint,{passive:true});
}
