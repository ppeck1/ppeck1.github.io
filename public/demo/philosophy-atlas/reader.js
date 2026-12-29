'use strict';
const $=s=>document.querySelector(s), list=key=>ATLAS.flatMap(s=>s[key]), uni=a=>[...new Set(a)], index=a=>Object.fromEntries(a.map(x=>[x.id,x])), html=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),
  wrap=(arr,fn)=>arr.map(fn).join(''), short=id=>id.split('.')[1], tail=id=>id.split('.').at(-1),
  Q=index(list('questions')), P=index(list('positions')), F=index(list('philosophers')), C=index(list('concepts')), T=index(list('texts')), S=index(list('sources')), V=index(list('civilizations')), ALL={...Q,...P,...F,...C,...T}, first=Object.keys(Q)[0];
const portraits={};
for(const [sheet,ids] of Object.entries({thinkers:'heraclitus parmenides zhuangzi',ancient:'aristotle nagarjuna laozi mulla_sadra hegel bergson',self:'buddha shankara avicenna descartes hume kant',knowledge:'socrates pyrrho sextus_empiricus dignaga al_ghazali wiredu',modern:'james dennett chalmers popper gettier whitehead'}))
ids.split(' ').forEach((id,i)=>portraits[id]=[sheet,(i%3)*50,i>2?100:0]);
for(const [sheet,cols,ids] of [
 ['portraits2',3,'amo oruka hountondji nyerere maathai miskawayh al_kindi ibn_rushd al_farabi'],
 ['portraits0',3,'hobbes arendt confucius mencius rawls mozi douglass wollstonecraft du_bois'],
 ['portraits1',3,'epicurus heidegger beauvoir wittgenstein locke austin fricker priest leibniz'],
 ['liberation',3,'epictetus spinoza shantideva weil ambedkar xunzi zhang_zai ibn_khaldun ibn_arabi'],
 ['thinkers-more',2,'gyekye menkiti umasvamin vatsyayana']
])ids.split(' ').forEach((id,i)=>portraits[id]=[sheet,(i%cols)*100/(cols-1),Math.floor(i/cols)*100/(cols-1)]);
function portrait(id){if(!portraits[short(id)])return `<span class="portrait initial" aria-hidden="true">${html(name(id)[0])}</span>`;const [file,x,y]=portraits[short(id)];return `<span class="portrait" aria-hidden="true" data-sheet="${file}" style="--x:${x}%;--y:${y}%"></span>`}
const paths={book:'M12 6c-3-2-6-2.8-10-2v15c4-.8 7 0 10 2 3-2 6-2.8 10-2V4c-4-.8-7 0-10 2v15',saved:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',find:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0ZM16 16l5 5',close:'M5 5l14 14M19 5 5 19',down:'m5 9 7 7 7-7',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',bars:'M2 5h20M2 12h20M2 19h20',compare:'M12 3v18M3 5h6v14H3zM15 5h6v14h-6z',check:'m3 13 6 6L21 5',waves:'M1 5q3-3 6 0t6 0 6 0 4 0M1 12q3-3 6 0t6 0 6 0 4 0M1 19q3-3 6 0t6 0 6 0 4 0',eye:'M1 12Q12 -3 23 12Q12 27 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'};
const icon=(key,n=19,filled=false)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
$('#logo').innerHTML=`<svg aria-hidden="true" width="43" height="44" viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><circle cx="25" cy="25" r="22"/><path d="M4 28h42M16 28a9 9 0 0 1 18 0M7 33c9-4 23 4 36 0M11 38c12-3 19 3 28 0M16 42c7-1 12 2 18 0"/>${Array.from({length:17},(_,i)=>`<path d="M25 16V${i%2===0?7:11}" transform="rotate(${(i-8)*10} 25 28)"/>`).join('')}</svg>`;
paths.chart='M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16';
const navigation=[['questions','Questions'],['map','Map'],['thinkers','Thinkers'],['links','Connections'],['timeline','Timeline']];
$('#nav').innerHTML=wrap(navigation,([id,name])=>`<button data-go="${id}">${id==="map"?icon("chart",17):""}${name}${id==='questions'?icon('down',14):''}</button>`);
$('#actions').innerHTML=`<button data-go="search" aria-label="Search atlas" title="Search (/)">${icon('find',22)}</button><i class="sep"></i><button data-go="saved" aria-label="Reading list">${icon('saved',20)}<span>Reading list</span><span id="count"></span></button><button class="mobile-chart" data-go="map" aria-label="Map">${icon("chart",21)}<span>Map</span></button><button data-go="menu" aria-label="Menu">${icon('bars',22)}</button>`;
const name=id=>({'philosopher.buddha':'The Buddha','philosopher.nagarjuna':'Nāgārjuna','philosopher.mulla_sadra':'Mullā Ṣadrā','philosopher.dignaga':'Dignāga','philosopher.descartes':'René Descartes','philosopher.avicenna':'Ibn Sīnā','philosopher.shankara':'Ādi Śaṅkara'}[id]||ALL[id]?.label||'');
const place=id=>({heraclitus:'Ephesus',parmenides:'Elea',zhuangzi:'China',socrates:'Athens',aristotle:'Greece',wiredu:'Ghana',buddha:'North India',mulla_sadra:'Persia',laozi:'China',hegel:'Germany',hume:'Scotland',bergson:'France',kant:'Prussia',descartes:'France'}[short(id)]||F[id].place||V[F[id].civilization]?.label?.replace(' (Contemporary)','')||'Other traditions');
const period=id=>short(id)==='buddha'?'c. 5th century BCE':(F[id].period||'Dates unknown').replace(' CE – present','–present').replace(' CE','');
const questions={
is_change_real:['Is change real,','or an illusion?','You return to a river. The water has moved on. What makes it the same river?'],
what_persists:['What persists','through change?','A block of bronze becomes a statue. Which part of the block survives the sculptor’s work?'],
is_reality_process:['Is reality fundamentally','process?','Think of a melody. Can you find it in any single note?'],
empty_of_essence:['Is change possible','without fixed essences?','Does a seed need a fixed nature to become a tree? Or would a fixed nature keep it a seed?'],
what_is_self:['What is','the self?','Your memories, body and beliefs all change. What are you pointing to when you say “I”?'],
does_self_endure:['Does the self endure','through time?','Look at a childhood photograph. In what sense is that child still you?'],
consciousness_and_self:['How does consciousness','relate to the self?','A thought appears and fades. What, if anything, remains to witness the next one?'],
self_and_liberation:['Does understanding the self','lead to liberation?','If you loosen your grip on who you think you are, what happens to your suffering?'],
what_is_knowledge:['What is','knowledge?','A stopped clock shows the right time twice a day. If you happen to look then, do you know the time?'],
is_certainty_possible:['Is certainty','possible?','A vivid dream can feel as real as waking life. Is there anything you could never be wrong about?'],
how_correct_error:['How is error detected','and corrected?','Two people are certain and disagree. What would give either one a reason to change their mind?'],
what_justifies_belief:['What justifies','a belief?','You expect the sun to rise tomorrow. What gives you a reason to trust that expectation?']};
const gloss={
flux:'A river stays a river because its water keeps changing.',
unchanging_being:'What truly is can neither come into being nor pass away.',
transformation:'A butterfly dream unsettles the boundary between two selves.',
potentiality_actuality:'Bronze can become a statue because it already has that possibility.',
emptiness_enables_change:'Things can change precisely because they lack a fixed essence.',
dao_flux:'Watch how things turn into their opposites as the Dao unfolds.',
substantial_motion:'A thing can change in its very being, even as it appears stable.',
dialectic:'Thinking through pure being and nothing leads us to becoming.',
duration:'Time as we live it flows, with each moment carrying the last.',
process:'Events form the basic units of reality. Objects are patterns of events.',
no_self:'No part of experience offers a permanent self to hold on to.',
emptiness:'A self can depend on other things without having an essence of its own.',
witness_consciousness:'The contents of awareness change. The witness remains.',
no_fixed_self:'Freedom begins when we loosen fixed ideas about who we are.',
soul_as_form:'The soul is what makes a living body the kind of being it is.',
floating_man:'Could you be aware of yourself without sensing your body?',
thinking_substance:'Even if I doubt everything, I find myself thinking.',
bundle:'Look within and you find a succession of perceptions. Where is the owner?',
transcendental_unity:'An “I think” must be able to accompany all my experiences.',
stream:'One experience flows into another in a personal stream of thought.',
narrative_center:'The stories we tell organize experience around a self.',
hard_problem:'Why does the work of a brain feel like anything from within?',
knowledge_as_examined:'Knowing where your understanding ends is a kind of wisdom.',
suspension:'When reasons balance, suspending judgment can bring peace.',
skeptical_method:'Test each argument against an opposing one before settling a belief.',
valid_cognition:'Perception and inference offer distinct ways of knowing.',
doubt_to_certainty:'Radical doubt gives way to certainty through divine illumination.',
indubitable_cogito:'The very act of doubting makes my own existence certain.',
custom:'Repeated experience trains us to expect the same result again.',
conditions_of_experience:'The mind helps shape what can count as experience.',
falsification:'Risk a prediction. Look for a case that could prove it wrong.',
jtb_insufficient:'Even a true belief held for good reasons can be right by luck.'};
const leads={
 buddha:'Bodily pain can be followed by a second hurt as we struggle against it.',
 epictetus:'What judgment have you made about what this loss means?',
 zhuangzi:'Grief changed when he saw a death as one transformation among many.',
 shankara:'Practice prepares us. Knowledge of the self dispels ignorance.',
 spinoza:'An idea can be true and still leave a stronger feeling in charge.',
 xunzi:'Look for learning in how someone acts after the lesson ends.',
 shantideva:'Why should a pain matter less because someone else feels it?',
 weil:'Can you hear what someone needs before deciding how to help?',
 ambedkar:'Who can choose their work when birth already decides their place?'
};
const words=p=>p.id==="position.ibn_arabi.lens_change"?p.label+".":p.card||(tail(p.id)==='lens_suffering'?leads[short(p.held_by)]:gloss[tail(p.id)])||p.label;
const resolveAnswers=q=>uni([...(q.answered_by||[]),...Object.values(P).filter(p=>p.answers_question===q.id).map(p=>p.id),...list('edges').filter(x=>x.type==='position_answers_question'&&x.target_id===q.id).map(x=>x.source_id)]).map(id=>P[id]).filter(Boolean);
const answerIndex=new Map(Object.values(Q).map(q=>[q,resolveAnswers(q)]));
const qAnswers=q=>answerIndex.get(q)||resolveAnswers(q);
const questionsFor=pid=>Object.values(Q).filter(q=>qAnswers(q).some(p=>p.id===pid));
const relations=[];
const evidenceTypes={Documented:'documented',Reported:'report',Interpretation:'interpretation',Hypothesis:'inference'};
const ideaLabel=kind=>kind[0].toUpperCase()+kind.slice(1);
const basisLabel=h=>h.status==='no_check_recorded'?'History · No check recorded':
 h.status==='checked_inconclusive'?'History checked · Inconclusive':
 h.confidence===h.kind?h.kind:h.kind+' · '+h.confidence;
function relatedTopic(id,i){
 if(ATLAS[i]?.philosophers.some(p=>p.id===id))return i;
 // A named text can lead to another region. One author may have several readings.
 const target=ATLAS[i]?.positions.find(p=>p.textLink?.to===id)?.textLink.target;
 return ATLAS.findIndex(s=>s.positions.some(p=>target?p.id===target:p.held_by===id));
}
ATLAS.forEach((s,topic)=>{
 const lookup=new Map(s.edges.map(e=>[e.id,e]));
 for(const g of s.connections||[]){
  const {a,b,history,ideas}=g;
  if(!F[a]||!F[b])continue;
  const records=g.recordIds.map(id=>lookup.get(id));
  const pair=[a,b].sort().join('.'),label=ideaLabel(ideas[0].kind),type=history.status==='sourced'?evidenceTypes[history.confidence]:'comparison';
  relations.push({...g,topic,pair,type,label,e:records[0],records,idx:relations.length});
 }
});

// Only these public views have addresses. Private choices, searches and the
// dialog's Back stack stay in memory, outside the URL and browser history.
let panePage = null, expectedHash = null, landingPage = null;
const pageHash = () => panePage?.hash ?? location.hash;
function publicView(kind, region, slug) {
 const r = regions.find(x => x.key === region);
 if (kind === 'timeline') {
  if ((!r && region !== 'all') || !['events','profiles'].includes(slug)) return;
  const i = r?.i ?? 'all';
  const dates = (r ? [ATLAS[i]] : ATLAS).flatMap(s => s.timeline);
  const modes = ['events','profiles'].filter(k => dates.some(e => e.id.endsWith('.expanded_anchor') === (k === 'profiles')));
  const mode = modes.includes(slug) ? slug : modes[0] || 'events';
  return {hash:'#timeline/'+region+'/'+mode, path:'timeline:'+i+':'+mode,
   start:r?.qs[0].id || first, title:(mode==='events'?'Works and events':'Profile dates')+' · '+(r?.land || 'All regions')};
 }
 if (!r || !['profile','dossier'].includes(kind)) return;
 const id = r.thinkers.find(id => short(id) === slug);
 if (!id || !Object.hasOwn(F,id)) return;
 const start = r.qs.find(q => q.positions.some(p => p.held_by===id))?.id || r.qs[0].id;
 return {hash:'#'+kind+'/'+r.key+'/'+short(id), start,
  path:(kind==='profile'?'person:'+id+':@':'dossier:'+id+':')+r.i,
  title:name(id)+' · '+(kind==='profile'?'Profile':'Full dossier')+' · '+r.land};
}
function readPublicView(hash) {
 const part = hash.slice(1).split('/');
 if (part.length === 3) return publicView(...part);
}
function viewForPath(path) {
 const [kind,id,where] = path.split(':');
 if (kind === 'timeline') {
  const i = id ?? chartState().region?.i ?? topicIdx;
  return publicView('timeline',i==='all'?'all':regions[i]?.key,where || 'events');
 }
 if (!['person','dossier'].includes(kind) || !Object.hasOwn(F,id)) return;
 let i;
 if (kind === 'dossier') i = where;
 else if (where?.startsWith('@')) i = where.slice(1);
 else {
  const p = P[where] || pFor(id);
  i = ATLAS.findIndex(s => p ? s.positions.some(v => v.id===p.id) : s.philosophers.some(f => f.id===id));
 }
 return publicView(kind==='person'?'profile':'dossier',regions[i]?.key,short(id));
}
// The background address is private to this history entry. A pasted link
// instead opens over its own question, even on the single-file edition.
function knownPage(hash) {
 if (hash==='') return true;
 if (typeof hash !== 'string' || !hash.startsWith('#')) return false;
 if (Object.hasOwn(Q,hash.slice(1))) return true;
 if (!/^#map(?:\/[a-zA-Z0-9_.-]+){0,4}(?:\?from=[a-z0-9_.-]+)?$/.test(hash)) return false;
 const [page,from] = hash.split('?from=');
 if (from && !Object.hasOwn(Q,from)) return false;
 const [,base,id,more,num] = page.split('/');
 if (!base) return true;
 if (!id && (layerKeys.includes(base) || ['all','charted'].includes(base) ||
  [...regions,...uncharted,...crossings].some(r => r.key===base))) return true;
 if (base==='paths') return !num && readingPaths.has(id) && (!more || ['1','2','3'].includes(more));
 if (base==='lineages') {
  const r = regions.find(r => r.key===id);
  if (!r || !more) return !!r;
  const focus = lineageIds(r.i).find(v => short(v)===more);
  return !!focus && (!num || peers(r.i,focus).some(e => String(e.idx)===num || e.e.id===num || e.records?.some(x=>x.id===num)));
 }
 if (base==='thinkers' || base==='concepts') {
  return !num && Object.keys(base==='thinkers'?F:C).some(k => short(k)===id) &&
   (!more || regions.some(r => r.key===more));
 }
 return !more && crossings.some(p => p.key===base && p.people.some(v => short(v)===id));
}
function setAddress(hash, push=false, state=null) {
 if (hash===location.hash) return false;
 try {
  const h = window.history;
  h[push?'pushState':'replaceState'](state,'',hash || location.href.split('#')[0]);
  return push;
 } catch {
  // Sandboxed previews and some local files permit only fragment navigation.
  try {
   expectedHash=hash;
   if (!push && typeof location.replace==='function') location.replace(hash || '#');
   else location.hash=hash;
  } catch {expectedHash=null}
  return false;
 }
}
function enterView(view, replace) {
 if (!panePage) panePage = {hash:knownPage(location.hash)?location.hash:'#'+qid, title:document.title, depth:0};
 if (!panePage.depth) panePage.bottom=location.hash;
 const pushed = setAddress(view.hash,!replace,{atlasView:view.hash,atlasFrom:panePage.hash});
 if (pushed) panePage.depth++;
 document.title=view.title+' · Philosophy Atlas';
 return pushed;
}
function returnToPage(steps,hash,state=null,landing=hash) {
 // A pasted URL may itself be the bottom entry of a nested dialog.
 // After traversing those views, close that original one as well.
 if (steps>0 && location.hash!==landing) {
  try {expectedHash=landing;landingPage=hash;window.history.go(-steps);return}
  catch {expectedHash=landingPage=null}
 }
 setAddress(hash,false,state);
}
function leaveView(traverse) {
 if (!panePage) return;
 const {hash,title,depth,bottom}=panePage;
 panePage=null;
 document.title=title;
 returnToPage(traverse?depth:0,hash,null,bottom);
}
function paneBack() {
 if (stack.length<2) return closePane();
 const old=stack.pop();
 if (old.view) {
  const parent=stack.findLast(e => e.view)?.view;
  if (!parent) leaveView(true);
  else {
   const steps=old.pushed && panePage.depth>0 ? 1 : 0;
   panePage.depth-=steps;
   returnToPage(steps,parent.hash,{atlasView:parent.hash,atlasFrom:panePage.hash});
   document.title=parent.title+' · Philosophy Atlas';
  }
 }
 display(true);
}
function loadAddress(initial=false) {
 const hash=location.hash, view=readPublicView(hash);
 const skip=expectedHash===hash, destination=landingPage;
 expectedHash=landingPage=null;
 if (skip) {if (destination!==null) setAddress(destination);return}
 if (dlg.open) dlg.close();
 stack=[];panePage=null;
 if (view) {
  let from;
  try {const state=window.history.state;if(state?.atlasView===hash && knownPage(state.atlasFrom))from=state.atlasFrom}catch{}
  panePage={hash:from ?? '#'+view.start,depth:0};
 } else if (/^#(profile|dossier|timeline)(?:[/?]|$)/.test(hash)) {
  setAddress('#'+first);
 }
 render();
 if (view) {
  panePage.title=document.title;
  navigate(view.path,true);
 } else if (!initial) afterNavigation();
}
function copyAddress(view) {
 // File paths can contain usernames. A portable fragment is enough to
 // identify the same view in any copy of the standalone edition.
 try {
  const url=new URL(location.href);
  if (url.protocol==='https:' || url.protocol==='http:') {
   url.username=url.password=url.search='';url.hash=view.hash;
   return url.href;
  }
 } catch {}
 return view.hash;
}
async function copyView(button) {
 const view=stack.at(-1)?.view;
 if (!view) return;
 const url=copyAddress(view), note=$('#linkStatus'), field=$('#manualLink');
 const local=url.startsWith('#');
 try {
  await navigator.clipboard.writeText(url);
  if (stack.at(-1)?.view!==view || !dlg.open) return;
  field.hidden=true;button.textContent='Copied';
  note.textContent=local?'Fragment copied. Append it to the address of your atlas file.':'Link copied.';
 } catch {
  if (stack.at(-1)?.view!==view || !dlg.open) return;
  note.textContent=local?'Copy the selected fragment and append it to your atlas file address.':'Copy the selected link.';
  field.value=url;field.hidden=false;field.focus();field.select();
 }
}
const here=()=>{ const key=pageHash().slice(1),id=key.startsWith('map')?key.split('?from=')[1]:key; const start=$('#main').dataset?.start;return Object.hasOwn(Q,id)?id:!key&&Object.hasOwn(Q,start)?start:first };
let qid,topicIdx,topic,answers;
const dlg=$('#dialog'),pane=$('#pane');let stack=[],saved=[];
try{saved=JSON.parse(localStorage.getItem('lake-reading-v1')||'[]').filter(k=>ALL[k])}catch{}
const count=()=>$('#count').textContent=saved.length?'('+saved.length+')':'';
const pin=(id,full=false)=>`<button class="${full?'btn':'square'} bookmark" aria-pressed="${saved.includes(id)}" data-go="pin:${id}" aria-label="${saved.includes(id)?'Remove':'Save'} ${html(name(id))}" title="${saved.includes(id)?'Remove from reading list':'Save to reading list'}">${icon('saved',19,saved.includes(id))}${full?(saved.includes(id)?'Saved':'Save question'):''}</button>`;
const line=(go,label,note='',cl='')=>`<button class="linebtn ${cl}" data-go="${go}"><span>${html(label)}${note?`<small>${html(note)}</small>`:''}</span>${icon(cl==='current'?'check':'right',16)}</button>`;
const btn=(go,label)=>`<button class="btn" data-go="${go}">${html(label)}</button>`;
const relRow=r=>`<button class="relation" data-go="pair:${r.idx}" aria-label="${html(name(r.a)+' and '+name(r.b)+', '+r.label+', '+basisLabel(r.history))}"><span>${html(name(r.a))}</span><span class="wire ${r.type}">${r.label}</span><span>${html(name(r.b))}</span></button>`;
const card=p=>`<button class="answer" data-go="person:${p.held_by}:${p.id}">${portrait(p.held_by)}<span class="name ${name(p.held_by).length>13?'wide':''}">${html(name(p.held_by))}</span><span class="when">${html(place(p.held_by))} · ${html(period(p.held_by))}</span><span class="thought">${html(words(p))}</span><span class="read">${icon('book',17)} Read argument</span></button>`;
function render(){
 qid=here();const q=Q[qid];topicIdx=ATLAS.findIndex(s=>s.problem.id===q.parent_problem);topic=ATLAS[topicIdx];answers=qAnswers(q);
 const mode=chartState();
 $("#main").className=mode.active?"has-map":"";
 $(".skip").textContent=mode.active?"Skip to map":"Skip to question";
 if(mode.active){document.title=(mode.guide?.label||'Map of questions')+' · Philosophy Atlas';$("#main").innerHTML=mapPage(mode);count();return}
 const [top,italic,intro]=questions[tail(qid)]||(q.lead?[...q.lead.map(html),q.summary]:null)||[html(q.label),"",html(q.summary||"")],num=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'][answers.length]||answers.length;
 const rank=r=>answers.filter(p=>[r.a,r.b].includes(p.held_by)).length;
 const related=relations.filter(r=>r.topic===topicIdx&&rank(r)).sort((a,b)=>rank(b)-rank(a)).slice(0,3);
 document.title=q.label+' · Philosophy Atlas';
 $('#main').innerHTML=`<section class="hero${q.study?.scene?' workshopHero':''}" data-scene="${short(topic.problem.id)}"><div class="wrap">
 <button class="eyebrow" data-go="questions" aria-label="Browse questions in ${html(topic.problem.label)}">${icon(regions[topicIdx].mark,23)}${html(topic.problem.label)}${icon('down',14)}</button>
 <h1 class="${q.label.length>31?'long':''}">${top}${italic?'<br><em>'+italic+'</em>':''}</h1><p class="lede">${html(intro)}</p></div></section>
 <div class="wrap"><section>${studyBar(q)}<div class="strip"><h2>${num} ${answers.length===1?"perspective":"perspectives"}</h2><div class="rule"></div><button class="btn" data-go="${pathCompare(q)}" ${answers.length<2?'disabled':''}>${icon('compare',18)}<span>Compare<span class="desktop"> views</span></span></button></div>
 <div class="grid ${[2,4].includes(answers.length)?'duo':''}">${wrap(answers,card)||'<p>Arguments for this question are still being collected.</p>'}</div>${pathInvitation(q)}</section>
 <div class="below"><section><div class="spread"><h2>Connections</h2><button class="light inline" data-go="links">View all</button></div>
 ${wrap(related,relRow)}${related.length?'':line('links','Explore connections in this topic')}</section>
 <section><div class="spread"><h2>Related questions</h2>${pin(qid)}</div>${wrap(topic.questions.filter(z=>z.id!==qid),z=>line('question:'+z.id,z.label))}${questionBridge(q)}</section></div></div>`;
 count();
}

const readings={
heraclitus:['The river fragment','Different water reaches you with every step. On one reading, this constant replacement is what lets a river remain a river. Look for a pattern that holds through change.','Later writers give different versions of the river saying. The claim that no one can step into the same river twice goes beyond one of the strongest surviving fragments (B12).','https://plato.stanford.edu/entries/heraclitus/#Flu'],
parmenides:['What must be','Suppose something comes into being. What did it come from? If it came from nothing, we have asked what is absent to do explanatory work. In fragment 8, Parmenides argues that what must exist cannot begin, end or change.','The poem also offers an account of the changing cosmos. Readers disagree about how that account fits the argument for changeless being.','https://plato.stanford.edu/entries/parmenides/'],
zhuangzi:['The butterfly dream','In a dream, Zhuang Zhou is a butterfly. On waking, he wonders whether he might be a butterfly dreaming he is Zhou. What makes the waking standpoint the final judge of the two?','This story in chapter 2 unsettles our confidence in fixed distinctions. Treating it as a declaration that all differences disappear misses the force of the ending.','https://plato.stanford.edu/entries/zhuangzi/']};
const argue=p=>p?(['flux','unchanging_being','transformation'].includes(tail(p.id))?readings[short(p.held_by)]:[p.label,p.summary,p.cautions?.join(' ')]):null;
const detail=(t,s,open=false)=>s?`<details ${open?'open':''}><summary>${html(t)}</summary>${s}</details>`:'';
const context=(id,si)=>si?.contexts.find(c=>c.attached_to?.includes(id)&&c.historical_setting)||list('contexts').find(c=>c.attached_to?.includes(id)&&c.historical_setting);
function belongsTo(c,id){
 const code=c.id.split('.')[1],legacy={sadra:'mulla_sadra',sextus:'sextus_empiricus',ghazali:'al_ghazali',shankara_vs_buddhist:'shankara'};
 return (legacy[code]||code)===short(id)||c.attached_to?.includes(id);
}
function sources(id,si){
 const keys=uni([...(context(id,si)?.scholar_source_ids||[]),...(si?.claims||list('claims')).filter(c=>!c.position&&belongsTo(c,id)).flatMap(c=>c.source_ids||[])]).filter(i=>S[i]);
 const read=(!si||si.problem.id==='problem.change')&&readings[short(id)]?.[3];
 return `${read?`<p><a href="${read}" target="_blank" rel="noopener">Stanford Encyclopedia of Philosophy · ${html(name(id))}</a></p>`:''}${keys.length?`<ul class="refs">${wrap(keys,k=>`<li>${html(S[k].author.replace(/\.$/,''))}. <cite>${html(S[k].title)}</cite>${S[k].year?', '+html(S[k].year):''}.</li>`)}</ul>`:''}`;
}
function originalLink(s,id){
 return !s.caseEdition&&s.originalPeople?.includes(id)?`<a href="https://ppeck.me/demo/philosophy-atlas/${s.slug}/people/${short(id)}.html" target="_blank" rel="noopener">Original topic dossier ↗</a>`:'';
}
const pFor=(id,idx=topicIdx)=>ATLAS[idx]?.positions.find(p=>p.held_by===id)||Object.values(P).find(p=>p.held_by===id);
const fRow=(id,idx=topicIdx)=>`<button class="row" data-go="person:${id}:${ATLAS[idx]?.philosophers.some(f=>f.id===id)?'@'+idx:pFor(id,relatedTopic(id,idx))?.id||''}">${portrait(id)}<span><span class="title">${html(name(id))}</span><small>${html(place(id))} · ${html(period(id))}</small></span>${icon('right',16)}</button>`;
const personList=(ids,idx)=>`<div class="people list">${wrap([...ids].sort((a,b)=>name(a).localeCompare(name(b))),id=>fRow(id,idx))}</div>`;
function person(id,pid){
 const specific=pid?.startsWith('@')?ATLAS[+pid.slice(1)]:null;
 const p=specific?specific.positions.find(x=>x.held_by===id):P[pid]||pFor(id);
 const si=specific||ATLAS.find(s=>p?s.positions.some(k=>k.id===p.id):s.philosophers.some(f=>f.id===id));
 const who=si.philosophers.find(f=>f.id===id)||F[id],ctx=context(id,si)||{},slices=ATLAS.filter(s=>s.philosophers.some(f=>f.id===id));
 const arg=argue(p),rels=relations.filter(r=>(r.a===id||r.b===id)&&ATLAS[r.topic]===si);
 const tx=p?.evidenced_by?.map(t=>T[t]).filter(Boolean)||[], concepts=p?.uses_concepts.filter(k=>C[k])||[];
 return `<div class="biohead">${portrait(id)}<div><div class="smallcap">${html(place(id))}</div><h3>${html(name(id))}</h3><span class="caption">${html(period(id))}</span></div>${pin(id)}</div>
 ${slices.length>1?`<div class="tabset">${wrap(slices,s=>`<button aria-pressed="${s===si}" data-go="change:person:${id}:@${ATLAS.indexOf(s)}">${html(s.problem.label)}</button>`)}</div>`:''}
 <div class="controls">${btn('dossier:'+id+':'+ATLAS.indexOf(si),'Open full dossier')}${btn('chart:thinkers/'+short(id)+'/'+regions[ATLAS.indexOf(si)].key,'Find on map')}</div>
 ${p?`<div class="controls">${wrap(questionsFor(p.id),q=>btn('question:'+q.id,q.label))}</div>
 <h4>${html(arg[0])}</h4><p>${html(arg[1])}</p>
 ${concepts.length?`<div class="controls">${wrap(concepts,k=>btn('concept:'+k,C[k].label))}</div>`:''}
 ${closeReading(p,si)}
 ${sourceTrail(p.id)}${p.path?pathInvitation(Q[p.answers_question]):''}
 ${!p.added&&arg[2]?`<div class="note"><span>Where readings differ</span><p>${html(arg[2])}</p></div>`:''}`:`<p>${html(who.summary)}</p><div class="note">This profile provides context for ${html(si.problem.label)}. The collection records no separate argument here.</div>`}
 ${detail('What shaped this argument?',`<p>${html(ctx.historical_setting)}</p><p>${html(ctx.why_this_way)}</p>`)}
 ${!who.added?detail('Works in the original atlas',`<p class="caption">These works give background. The passage selected for this reading may come from another text.</p>${wrap(tx.filter(t=>!t.isGuide),t=>`<p><i>${html(t.label)}</i> · ${html(t.period)}</p>`)}<p>${html(ctx.texts_and_transmission)}</p>${sources(id,si)}`):''}
 ${ctx.triage&&Object.keys(ctx.triage).length?detail('What still holds up?',`<p class="caption">Editorial assessment from the atlas</p><ul class="takeaways">${wrap(Object.entries(ctx.triage||{}),([k,v])=>`<li><span class="emphasis">${html(k)}</span>${html([v].flat().join(' · '))}</li>`)}</ul>`):''}
 ${rels.length?detail('Connected thinkers',wrap(rels,relRow)):''}
 <div class="controls">${siLink(id)}${originalLink(si,id)}</div><div class="caption">${portraits[short(id)]?'The portrait is an AI-generated interpretation. ':''}The argument above is a paraphrase.</div>`;
}
function siLink(id){
 return ATLAS.some(s=>s.longforms.some(m=>m.attached_to?.includes(id)&&m.module_type==='rich_page_curated_section'))?`<a href="https://ppeck.me/demo/philosophy-atlas/rich_philosopher_pages/${short(id)}.html" target="_blank" rel="noopener">Expanded philosopher page</a>`:'';
}
function dossier(id,i){
 const s=ATLAS[i],mods=s.longforms.filter(m=>m.attached_to?.includes(id)),ctx=context(id,s);
 const claims=s.claims.filter(c=>belongsTo(c,id));
 const parts=mods.filter(m=>!['rich_page_curated_section','editorial_reading'].includes(m.module_type)), curated=mods.filter(m=>m.module_type==='rich_page_curated_section');
 const current=s.positions.find(p=>p.held_by===id);
 const section=m=>detail(html(m.title),`<p class="source-copy">${html(m.body_text||m.summary)}</p>`);
 const refs=uni([...claims.flatMap(c=>c.source_ids||[]),...(ctx?.scholar_source_ids||[])]).map(k=>s.sources.find(v=>v.id===k)||S[k]).filter(Boolean);
 return `<div class="smallcap">${html(s.problem.label)}</div>
 <div class="biohead">${portrait(id)}<div><h3>${html(name(id))}</h3><span class="caption">${html(period(id))} · ${html(place(id))}</span></div>${pin(id)}</div>
 <div class="controls">${btn('person:'+id+':@'+i,'Profile')}${btn('chart:thinkers/'+short(id)+'/'+regions[i].key,'Find on map')}${originalLink(s,id)}${siLink(id)}</div>
 ${ctx?.historical_setting?`<p>${html(ctx.historical_setting)}</p>`:''}
 ${current?.reading?`<h4>${html(current.label)}</h4><p>${html(current.summary)}</p>${closeReading(current,s)}${sourceTrail(current.id)}`:''}
 ${parts.length?`<h4>From the original atlas</h4><p class="caption">These notes preserve the original wording. Some refer to illustrations or activities in the linked edition.</p>${wrap(parts,section)}`:''}
 ${curated.length?`<h4>Context and interpretation</h4>${wrap(curated,section)}`:''}
 ${claims.length?`<h4>Claims and evidence</h4>${wrap(claims,c=>`<div class="claim"><p>${html(c.claim)}</p><small>${html(c.evidence_type?.replaceAll('_',' '))} · ${html(c.source_ids.map(k=>S[k]?.title).filter(Boolean).join(' · ')||'Reference pending')}</small></div>`)}`:''}
 <h4>Sources</h4>${refs.length?wrap(refs,v=>`<p>${html(v.author)} · <i>${articleLink(v.url,v.title)}</i> ${html(v.year)}<br><small>${html(v.note||v.reliability)}</small></p>`):sources(id)||'See the linked edition for sources.'}`;
}
function conceptRoute(q,id){
 const direct=Q[q.id].uses_concepts?.includes(id);
 const names=qAnswers(Q[q.id]).filter(p=>p.uses_concepts.includes(id)).map(p=>name(p.held_by));
 return [direct?'Question theme':'',names.length?'Through '+uni(names).join(', '):''].filter(Boolean).join(' · ');
}
// Sources for these notes concern a named author. The linked profile may
// use a different work. The note identifies what can be inferred.
const textualReadings=Object.values(P).filter(p=>p.textLink&&P[p.textLink.target]);
function sourceTrail(id,omit){
 return wrap(textualReadings.filter(p=>p.id!==omit&&(p.id===id||p.textLink.target===id)),p=>{
  const ref=p.textLink,src=S[ref.source],next=p.id===id?P[ref.target]:p;
  const r=relations.find(r=>r.textLink===p.id);
  return detail(ref.title,`<div class="category">${html(ref.kind)}</div><p>${html(ref.copy)}</p>
  <p class="caption">${articleLink(src.url,ref.locator)}</p>${line(target(next.id),name(next.held_by),next.label)}${r?btn('chart:'+linePath(regions[r.topic],P[id].held_by,r),'See this link on the map'):''}`);
 });
}
function pathInvitation(q){
 if(!q?.path||!readingPaths.has(q.path.key))return '';
 const d=q.path;
 return `<button class="pathInvite" data-go="chart:${waypoint(q)}">${icon('route',23)}<span><small>Reading path · ${d.step} of 3</small>${html(d.label)}</span>${icon('right',18)}</button>`;
}
function otherLens(q){
 if(!q.path)return '';
 const p=qAnswers(q).find(x=>x.path);
 return `<section class="extraLens"><div class="smallcap">Another reading · ${html(name(p.held_by))}</div>
 <p>${html(p.application)}</p><div class="controls">${btn(target(p.id),'Read the argument')}${btn('chart:'+waypoint(q),'Follow this path')}</div></section>`;
}
function concept(id){
 const definitions=new Map();
 for(const s of ATLAS){
  const item=s.concepts.find(x=>x.id===id);
  if(item){
   if(!definitions.has(item.summary))definitions.set(item.summary,[]);
   definitions.get(item.summary).push(s.problem.label);
  }
 }
 const c=C[id],ps=Object.values(P).filter(p=>p.uses_concepts.includes(id));
 const cousins=uni(ps.flatMap(p=>p.uses_concepts)).filter(n=>n!==id&&C[n]);
 const qs=regions.flatMap(r=>matchingQuestions(r,id)).map(q=>Q[q.id]);
 const row=p=>`<button class="row" data-go="person:${p.held_by}:${p.id}">${portrait(p.held_by)}<span><span class="title">${html(name(p.held_by))}</span><small>${html(p.label)}</small></span>${icon('right',15)}</button>`;
 const graph=`<div class="maparea"><div class="mapcore">${html(c.label)}</div><svg class="branches" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">${wrap(ps,(_,i)=>{const y=(i+.5)*100/ps.length;return `<path d="M0 50 H42 C81 50 61 ${y} 100 ${y}" stroke="currentColor" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>`})}</svg><div class="maplist">${wrap(ps,row)}</div></div>`;
 return `<div class="spread"><h3>${html(c.label)}</h3>${pin(id)}</div><div class="controls">${btn('chart:concepts/'+short(id),'Trace on map')}</div>
 ${wrap([...definitions],([copy,labels])=>`<p><b>${html(labels.join(' · '))}</b><br>${html(copy)}</p>`)}
 ${ps.length?graph:''}
 ${cousins.length?`<h4>Related concepts</h4><div class="controls">${wrap(cousins,k=>btn('concept:'+k,C[k].label))}</div>`:''}
 ${qs.length?`<h4>Questions</h4>${wrap(qs,q=>line('question:'+q.id,q.label,conceptRoute(q,id)))}`:''}
 <div class="box">${detail('All concepts',`<div class="controls">${wrap(Object.values(C).sort((a,b)=>a.label.localeCompare(b.label)),x=>btn('concept:'+x.id,x.label))}</div>`)}</div>`;
}
function readingText(r){
 return wrap(r.ideas,(idea,j)=>`${j?'<h4>'+ideaLabel(idea.kind)+'</h4>':''}<p>${html(idea.explanation)}</p>`);
}
function pairContent(a,b,r){
 if(!r)return '<div class="note"><span>Reader comparison</span><p>These positions address the same question. The Atlas has no separate connection recorded for this pair here.</p></div>';
 return `<div class="note"><span>${r.label} · ${html(r.history.kind)}</span>${readingText(r)}</div>`;
}
function relationDetail(index){
 const r=relations[index],{a,b,topic:i}=r;
 return `<div class="smallcap">${html(ATLAS[i].problem.label)}</div><h3>${html(name(a))} &amp; ${html(name(b))}</h3>${pairContent(a,b,r)}${edgeEvidence(r)}
 ${wrap([a,b],id=>`${fRow(id,i)}<p>${html(words(pFor(id,relatedTopic(id,i))))}</p><div class="box"></div>`)}
 ${detail('Source notes',wrap([a,b],id=>`<h4>${html(name(id))}</h4><p>${html(context(id,ATLAS[relatedTopic(id,i)])?.texts_and_transmission||'')}</p>${sources(id,ATLAS[relatedTopic(id,i)])}`))}`;
}
function compare(ai=0,bi=1,questionId=qid){
 const question=Q[questionId],topicIdx=ATLAS.findIndex(s=>s.problem.id===question.parent_problem),topic=ATLAS[topicIdx],answers=qAnswers(question);
 const pair=[+ai,+bi],ids=pair.map(i=>answers[i].held_by);
 const side=(_,sideIndex)=>{
 const i=pair[sideIndex],p=answers[i],id=p.held_by,arg=argue(p);
 return `<section>${portrait(id)}<label class="select"><select class="input" aria-label="${sideIndex?'Second':'First'} thinker" data-side="${sideIndex}">${wrap(answers,(k,j)=>`<option value="${j}" ${i===j?'selected':''} ${pair[1-sideIndex]===j?'disabled':''}>${html(name(k.held_by))}</option>`)}</select>${icon('down',14)}</label>
 <h4>${html(arg[0])}</h4><p>${html(arg[1])}</p><div class="caption">${p.reading?articleLink(p.reading.url,p.reading.anchor):html(p.evidenced_by.map(k=>T[k]?.label).filter(Boolean).join(', '))}</div>${btn('person:'+id+':'+p.id,'Read profile')}</section>`};
 const ties=relations.filter(r=>r.topic===topicIdx&&r.pair===[...ids].sort().join('.'));
 const r=ties.find(t=>t.type==='documented')||ties[0];
 return `<h3>${html(question.label)}</h3><div class="half compare" data-question="${question.id}">${wrap(pair,side)}</div>${pairContent(...ids,r)}${r?edgeEvidence(r):''}

 ${detail('Compare the arguments',`<div class="tworeads">${wrap(pair,i=>`<section><h4>${html(name(answers[i].held_by))}</h4>${closeReading(answers[i],topic)}</section>`)}</div>`)}
 ${detail('Where readings differ',wrap(pair,i=>`<h4>${html(name(answers[i].held_by))}</h4><p>${html(argue(answers[i])[2])}</p>`))}`;
}
const topicTabs=(target,i,includeAll=false,mode='')=>ATLAS.length>4?`<label class="select topicSelect"><select class="input" aria-label="Region" data-region="${target}" data-mode="${mode}">${wrap([...(includeAll?[['all','All regions']]:[]),...ATLAS.map((s,j)=>[String(j),s.problem.label])],([v,label])=>`<option value="${v}" ${v===String(i)?'selected':''}>${html(label)}</option>`)}</select>${icon('down',14)}</label>`:`<div class="tabset">${wrap([...(includeAll?[['all','All topics']]:[]),...ATLAS.map((s,j)=>[String(j),s.problem.label])],([v,t])=>`<button aria-pressed="${v===String(i)}" data-go="change:${target}:${v}">${html(t)}</button>`)}</div>`;
function links(i,mode='all'){
 const items=relations.filter(r=>r.topic===+i);
 const groups={
  all:['All',()=>true],
  disputes:['Disagreements',r=>r.ideas.some(v=>['tension','opposition','critique'].includes(v.kind))],
  historical:['Historical evidence',r=>r.type!=='comparison'],
  debates:['Competing readings',r=>r.history.debate]
 };
 if(!Object.hasOwn(groups,mode))mode='all';
 const choices=Object.entries(groups).filter(([k,[label,f]])=>k===mode||items.some(f));
 const shown=items.filter(groups[mode][1]);
 return `<div class="spread"><h3>Connections</h3></div><div class="controls">${btn('concept:'+(ATLAS[i].concepts[0]?.id||Object.keys(C)[0]),'Concept map')}${btn('net:'+i,'Concepts & schools')}${btn('matrix','By tradition')}</div>${topicTabs('links',i,false,mode)}
 <div class="controls by-kind">${wrap(choices,([k,[label,f]])=>`<button class="btn" aria-pressed="${k===mode}" data-go="links:${i}:${k}">${label} · ${items.filter(f).length}</button>`)}</div>
 <p class="caption">${mode==='disputes'?'Opposition marks incompatible answers. Critique identifies an objection. Tension marks competing approaches to a question, even when the thinkers never debated each other.':'A label describes how the arguments fit together. Open the pair to see what the historical sources establish.'}</p>${wrap(shown,relRow)||'<p>No matches in this region.</p>'}`;
}
function matrix(){
 if(ATLAS.length>4)return `<h3>Across traditions</h3><p>Open a region to meet its thinkers. Numbers count the profiles in this collection only.</p>
 <div class="traditionIndex">${wrap(Object.values(V),c=>`<section><h4>${html(c.label)}</h4>${wrap(ATLAS,(s,i)=>{
  const n=s.philosophers.filter(p=>p.civilization===c.id).length;
  return n?line('cell:'+c.id+':'+i,s.problem.label+' · '+n):'';
 })}</section>`)}</div>`;
 return `<h3>Across traditions</h3><p>Choose a count to see the thinkers in that part of the atlas. A blank means the atlas has no entry here.</p><div class="box"><table class="matrix"><thead><tr><th>Tradition</th>${wrap(ATLAS,s=>`<th scope="col">${html(s.problem.label)}</th>`)}</tr></thead><tbody>${wrap(Object.values(V),c=>`<tr><th scope="row">${html(c.label.replace(' (Contemporary)',''))}</th>${wrap(ATLAS,(s,i)=>{const n=s.philosophers.filter(p=>p.civilization===c.id).length;return `<td>${n?`<button data-go="cell:${c.id}:${i}" aria-label="${html(c.label+' · '+s.problem.label+' · '+n+' thinkers')}">${n}</button>`:''}</td>`})}</tr>`)}</tbody></table></div>`;
}
function timeline(i,mode='events'){
 const events=(i==='all'?ATLAS:[ATLAS[i]]).flatMap(s=>s.timeline.map(e=>({...e,ref:ATLAS.indexOf(s),title:s.problem.label,isProfile:e.id.endsWith('.expanded_anchor')}))).sort((x,y)=>x.sort-y.sort);
 const modes=[['events','Works and events'],['profiles','Profile dates']].filter(([k])=>events.some(e=>e.isProfile===(k==='profiles')));
 if(!modes.some(([k])=>k===mode)&&modes.length)mode=modes[0][0];
 const dates=events.filter(e=>e.isProfile===(mode==='profiles'));
 return `<h3>A history of the questions</h3>${topicTabs('timeline',i,true,mode).replace(/data-go="change:timeline:([^"]+)"/g,(_,v)=>'data-go="change:timeline:'+v+':'+mode+'"')}
 <div class="tabset">${wrap(modes,([k,v])=>`<button data-go="change:timeline:${i}:${k}" aria-pressed="${mode===k}">${v}</button>`)}</div>
 <p class="caption">${mode==='profiles'?'These dates locate people in time. Select a name for a dossier.':'Dates locate texts and arguments in time. Sequence alone cannot establish influence.'}</p>
 <div class="list">${wrap(dates,e=>{const p=P[e.related?.[0]],id=p?.held_by,go=id?e.isProfile?'dossier:'+id+':'+e.ref:'person:'+id+':'+p.id:'chart:'+regions[e.ref].key;
 return `<button class="event" data-go="${go}"><time>${html(e.date)}</time><span>${html(e.isProfile&&id?name(id):e.label)}<span class="small">${html(e.title)} · ${html(e.certainty)}</span></span>${icon('right',15)}</button>`})||'No dates recorded here.'}</div>`;
}

const groupNames={philosopher:'Thinker',position:'Argument',question:'Question',concept:'Concept',text:'Text'};
function target(id){
 if(P[id])return 'person:'+P[id].held_by+':'+id;
 if(T[id]){const p=Object.values(P).find(p=>p.evidenced_by.includes(id)&&(!F[T[id].authored_by]||p.held_by===T[id].authored_by))||Object.values(P).find(p=>p.evidenced_by.includes(id));return p?target(p.id):'person:'+T[id].authored_by}
 return (Q[id]?'question':C[id]?'concept':'person')+':'+id;
}
const group=id=>groupNames[id.split('.')[0]];
// Build once for a static edition. One entry for each three-part case plus its chapters.
const searchText=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/\s+/g,' ').trim();
const lookup=[];
function searchable(go,title,note,...aliases){
 lookup.push({go,title,note,label:searchText(title),body:searchText(aliases.join(' '))});
}
for(const s of ATLAS){
 const q=s.questions[0];
 searchable('chart:'+short(s.problem.id),s.problem.label,'Map region',s.problem.summary,s.problem.map_label);
 if(q.study?.scene)searchable('case:'+q.id,q.study.scene.title,'Three-part case · '+s.problem.label,s.problem.summary,...s.questions.map(t=>t.study.title));
}
for(const x of Object.values(ALL)){
 const q=Q[x.id],p=P[x.id],f=F[x.id];
 const note=group(x.id)+(p?' · '+name(p.held_by):'');
 searchable(target(x.id),name(x.id),note,x.label,x.summary,x.id,
  f?context(x.id)?.why_this_way:'',...(q?(questions[tail(x.id)]||[]):[]),
  q?.study?.title,q?.study?.scenario,q?.map_label,p?words(p):'',p?.reading?.anchor);
}
for(const q of Object.values(Q))if(q.path?.step===1)searchable('chart:paths/'+q.path.key+'/1',q.path.label,'Reading path · 3 stops',q.path.prompt);
function results(input){
 const term=searchText(input);
 if(!term)return `<p class="caption">Search reading paths, regions, cases, questions, thinkers, concepts, arguments and texts.</p><div class="controls">${wrap(['What survives loss?','The water court','Oruka','Ibn Rushd'],v=>btn('term:'+v,v))}</div>`;
 const entries=lookup.map(x=>({x,score:x.label===term?5:x.label.startsWith(term)?4:x.label.includes(term)?3:x.body.includes(term)?1:0})).filter(z=>z.score).sort((a,b)=>b.score-a.score);
 return wrap(entries,({x})=>line(x.go,x.title,x.note))||`<p>No entry matches “${html(input)}”. Try a shorter word or another spelling.</p>`;
}
function savedList(){
 return `<h3>Reading list</h3>${saved.length?`<p class="caption">Saved in this browser.</p><div class="list">${wrap(saved,id=>`<div class="spread">${line(target(id),name(id),group(id))}${pin(id)}</div>`)}</div><div class="controls">${btn('downloadSaved','Export reading list') }${btn('reset','Clear list')}</div>`:`<p>Save questions, thinkers and concepts here using the bookmark icon.</p><div class="controls">${pin(qid)}${btn('thinkers','Browse thinkers')}</div>`}`;
}
function route(path){
 const [key,a,b,c]=path.split(':');
 switch(key){
 case 'exercise':return ['Two reading paths',pathExercise(a)];
 case 'case':case 'tradition':case 'systems':return [key==='case'&&Q[a].study?.scene?Q[a].study.scene.title:bookMarks.find(m=>m[0]===key)[1],studyView(key,a,b)];
 case 'net':return ['Connection notes',network(+a)];
 case 'archive':return ['Reading archive',archive(a)];
 case 'stop':return ['Map reading',`<h3>${html(name(b))}</h3>${stopContent(a,b,regions[+c],true)}`];
 case 'menu':return ['Atlas menu',wrap(navigation,([k,v])=>line(k,v))+line('archive','Original readings')+line('matrix','Across traditions')+line('about','About & sources')];
 case 'questions':if(ATLAS.length>4){const current=a??chartState().region?.i??topicIdx;return ['Browse questions',topicTabs('questions',current,true)+`<div class="questionIndex ${a==='all'?'many':''}">${wrap(a==='all'?ATLAS:[ATLAS[current]],s=>`<section>${a==='all'?' <h4>'+html(s.problem.label)+'</h4>':''}${wrap(s.questions,q=>line('question:'+q.id,q.label,'',q.id===qid?'current':''))}${s.questions[0].study?.scene?line('case:'+s.questions[0].id,s.questions[0].study.scene.title,'Three-part case','caseEntry'):''}</section>`)}</div><div class="controls">${btn('map','Map of questions')}${pin(qid)}</div>`]}return ['Browse questions',`<div class="qcols${ATLAS.length===4?' fourRegions':''}">${wrap(ATLAS,s=>`<section><h4>${html(s.problem.label)}</h4>${wrap(s.questions,q=>line('question:'+q.id,q.label,'',q.id===qid?'current':''))}</section>`)}</div><div class="controls"><button class="btn" data-go="map">${icon("chart")}Map of questions</button>${pin(qid)}</div>`];
 case 'thinkers':return ['Thinkers',`<h3>Thinkers</h3>${topicTabs('thinkers',a||'all',true)}${personList(!a||a==='all'?Object.keys(F):ATLAS[a].philosophers.map(f=>f.id),a&&a!=='all'?a:topicIdx)}`];
 case 'person':return ['Thinker profile',person(a,b)];
 case 'dossier':return ['Full dossier',dossier(a,+b)];
 case 'concept':return ['Concept map',concept(a)];
 case 'pair':return ['Connection',relationDetail(a)];
 case 'compare':return ['Compare views',compare(a,b,c)];
 case 'timeline':return ['Timeline',timeline(a??chartState().region?.i??topicIdx,b)];
 case 'links':return ['Relationship map',links(a??topicIdx,b)];
 case 'cell':return ['Across traditions',`<div class="smallcap">${html(ATLAS[b].problem.label)}</div><h3>${html(V[a].label)}</h3>${personList(ATLAS[b].philosophers.filter(f=>f.civilization===a).map(f=>f.id),b)}`];
 case 'matrix':return ['Coverage',matrix()];
 case 'search':return ['Search the atlas',`<input id="find" type="search" class="input" autocomplete="off" placeholder="Search the atlas" aria-label="Search the atlas"><div class="list" id="hits">${results('')}</div>`];
 case 'saved':return ['Your bookmarks',savedList()];
 case 'reset':return ['Clear reading list?',`<p>Remove all saved items from this browser?</p><div class="controls">${btn('back','Cancel') }${btn('confirm','Remove all')}</div>`];
 case 'about':return ['About & sources',`<h3>Philosophy Atlas</h3><p>Paul Peck’s Philosopher Lake asks how people across traditions have approached recurring questions. Each perspective is a reading of an argument. Open a profile to see its historical setting, textual sources and limits.</p><h4>About this edition</h4><p>Read the story behind the Atlas on <a href="https://ppeck.me/projects/philosophy-atlas/" target="_blank" rel="noopener">ppeck.me</a>. Ten regions share one map. Six reading paths connect three cases each. The paths are editorial comparisons, and the questions below each scenario are present-day applications. A reading path can draw connections without implying historical contact. The archive’s broad regional groupings are a starting point. For example, Amo’s education in Europe and his West African origins both matter. Seven regions follow three chapters of a fictional case. Choices are private to this page and reset when the page reloads. These cases are exercises in interpretation. The question prompts and summaries are editorial paraphrases. Each close reading names a passage or study. Links may lead to the text or to scholarly background. Objections and replies are reconstructions. The examples, connections across traditions and systems exercises are invitations to test an idea. The timeline uses the atlas’s approximate dates. Groupings reflect the collection’s coverage.</p><h4>Reading the connections</h4><p>The relationship describes an editorial reading. Agreement can coexist with criticism on another point. A synthesis tries two ideas together. The line on the map tells you what kind of historical evidence is available. “Comparison only” leaves the history open. The evidence panel distinguishes an inconclusive check from a pair with no check recorded. Extension and complement describe ways to read two ideas together. Development requires a documented link. A documented reading or reply establishes engagement with a text, even when the interpretation remains contested.</p><h4>Editorial process</h4><p>AI assisted with drafting and revising the text, organizing records and writing code. AI proposed and cross-checked the labels for 187 original comparisons. These labels are editorial judgments. The review count covers AI checks and does not certify personal verification by Paul Peck. Automated checks trace answers to questions and citations to source records. They cannot decide whether a reading is convincing. Use the linked passages to test it.</p><h4>Artwork</h4><p>The map groups questions by topic. Each contour represents one answer in the collection. Choose a crossing to see the arguments a thinker makes in two different regions. The Concepts and Thinkers layers show where an entry appears. Lineages labels the kind of evidence behind each link. The landscapes and portraits were generated with OpenAI image generation for this edition. The portraits are imaginative illustrations. They do not establish what anyone looked like.</p><h4>Further reading</h4>${wrap(Object.entries(readings),([k,v])=>`<p><a href="${v[3]}" target="_blank" rel="noopener">${html(name('philosopher.'+k))} · Stanford Encyclopedia of Philosophy</a></p>`)}<div class="controls">${btn('matrix','Explore coverage') }${btn('export','Export reader data')}</div>`];
 }
 throw Error('Unknown route '+key);
}
function display(restore=false){
 const entry=stack.at(-1),[title,content]=route(entry.path);
 const share=entry.view?'<button type="button" class="inline copyLink" data-go="copyLink">Copy link</button>':'';
 const feedback=entry.view?'<div id="linkStatus" class="caption" role="status"></div><input class="input" id="manualLink" aria-label="Link for copying" readonly hidden>':'';
 pane.innerHTML=`<div class="modalhead">${stack.length>1?`<button class="inline" data-go="back">${icon('left',15)}Back</button>`:''}<h2 id="dialogtitle" tabindex="-1">${html(title)}</h2>${share}<button class="square" data-go="close" aria-label="Close">${icon('close',20)}</button></div><div class="panecontent">${feedback}${content}</div>`;
 if(restore&&entry.picks)for(const el of pane.querySelectorAll('[data-trad]')){
  el.value=entry.picks[+el.dataset.trad];
  for(const box of el.closest('section').querySelectorAll('[data-choice]'))box.hidden=box.dataset.choice!==el.value;
 }
 if(!dlg.open)dlg.showModal();
 if($('#find')){$('#find').value=entry.term||'';$('#hits').innerHTML=results($('#find').value);$('#find').focus()}else $('#dialogtitle').focus({preventScroll:true});
 if(restore&&entry.details)Array.from(pane.querySelectorAll('details')).forEach((n,i)=>n.open=entry.details[i]);
 dlg.scrollTop=restore?entry.top||0:0;
 if(restore&&entry.focus)Array.from(pane.querySelectorAll('[data-go]')).find(n=>n.dataset.go===entry.focus)?.focus({preventScroll:true});
}
function navigate(path,replace=false){
 const old=replace?stack.pop():null, view=viewForPath(path);
 if(!replace&&stack.length)Object.assign(stack.at(-1),{top:dlg.scrollTop,term:$('#find')?.value,focus:document.activeElement?.dataset?.go,details:Array.from(pane.querySelectorAll('details')).map(n=>n.open)});
 const pushed=view && (enterView(view,replace) || old?.pushed);
 stack.push({path:view?.path||path,view,pushed});display();
}
function closePane(leaving=false){if(dlg.open)dlg.close();stack=[];leaveView(!leaving)}
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("#main").focus()});
function jump(id){
 closePane(true);
 if(chartState().active||here()!==id)location.hash=id;
 else{window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
}
function persist(){
 try{localStorage.setItem('lake-reading-v1',JSON.stringify(saved))}catch{}
 count();
 document.querySelectorAll('.bookmark').forEach(n=>{const id=n.dataset.go.split(':')[1],wasFocused=n===document.activeElement,par=n.parentElement,full=n.classList.contains('btn');n.outerHTML=pin(id,full);if(wasFocused)par.querySelector('.bookmark')?.focus({preventScroll:true})});
}
function download(file,data){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=file+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
document.addEventListener('click',e=>{
 const n=e.target.closest('[data-go]');if(!n)return;
 const go=n.dataset.go,[act,id]=go.split(':');
 switch(act){
 case 'minutes':return chooseEntry(id,+go.split(':')[2]);
 case 'reflect':return choosePerspective(id,+go.split(':')[2]);
 case 'respond':return chooseReading(Q[id],go.split(':')[2]);
 case 'restart':return navigate('case:'+restartCase(id),true);
 case 'back':return paneBack();
 case 'copyLink':return copyView(n);
 case 'close':return closePane();
 case 'home':return jump(first);
 case 'map':case 'chart':closePane(true);return goChart(id);
 case 'question':return jump(id);
 case 'pin':saved=saved.includes(id)?saved.filter(k=>k!==id):[...saved,id];persist();if(stack.at(-1)?.path==='saved')display();return;
 case 'confirm':saved=[];persist();stack.pop();return display();
 case 'change':return navigate(go.slice(7),true);
 case 'export':return download('Philosophy-Atlas-reader',{edition:'Philosophy Atlas · Connections and evidence',basedOn:'https://ppeck.me/demo/philosophy-atlas/',topics:ATLAS,planned:uncharted.map(({id,land})=>({id,label:land})),prompts:questions,summaries:gloss,editorialReadings:readings});
 case 'downloadSaved':return download('Philosophy-Atlas-reading-list',saved.map(id=>ALL[id]));
 case 'term':$('#find').value=id;$('#hits').innerHTML=results(id);$('#find').focus();return;
 default:return navigate(go);
 }
});
dlg.addEventListener('cancel',e=>{e.preventDefault();closePane()});
dlg.addEventListener('click',e=>{if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePane()}});
dlg.addEventListener('input',e=>{if(e.target.id==='find')$('#hits').innerHTML=results(e.target.value)});
dlg.addEventListener('change',e=>{if(e.target.dataset.region){const {region,mode}=e.target.dataset;navigate(region+':'+e.target.value+(mode?':'+mode:''),true);pane.querySelector('[data-region]')?.focus({preventScroll:true});return}if(e.target.dataset.side){const side=e.target.dataset.side;navigate('compare:'+Array.from(dlg.querySelectorAll('[data-side]')).map(s=>s.value).join(':')+':'+e.target.closest('.compare').dataset.question,true);dlg.querySelectorAll('select')[+side].focus()}});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!dlg.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();navigate('search')}
 if(e.key==='Enter'&&e.target.id==='find')$('#hits button')?.click();
});
window.addEventListener('hashchange',()=>loadAddress());


// Source notes, cross-tradition comparisons and practical readings.
const articleLink=(url,title)=>/^https:\/\//.test(url||'')?`<a target="_blank" rel="noopener noreferrer" href="${html(url)}">${html(title)} ↗</a>`:html(title);
function cited(s,refs,linked){
 const local=(a,k)=>a.find(x=>x.id===k);
 const find=k=>local(s.sources,k)||S[k];
 return wrap(uni(refs||[]),k=>{
  const c=local(s.claims,k);
  const refs=c?c.source_ids:[k];
  return `<div class="sourceItem">${c?`<p>${html(c.claim)}</p>`:''}${wrap(refs,key=>{
   const v=find(key);
   const repeat=linked&&v?.url&&linked.has(v.url);
   if(linked&&v?.url)linked.add(v.url);
   return v?`<div>${v.type==='locator'?'':html(v.author)+' · '}${repeat?html(v.title):articleLink(v.url,v.title)}${v.year?' · '+html(v.year):''}</div>`:'<span>Source pending review</span>';
  })}</div>`
 });
}
function edgeNote(e,s){
 const a=e.archive_historicity?.startsWith('documented')&&e.historicity==='interpretive';
 const label=a?'Reclassified as interpretation':e.historicity.startsWith('documented')?'Textual basis':e.added?'Editorial comparison':'Evidence and limits';
 return `<section class="trace"><span class="smallcap">${label}</span>${e.reviewNote?`<p>${html(e.reviewNote)}</p>`:''}${cited(s,e.source_refs)||'<p>No source attached to this relationship. Treat the link as provisional.</p>'}</section>`;
}
function edgeEvidence(r){
 const s=ATLAS[r.topic],h=r.history,d=h.debate;
 const source=h.url?articleLink(h.url,h.title):'';
 const readings=d?`<details class="debate"><summary>Competing readings</summary>
 <h4>${html(d.question)}</h4>
 <section><p>${html(d.first)}</p><div class="caption">${source}</div></section>
 <section><p>${html(d.second)}</p><div class="caption">${articleLink(d.url,d.title)}</div></section>
 <p class="try">${html(d.test)}</p></details>`:'';
 // Keep each claim once, including claims behind records stored in both directions.
 const seen=new Set([h.url,d?.url].filter(Boolean)),titles=new Set([h.title,d?.title]),refs=uni(r.records.flatMap(e=>e.source_refs)).filter(id=>{
  const v=s.sources.find(x=>x.id===id);
  if(!v?.url)return true;
  if(titles.has(v.title))return false;
  titles.add(v.title);return true;
 });
 const historical=`<section class="trace"><span class="smallcap">${html(basisLabel(h))}</span><p>${html(h.summary)}</p>${d?'<p class="caption">Open Competing readings above for both sources.</p>':source}</section>`;
 const prompts=wrap(r.prompts||[],t=>`<p class="try">${html(t)}</p>`);
 const markers=wrap(r.records,e=>`<span hidden data-record="${html(e.id)}"></span>`);
 return `${readings}<details class="basis"><summary>Evidence for this link</summary>${markers}${historical}
 ${refs.length?`<section class="trace"><span class="smallcap">Selected passages</span>${cited(s,refs,seen)}</section>`:''}${prompts}</details>`;
}
function network(i){
 const s=ATLAS[i];
 const links=s.edges.filter(e=>e.lineage_kind!=='structural'&&!relations.some(r=>r.topic===i&&r.records.includes(e)));
 return `<h3>Concepts & schools</h3>${topicTabs('net',i)}<p class="caption">These links connect arguments with ideas or schools. Open a record to see the reading behind it.</p>
 ${wrap(links,e=>{
  const who=P[e.source_id]?.held_by||e.source_id, label=name(e.target_id)||s.schools.find(k=>k.id===e.target_id)?.label||'Philosophical schools';
  const t=C[e.target_id], note=t?.summary||s.schools.find(k=>k.id===e.target_id)?.summary||e.notes;
  return `<details data-record="${html(e.id)}"><summary>${html(name(who))} · ${html(label)}</summary>${note?`<p>${html(note)}</p>`:''}
  ${edgeNote(e,s)}<div class="controls">${btn('person:'+who+':@'+i,'Read argument') }${t?btn('concept:'+t.id,t.label):''}</div></details>`;
 })||'<p>No additional connections yet.</p>'}
 <div class="controls">${btn('links:'+i,'Thinker connections')}</div>`;
}
function questionSource(s,p,q){
 const edge=s.edges.find(e=>e.type==='position_answers_question'&&e.source_id===p.id&&e.target_id===q.id);
 if(!edge)return '';
 const decision=edge.review;
 const footnote=tail(p.id)==='dao_flux'?'The water image raises a question about fixed qualities. Comparing it with Buddhist emptiness is an interpretive step.':'';
 return `<section class="trace"><span class="emphasis">${html(q.label)}</span>${decision?`<p>${html(decision.reason)}</p><span class="caption">Editorial review · ${html(decision.origin)}</span>`:''}
 ${footnote?`<p>${footnote}</p>`:''}${cited(s,edge.source_refs)}</section>`;
}
function closeReading(p,s){
 const a=p.reading;
 if(!a)return '';
 return `<div class="closeRead"><h4>How the argument works</h4><p>${html(a.reason)}</p>
 <div class="locator"><span class="smallcap">Text or scholarly background</span>${articleLink(a.url,a.anchor)}</div>
 ${detail('Objection & reply',`<div class="caption">An editorial reconstruction of the exchange</div><span class="emphasis">Objection</span><p>${html(a.objection)}</p><span class="emphasis">Possible reply</span><p>${html(a.reply)}</p>`)}
 ${detail('Try it today',`<p>${html(a.example)}</p><span class="emphasis">Where the analogy ends</span><p>${html(a.limit)}</p>`)}
 ${detail('Why this answer belongs here',wrap(questionsFor(p.id),q=>questionSource(s,p,q)))} </div>`;
}
const bookMarks=[
 ['case','Try the question','M4 5h16v15H4zM8 3v4m8-4v4M4 10h16m-12 5 3 2 5-4'],
 ['tradition','Across traditions','M2 18h20M4 18v-7m5 7v-7m6 7v-7m5 7v-7M2 9l10-6 10 6zM2 21h20'],
 ['systems','Systems in practice','M9 5h6m3 3v7m-3 3H9m-3-3V8M3 2h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h6v6h-6z']
];
function studyBar(q){
 if(!q.study)return '';
 return `<div class="studytools" role="group" aria-label="Explore the question">${wrap(bookMarks,([id,text,shape])=>`<button data-go="${id}:${q.id}"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="${shape}"/></svg><span>${id==='case'&&q.study.scene?html(q.study.scene.title):text}</span>${id==='case'&&q.study.scene?`<small class="chapter">0${ATLAS.find(t=>t.problem.id===q.parent_problem).questions.indexOf(q)+1} / 03</small>`:''}</button>`)}</div>`;
}
function pilotView(q){
 const d=q.study.pilot;
 if(!d)return '';
 const positions=qAnswers(q),at=k=>positions.findIndex(p=>short(p.held_by)===k);
 const pair=d.pair.map(at);
 return `<h4>${html(d.heading)}</h4><p class="caption">These are our applications of the arguments. Select a thinker to check the reading.</p>
 ${wrap(d.views,([key,view])=>{const p=positions[at(key)];return line(target(p.id),name(p.held_by),view)})}
 <p class="forkPrompt">${html(d.contrast)}</p>
 <div class="controls">${btn('compare:'+pair.join(':'),'Compare '+pair.map(i=>name(positions[i].held_by)).join(' & '))}
 ${d.concept?btn('concept:'+d.concept,'Follow '+name(d.concept)+' into The Self'):''}</div>`;
}
function studyView(which,id,index){
 const q=Q[id],c=q.study,s=ATLAS.find(t=>t.problem.id===q.parent_problem),i=ATLAS.indexOf(s);
 const part=which==='systems'?'sys':'rec',n=Number(index??c[part]);
 const intro=`<div class="smallcap">${html(s.problem.label)} · ${html(q.label)}</div>`;
 if(which==='case'&&c.scene)return workshop(q,s);
 if(which==='case')return intro+`<h3>${html(c.title)}</h3><p class="scenario">${html(c.scenario)}</p>
 <p class="caption">Decide what would count as evidence before reading the answers.</p>
 ${detail('Change one detail',`<p>${html(c.turn)}</p>`)}
 ${pilotView(q)}${otherLens(q)}
 <div class="controls">${c.pilot?'':btn('compare','Compare answers')}${btn('systems:'+id,'Try a systems example')}</div>
 <h4>Follow this question</h4>${line('question:'+c.next,Q[c.next].label,c.bridge)}`;
 const sys=which==='systems', rows=sys?s.systems.rows:s.recurrence.rows,r=rows[n];
 const tabs=`<div class="tabset">${wrap(rows,(x,j)=>`<button data-go="change:${which}:${id}:${j}" aria-pressed="${n===j}">${html(sys?x.systems_problem.split(' (')[0]:x.facet)}</button>`)}</div>`;
 const personButton=k=>btn('person:'+k+':@'+i,name(k));
 const questionsHere=s.questions.filter(z=>z.study?.[part]===n);
 const end=`<h4>Questions to explore</h4>${wrap(questionsHere,z=>line('question:'+z.id,z.label,z.study.title))}`;
 if(sys){
  const [title,story,action,result,limit]=s.activities[n];
  return intro+tabs+`<h3>${html(title)}</h3><p class="scenario">${html(story)}</p>
  <div class="note"><span>Change one condition</span>${html(action)}</div>
  ${detail('Predict the effect, then look inside',`<p>${html(result)}</p><div class="caption">${html(limit)}</div>`)}
  <h4>Borrowed ideas</h4><p>${html(r.philosophical_forms.join(' · '))}</p><div class="controls">${wrap(r.thinkers,personButton)}</div>
  <p class="caption">These are present-day analogies. Other applications include ${html(r.modern_relevance.replace(/\.$/,'').replace(/^./,m=>m.toLowerCase()))}.</p>${end}`;
 }
 const groups=Object.entries(r.cells).filter(([,cell])=>cell?.thinkers?.length);
 const local=groups.map(([k,cell])=>[k,[...cell.thinkers],facetCopy(s,n,k,cell.gist)]);
 const extra=s.positions.filter(p=>p.added&&(!s.caseEdition||p.path)&&questionsHere.some(z=>z.answered_by.includes(p.id)));
 for(const p of extra){
  let group=local.find(row=>row[0]===p.civilization);
  if(!group)local.push(group=[p.civilization,[],'']);
  if(group[1].includes(p.held_by))continue;
  group[1].push(p.held_by);
  group[2]=(group[2]+' '+(p.gist||extraGist[short(p.held_by)])).trim();
 }
 const note=r.framing?html(r.framing):lastKey(s.problem.id)==='change'?'Does the account explain what stays the same, or how a pattern keeps forming?':lastKey(s.problem.id)==='self'?'Distinguish the subject of experience from the person others recognize. Do both require the same kind of continuity?':'Which accounts ask what makes a belief reliable, and which ask when a person should commit to it?';
 return intro+tabs+`<h3>${html(r.facet)}</h3><p>${note}</p><p class="caption">Select two groups to compare. These are readings of selected thinkers. People in the same group may disagree.</p>
 <div class="tradGrid">${[0,1].map(side=>`<section><label class="select"><select class="input" aria-label="${side?'Second':'First'} tradition" data-trad="${side}">${wrap(local,([k],j)=>`<option value="${j}" ${j===side?'selected':''}>${html(V[k].label)}</option>`)}</select>${icon('down',14)}</label>${wrap(local,([k,people,text],j)=>`<div data-choice="${j}" ${j===side?'':'hidden'}><p>${html(text)}</p><div class="controls">${wrap(people,personButton)}</div></div>`)}</section>`).join('')}</div>
 ${extra.filter(p=>!local.slice(0,2).some(g=>g[1].includes(p.held_by))).length?`<h4>New to this comparison</h4>${wrap(extra,p=>line(target(p.id),name(p.held_by),p.label))}`:''}
 <div class="controls">${btn('matrix','All regions at a glance')}</div>${end}`;
}
const lastKey=k=>k.split('.').at(-1);
const extraGist={
 menkiti:'Menkiti asks what people achieve by taking on responsibilities.',
 gyekye:'Gyekye questions whether that achievement can be the basis of anyone’s standing as a person.',
 vatsyayana:'Vātsyāyana asks when a particular doubt gives us reason to check a belief.',
 xunzi:'Xunzi asks which overlooked features a single fixation can hide.',
 ibn_khaldun:'Ibn Khaldūn tests a report against the conditions that would have to make the event possible.',
 umasvamin:'Umāsvāmin holds origination, loss and persistence together in a single account of reality.',
 zhang_zai:'Zhang Zai describes how qi gathers into distinct forms and disperses.',
 ibn_arabi:'Ibn ʿArabī asks how the world can look continuous if creation is constantly renewed.'
};
function facetCopy(s,n,k,t){
 const key=lastKey(s.problem.id)+n+'.'+lastKey(k);
 return ({
  'change0.greece':'Compare the changing water in Heraclitus with Parmenides’ argument that what is cannot come from what is not.',
  'change0.india':'Nāgārjuna asks how a thing could depend on causes if it had an unchanging nature of its own.',
  'change0.islamic_world':'For Mullā Ṣadrā the substance of a thing can itself be in motion.',
  'change0.modern_west':'Whitehead describes enduring objects as patterns among successive events.',
  'change1.greece':'Aristotle distinguishes the bronze, the shape it can take and the shape it has.',
  'change1.india':'Nāgārjuna tracks the conditions that allow something to arise.',
  'change1.china':'In the Daodejing, reversal is a movement of the Dao. A change of direction can reveal a neglected possibility.',
  'change1.islamic_world':'Mullā Ṣadrā understands existence as admitting of degrees. Change can reach the very being of a thing.',
  'change1.europe_modern':'Hegel follows what happens when a concept taken on its own proves unstable.',
  'change1.modern_west':'In Whitehead’s account each occasion comes to completion and helps shape the next.',
  'change0.china':'Laozi explores reversal. Zhuangzi asks what transformation does to a fixed point of view.',
  'change0.europe_modern':'Hegel considers becoming through logical opposition. Bergson starts with lived duration.',
  'self0.africa':'Wiredu asks what happens when a term like “mind” crosses languages. A translation can import assumptions about a separate thing.',
  'self0.greece':'Aristotle asks how a living body is organized. Socrates supplies a different challenge about examining oneself.',
  'self0.india':'The Buddha’s critique of identification, Nāgārjuna’s emptiness and Śaṅkara’s witness lead to sharply different conclusions.',
  'self0.china':'Zhuangzi uses changes of perspective to loosen the hold of a fixed identity.',
  'self0.islamic_world':'Ibn Sīnā imagines a person without sensory contact. Would that person still be aware of existing?',
  'self0.europe_modern':'Descartes starts with a thinker, Hume finds perceptions and Kant asks what unifies experience.',
  'self0.modern_west':'James follows a stream of experience. Dennett asks what a personal story organizes. Chalmers asks why experience feels like anything.',
  'self1.greece':'For Aristotle the form that organizes a living body can persist as its material changes.',
  'self1.india':'The Buddha and Nāgārjuna offer different reasons to question an enduring owner of experiences. What sort of continuity survives that challenge?',
  'self1.china':'Zhuangzi asks what gives one stage of a transformation authority to define the rest.',
  'self1.islamic_world':'Ibn Sīnā asks about immediate self-awareness. Whether that awareness guarantees identity over years is a further question.',
  'self1.europe_modern':'Hume asks how imagination constructs continuity. Kant asks what allows several experiences to belong to one subject.',
  'self1.modern_west':'James examines continuity as it feels. Dennett explores the role of a story in holding a life together.',
  'knowledge0.islamic_world':'Al-Ghazālī recounts recovering trust in reason through divine illumination after a period of radical doubt.',
  'knowledge0.europe_modern':'Descartes finds certainty in the act of thinking. Hume asks what warrants the leap from past experience to a future event.',
  'knowledge1.greece':'Socrates tests a claim by asking the speaker to explain it and live with its consequences.',
  'knowledge1.india':'Dignāga distinguishes what perception gives us from what an inference can establish.',
  'knowledge1.islamic_world':'Al-Ghazālī asks what restores confidence in the very principles a demonstration needs.',
  'knowledge1.europe_modern':'Hume asks why repetition generates belief. Kant asks what makes an ordered experience possible.',
  'knowledge1.modern_west':'Gettier asks whether a well-supported true belief still counts as knowledge when luck makes it true.',
  'knowledge0.greece':'A Pyrrhonian may withhold assent when competing reasons balance. This leaves inquiry open.',
  'knowledge0.india':'Nāgārjuna challenges a test of knowledge to explain its own authority without circularity.',
  'knowledge0.modern_west':'Popper treats scientific knowledge as revisable, even after a theory has survived severe tests.'
 })[key]||t.replaceAll('; ','. ').replace(/\. ([a-z])/g,(_,x)=>'. '+x.toUpperCase());
}
dlg.addEventListener('change',e=>{
 if(!e.target.matches('[data-trad]'))return;
 const controls=[...dlg.querySelectorAll('[data-trad]')],other=controls.find(c=>c!==e.target);
 if(other.value===e.target.value)other.selectedIndex=(other.selectedIndex+1)%other.options.length;
 for(const el of controls)for(const box of el.closest('section').querySelectorAll('[data-choice]'))box.hidden=box.dataset.choice!==el.value;
 if(stack.length)stack.at(-1).picks=controls.map(x=>x.value);
});


// One narrative across three questions. Choices stay in memory and never leave this page.
const workshopPicks=new Map();
function restartCase(id){
 const steps=ATLAS.find(s=>s.problem.id===id).questions;
 for(const q of steps)workshopPicks.delete(q.id);
 return steps[0].id;
}
function questionBridge(q){
 const route=q.crossing||(q.study?.scene?{to:q.study.next,reason:q.study.bridge}:null);
 const related=(q.returnLinks||[]).filter(id=>Q[id]?.study?.scene).map(id=>({to:id,reason:Q[id].study.scene.title+' · '+Q[id].study.title}));
 return wrap([route,...related].filter(v=>v&&Q[v.to]),route=>{
 const t=Q[route.to],region=ATLAS.find(s=>s.problem.id===t.parent_problem);
 return `<div class="bridge"><div class="smallcap">Across the lake · ${html(region.problem.label)}</div>${line('question:'+t.id,t.label,route.reason)}</div>`;
 });
}
function responseFor(q,key){
 const a=q.study.scene.choices.find(([k])=>k===key);
 if(!a)return '';
 const p=qAnswers(q).find(p=>short(p.held_by)===key);
 return `<div class="response"><div class="response-title">${portrait(p.held_by)}<span>Reading the case with ${html(name(p.held_by))}</span></div><p>${html(a[2])}</p>
 <button class="inline" data-go="${target(p.id)}">${icon('book',16)} Check this reading</button></div>`;
}
function recapFor(s){
 if(s.questions.some(t=>!workshopPicks.has(t.id)))return '';
 return `<section class="recap"><div class="spread"><h4>Your three choices</h4>${btn('restart:'+s.problem.id,'Start over')}</div>
 ${wrap(s.questions,t=>{const selected=t.study.scene.choices.find(([k])=>k===workshopPicks.get(t.id));return line('change:case:'+t.id,selected[1],t.study.title+' · '+name('philosopher.'+selected[0]))})}
 <p>${html(s.recap||'Which of your choices would still help if the rule stayed in force for another generation?')}</p><p class="caption">Choices last until you reset or reload this page.</p></section>`;
}
function workshop(q,s){
 const c=q.study,d=c.scene,steps=s.questions,index=steps.indexOf(q),next=steps[index+1],selected=workshopPicks.get(q.id);
 const positions=qAnswers(q);
 const pair=d.pair.map(k=>positions.findIndex(p=>short(p.held_by)===k));
 const pairGo='compare:'+pair.join(':')+':'+q.id;
 return `<section class="workshop">
 <div class="smallcap">Part ${index+1} of ${steps.length} · ${html(q.label)}</div>
 <div class="sceneNav" role="group" aria-label="${html(d.title)} chapters">${wrap(steps,(t,i)=>`<button data-go="change:case:${t.id}" aria-current="${t===q?'step':'false'}"><small>0${i+1}</small> ${html(t.map_label)}</button>`)}</div>
 <h3>${html(c.title)}</h3><p class="scenario">${html(c.scenario)}</p>
 <h4>${html(d.prompt)}</h4>
 <p class="caption">Choose a starting point. You can try each one.</p>
 <div class="choices" role="group" aria-label="${html(d.prompt)}">${wrap(d.choices,([key,label])=>`<button data-go="respond:${q.id}:${key}" aria-pressed="${selected===key}" aria-controls="response"><i></i><span>${html(label)}</span></button>`)}</div>
 <div id="response" aria-live="polite">${responseFor(q,selected)}</div>
 ${detail('Change one detail',`<p>${html(c.turn)}</p>`)}
 <p class="caption">${html(d.contrast)}</p>
 <div class="controls">${btn(pairGo,'Compare '+pair.map(i=>name(positions[i].held_by)).join(' & '))}${btn('systems:'+q.id,'Systems in practice')}</div>
 ${otherLens(q)}<div id="recap">${recapFor(s)}</div>
 <div class="sceneContinue">${next?line('change:case:'+next.id,'Next · '+next.study.title,next.label):line('question:'+q.id,'Read all '+(positions.length===3?'three':'four')+' arguments',q.label)}</div>
 ${next?line('question:'+q.id,'Open this question',q.label):''}
 ${line('question:'+c.next,Q[c.next].label,c.bridge)}
 </section>`;
}
function chooseReading(q,key){
 workshopPicks.set(q.id,key);
 for(const button of dlg.querySelectorAll('.choices button'))button.setAttribute('aria-pressed',String(button.dataset.go==='respond:'+q.id+':'+key));
 $('#response').innerHTML=responseFor(q,key);
 $('#recap').innerHTML=recapFor(ATLAS.find(s=>s.problem.id===q.parent_problem));
 $('#response').scrollIntoView({block:'nearest'});
}

