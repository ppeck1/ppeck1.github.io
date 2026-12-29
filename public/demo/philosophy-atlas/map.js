/* Geography is derived from topic and question membership. Editorial captions
   enhance the source records but are never required for navigation. */
const palettes=[
 ['#e8bd72','#49371e','#a17432'],['#b9cea1','#273b30','#6d8150'],['#a5ced5','#1c3640','#487780'],
 ['#d4b5de','#45344a','#775687'],['#e0ab97','#4a2d2a','#9e5542'],
 ['#b3c7ef','#293952','#5a729d'],['#c4d68c','#35401f','#799042'],['#8dd7c4','#1c413a','#528a7d'],
 ['#e7c2aa','#463431','#916f54'],['#c3b8ee','#302d47','#675897']
];
const captions={change:'What can change, and what stays the same?',self:'What makes you the person you are?',knowledge:'How can we tell when a belief is true?'};
const summitTitles={is_change_real:'Reality of change',what_persists:'Permanence',is_reality_process:'Process',empty_of_essence:'Essence',what_is_self:'Identity',does_self_endure:'Continuity',consciousness_and_self:'Consciousness',self_and_liberation:'Liberation',what_is_knowledge:'Knowledge',is_certainty_possible:'Certainty',how_correct_error:'Error',what_justifies_belief:'Justification'};
// Each prompt previews a planned problem. Related material is a way back into the existing collection.
const horizons={
 power:['Power','What gives someone the right to command another person?','philosopher.socrates'],
 suffering:['Suffering','Can changing how we understand ourselves relieve suffering?','question.self.self_and_liberation'],
 virtue:['Virtue','Is living well a matter of habit, character or circumstances?','philosopher.aristotle'],
 language:['Language','What changes when we translate a concept into another language?','philosopher.wiredu'],
 order:['Justice','What do we owe each other when we disagree about what is fair?','philosopher.socrates'],
 death:['Death','How does knowing that a life ends shape the way we live it?','philosopher.socrates'],
 coherence:['Coherence','Can two apparently contradictory claims both be true?','question.change.is_change_real']
};
const byName=(a,b)=>name(a).localeCompare(name(b));
const countText=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
const regions=ATLAS.map((s,i)=>{
 const key=short(s.problem.id), [ink,base,shade]=palettes[i%palettes.length];
 const qs=s.questions.map(q=>({id:q.id,title:q.map_label||summitTitles[tail(q.id)]||q.label,positions:qAnswers(q)}));
 const people=uni(qs.flatMap(q=>q.positions.map(p=>p.held_by)));
 return {i,key,qs,people,ink,base,shade,id:s.problem.id,land:s.problem.label,mini:({change:'Change',self:'The Self',knowledge:'Knowledge'})[key]||s.problem.map_label||horizons[key]?.[0]||s.problem.label,mark:({change:'waves',self:'eye',knowledge:'book',suffering:'dawn',power:'beacon',order:'balance',virtue:'leaf',language:'speech',death:'candle',coherence:'charts'})[key]||'chart',
   desc:captions[key]||s.problem.summary,thinkers:uni([...people,...s.philosophers.map(x=>x.id)]),concepts:uni([...s.concepts.map(x=>x.id),...s.questions.flatMap(q=>q.uses_concepts||[]),...s.positions.flatMap(p=>p.uses_concepts||[])]).filter(k=>C[k])};
});
const uncharted=PLANNED.filter(p=>!regions.some(r=>r.id===p.id)).map((p,i)=>{
 const key=short(p.id),[mini,prompt,read]=horizons[key]||[p.label,p.summary||'This problem is planned for a future edition.'];
 return {key,id:p.id,land:p.label,mini,prompt,read,i:regions.length+i,planned:true};
});
const crossings=[];
for(const a of regions)for(const b of regions.slice(a.i+1)){
 const people=a.people.filter(p=>b.people.includes(p));
 if(people.length)crossings.push({a,b,key:a.key+'-'+b.key,people,label:a.land+' / '+b.land});
}
const chartStories={
 zhuangzi:'If you dream you are a butterfly, what changes when you wake up? What makes you sure which life is yours?',
 aristotle:'A seed grows into a tree. Aristotle asks what it can become and what makes it a living thing in the first place.',
 nagarjuna:'If things have no fixed essence, how can they change? Apply the same question to the person who changes.',
 descartes:'Doubt everything you can. What does the act of doubting tell you about who you are and what you know?',
 kant:'How do separate experiences belong to one mind? That same problem shapes what the mind can know.',
 hume:'What do you find when you look inside yourself? Hume also asks what you actually see when one event follows another.'
};
const chartLink='M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-5.7-5.7L12 6m2 5a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 5.7 5.7L12 18';
paths.join=chartLink;
Object.assign(paths,{
 beacon:'M4 21h16M7 21 9 10h6l2 11M8 10h8M9 10V5h6v5M12 2v3M3 5l3 2M21 5l-3 2M11 17h2',
 balance:'M12 3v18M7 21h10M4 7l16-2M5 7 2 15h6zm14-2-3 8h6zM2 15q3 5 6 0m8-2q3 5 6 0',
 leaf:'M3 21l13-13M6 18C1 7 13 5 21 3c-1 10-3 18-15 15zm5-5V8m0 5h5',
 speech:'M3 4h13v10H9l-5 4v-4H3zM8 8h4m7 1h2v9h-2v3l-4-3h-4',
 candle:'M8 21V11h8v10M5 21h14M12 2c5 6 1 7 0 7s-5-1 0-7zm0 12v2',
 charts:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5'
});
paths.dawn='M2 16h20M5 20h14M6 16a6 6 0 0 1 12 0M12 3v3M3 7l2 2m14 0 2-2';
const readingPin=`<svg viewBox="0 0 20 24" width="16" height="19" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 23S1 13 1 10a9 9 0 0 1 18 0c0 3-9 13-9 13ZM14 10a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z"/></svg>`;


function seaRose(){
 let star='';
 for(let i=0;i<16;i++){
 const len=i%4===0?56:i%2===0?39:24, h=i%4===0?8:4;
 star+=`<g transform="rotate(${i*22.5})"><path d="M0 -${len} L${h} 0H-${h}Z" fill="#2b281b" stroke="#deb473" stroke-width=".8"/><path d="M0 -${len} L${h} 0H0Z" fill="#d4ae73"/></g>`;
 }
 return `<g transform="translate(103 563)" opacity=".85" fill="none" stroke="#b99a67">
 <circle r="45"/><circle r="41"/><circle r="49" stroke-dasharray="1 3.28" stroke-width="4"/>${star}<circle r="5" fill="#201d14"/><circle r="1" fill="#f9d896"/>
 <g fill="#d7bf92" stroke="none" text-anchor="middle" font-size="16" font-family="Georgia,serif"><text y="-62">N</text><text x="65" y="5">E</text><text y="72">S</text><text x="-66" y="5">W</text></g></g>`;
}
function series(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('')}
const fnum=x=>Math.round(x*10)/10;
function loop(seed,rx,ry,rough=1,coast=false){
 const c=coast?380:76;
 return series(c,i=>{
  let a=i*Math.PI*2/c, w=seed*13;
  const j=1+rough*(.071*Math.cos(3*a+w)+.051*Math.sin(5*a+seed)+.033*Math.cos(9*a-w)+.02*Math.sin(13*a+seed)+.011*Math.sin(21*a+w)+(coast ? .016*Math.cos(37*a-w)+.012*Math.sin(67*a+w)+.01*Math.sin(103*a+w):0));
  const x=rx*Math.cos(a)*j,y=ry*Math.sin(a)*j;
  return (i?'L':'M')+fnum(x)+' '+fnum(y);
 })+'Z';
}
// Contours depend on the topic and box only. Reuse them when switching layers.
const coastlines=new Map();
function chartIsland(r,point){
 const k=[r.id,point.x,point.y,point.w,point.h].join(':');
 if(!coastlines.has(k))coastlines.set(k,drawIsland(r,point));
 return coastlines.get(k);
}
function drawIsland(r,point){
 const seed=[1.21,4.71,6.02][r.i]||r.i*.893+1,sx=199,sy=128;
 const path=loop(seed,sx,sy,.93,true),coast=`<path id="coast${r.i}" d="${path}"/>`;
 const transform=`translate(${point.x} ${point.y}) scale(${point.w/398} ${point.h/256})`;
 if(r.planned)return `<g class="blank-shore" transform="${transform}" id="isle-${r.i}">${coast.replace('<path ','<path fill="#485753" fill-opacity=".24" ')}
 <use href="#coast${r.i}" fill="none" stroke="#c7c1a0" stroke-width="2.4" stroke-dasharray="9 9" opacity=".8"/>
 <use href="#coast${r.i}" transform="scale(1.086)" fill="none" stroke="#819c8f" stroke-width="1.5" opacity=".5"/>
 <use href="#coast${r.i}" transform="scale(.963)" fill="none" stroke="#a8ac93" stroke-width="1.25" opacity=".41"/></g>`;
 const lines=series(5,j=>`<use href="#coast${r.i}" transform="scale(${1.017+j*.024})" fill="none" stroke="${r.ink}" stroke-width="${j===0?1.3:.8}" opacity="${.43-.075*j}"/>`);
 const spots=summits(r.qs);
 const peaks=wrap(spots,q=>{
  const i=q.order;
  const n=q.positions.length;
  return `<g transform="translate(${q.x} ${q.y}) rotate(${[-11,6,9,-8][i%4]}) scale(${q.size})">
  ${series(n,j=>{const scale=1-.76*j/n;return `<path d="${loop(i+seed,70*scale,41*scale,.86)}" fill="${r.shade}" fill-opacity=".32" stroke="${r.ink}" stroke-opacity="${.5+.33*j/n}" stroke-width="1.05"/>`})}
  <path d="M0 -6l6 10h-12z" fill="${r.ink}" stroke="#201d13"/><path d="M0 -4L4 3H0Z" fill="#151712"/></g>`
 });
 const dots=series(5,k=>{const a=seed*k+1,rad=3+(k%3);return `<path d="${loop(seed+k,rad*1.75,rad,.95)}" transform="translate(${fnum(sx*1.1*Math.cos(a))} ${fnum(sy*1.1*Math.sin(a))})" fill="${r.base}" stroke="${r.ink}" opacity=".75"/>`});
 return `<g transform="${transform}" id="isle-${r.i}" class="isle">
 <defs>${coast}<clipPath id="land${r.i}"><use href="#coast${r.i}"/></clipPath></defs>
 ${lines}${dots}<use href="#coast${r.i}" stroke="${r.ink}" stroke-width="2" fill="${r.base}"/>
 <g clip-path="url(#land${r.i})"><use href="#coast${r.i}" fill="url(#landmarks)"/>
 <use href="#coast${r.i}" transform="scale(.962)" fill="none" stroke="${r.ink}" stroke-opacity=".32"/>
 ${peaks}</g></g>`
}
const chartWater=`<defs>
 <pattern id="gridlines" width="77" height="77" patternUnits="userSpaceOnUse"><path d="M0 77 V0 H77" fill="none" stroke="#d4c399" stroke-width="1.3" opacity=".12"/><path d="M33 38.5h11m-5.5-5.5v11" stroke="#d3b477" stroke-width=".9" opacity=".16"/></pattern>
 <pattern id="wavelet" width="148" height="99" patternUnits="userSpaceOnUse"><path d="M22 63 q3 3 6 0t6 0t6 0 M27 68h8 M103 12q3 3 6 0t6 0t6 0" fill="none" stroke="#8da4a1" stroke-width="1" opacity=".23"/></pattern>
 <pattern id="landmarks" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M1 9l3 -3m-2 6l5 -5m-2 6l4 -4m6 14l3 -3m-2 6l5 -5" fill="none" stroke="#fbdb91" stroke-width=".65" opacity=".15"/><path d="M20 10h2m-9 5h2m-11 9h2" stroke="#f9e1b3" stroke-width="1" opacity=".33"/></pattern>
 </defs>
 <path fill="url(#gridlines)" d="M-100 -100h1200v4000H-100z"/><path fill="url(#wavelet)" d="M-100 -100h1200v4000H-100z"/>
 <g stroke="#b89b66" stroke-width=".8" opacity=".14" fill="none">${series(15,i=>`<path d="M103 563l1190 0" transform="rotate(${i*12-124} 103 563)"/>`)}</g>
 `;
const vessel=`<g transform="translate(924 651)" fill="none" stroke="#bf9f6a" stroke-width="1.4" opacity=".88"><path d="M-37 0Q-7 6 31 0l-9 10h-47ZM0 -49V4M4 -41q12 21 23 31L4 -7ZM-4 -42q-21 9-25 34l25 2q-9-16 0-36Z" fill="#b690541c"/><path d="M0-48q-10 6-19 2l4 5 15-2m-39 58h71m-57 5h29m6 0h9m-28 5h20m-32-14h49M9-29v18M-9-35q-12 11-11 26m6-17l-2 17"/></g>`;

// Layout slots depend only on counts. Outer shores are quieter than surveyed land.
const rect=(x,y,w,h)=>({x,y,w,h});
function geography(includePlans,tracing=false){
 const m=includePlans?uncharted.length:0,n=regions.length,point=new Map();
 if(n===10&&!m){
  // The open center holds the compass. On a trace the halves separate for a full-size label.
  const gap=tracing?164:0;
  const slots=[[170,120],[500,116],[830,120],[180,324],[820,324],[180,536],[820,536],[170,744],[500,748],[830,744]];
  regions.forEach((r,i)=>{const [x,y]=slots[i];point.set(r,rect(x,y+(i>4?gap:0),i>=3&&i<=6?298:273,170))});
  return {point,height:864+gap,hubY:430+gap/2,ten:true,berths:[]};
 }
 const triangular=n===3,central=n===4&&!tracing,rows=Math.ceil(n/2);
 // Reserve open water for a hub, even when the number of rows is odd.
 const pad=m?164:0, split=Math.ceil(rows/2)*300, gap=tracing&&!triangular?168:0;
 const inner=central?800:triangular?(m?505:650):rows*300+gap;
 const bottom=pad+inner, topCount=Math.min(m,3), sideCount=triangular?Math.min(2,m-topCount):0;
 const height=bottom+Math.ceil((m-topCount-sideCount)/3)*158;
 const hubY=triangular?325:split+gap/2;
 regions.forEach((r,i)=>{
  if(central){
   // Keep the first three shores around the fourth. All six pairs have
   // separate channels, including the two curved outer passages.
   const [x,y]=[[220,140],[500,660],[780,140],[500,400]][i];
   point.set(r,rect(x,pad+y,x===500?360:330,184));
  }else if(triangular){
   const angle=(i-1)*Math.PI*2/3;
   const y=tracing?(i===1?518:132):pad+inner*(.423+.337*Math.cos(angle));
   point.set(r,rect(500+Math.sin(angle)*(m?250:295),y,m?308:382,m?190:tracing?196:245));
  }else{
   const y=150+300*Math.floor(i/2);
   point.set(r,rect(i%2?752:248,pad+y+(y>split?gap:0),350,220));
  }
 });
 if(m)uncharted.forEach((r,i)=>{
  const j=i-topCount-sideCount;
  if(i>=topCount&&j<0){point.set(r,rect(i===3?130:870,pad+inner*.65,190,138));return}
  const top=i<topCount,row=top?0:Math.floor(j/3), count=top?topCount:Math.min(3,m-topCount-sideCount-row*3);
  point.set(r,rect(500+((top?i:j)%3-(count-1)/2)*(count===2?465:322),top?84:bottom+74+row*158,259,121));
 });
 // Crossing controls get unique berths along the central channel. Dense
 // collections can use the additional, wrapping key attached to the map.
 const berths=Array.from({length:2*rows-1},(_,i)=>pad+150*(i+1));
 return {point,height,triangular,central,pad,hubY,berths};
}
function summits(qs){
 const n=qs.length,cols=n<=4?2:Math.ceil(Math.sqrt(n*1.32)),rows=Math.ceil(n/cols);
 return qs.map((q,i)=>{
  const row=Math.floor(i/cols),nRow=Math.min(cols,n-row*cols);
  const x=(i%cols-(nRow-1)/2)*(n<=4?170:Math.min(166,295/nRow));
  const y=(row-(rows-1)/2)*(n<=4?112:Math.min(116,197/rows));
  return {...q,order:i,x:x+(i%2?2:-3),y:y+[2,-7,4,-2][i%4],size:Math.min(1,1.99/cols,2.22/rows)};
 });
}
const pos=(x,y,h)=>`left:${x/10}%;top:${y*100/h}%`;
const shipAndRose=`<g transform="translate(-21 90)">${seaRose()}</g>${vessel}`;
function frame(h,art,controls,cl=''){
 return `<div class="chart-frame ${cl}" style="aspect-ratio:1000/${h}"><svg class="chartsvg" viewBox="0 0 1000 ${h}" aria-hidden="true">${chartWater}${art}</svg>${controls}</div>`;
}
function tenCurve(a,b){
 const midX=(a.x+b.x)/2,midY=(a.y+b.y)/2;
   const sameRow=Math.abs(a.y-b.y)<12;
   const bend=sameRow?(a.y<430?1:-1)*Math.abs(b.x-a.x)*.43:0;
   const viaX=sameRow?midX:500;
   const offset=!sameRow&&Math.abs(a.x-b.x)>500?(midY<350?50:midY>510?-50:0):0;
   // Long routes turn toward the center before passing either middle pair.
   return Math.abs(a.y-b.y)>300
    ?`M${a.x} ${a.y} C500 ${a.y} 500 ${b.y} ${b.x} ${b.y}`
    :`M${a.x} ${a.y} Q${viaX} ${midY+bend+offset} ${b.x} ${b.y}`;
}
// Routes are editorial sequences, separate from a claim of influence.
paths.route='M6 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm17-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6 17h10a2.5 2.5 0 1 0 0-5H8a2.5 2.5 0 1 1 0-5h9';
const pathRegions=new Map(regions.map(r=>[r.id,r]));
const readingPaths=new Map();
for(const q of Object.values(Q).filter(q=>q.path).sort((a,b)=>a.path.ordinal-b.path.ordinal||a.path.step-b.path.step)){
 const key=q.path.key;
 if(!readingPaths.has(key))readingPaths.set(key,[]);
 readingPaths.get(key).push(q);
}
// A shorter edition can omit one of the stops.
for(const [key,steps] of readingPaths)if(steps.length!==3||regions.length!==10)readingPaths.delete(key);
const waypoint=q=>'paths/'+q.path.key+'/'+q.path.step;
const pathChoices=new Map();
let lastStop;
function pathState(key,number){
 const steps=readingPaths.get(key)||readingPaths.values().next().value;
 const q=steps.find(q=>q.path.step===Number(number))||steps[0];
 return {steps,q,guide:steps[0].path,k:q.path.who,anchor:pathRegions.get(q.parent_problem)};
}
function pathMenu(s){
 return `<label class="select pathMenu"><select aria-label="Reading path" data-pick="paths" class="input">${wrap([...readingPaths.values()],([q])=>`<option value="${waypoint(q)}" ${q.path.key===s.guide.key?'selected':''}>${html(q.path.label)}</option>`)}</select>${icon('down',15)}</label>`;
}
// In the ten-island layout two individually clear crossings can double back
// over each other. Give these approaches different tangents at their shared
// island. Other itineraries keep the normal channel for that pair.
const approaches={
 'power/language/coherence':['C500 324 500 455','Q500 530'],
 'self/knowledge/coherence':['Q665 183','C450 380 500 744'],
 'virtue/knowledge/order':['C540 536 530 330'],
 'order/suffering/virtue':['Q370 430']
};
function pathLegs(steps,point){
 const route=steps.map(q=>pathRegions.get(q.parent_problem));
 const bends=approaches[route.map(r=>r.key).join('/')];
 return route.slice(1).map((r,i)=>{
  const a=point.get(route[i]),b=point.get(r);
  return bends?.[i]?`M${a.x} ${a.y} ${bends[i]} ${b.x} ${b.y}`:tenCurve(a,b);
 });
}
function pathChart({steps,q}){
 const {point,height:h}=geography(false);
 const route=steps.map(item=>pathRegions.get(item.parent_problem));
 let art='',controls='';
 for(const d of pathLegs(steps,point)){
  art+=`<path d="${d}" fill="none" stroke="#ffda92" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 9" opacity=".95"/>`;
 }
 for(const [r,p] of point){
  const i=route.indexOf(r),current=q===steps[i],lit=i!==-1;
  const label=lit?(i+1)+' · '+r.land+' · '+steps[i].study.title:'Explore '+r.land;
  art+=`<g opacity="${current?1:lit?.88:.25}">${chartIsland(r,p)}</g>`;
  const go=lit?waypoint(steps[i]):r.key;
  controls+=`<button class="island-button ${lit?'inPath':'offPath'}" style="${pos(p.x,p.y,h)};width:${p.w/10}%;height:${p.h*93/h}%;--region:${r.ink}" data-go="chart:${go}" data-isle="${r.i}" title="${html(label)}" aria-label="${html(label)}" ${current?'aria-current="step"':''}><span>${lit?`<strong>${i+1}</strong>`:''}<i>${html(r.land).replace(' &amp; ',' &amp;<br>')}</i><b>${html(r.mini)}</b></span></button>`;
 }
 return frame(h,art,controls,'multi ten guided');
}
function perspectiveText({q,guide},choice){
 return q.path.responses?.[choice]||guide.options[choice]?.[1]||'';
}
function pathReflection(state){
 const {q,guide}=state,choice=pathChoices.get(guide.key),final=q.path.step===3;
 return `<section class="reflection" aria-label="Personal reflection">
 <div class="smallcap">${final?'Revisit your answer':q.path.step===1?'Your starting point':'From the first stop'}</div><p>${html(guide.prompt)}</p>
 <div class="responseOptions" role="group" aria-label="${html(guide.prompt)}">${wrap(guide.options,([title],i)=>`<button data-go="reflect:${guide.key}:${i}" aria-pressed="${choice===i}">${html(title)}</button>`)}</div>
 <p class="rethink" aria-live="polite">${html(perspectiveText(state,choice))}</p>
 ${final?`<p class="closingPrompt">${html(guide.finish)}</p>`:''}</section>`;
}
function toggleAnswer(answers,key,value){
 if(answers.get(key)===value)answers.delete(key);
 else answers.set(key,value);
 return answers.get(key);
}
function choosePerspective(key,value){
 const state=chartState();
 if(state.guide?.key!==key||!state.guide.options[value])return;
 const choice=toggleAnswer(pathChoices,key,value);
 for(const button of document.querySelectorAll('.responseOptions button'))button.setAttribute('aria-pressed',String(button.dataset.go==='reflect:'+key+':'+choice));
 $('.rethink').textContent=perspectiveText(state,choice);
}
// A shared scene only reads the two perspectives. It never rewrites them.
const exerciseChoices=new Map();
const revisiting=new Map();
function pathExercise(key){
 const guide=readingPaths.get(key)[0].path,d=guide.exercise;
 const earlier=readingPaths.get(d.prior)[0].path;
 for(const part of [earlier.key,key])revisiting.set(part,key);
 const a=pathChoices.get(d.prior),b=pathChoices.get(key);
 const active=exerciseChoices.get(key);
 const challenge=d.challenges[a]?.[b]||d.open;
 return `<section class="workshop minutes">
 <h3>${html(d.title)}</h3><p>${html(d.scenario)} ${html(d.procedures[b]||d.unset)} ${html(d.result)}</p>
 <blockquote class="scenario">“${html(d.entry)}”</blockquote>
 <p>${html(d.question)}</p>
 <div class="choices" role="group" aria-label="${html(d.question)}">${wrap(d.lines,([text],i)=>`<button aria-pressed="${i===active}" data-go="minutes:${key}:${i}"><i aria-hidden="true"></i>${html(text)}</button>`)}</div>
 <div class="response" aria-live="polite">${html(d.lines[active]?.[1]||'')}</div>
 <h4>Back to the two paths</h4>
 <p>${html(challenge)}</p>
 ${wrap([earlier,guide],g=>line('chart:'+waypoint(readingPaths.get(g.key)[0]),g.label,g.options[pathChoices.get(g.key)]?.[0]||'Try the first stop'))}
 </section>`;
}
function chooseEntry(key,value){
 const d=readingPaths.get(key)?.[0].path.exercise;
 if(!d?.lines[value]||stack.at(-1)?.path!=='exercise:'+key)return;
 const choice=toggleAnswer(exerciseChoices,key,value);
 for(const button of document.querySelectorAll('.minutes .choices button'))button.setAttribute('aria-pressed',String(button.dataset.go==='minutes:'+key+':'+choice));
 $('.minutes .response').textContent=d.lines[choice]?.[1]||'';
}
function pathCompare(q){
 if(!q.path||!readingPaths.has(q.path.key))return 'compare';
 const answers=qAnswers(q),index=k=>answers.findIndex(p=>p.held_by===k);
 const a=index(q.path.who),b=index(q.path.peer);
 return a>=0&&b>=0?'compare:'+a+':'+b+':'+q.id:'compare';
}
function pathActions({q,guide,steps}){
 const {next,previous}=q.path;
 const another=[...readingPaths.values()][(guide.ordinal+1)%readingPaths.size][0];
 const first='chart:'+waypoint(steps[0]),forward='chart:'+waypoint(another);
 const crossing=!next&&guide.continuation?.key===another.path.key;
 const closing=!next&&guide.exercise;
 const revisit=revisiting.get(guide.key);
 const action=next?btn('chart:'+waypoint(Q[next]),'Next · '+Q[next].study.title)
  :crossing?btn(forward,'Continue · '+another.path.label)
  :closing?btn('exercise:'+guide.key,'Try the final case · '+closing.title)
  :btn(first,'Back to the start');
 return `${crossing?`<p class="handover">${html(guide.continuation.lead)}</p>`:''}
 <div class="pathMove">${previous?`<button class="square" aria-label="Previous stop" data-go="chart:${waypoint(Q[previous])}">${icon('left')}</button>`:''}${action}</div>
 ${!closing&&revisit?line('exercise:'+revisit,'Return to the final case',readingPaths.get(revisit)[0].path.exercise.title):''}
 ${closing||crossing?line(first,'Back to the start',guide.label):''}
 ${!next&&!crossing?line(forward,'Next path',another.path.label):''}`;
}
function pathPanel(state){
 const {q,steps,guide}=state,d=q.path,answers=qAnswers(q),p=answers.find(p=>p.held_by===d.who);
 const pair=pathCompare(q);
 return `<div class="pathPanel">
 <div class="stopTabs" role="group" aria-label="Stops on this path">${wrap(steps,(item,i)=>`<button data-go="chart:${waypoint(item)}" aria-current="${item===q?'step':'false'}"><small>0${i+1}</small> ${html(pathRegions.get(item.parent_problem).mini)}</button>`)}</div>
 <h2 tabindex="-1" id="stopTitle">${html(q.study.title)}</h2>
 <p class="linkThought">${html(d.bridge)}</p>
 <p>${html(q.study.scenario)}</p>
 <button class="pathReader" data-go="${target(p.id)}">${portrait(d.who)}<span>${html(name(d.who))}<small>Read the argument</small></span>${icon('right',16)}</button>
 <p>${html(p.application)}</p>
 <div class="pathTools">${line(pair,'Compare with '+name(d.peer))}${line('question:'+q.id,q.label)}</div>
 ${pathReflection(state)}
 ${pathActions(state)}
 </div>`;
}


const layerKeys=['problems',...(readingPaths.size?['paths']:[]),'concepts','thinkers','lineages'];
const topicMatches=(layer,id)=>regions.filter(r=>r[layer]?.includes(id));
const across=(layer)=>Object.keys(layer==='concepts'?C:F).filter(k=>topicMatches(layer,k).length>1).sort(byName);
const statusLine=(r,k)=>r.people.includes(k)?'Argument':'Context only';
const peer=(r,k)=>r.a===k?r.b:r.a;
const peers=(i,k)=>relations.filter(r=>r.topic===i&&(r.a===k||r.b===k));

const lineageIds=i=>uni([...regions[i].thinkers,...relations.filter(r=>r.topic===i).flatMap(r=>[r.a,r.b])]).sort(byName);
const lineageRegions=k=>regions.filter(r=>r.thinkers.includes(k)||peers(r.i,k).length);
function lineageHome(k,preferred){
 const matches=lineageRegions(k);
 return matches.find(r=>r===preferred)||matches.find(r=>r.i===topicIdx&&peers(r.i,k).length)
   ||matches.find(r=>peers(r.i,k).length)||matches[0];
}
function chartState(){
 const [key,slug,person,more,num]=location.hash.slice(1).split('?')[0].split('/');
 const state={active:key==='map',layer:layerKeys.includes(slug)?slug:'problems'};
 const {layer}=state;
 if(layer==='paths')return {...state,...pathState(person,more)};
 if(layer==='lineages'){
  const region=regions.find(r=>r.key===person)||regions[topicIdx]||regions[0];
  const ids=lineageIds(region.i),k=ids.find(id=>short(id)===more)||ids.sort((a,b)=>peers(region.i,b).length-peers(region.i,a).length)[0];
  const edges=peers(region.i,k),neighbors=uni(edges.map(e=>peer(e,k)));
  const relation=edges.find(e=>e.e.id===num||e.records?.some(rec=>rec.id===num)||e.idx===Number(num))||edges.find(e=>e.type==='documented')||edges[0];
  return {...state,region,k,edges,neighbors,relation};
 }
 if(layer!=='problems'){
  const ids=Object.keys(layer==='concepts'?C:F);
  const k=ids.find(k=>short(k)===person)||ids.find(id=>short(id)===(layer==='concepts'?'substance':'zhuangzi'))||ids[0];
  const match=topicMatches(layer,k);
  return {...state,k,match,anchor:match.find(r=>r.key===more)};
 }
 const region=regions.find(r=>r.key===slug),pass=crossings.find(p=>p.key===slug),plan=uncharted.find(r=>r.key===slug);
 const k=pass?.people.find(id=>short(id)===person)||pass?.people[0];
 return {...state,region,plan,pass,k,showPlans:!pass&&slug!=='charted'};
}
function detailChart(r){
 const slots=summits(r.qs),many=slots.length>4;
 const art=chartIsland(r,rect(500,338,812,500));
 const controls=(!many&&slots.length>2?`<span class="zoom-name">${html(r.land)}</span>`:'')+wrap(slots,q=>{
  const label=html(q.title),tiny=many||q.title.length>19;
  const caption=tiny?String(q.order+1):q.title==='Reality of change'?'<span class="wide-word">Reality of change</span><span class="small-word">Change</span>':label;
  return `<button data-go="question:${q.id}" title="${html(name(q.id))}" style="${pos(500+q.x*812/398,338+q.y*500/256,670)}" class="summit ${q.y<0?'upper':'lower'} ${tiny?'numbered':''} ${q.id===qid?'reading':''}" aria-label="${html(name(q.id))}, ${countText(q.positions.length,'perspective')}"><span>${q.id===qid?readingPin:''}${caption}</span></button>`;
 });
 return frame(670,art,controls,'zoom');
}
function drawChart(state){
 const {region,layer,k,match,pass,plan,showPlans}=state;
 if(layer==='paths')return pathChart(state);
 if(layer==='lineages')return lineageChart(state);
 if(region)return detailChart(region);
 const tracing=layer!=='problems';
 const {point,height:h,ten,triangular,central,pad,hubY,berths}=geography(showPlans,tracing);
 const lit=r=>plan?r===plan:pass?r===pass.a||r===pass.b:tracing?match.includes(r):true;
 const plans=showPlans&&uncharted.length>0;
 let art=central?`<g transform="translate(0 ${pad})">${shipAndRose}</g>`:triangular&&plans?shipAndRose:'',controls='',overflow='';
 if(ten&&!tracing&&!pass){
  art+=`<g transform="translate(397 -206)">${seaRose()}</g>`;
  controls+=`<span class="lake-name" style="${pos(500,485,h)}" aria-hidden="true">Philosopher Lake</span>`;
 }
 if((triangular||central)&&!tracing){
  controls+=`<span class="lake-name" style="${pos(500,central?pad+183:plans?405:322,h)}" aria-hidden="true">Philosopher Lake</span>`;
 }
 if(tracing){
  for(const r of match){
   const {x,y}=point.get(r),contextual=layer==='thinkers'&&!r.people.includes(k);
   const path=ten?`M500 ${hubY} Q${x===500?500:x<500?380:620} ${y} ${x} ${y}`:regions.length<=4?`M500 ${hubY}L${x} ${y}`:`M500 ${hubY}V${y}H${x}`;
   art+=`<path d="${path}" fill="none" stroke="${contextual?'#a7b7ae':'#fed287'}" stroke-width="3" stroke-dasharray="${contextual?'3 8':'11 6'}"/>`;
  }
  controls+=`<button class="hub ${layer}" style="${pos(500,hubY,h)}" data-go="${layer==='thinkers'?'person':'concept'}:${k}" aria-label="Open ${html(name(k))}" title="${html(name(k))}">${layer==='thinkers'?portrait(k):icon('idea',20)}<span class="hub-name">${html(name(k))}</span></button>`;
 }
 if(!tracing&&!plan)for(const c of crossings){
  const a=point.get(c.a),b=point.get(c.b),midY=(a.y+b.y)/2,midX=(a.x+b.x)/2;
  let x=500,y,path;
  if(ten){
   path=tenCurve(a,b);
  }else if(central||triangular){
   const horizontal=a.y===b.y;
   if(central){
    const outer=!horizontal&&c.b.i!==3;
    x=outer?(midX<500?138:862):midX;
    y=midY-(horizontal?52:0);
   }else{
    x=midX+(horizontal?0:Math.sign(midX-500)*(plans?83:132));
    y=midY+(horizontal?-24:plans?0:22);
   }
   path=`M${a.x} ${a.y} Q${2*x-midX} ${2*y-midY} ${b.x} ${b.y}`;
  }else{
   berths.sort((u,v)=>Math.abs(u-midY)-Math.abs(v-midY));
   y=berths.shift();
   path=`M${a.x} ${a.y} H500 V${y??midY} V${b.y} H${b.x}`;
  }
  art+=`<path class="passage${ten&&pass===c?' chosen':''}" data-passage="${c.key}" d="${path}" stroke="${!pass||pass===c?'#edcb8a':'#82765e'}" stroke-width="2.6" stroke-dasharray="5 8" stroke-linecap="round" fill="none"/>`;
  const marker=`<button aria-label="Shared thinkers across ${html(c.label)}" title="${html(c.label)}" class="crossing ${pass===c?'lit':''}" ${y===undefined?'':`style="${pos(x,y,h)}"`} data-go="chart:${c.key}">${icon('join',20)}${y===undefined?`<span>${html(c.label)}</span>`:''}</button>`;
  if(y===undefined)overflow+=marker;
  else controls+=marker;
 }
 for(const [r,p] of point){
  const hot=lit(r),selected=plan===r,trace=tracing&&hot;
  art+=`<g opacity="${hot?1:r.planned?.64:.32}">${chartIsland(r,p)}</g>`;
  const title=r.planned?'Uncharted · '+r.land:'Explore '+r.land+(r.i===topicIdx?', current reading':'');
  const caption=`<i>${ten?html(r.land).replace(' &amp; ',' &amp;<br>'):html(r.land)}</i><b>${html(r.mini)}</b>`;
  const dest=trace?'stop:'+layer+':'+k+':'+r.i:'chart:'+r.key;
  const n=trace&&layer==='concepts'?matchingQuestions(r,k).length:0;
  const info=!trace?'':layer==='thinkers'?statusLine(r,k):n?countText(n,'question'):'Definition';
  const hitHeight=p.h*((central||triangular&&plans)&&!r.planned?72:93)/h;
  controls+=`<button class="island-button ${r.planned?'shore':''} ${!hot?'faded':''} ${selected?'selected-land':''} ${trace?'on-route':''}" style="${pos(p.x,p.y,h)};width:${p.w/10}%;height:${hitHeight}%;--region:${r.ink||'#e6c688'}" data-go="${dest}" aria-label="${html(trace?r.land+' · '+info:title)}" title="${html(r.land)}" data-isle="${r.i}" ${info==='Context only'?'data-context':''}><span>${r.i===topicIdx&&!tracing?readingPin:''}${caption}${info?`<small>${info}</small>`:''}</span></button>`;
 }
 if(ten){
  const routes=overflow?`<details class="routeKey"><summary>${icon('join',17)} Shared thinkers · ${crossings.length} crossings</summary><div class="overflow-passages">${overflow}</div></details>`:'';
  return frame(h,art,controls,'multi ten '+(tracing?'tracing':''))+routes;
 }
 return frame(h,art,controls,(plans?'expanded ':'')+(tracing?'tracing ':'')+(!triangular?'multi':''))+(overflow?`<div class="overflow-passages">${overflow}</div>`:'');
}
function crossingButton(c){
 return `<button class="path-row" data-go="chart:${c.key}"><span class="party" aria-hidden="true">${wrap(c.people.slice(0,3),id=>portrait(id))}</span><span>${html(c.label)}<small>${countText(c.people.length,'shared thinker')}</small></span>${icon('right',16)}</button>`;
}
function overviewPanel(){
 return `<h2>Charted regions</h2>${wrap(regions,r=>`<button class="atlas-region" data-go="chart:${r.key}" style="--region:${r.ink}">${icon(r.mark,24)}<span>${html(r.land)}<small>${countText(r.qs.length,'question')} · ${countText(r.people.length,'thinker')}</small></span>${icon('right',16)}</button>`)}
 ${uncharted.length?`<details class="future-list"><summary>Uncharted shores (${uncharted.length})</summary>${wrap(uncharted,r=>line('chart:'+r.key,r.land,'Planned'))}</details>`:''}
 ${crossings.length?'<h2 class="subheading">Shared thinkers</h2>':''}${crossings.length>9?`<details class="future-list"><summary>All ${crossings.length} crossings</summary>${wrap(crossings,crossingButton)}</details>`:wrap(crossings,crossingButton)}
 <button class="whole archive-link" data-go="archive">${icon('book')}Browse reading archive</button>`;
}
const overviewControl=`<button class="whole" data-go="chart:all">${icon('chart',18)}Whole map</button>`;
const archiveButton=r=>btn('archive:'+r.i,ATLAS[r.i].caseEdition===true?'Case readings':'Original readings');
function regionPanel(r){
 const start=ATLAS[r.i].questions[0];
 return `${overviewControl}<h2>${html(r.land)}</h2><p>${html(r.desc)}</p>
 ${start.study?.scene?line('case:'+start.id,start.study.scene.title,'Start the three-part case','caseEntry'):''}
 <div class="regionqs">${wrap(r.qs,(q,i)=>line('question:'+q.id,(r.qs.length>4||q.title.length>19?(i+1)+'. ':'')+name(q.id),countText(q.positions.length,'perspective')+(q.id===qid?' · Reading now':''),q.id===qid?'current':''))}</div>
 <div class="controls">${archiveButton(r)}${btn('chart:'+layerPath('lineages',{region:r}),'Trace lineages')}</div>
 ${crossings.some(c=>c.a===r||c.b===r)?'<h3>Shared thinkers</h3>':''}${wrap(crossings.filter(c=>c.a===r||c.b===r),crossingButton)}`;
}
function passPanel(c,k){
 const stops=wrap([c.a,c.b],r=>{
  const qs=r.qs.filter(q=>q.positions.some(p=>p.held_by===k));
  const p=qs[0].positions.find(p=>p.held_by===k);
  return `<section class="stop" style="--region:${r.ink}"><button class="stop-region" data-go="chart:${r.key}">${icon(r.mark,18)}${html(r.land)}</button>
   ${wrap(qs,q=>line('question:'+q.id,name(q.id),words(p),q.id===qid?'current':''))}
   <button class="argument-from-map" aria-label="Read the argument by ${html(name(k))} about ${html(r.land)}" data-go="person:${k}:${p.id}">${icon('book',16)}Read the argument</button></section>`;
 });
 return `${overviewControl}<h2>${html(c.label)}</h2>
 <div class="pass-tabs">${wrap(c.people,id=>`<button data-go="chart:${c.key}/${short(id)}" aria-label="${html(name(id))}" aria-pressed="${k===id}">${portrait(id)}<span>${html(name(id).split(' ').at(-1))}</span></button>`)}</div>
 <p class="bridge-text" aria-live="polite">${html(c.b.i<3&&chartStories[short(k)]||'Read '+name(k)+' on '+c.a.mini.toLowerCase()+' and '+c.b.mini.toLowerCase()+'. Where does the argument change?')}</p>${stops}`;
}

function archive(i='all'){
 const entries=i==='all'?ATLAS:[ATLAS[i]];
 return `<h3>Reading archive</h3><p>Explore the profiles and readings for each topic.</p>${topicTabs('archive',i,true)}
 ${wrap(entries,s=>`<h4>${html(s.problem.label)}${s.caseEdition===true?' · Case readings':''}</h4><p>${html(s.problem.why_it_recurs||s.problem.summary)}</p>
 ${s.caseEdition===true?'':`<p class="controls"><a href="https://ppeck.me/demo/philosophy-atlas/${s.slug}/index.html" target="_blank" rel="noopener">Original topic and illustrations on ppeck.me</a></p>`}
 <div class="people">${wrap(s.philosophers.map(f=>f.id).sort(byName),id=>`<button class="row" data-go="dossier:${id}:${ATLAS.indexOf(s)}">${portrait(id)}<span><span class="title">${html(name(id))}</span><small>${s.longforms.some(m=>m.attached_to?.includes(id))?countText(s.longforms.filter(m=>m.attached_to?.includes(id)).length,'section'):'Profile'}</small></span></button>`)}</div>`)}`;
}
function planPanel(plan){
 return `${overviewControl}<div class="smallcap">Uncharted · Planned region</div><h2>${html(plan.land)}</h2><p class="preview-q">${html(plan.prompt)}</p>
 <p>This shore marks a proposed area of study. Its questions and arguments have yet to be charted.</p>
 ${ALL[plan.read]?`<h3>Related reading</h3>${line(target(plan.read),name(plan.read),Q[plan.read]?'Available question':'Available profile')}`:''}
 <h3>Other uncharted shores</h3>${wrap(uncharted.filter(x=>x!==plan),r=>line('chart:'+r.key,r.land))}`;
}
function matchingQuestions(r,k){
 return r.qs.filter(q=>Q[q.id].uses_concepts?.includes(k)||q.positions.some(p=>p.uses_concepts?.includes(k)));
}
function stopContent(layer,k,r,full=false){
 const thinker=layer==='thinkers', s=ATLAS[r.i],concept=s.concepts.find(c=>c.id===k);
 const qs=thinker?r.qs.filter(q=>q.positions.some(p=>p.held_by===k)):matchingQuestions(r,k);
 const ps=s.positions.filter(p=>thinker?p.held_by===k:p.uses_concepts?.includes(k));
 const writers=uni(ps.map(p=>p.held_by));
 return `<section class="stop" style="--region:${r.ink}">
 <button class="stop-region" data-go="chart:${r.key}">${icon(r.mark,17)}${html(r.land)}</button>
 ${thinker?!ps.length?'<p>Context only. This profile has no argument recorded in this region.</p>':`<p>${html(words(ps[0]))}</p>`:`<p>${html(concept?.summary||C[k].summary)}</p>`}
 ${wrap(qs,q=>line('question:'+q.id,name(q.id),thinker?'':conceptRoute(q,k),q.id===qid?'current':''))}
 ${thinker?`<button class="argument-from-map" data-go="person:${k}:@${r.i}">${icon('book',16)}${ps.length?'Read argument':'Read profile'}</button>`:
 writers.length?`<div class="trail-people">${wrap(writers,id=>`<button data-go="person:${id}:${ps.find(p=>p.held_by===id).id}">${portrait(id)}${html(name(id))}</button>`)}</div>`:''}
 ${full?`<div class="controls">${archiveButton(r)}${btn('chart:'+r.key,'Explore region')}${thinker?btn('chart:'+linePath(r,k),'Trace lineages'):''}</div>`:''}
 </section>`;
}
function picker(label,groups,value,key){
 return `<label class="select chart-select"><span>${html(label)}</span><select class="input" data-pick="${key}">${wrap(groups.filter(([,g])=>g.length),([group,g])=>`<optgroup label="${html(group)}">${wrap(g,([v,t])=>`<option value="${v}" ${value===v?'selected':''}>${html(t)}</option>`)}</optgroup>`)}</select>${icon('down',17)}</label>`;
}
const conceptNotes={
 substance:'What stays the same as things change? Ask it of a statue, then of a person.',
 becoming:'Follow the idea of becoming from the flow of events to the question of a lasting self.',
 dependent_origination:'If things arise only under certain conditions, does the person who changes depend on conditions too?',
 emptiness:'Consider what a lack of fixed essence means for change and for our attachment to a self.'
};
function tracePanel(state){
 const {layer,k,match}=state,isPerson=layer==='thinkers',ids=Object.keys(isPerson?F:C).sort(byName);
 const shared=across(layer),toOptions=ids=>ids.map(id=>[layer+'/'+short(id),name(id)]);
 const note=isPerson?chartStories[short(k)]||(match.length===1?F[k].summary:countText(match.length,'region')+' · Open a question to see how the argument changes.'):conceptNotes[short(k)];
 return `${picker(isPerson?'Choose a thinker':'Choose a concept',[['Across regions',toOptions(shared)],['In one region',toOptions(ids.filter(x=>!shared.includes(x)))]],layer+'/'+short(k),layer)}
 <div class="spread trace-heading"><h2>${html(name(k))}</h2>${pin(k)}</div>
 ${note?`<p>${html(note)}</p>`:''}
 <button class="whole open-entry" data-go="${isPerson?'person':'concept'}:${k}${isPerson&&state.anchor?':@'+state.anchor.i:''}">${icon(isPerson?'book':'idea',17)}${isPerson?'Open profile':'Explore related concepts'}</button>
 ${wrap(match,r=>stopContent(layer,k,r))}`;
}
const evidence={
 documented:['Documented','#f0cc83',''],pending:['Documentation pending','#dfb7a7','5 6'],report:['Later testimony','#f0cc83','8 4'],
 interpretation:['Interpretation','#a4d3bd','12 6'], inference:['Inferred','#bcbce3','10 6 2 6'],parallel:['Parallel','#aad7ef','2 8']
};
const evidenceKey=e=>e.type==='documented'&&!e.e.source_refs?.length?'pending':e.type;
const description=e=>e.type==='parallel'?'Parallel · No contact assumed':html(e.label)+' · '+evidence[evidenceKey(e)][0];
const linePath=(r,k,e)=>'lineages/'+r.key+'/'+short(k)+(e?'/'+(e.e.id||e.idx):'');
function lineageChart({region:r,k,neighbors,relation,edges}){
 if(!k)return detailChart(r);
 const n=neighbors.length,dense=n>6,cy=dense?132:390,h=dense?335+285*Math.ceil(n/3):880;
 let art=`<g stroke="#cfb374" fill="none" opacity=".24"><circle cx="500" cy="${cy}" r="132"/><circle cx="500" cy="${cy}" r="142" stroke-dasharray="3 10"/><ellipse cx="500" cy="${cy}" rx="339" ry="282" stroke-dasharray="4 10"/></g>`;
 const node=(id,x,y,cl,go,aux)=>`<button class="star ${cl}" title="${html(name(id))}" data-go="${go}" style="${pos(x,y,h)}" aria-label="${html(name(id))} · ${html(aux)}">${portrait(id)}<span>${html(name(id))}</span></button>`;
 let buttons=node(k,500,cy,'primary','person:'+k+':@'+r.i,'Open profile');
 neighbors.forEach((id,j)=>{
  // A six-point orbit leaves room for a two-line caption at phone widths.
  // Larger families branch into rows instead of reducing the tap targets.
  const a=n===5?(j+(j>=3?1:0))*Math.PI/3-Math.PI/2:
     2*Math.PI*j/n+(n===6?Math.PI/6:n%2?-Math.PI/2:0);
  const x=dense?180+320*(j%3):500+340*Math.cos(a);
  const y=dense?422+285*Math.floor(j/3):cy+282*Math.sin(a);
  const selected=peer(relation,k)===id, edge=selected?relation:edges.find(e=>peer(e,k)===id);
  const [,ink,dash]=evidence[evidenceKey(edge)];
  art+=`<path d="M500 ${cy}${dense?`V337H${x}V${y}`:`L${x} ${y}`}" stroke="${ink}" stroke-width="${selected?5:3}" opacity="${selected?1:.66}" fill="none" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
  buttons+=node(id,x,y,selected?'lit':'','chart:'+linePath(r,k,edge),edge.label);
 });
 return frame(h,art,buttons,'star-chart');
}
function lineagePanel({region:r,k,edges,relation:e}){
 // Preserve the focus when this profile occurs in the selected region,
 // including contextual profiles that have no pair recorded there.
 const nearby=k?lineageRegions(k):[],others=regions.filter(a=>!nearby.includes(a));
 const filters=picker('Region',[
   ['With '+name(k),nearby.map(a=>[linePath(a,k),a.land])],
   ['Other regions · change thinker',others.map(a=>['lineages/'+a.key,a.land])]
 ],k?linePath(r,k):'lineages/'+r.key,'location');
 const ids=lineageIds(r.i);
 const focus=ids.length?picker('Focus on',[['Thinkers',ids.map(id=>[linePath(r,id),name(id)])]],linePath(r,k),'focus'):'';
 const selectors=`<div class="twin">${filters}${focus}</div>`;
 const additional=`<button class="whole archive-link" data-go="net:${r.i}">${icon('idea')}Concept and school connections</button>
 <button class="whole archive-link" data-go="links:${r.i}">${icon('grid')}All relationships in this region</button>`;
 const contextOnly=k&&!r.people.includes(k)?`<p>Context only. No argument by ${html(name(k))} is recorded in this region.</p>`:'';
 if(!e)return selectors+(k?`<h2>${html(name(k))}</h2>${contextOnly}<p>No connections to other thinkers are charted for this profile in ${html(r.land)}.</p>${btn('person:'+k+':@'+r.i,'Read profile')}`:'<p>No thinkers have been charted here yet.</p>')+additional;
 const other=peer(e,k),common=e.type==='parallel'||e.label==='Opposition';
 const note=connectionText(e)||meanings[e.type];
 return `${selectors}${contextOnly}
 <div class="category" style="--level:${evidence[evidenceKey(e)][1]}">${description(e)}</div>
 <h2>${html(name(e.a))} ${common?'&amp;':'and'} ${html(name(e.b))}</h2><p>${html(note)}</p>
 ${typeof edgeEvidence==='function'?edgeEvidence(e):''}
 <div class="controls">${btn('pair:'+e.idx,'Arguments and sources')}${btn('chart:'+linePath(r,other,e),'Follow '+name(other))}</div>
 ${sourceTrail(pFor(k,r.i)?.id)}
 <h3>Connections to ${html(name(k))}</h3>
 ${wrap(edges,edge=>`<button class="edge-row" data-go="chart:${linePath(r,k,edge)}" aria-pressed="${edge===e}">${portrait(peer(edge,k))}<span>${html(name(peer(edge,k)))}<small>${description(edge)}</small></span>${edge===e?icon('check',16):''}</button>`)}
 ${additional}`;
}

paths.idea='M8 17h8m-7 4h6M8 16c0-3-3-3-3-8a7 7 0 1 1 14 0c0 5-3 5-3 8M12 2V0';
paths.people='M6 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M2 20v-2a7 5 0 0 1 14 0v2m0-16a3 3 0 0 1 0 6m2 4q4 1 4 6';
paths.tree='M9 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M2 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0m14 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 8v4H5v4m7-4h7v4';
const layers={
 paths:['Paths','route','Choose a reading path and follow its three numbered stops.'],
 problems:['Problems','chart','Choose a region, or follow a thinker across two regions.'],
 concepts:['Concepts','idea','Choose an idea to see which questions and thinkers draw on it.'],
 thinkers:['Thinkers','people','Follow one thinker across the atlas. Lit regions show where they appear.'],
 lineages:['Lineages','tree','Select a thinker to examine the connection, then follow it to another thinker.']
};
function mapKey(s){
 if(s.layer==='paths')return '<span>'+icon('route',17)+'Reading order</span><span>Each stop opens a case and a comparison.</span>';
 if(s.layer==='lineages')return wrap(uni(s.edges.map(evidenceKey)),type=>{
  const [label,ink,dash]=evidence[type];
  return `<span><svg viewBox="0 0 36 8" width="36" height="8" aria-hidden="true"><path d="M1 4H35" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${dash}"/></svg>${label}</span>`;
 });
 if(s.match)return `<span><i class="rings"></i>${countText(s.match.length,'linked region')}</span><span>${icon('book',17)}Select a lit region to read</span>`;
 const pinText=!s.region||s.region.i===topicIdx?`<span>${readingPin}Reading now</span>`:'';
 if(!s.region&&regions.length===10)return pinText+'<span><i class="rings"></i>One contour per perspective</span>';
 return pinText+'<span><i class="rings"></i>One contour per perspective</span>'+(s.region?'':`<span><i class="dotted"></i>Shared thinkers</span>`);
}
// Keep the last focus while visiting Problems or Concepts. Direct links to a
// profile carry the intended region so browser history can restore it too.
let focusPerson, focusRegion, focusConcept;
function layerPath(v,s){
 if(v==='problems')return 'all';
 if(v==='paths'){
  const q=s.q||lastStop||(Q[qid].path?Q[qid]:null);
  return q?waypoint(q):'paths/loss/1';
 }
 if(v==='concepts')return focusConcept?'concepts/'+short(focusConcept):v;
 if(v==='thinkers')return focusPerson?'thinkers/'+short(focusPerson)+(focusRegion?'/'+focusRegion.key:''):v;
 if(s.layer==='lineages'&&s.k)return linePath(s.region,s.k,s.relation);
 if(s.region&&!s.region.thinkers.includes(focusPerson))return 'lineages/'+s.region.key;
 if(focusPerson){
  const r=lineageHome(focusPerson,s.region||focusRegion);
  if(r)return linePath(r,focusPerson);
 }
 return v;
}
function mapPage(s){
 const {region,pass,plan,k,layer}=s;
 if(layer==='paths')lastStop=s.q;
 if(layer==='concepts')focusConcept=k;
 if(F[k]){
  focusPerson=k;
  focusRegion=region||s.anchor||(pass?[pass.a,pass.b].find(a=>a.i===topicIdx)||pass.a:null);
 }
 const intro=s.guide?.continuation?'Part 1 of 2 · Explore three kinds of loss before asking who can speak for others.'
  :s.guide?.exercise?'Part 2 of 2 · Follow three disputes, then decide what belongs in the harbor records.'
  :layer==='lineages'&&!s.edges.length?'Choose a region and a thinker to explore recorded connections.':layer!=='problems'?layers[layer][2]:region?'Choose a question to compare its answers.':plan?'An uncharted shore marks a planned topic.':pass?'Follow a thinker from one problem to the next.':layers.problems[2];
 const panel=layer==='paths'?pathPanel(s):s.match?tracePanel(s):layer==='lineages'?lineagePanel(s):region?regionPanel(region):plan?planPanel(plan):pass?passPanel(pass,k):overviewPanel();
 const from=location.hash.split('?from=')[1];
 const direct=s.guide&&!Object.hasOwn(Q,from);
 const back=direct?s.q:Q[qid],jumpLabel=direct?'Open question':'Resume reading';
 const global=layer==='problems'&&!region&&!pass&&!plan;
 return `<section class="wrap map-page${s.guide?' readingPath':''}" aria-labelledby="chart-title">
 <div class="map-heading"><div><h1 id="chart-title">${s.guide?html(s.guide.label):'Map of <em>questions</em>'}</h1><p>${intro}</p></div>
 <button class="btn return-reading" title="${html(back.label)}" aria-label="${jumpLabel} · ${html(back.label)}" data-go="question:${back.id}">${icon('book',18)}<span>${jumpLabel}</span></button></div>
 <div class="map-toolbar"><div class="layers" role="group" aria-label="Map layers">${wrap(layerKeys,v=>`<button aria-pressed="${layer===v}" data-go="chart:${layerPath(v,s)}">${icon(layers[v][1],18)}${layers[v][0]}</button>`)}</div>
 ${s.guide?pathMenu(s):''}
 ${global&&uncharted.length?`<button class="toggle-shores" aria-pressed="${s.showPlans}" data-go="chart:${s.showPlans?'charted':'all'}"><i></i>Uncharted shores</button>`:''}
 ${layer==='problems'&&!global?overviewControl:''}</div>
 <div class="map-sheet"><div class="map-left">
 <div class="chart" role="group" aria-label="Philosopher Lake · ${layers[layer][0]}">${drawChart(s)}</div>
 <div class="map-key">${mapKey(s)}</div></div>
 <aside class="atlas-panel" aria-label="Map details">${panel.replace(overviewControl,'')}</aside>
 </div></section>`;
}
let pendingFocus=null;
function afterNavigation(){
 const restore=pendingFocus;pendingFocus=null;
 const el=restore?.toolbar?$('.layers [aria-pressed="true"]'):restore?.picker?document.querySelector('[data-pick="'+restore.picker+'"]'):restore?.action?Array.from(document.querySelectorAll('[data-go]')).find(n=>n.dataset.go===restore.action):null;
 if(restore?.step&&$('#stopTitle')){
  $('#stopTitle').focus({preventScroll:true});$('#stopTitle').scrollIntoView({block:'nearest'});return;
 }
 if(restore?.stay){
  const top=$('.map-toolbar')?.getBoundingClientRect().top;
  if(!restore.picker&&top<50)window.scrollTo(0,0);
  (el||$('#main')).focus({preventScroll:true});
 }else{
  window.scrollTo(0,0);$('#main').focus({preventScroll:true});
 }
}
function goChart(page='all',pickerId){
 const {active,guide}=chartState();
 const changedPath=guide&&page.startsWith('paths/')&&page.split('/')[1]!==guide.key;
 const stay=active&&!dlg.open&&(!changedPath||!!pickerId);
 if(!active)focusPerson=focusRegion=focusConcept=undefined;
 closePane();
 const origin=!active||Object.hasOwn(Q,location.hash.split('?from=')[1]);
 const hash='map'+(page==='all'?'':'/'+page)+(origin?'?from='+qid:'');
 if(location.hash.slice(1)===hash)return;
 pendingFocus={step:stay&&!pickerId&&page.startsWith('paths/')&&!!document.activeElement?.closest?.('.pathPanel,.guided'),stay,picker:pickerId,toolbar:!!document.activeElement?.closest?.('.layers'),action:'chart:'+page};
 location.hash=hash;
}
document.addEventListener('change',event=>{
 const n=event.target;
 if(n.dataset?.pick)goChart(n.value,n.dataset.pick);
});
function markOnChart(node){
 const map=$('.chart');if(!map)return;
 const action=node?.closest?.('.atlas-panel [data-go], .chart button')?.dataset.go;
 const route=crossings.find(c=>action==='chart:'+c.key);
 for(const path of map.querySelectorAll('[data-passage]'))path.classList.toggle('active',path.dataset.passage===route?.key);
 for(const mark of map.querySelectorAll('button')){
   const hot=mark.dataset.go===action;
   if(hot!==mark.classList.contains('traced'))mark.classList.toggle('traced',hot);
   if(mark.dataset.isle)map.querySelector('#isle-'+mark.dataset.isle)?.classList.toggle('bright',hot||!!route&&[route.a.i,route.b.i].includes(+mark.dataset.isle));
 }
}
for(const kind of ['pointerover','focusin'])document.addEventListener(kind,event=>markOnChart(event.target));
for(const kind of ['pointerout','focusout'])document.addEventListener(kind,event=>markOnChart(event.relatedTarget));
if($('#main').dataset?.openMap&&!location.hash)location.hash='#map/'+$('#main').dataset.openMap;
render();
