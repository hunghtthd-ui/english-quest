/* English Quest: the site's code. Lessons come from the Google Sheet (or sample.js). */
{
const CFG = window.EQ_CONFIG || {};

/* ---------- Pictures ---------- */
const O='stroke="#16324d" stroke-width="2.5" stroke-linejoin="round"';
const P={
cat:`<g ${O}><path d="M22 44 L26 12 L44 30Z M78 44 L74 12 L56 30Z" fill="#f4a340"/><circle cx="50" cy="56" r="30" fill="#f4a340"/></g><circle cx="40" cy="52" r="4" fill="#16324d"/><circle cx="60" cy="52" r="4" fill="#16324d"/><path d="M46 62h8l-4 5z" fill="#e5484d"/><path d="M16 62h20M16 70h20M64 62h20M64 70h20" stroke="#16324d" stroke-width="2"/>`,
dog:`<g ${O}><ellipse cx="22" cy="48" rx="11" ry="22" fill="#7a4b2a"/><ellipse cx="78" cy="48" rx="11" ry="22" fill="#7a4b2a"/><circle cx="50" cy="52" r="28" fill="#c98b52"/><ellipse cx="50" cy="66" rx="14" ry="10" fill="#f1d3ae"/></g><circle cx="40" cy="48" r="4" fill="#16324d"/><circle cx="60" cy="48" r="4" fill="#16324d"/><ellipse cx="50" cy="61" rx="6" ry="4" fill="#16324d"/>`,
fish:`<g ${O}><path d="M70 50 L94 30 L94 70Z" fill="#ff8a3d"/><ellipse cx="46" cy="50" rx="32" ry="22" fill="#2f9be6"/><path d="M44 30 Q56 18 64 32" fill="#ff8a3d"/></g><circle cx="30" cy="45" r="5" fill="#fff"/><circle cx="30" cy="45" r="2.5" fill="#16324d"/>`,
bird:`<g ${O}><path d="M44 84v8M56 84v8" /><circle cx="50" cy="56" r="28" fill="#ffc93c"/><path d="M50 58 Q66 50 72 66 Q58 74 50 58Z" fill="#f4a340"/><path d="M20 50 L8 56 L20 60Z" fill="#ff6b5b"/></g><circle cx="34" cy="46" r="4" fill="#16324d"/>`,
frog:`<g ${O}><circle cx="34" cy="30" r="13" fill="#4cc26b"/><circle cx="66" cy="30" r="13" fill="#4cc26b"/><ellipse cx="50" cy="60" rx="38" ry="28" fill="#4cc26b"/></g><circle cx="34" cy="30" r="5" fill="#16324d"/><circle cx="66" cy="30" r="5" fill="#16324d"/><path d="M32 66 Q50 80 68 66" fill="none" stroke="#16324d" stroke-width="3" stroke-linecap="round"/>`,
bear:`<g ${O}><circle cx="24" cy="26" r="12" fill="#8a5a33"/><circle cx="76" cy="26" r="12" fill="#8a5a33"/><circle cx="50" cy="54" r="32" fill="#8a5a33"/><ellipse cx="50" cy="66" rx="15" ry="11" fill="#e0b78a"/></g><circle cx="38" cy="48" r="4" fill="#16324d"/><circle cx="62" cy="48" r="4" fill="#16324d"/><ellipse cx="50" cy="61" rx="6" ry="4" fill="#16324d"/>`,
teddy:`<g ${O}><circle cx="30" cy="20" r="10" fill="#b5793f"/><circle cx="70" cy="20" r="10" fill="#b5793f"/><ellipse cx="50" cy="72" rx="24" ry="22" fill="#b5793f"/><circle cx="25" cy="62" r="9" fill="#b5793f"/><circle cx="75" cy="62" r="9" fill="#b5793f"/><circle cx="36" cy="90" r="9" fill="#b5793f"/><circle cx="64" cy="90" r="9" fill="#b5793f"/><circle cx="50" cy="32" r="22" fill="#b5793f"/><ellipse cx="50" cy="41" rx="9" ry="7" fill="#e8c69c"/></g><circle cx="42" cy="27" r="3" fill="#16324d"/><circle cx="58" cy="27" r="3" fill="#16324d"/><ellipse cx="50" cy="38" rx="4" ry="3" fill="#16324d"/>`,
ball:`<circle cx="50" cy="52" r="34" fill="#ff6b5b" ${O}/><path d="M19 44 Q50 60 81 44 M22 68 Q50 80 79 66" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="52" r="34" fill="none" ${O}/>`,
banana:`<path d="M20 28 Q20 82 82 78 Q90 76 86 70 Q42 70 32 26 Z" fill="#ffd23c" ${O}/><path d="M20 28 l-3 -9 l9 3z" fill="#6b4a1e" ${O}/>`,
doll:`<g ${O}><path d="M40 86v10M60 86v10M37 56 L24 72 M63 56 L76 72"/><path d="M36 50 L64 50 L76 86 L24 86Z" fill="#ff8fc1"/><circle cx="50" cy="32" r="18" fill="#f6d2b0"/><path d="M32 30 Q34 10 50 12 Q66 10 68 30 Q60 20 50 22 Q40 20 32 30Z" fill="#8a5a33"/></g><circle cx="44" cy="34" r="2.5" fill="#16324d"/><circle cx="56" cy="34" r="2.5" fill="#16324d"/><path d="M45 42 Q50 46 55 42" fill="none" stroke="#e5484d" stroke-width="2"/>`,
cake:`<g ${O}><rect x="18" y="50" width="64" height="34" rx="4" fill="#f7c6d9"/><path d="M18 58 Q26 66 34 58 Q42 66 50 58 Q58 66 66 58 Q74 66 82 58 V50 H18Z" fill="#fff"/><rect x="46" y="28" width="8" height="22" fill="#2f9be6"/></g><path d="M50 12 Q57 20 50 26 Q43 20 50 12Z" fill="#ffc93c"/><circle cx="34" cy="74" r="3" fill="#e5484d"/><circle cx="66" cy="74" r="3" fill="#e5484d"/>`,
robot:`<g ${O}><path d="M50 8v10M26 58 L14 72 M74 58 L86 72 M40 82v12 M60 82v12"/><circle cx="50" cy="8" r="4" fill="#ff6b5b"/><rect x="30" y="18" width="40" height="28" rx="6" fill="#b7c6d6"/><rect x="26" y="50" width="48" height="32" rx="6" fill="#8fa6bd"/></g><circle cx="42" cy="31" r="4" fill="#16324d"/><circle cx="58" cy="31" r="4" fill="#16324d"/><rect x="42" y="60" width="16" height="10" rx="2" fill="#ffc93c"/>`,
icecream:`<g ${O}><path d="M34 48 L50 94 L66 48Z" fill="#e0a65c"/><circle cx="40" cy="46" r="10" fill="#f7c6d9"/><circle cx="60" cy="46" r="10" fill="#f7c6d9"/><circle cx="50" cy="36" r="17" fill="#f7c6d9"/></g><circle cx="50" cy="18" r="5" fill="#e5484d" ${O}/>`,
star:`<path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36Z" fill="#ffc93c" stroke="#e0a400" stroke-width="3" stroke-linejoin="round"/>`,
play:`<path d="M30 18 L84 50 L30 82Z" fill="currentColor"/>`
};
const pic=(n,c='')=>`<svg viewBox="0 0 100 100" class="${c}" aria-hidden="true">${P[n]||''}</svg>`;
const AVATARS=['cat','dog','fish','bird','frog','bear'];
const SCENE=`<svg viewBox="0 0 400 260" class="scene" role="img" aria-label="A park with three balloons, a kite, a tree, a car and a ball">
<rect width="400" height="185" fill="#d6eeff"/><rect y="185" width="400" height="75" fill="#9fd97e"/>
<circle cx="360" cy="34" r="20" fill="#ffd45c"/>
<g stroke="#16324d" stroke-width="3" stroke-linejoin="round">
<rect x="302" y="110" width="18" height="86" fill="#8a5a33"/>
<circle class="part" data-id="tree" cx="311" cy="92" r="44" fill="#fff"/>
<path d="M56 124 Q66 165 74 206 M100 110 Q90 160 76 206 M144 124 Q104 166 78 206" fill="none" stroke-width="2"/>
<ellipse class="part" data-id="b1" cx="54" cy="95" rx="24" ry="30" fill="#fff"/>
<ellipse class="part" data-id="b2" cx="100" cy="80" rx="24" ry="30" fill="#fff"/>
<ellipse class="part" data-id="b3" cx="146" cy="95" rx="24" ry="30" fill="#fff"/>
<path d="M232 96 Q224 120 238 136 Q250 150 240 168" fill="none" stroke-width="2"/>
<polygon class="part" data-id="kite" points="232,24 258,58 232,96 206,58" fill="#fff"/>
<path class="part" data-id="car" d="M160 222 h118 v-28 l-22 -24 h-56 l-22 24 h-18z" fill="#fff"/>
<circle cx="186" cy="224" r="12" fill="#16324d"/><circle cx="252" cy="224" r="12" fill="#16324d"/>
<circle class="part" data-id="ball" cx="342" cy="226" r="17" fill="#fff"/>
</g></svg>`;
const SCENE_PARTS={'tree':'tree','left balloon':'b1','middle balloon':'b2','right balloon':'b3','kite':'kite','car':'car','ball':'ball'};
const PAINT={red:'#e8413a',blue:'#2f7fe0',yellow:'#ffd23c',green:'#3bb35a',orange:'#ff8a2a',purple:'#8e5bd6',pink:'#ff8fc1',brown:'#8a5a33'};
const TYPE_NAME={part1:'Listen and draw lines',choose:'Choose',fill:'Fill in',tfng:'True or false',order:'Word order',lines:'Draw lines',colour:'Colour',shadow:'Say it'};

/* ---------- Helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const split=(s,ch='|')=>String(s||'').split(ch).map(x=>x.trim()).filter(Boolean);
const isAudio=s=>/\.(mp3|wav|ogg|m4a)$/i.test(String(s).trim());
const isImage=s=>/\.(png|jpe?g|gif|webp|svg)$/i.test(String(s).trim());
const media=s=>{s=String(s).trim();return /^https:\/\//.test(s)||s.includes('/')?s:'media/'+s};
const safeSrc=s=>{const m=media(s);return /^(https:\/\/|media\/|[\w-]+\/)/.test(m)&&!/["'<>\s]/.test(m)?m:''};
const thing=o=>{if(isImage(o)){const src=safeSrc(o);return src?`<img src="${esc(src)}" alt="${esc(o.replace(/\.\w+$/,'').replace(/[-_]/g,' '))}">`:esc(o)}const k=picKey(o);if(k)return pic(k);return esc(o)};
const picKey=o=>{const k=norm(o).replace(/^(a|an|the) /,'').replace(/\s/g,'').replace(/^teddybear$/,'teddy');return P[k]&&!['star','play'].includes(k)?k:''};
const label=o=>esc(String(o).replace(/\.\w+$/,'').replace(/[-_]/g,' '));

/* ---------- Saved data on this device ---------- */
const KEY='eq-v2';
let S={learners:[],cur:null,results:[],rate:0.9,voice:'',outbox:[],cache:null};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d)S=Object.assign(S,d)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const me=()=>S.learners.find(l=>l.id===S.cur)||null;
const app=document.getElementById('app');

/* ---------- Turning sheet rows into lessons ---------- */
let DATA={classes:[],students:[],lessons:[],problems:[],source:'sample'};
const typeOf=t=>{t=norm(t).replace(/\s/g,'');
  if(/^(choose|multiplechoice|mc|listenandchoose)$/.test(t))return'choose';
  if(/^(fill|fillin|fillintheblanks?|gapfill|blanks?)$/.test(t))return'fill';
  if(/^(dictation)$/.test(t))return'dictation';
  if(/^(truefalse|tf|yesno)$/.test(t))return'tf';
  if(/^(truefalsenotgiven|tfng|notgiven)$/.test(t))return'tfng';
  if(/^(order|wordorder|unscramble|putinorder)$/.test(t))return'order';
  if(/^(lines|drawlines|match|matching|listenanddrawlines)$/.test(t))return'lines';
  if(/^(colou?r|listenandcolou?r)$/.test(t))return'colour';
  if(/^(shadow|shadowing|sayit|repeat|repeatafter)$/.test(t))return'shadow';
  if(/^(part1|starterspart1|startersp1|picturelines|drawlinestopicture)$/.test(t))return'part1';
  return'';};
function buildLessons(rows){
  const lessons=[],problems=[],byKey={};
  rows.forEach((r,ix)=>{
    const row=ix+2,get=k=>String(r[k]??'').trim();
    if(!get('Type')&&!get('Listen')&&!get('Question'))return;
    const book=get('Book')||'My lessons',unit=get('Unit'),les=get('Lesson'),key=book+'|'+unit+'|'+les;
    let L=byKey[key];
    if(!L){L=byKey[key]={id:key,book,unit,lesson:les,title:get('Title')||('Lesson '+(les||lessons.length+1)),level:get('Level'),exercises:[]};lessons.push(L)}
    else{if(get('Title')&&/^Lesson /.test(L.title))L.title=get('Title');if(get('Level')&&!L.level)L.level=get('Level')}
    const say=get('Listen'),q=get('Question'),ch=get('Choices'),ans=get('Answer'),t=typeOf(get('Type'));
    const bad=m=>problems.push(`Row ${row}: ${m}`);
    const audio=isAudio(say)?media(say):'';
    if(!t){bad(`I don't know the exercise type "${get('Type')}".`);return}
    if(!say&&t!=='shadow'){bad('the Listen box is empty.');return}
    let ex=null;
    if(t==='choose'){const opts=split(ch);const a=opts.findIndex(o=>norm(o)===norm(ans));if(opts.length<2){bad('add at least two choices, split by |');return}if(a<0){bad(`the answer "${ans}" isn't one of the choices.`);return}ex={type:'choose',say,audio,q:q||'Listen and choose.',options:opts,answer:a}}
    else if(t==='fill'){const blanks=(q.match(/___+/g)||[]).length;const answers=split(ans,';').map(a=>split(a,'/').join('|'));if(!blanks){bad('write the sentence in Question with ___ for each gap.');return}if(answers.length!==blanks){bad(`there are ${blanks} gaps but ${answers.length} answer${answers.length===1?'':'s'}. Put one answer for each gap, split by ;`);return}ex={type:'fill',say,audio,q:'Listen and write the missing '+(blanks>1?'words.':'word.'),text:q.replace(/___+/g,'___'),answers}}
    else if(t==='dictation'){const a=ans||(audio?'':say);if(!a){bad('with a sound file, put the sentence in Answer.');return}ex={type:'fill',say,audio,q:q||'Listen and write the whole sentence.',text:'___',answers:[a]}}
    else if(t==='tf'||t==='tfng'){const a=norm(ans).replace(/\s/g,'');const v=/^(t|true|yes|right)$/.test(a)?'true':/^(f|false|no|wrong)$/.test(a)?'false':/^(ng|notgiven)$/.test(a)?'not_given':'';if(!q){bad('write the sentence to judge in Question.');return}if(!v){bad(`the answer should be true, false or not given, not "${ans}".`);return}
      const last=L.exercises[L.exercises.length-1];
      if(last&&last.type==='tfng'&&last.say===say&&last.items.length<6){last.items.push({s:q,a:v});if(t==='tfng'||v==='not_given')last.ng=true;return}
      ex={type:'tfng',say,audio,q:t==='tfng'?'True, false or not given?':'True or false?',ng:t==='tfng'||v==='not_given',items:[{s:q,a:v}]}}
    else if(t==='order'){const sentence=ans||(audio?'':say);if(!sentence){bad('with a sound file, put the sentence in Answer.');return}if(sentence.split(/\s+/).length<2){bad('the sentence needs at least two words.');return}ex={type:'order',say,audio,q:q||'Listen and put the words in order.',sentence}}
    else if(t==='lines'){const pairs=split(ch||ans).map(p=>p.split('=').map(x=>x.trim()));if(pairs.length<2||pairs.some(p=>p.length!==2||!p[0]||!p[1])){bad('write the pairs in Choices like: Tom = dog.png | Anna = fish.png');return}const right=shuffle(pairs.map(p=>p[1]));ex={type:'lines',say,audio,q:q||'Listen and draw lines.',left:pairs.map(p=>p[0]),right,answer:pairs.map(p=>right.indexOf(p[1]))}}
    else if(t==='colour'){const targets={};let ok=true;split(ans||ch).forEach(p=>{const [thingName,col]=p.split('=').map(x=>norm(x||''));const id=SCENE_PARTS[thingName.replace(/^the /,'')];if(!id||!PAINT[col]){ok=false;bad(`I can't use "${p}". Things: ${Object.keys(SCENE_PARTS).join(', ')}. Colours: ${Object.keys(PAINT).join(', ')}.`)}else targets[id]=col});if(!ok||!Object.keys(targets).length){if(ok)bad('write what to colour in Answer, like: car = blue | kite = green');return}ex={type:'colour',say,audio,q:q||'Listen and colour.',targets}}
    else if(t==='shadow'){const lines=split(say).filter(l=>!isAudio(l));if(!lines.length){bad('write the lines to say in Listen, split by |');return}ex={type:'shadow',q:q||'Listen and say it after the voice.',lines}}
    else if(t==='part1'){const room=ROOMS[norm(q||'bedroom')];if(!room){bad(`I don't have a picture called "${q}". Pictures: ${Object.keys(ROOMS).join(', ')}.`);return}
      const objects=[];let okp=true;split(ch).forEach(p=>{const ex1=/\(example\)/i.test(p);p=p.replace(/\(example\)/i,'').trim();const [name,place]=p.split('=').map(x=>(x||'').trim());if(!place){objects.push({name,zone:null});return}const z=zoneFor(room,place);if(!z){okp=false;bad(`I can't find "${place}" in the ${norm(q||'bedroom')} picture. Places: ${room.zones.map(z=>z.words.join(' and ')).join(', ')}.`);return}objects.push({name,zone:z.id,example:ex1})});
      if(!okp)return;if(objects.length<3){bad('list the objects in Choices, like: teddy = on the bed (example) | ball = under the chair | cake');return}
      const dir=/\/$/.test(say)?(/^(https:\/\/|media\/)/.test(say)?say:'media/'+say):'';
      const sc=dir?fileScript(dir,objects.filter(o=>o.zone&&!o.example).length):audio?{all:[],segs:[]}:parseScript(say);
      ex={type:'part1',say,audio,dir,q:'Listen and draw lines.',scene:norm(q||'bedroom'),objects,script:sc}}
    if(ex){ex.row=row;L.exercises.push(ex)}
  });
  return{lessons:lessons.filter(l=>l.exercises.length),problems};
}
function useData(raw,source){
  const b=buildLessons(raw.lessons||[]);
  DATA={classes:(raw.classes||[]).filter(c=>c.Class),students:(raw.students||[]).filter(s=>s.Name&&s.Class),lessons:b.lessons,problems:b.problems,source};
}
async function loadData(){
  if(CFG.SHEET_URL){
    try{
      const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),12000);
      const r=await fetch(CFG.SHEET_URL+(CFG.SHEET_URL.includes('?')?'&':'?')+'t='+Date.now(),{signal:ctl.signal});clearTimeout(tm);
      const raw=await r.json();S.cache=raw;save();useData(raw,'sheet');return;
    }catch(e){if(S.cache){useData(S.cache,'saved');return}}
  }
  useData(window.EQ_SAMPLE||{},CFG.SHEET_URL?'offline':'sample');
}

/* ---------- Sending results to the sheet ---------- */
async function flush(){
  if(!CFG.SHEET_URL||!S.outbox.length)return;
  const left=[];
  for(const item of S.outbox){
    try{await fetch(CFG.SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(item)})}
    catch(e){left.push(item)}
  }
  S.outbox=left;save();
}

/* ---------- Sound: device voice or your own recording ---------- */
const synth=window.speechSynthesis||null;
let voices=[],player=null,playTok=0;
const score=v=>{let s=0;const n=v.name;if(/^en[-_]GB/i.test(v.lang))s+=2;if(/^en/i.test(v.lang))s+=4;if(/natural|neural/i.test(n))s+=6;if(/online/i.test(n))s+=3;if(/enhanced|premium/i.test(n))s+=4;if(/google/i.test(n))s+=2;if(/samantha|daniel|serena|karen|moira|libby|sonia|aria|jenny/i.test(n))s+=2;if(/fred|albert|bad news|bahh|bells|boing|bubbles|cellos|whisper|zarvox|trinoids|jester|organ|superstar|wobble|junior|ralph|kathy/i.test(n))s-=20;return s};
const loadVoices=()=>{if(!synth)return;voices=synth.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>score(b)-score(a))};
if(synth){loadVoices();synth.onvoiceschanged=()=>{loadVoices();document.querySelectorAll('.voice').forEach(fillVoices)}}
const pickVoice=()=>voices.find(v=>v.name===S.voice)||voices[0]||null;
function stopSound(){playTok++;if(synth)synth.cancel();if(player){player.pause();player=null}}
function speak(text,rate){
  stopSound();if(!synth)return;
  const parts=String(text).match(/[^.!?]+[.!?]*/g)||[text];const v=pickVoice();
  parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';u.rate=rate||S.rate;synth.speak(u)});
}
function playFile(src,rate){stopSound();player=new Audio(src);player.playbackRate=rate||S.rate;player.preservesPitch=true;player.play().catch(()=>{})}
function fillVoices(sel){sel.innerHTML='<option value="">Best voice (automatic)</option>'+voices.map(v=>`<option value="${esc(v.name)}"${v.name===S.voice?' selected':''}>${esc(v.name.replace(/Microsoft |Google /,''))}</option>`).join('')}
function audioBar(ex){
  if(ex.type==='part1'&&!ex.audio){
    const box=document.createElement('div');box.className='audio';
    if(!synth&&!ex.dir){box.innerHTML='<span class="nosound">This device can\'t play the voice. Ask your teacher to read it.</span>';return box}
    box.innerHTML=`<button class="play" data-s="all">${pic('play')}Play the test</button>${ex.script.segs.map((g,i)=>`<button data-s="${i}">${g.label==='Example'?'Example':'Number '+esc(g.label)}</button>`).join('')}<button data-s="stop">Stop</button><label>Speed <input type="range" min="0.5" max="1.3" step="0.1" value="${S.rate}" aria-label="Speed"></label>`;
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.s;if(k==='stop')return stopSound();(ex.dir?playFiles:playLines)(k==='all'?ex.script.all:ex.script.segs[+k].lines)});
    box.querySelector('input').oninput=e=>{S.rate=+e.target.value;save();if(player)player.playbackRate=S.rate};
    return box;
  }
  const box=document.createElement('div');box.className='audio';
  if(!ex.audio&&!synth){box.innerHTML='<span class="nosound">This device can\'t play the voice. Ask your teacher to read it.</span>';return box}
  box.innerHTML=`<button class="play" data-r="">${pic('play')}Listen</button><button data-r="0.7">Slow</button><label>Speed <input type="range" min="0.5" max="1.3" step="0.1" value="${S.rate}" aria-label="Speed"></label>${ex.audio?'':'<label>Voice <select class="voice" aria-label="Voice"></select></label>'}`;
  const sel=box.querySelector('select');if(sel){fillVoices(sel);sel.onchange=e=>{S.voice=e.target.value;save()}}
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=b.dataset.r?+b.dataset.r:S.rate;ex.audio?playFile(ex.audio,r):speak(ex.say,r)});
  box.querySelector('input').oninput=e=>{S.rate=+e.target.value;save();if(player)player.playbackRate=S.rate};
  return box;
}

/* Right-first-time marks for the teacher: each check() calls mark(right, total) */
let MARK=null;const mark=(r,t)=>{MARK={r,t}};
/* ---------- Exercise types ----------
   Each returns {el, check()→true/false/null(not finished), reveal(), auto?}.
   To add a new type later: add a function here and a line in typeOf(). */
const TYPES={
choose(ex,ctx){
  const el=document.createElement('div');el.className='opts';
  el.innerHTML=ex.options.map((o,i)=>`<button class="opt" data-i="${i}" aria-label="${label(o)}">${thing(o)}</button>`).join('');
  let sel=null;
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;ctx.check()});
  return{el,auto:true,check(){if(sel===null)return null;const b=el.children[sel];mark(sel===ex.answer?1:0,1);if(sel===ex.answer){b.classList.add('right');return true}b.classList.add('wrong');b.disabled=true;return false},reveal(){el.children[ex.answer].classList.add('right');el.querySelectorAll('button').forEach(b=>b.disabled=true)}};
},
fill(ex){
  const el=document.createElement('div');el.className='sent';
  const bits=ex.text.split('___');
  el.innerHTML=bits.map((t,i)=>esc(t)+(i<bits.length-1?`<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ${i+1}" class="${ex.text.trim()==='___'?'wide':''}">`:'')).join('');
  const ins=[...el.querySelectorAll('input')];
  return{el,check(){if(ins.some(i=>!i.value.trim()))return null;let ok=true;ins.forEach((inp,i)=>{const good=ex.answers[i].split('|').some(a=>norm(a)===norm(inp.value));inp.classList.toggle('right',good);inp.classList.toggle('wrong',!good);if(!good)ok=false});mark(ins.filter((inp,i)=>ex.answers[i].split('|').some(a=>norm(a)===norm(inp.value))).length,ins.length);return ok},reveal(){ins.forEach((inp,i)=>{inp.value=ex.answers[i].split('|')[0];inp.classList.remove('wrong');inp.classList.add('right');inp.disabled=true})}};
},
tfng(ex){
  const el=document.createElement('div');el.className='tf';
  const ch=[['true','True'],['false','False']].concat(ex.ng?[['not_given','Not given']]:[]);
  el.innerHTML=ex.items.map((it,i)=>`<div class="row" data-i="${i}"><p>${esc(it.s)}</p>${ch.map(c=>`<button data-v="${c[0]}" aria-pressed="false">${c[1]}</button>`).join('')}</div>`).join('');
  const pick=ex.items.map(()=>null);
  el.querySelectorAll('.row').forEach(r=>r.querySelectorAll('button').forEach(b=>b.onclick=()=>{pick[+r.dataset.i]=b.dataset.v;r.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',x===b);x.classList.remove('wrong','right')})}));
  return{el,check(){if(pick.includes(null))return null;let ok=true;el.querySelectorAll('.row').forEach((r,i)=>{const b=r.querySelector(`[data-v="${pick[i]}"]`);const good=pick[i]===ex.items[i].a;b.classList.toggle('right',good);b.classList.toggle('wrong',!good);if(!good)ok=false});mark(ex.items.filter((it,i)=>pick[i]===it.a).length,ex.items.length);return ok},reveal(){el.querySelectorAll('.row').forEach((r,i)=>{r.querySelectorAll('button').forEach(b=>{b.classList.remove('wrong');b.disabled=true;if(b.dataset.v===ex.items[i].a)b.classList.add('right')})})}};
},
order(ex){
  const words=ex.sentence.replace(/[.!?]+$/,'').split(/\s+/);
  let pool=shuffle(words.map((w,i)=>({w,i})));
  if(pool.map(p=>p.w).join(' ')===words.join(' '))pool.reverse();
  let built=[];
  const el=document.createElement('div');
  el.innerHTML='<div class="built" aria-label="Your sentence"></div><div class="pool" aria-label="Words"></div>';
  const [bEl,pEl]=el.children;
  const draw=()=>{bEl.innerHTML=built.map((p,k)=>`<button data-k="${k}">${esc(p.w)}</button>`).join('');pEl.innerHTML=pool.map((p,k)=>`<button data-k="${k}">${esc(p.w)}</button>`).join('');
    bEl.classList.remove('wrong','right');
    bEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{pool.push(built.splice(+b.dataset.k,1)[0]);draw()});
    pEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{built.push(pool.splice(+b.dataset.k,1)[0]);draw()})};
  draw();
  return{el,check(){if(pool.length)return null;const ok=norm(built.map(p=>p.w).join(' '))===norm(words.join(' '));bEl.classList.add(ok?'right':'wrong');mark(ok?1:0,1);return ok},reveal(){built=words.map((w,i)=>({w,i}));pool=[];draw();bEl.classList.add('right');el.querySelectorAll('button').forEach(b=>b.disabled=true)}};
},
lines(ex){
  const el=document.createElement('div');el.className='lines';
  el.innerHTML=`<svg class="wire" aria-hidden="true"></svg><div class="col">${ex.left.map((o,i)=>`<button data-s="L" data-i="${i}" aria-label="${label(o)}">${thing(o)}</button>`).join('')}</div><div class="col">${ex.right.map((o,i)=>`<button data-s="R" data-i="${i}" aria-label="${label(o)}">${thing(o)}</button>`).join('')}</div>`;
  const wire=el.querySelector('.wire');const Ls=[...el.querySelectorAll('[data-s=L]')],Rs=[...el.querySelectorAll('[data-s=R]')];
  let pairs=ex.left.map(()=>null),cls=ex.left.map(()=>''),selL=null;
  const draw=()=>{const box=el.getBoundingClientRect();wire.innerHTML=pairs.map((r,i)=>{if(r===null)return'';const a=Ls[i].getBoundingClientRect(),b=Rs[r].getBoundingClientRect();return`<line class="${cls[i]}" x1="${a.right-box.left}" y1="${a.top+a.height/2-box.top}" x2="${b.left-box.left}" y2="${b.top+b.height/2-box.top}"/>`}).join('');Ls.forEach((b,i)=>b.classList.toggle('sel',i===selL))};
  Ls.forEach((b,i)=>b.onclick=()=>{selL=selL===i?null:i;draw()});
  Rs.forEach((b,r)=>b.onclick=()=>{const old=pairs.indexOf(r);if(old>=0){pairs[old]=null;cls[old]=''}if(selL!==null){pairs[selL]=r;cls[selL]='';selL=null}draw()});
  if(window.ResizeObserver){const lineObs=new ResizeObserver(draw);lineObs.observe(el)}
  el.querySelectorAll('img').forEach(i=>i.addEventListener('load',draw));
  return{el,check(){if(pairs.includes(null))return null;let ok=true;pairs.forEach((r,i)=>{const g=r===ex.answer[i];cls[i]=g?'ok':'no';if(!g)ok=false});draw();mark(pairs.filter((r,i)=>r===ex.answer[i]).length,pairs.length);return ok},reveal(){pairs=ex.answer.slice();cls=pairs.map(()=>'ok');draw();el.querySelectorAll('button').forEach(b=>b.disabled=true)}};
},
colour(ex){
  const el=document.createElement('div');
  const names=Object.keys(PAINT);let cur='red';
  el.innerHTML=`<div class="paint">${names.map(n=>`<button data-c="${n}" style="background:${PAINT[n]}" aria-label="${n}" aria-pressed="${n===cur}"></button>`).join('')}</div>${SCENE}`;
  const filled={};let locked=false;
  el.querySelectorAll('.paint button').forEach(b=>b.onclick=()=>{cur=b.dataset.c;el.querySelectorAll('.paint button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelectorAll('.part').forEach(p=>p.addEventListener('click',()=>{if(locked)return;filled[p.dataset.id]=cur;p.setAttribute('fill',PAINT[cur]);p.classList.remove('miss')}));
  const part=id=>el.querySelector(`[data-id="${id}"]`);
  return{el,check(){if(!Object.keys(filled).length)return null;let ok=true;for(const [id,c] of Object.entries(ex.targets)){const g=filled[id]===c;part(id).classList.toggle('miss',!g);if(!g)ok=false}const tg=Object.entries(ex.targets);mark(tg.filter(([id,c])=>filled[id]===c).length,tg.length);return ok},reveal(){locked=true;for(const [id,c] of Object.entries(ex.targets)){part(id).setAttribute('fill',PAINT[c]);part(id).classList.remove('miss')}}};
},
shadow(ex){
  const el=document.createElement('div');el.className='shadow';
  const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  el.innerHTML=ex.lines.map((l,i)=>`<div class="row"><button class="play" data-i="${i}">${pic('play')}Listen</button><p>${esc(l)}</p>${canRec?`<span class="rec"><button class="rc" data-i="${i}">Record me</button><button class="pm" data-i="${i}" hidden>Hear me</button></span>`:''}<button class="did" data-i="${i}" aria-pressed="false">I said it</button></div>`).join('')+`<p class="said">Say each line out loud after the voice${canRec?', record yourself and listen,':''} then tap "I said it".</p>`;
  const did=ex.lines.map(()=>false),clips=[];let rec=null;
  el.querySelectorAll('.play').forEach(b=>b.onclick=()=>speak(ex.lines[+b.dataset.i]));
  el.querySelectorAll('.did').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;did[i]=!did[i];b.setAttribute('aria-pressed',did[i])});
  el.querySelectorAll('.rc').forEach(b=>b.onclick=async()=>{
    const i=+b.dataset.i;
    if(rec){rec.stop();return}
    try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});stopSound();const chunks=[];rec=new MediaRecorder(stream);
      rec.ondataavailable=e=>chunks.push(e.data);
      rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clips[i]=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));rec=null;b.textContent='Record me';b.classList.remove('on');el.querySelector(`.pm[data-i="${i}"]`).hidden=false};
      rec.start();b.textContent='Stop';b.classList.add('on');setTimeout(()=>{if(rec&&rec.state==='recording')rec.stop()},10000);
    }catch(e){b.textContent='No microphone';b.disabled=true}
  });
  el.querySelectorAll('.pm').forEach(b=>b.onclick=()=>{const c=clips[+b.dataset.i];if(c){stopSound();player=new Audio(c);player.play().catch(()=>{})}});
  return{el,check(){if(!did.every(Boolean))return null;mark(did.length,did.length);return true},reveal(){}};
}
};


/* ---------- Starters Part 1: listen and draw lines to a picture ---------- */
const ROOMS={bedroom:{svg:`<svg viewBox="0 0 1006 418" class="room" role="img" aria-label="A bedroom with a cupboard, a chair, a box, a window, a lamp, a bookcase, a bed and a rug"><image href="media/bedroom/room.jpg" width="1006" height="418"/></svg>`,w:1006,h:418,
 pics:{teddy:'media/bedroom/teddy.png',cake:'media/bedroom/cake.png',robot:'media/bedroom/robot.png',banana:'media/bedroom/banana.png',icecream:'media/bedroom/icecream.png',doll:'media/bedroom/doll.png',ball:'media/bedroom/ball.png'},
 zones:[
 {id:'lampwindow',words:['lamp','window'],x:585,y:60,w:47,h:270},
 {id:'lampwindow',words:['lamp','window'],x:462,y:255,w:178,h:80},
 {id:'cupboard',words:['cupboard'],x:0,y:60,w:215,h:358},
 {id:'chair',words:['chair'],x:222,y:205,w:108,h:160},
 {id:'box',words:['box'],x:332,y:250,w:130,h:108},
 {id:'window',words:['window'],x:400,y:60,w:200,h:185},
 {id:'lamp',words:['lamp'],x:600,y:125,w:80,h:210},
 {id:'bookcase',words:['bookcase'],x:685,y:70,w:155,h:202},
 {id:'bed',words:['bed'],x:668,y:215,w:318,h:185},
 {id:'rug',words:['rug'],x:560,y:330,w:300,h:85}
]}};
function zoneFor(room,phrase){const w=norm(phrase).split(' ');let best=null,bn=0;for(const z of room.zones){if(z.words.every(k=>w.includes(k))&&z.words.length>bn){best=z;bn=z.words.length}}return best}
function zoneAt(room,x,y){return room.zones.find(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)||null}
function parseScript(text){
  const raw=String(text).split(/\n|\|/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(MAN|GIRL|BOY|WOMAN|NARRATOR)\s*:\s*(.*)$/i);return m?{role:m[1].toUpperCase(),text:m[2]}:{role:'GIRL',text:l}}).filter(l=>l.text&&!/^\[.*\]$/.test(l.text));
  const isNum=t=>/^(number\s*)?\d+\.?$/i.test(t.trim());
  const isCue=t=>isNum(t)||/^(can you see|now listen|that is the end)/i.test(t);
  const segs=[];let cur=null;
  raw.forEach(l=>{if(/there is one example/i.test(l.text)){cur={label:'Example',lines:[]};segs.push(cur);return}
    if(isNum(l.text)){cur={label:l.text.replace(/\D/g,''),lines:[l]};segs.push(cur);return}
    if(isCue(l.text)){cur=null;return}if(cur)cur.lines.push(l)});
  const items=segs.filter(s=>s.label!=='Example');
  const seq=[];let prev=null;
  raw.forEach(l=>{
    if(prev&&isCue(l.text))seq.push({pause:prev.role==='MAN'?5000:1500});
    seq.push(l);
    if(/there is one example/i.test(l.text))seq.push({pause:1500});
    if(/listen to part \d again/i.test(l.text)){seq.push({pause:2000});items.forEach((s,k)=>{s.lines.forEach(x=>seq.push(x));seq.push({pause:5000})})}
    prev=l});
  return{all:seq,segs:segs.filter(s=>s.lines.length)};
}
const MALE=/\b(daniel|david|guy|george|ryan|thomas|arthur|oliver|male|mark|james|brian|matthew|christopher|eric|roger|aaron|tom|alex|gordon|lee|rishi|william)\b/i;
const FEMALE=/\b(samantha|serena|sonia|libby|aria|jenny|karen|moira|kate|susan|zira|hazel|female|tessa|fiona|victoria|allison|ava|emma|amy|joanna|salli|kimberly|ivy|natasha|catherine|martha|stephanie|maisie|olivia)\b/i;
function voiceFor(role){const m=role==='MAN'||role==='BOY';const want=m?MALE:FEMALE,not=m?FEMALE:MALE;return voices.find(v=>want.test(v.name)&&!not.test(v.name))||null}
/* Part 1 from recorded parts: Listen is a folder like bedroom/audio/ holding intro, example, line, 1..5, again and end (.mp3) */
function fileScript(dir,n){
  const f=k=>({file:dir+k+'.mp3'}),nums=Array.from({length:n},(_,i)=>String(i+1));
  const seq=[f('intro'),{pause:500},f('example'),{pause:1500},f('line'),{pause:1000}];
  nums.forEach(k=>seq.push(f(k),{pause:5000}));
  seq.push(f('again'),{pause:2000});
  nums.forEach(k=>seq.push(f(k),{pause:5000}));
  seq.push(f('end'));
  return{all:seq,segs:[{label:'Example',lines:[f('example')]}].concat(nums.map(k=>({label:k,lines:[f(k)]})))};
}
function playFiles(list){
  stopSound();const tok=playTok;let i=0;
  const next=()=>{if(tok!==playTok||i>=list.length)return;const L=list[i++];
    if(L.pause){setTimeout(next,L.pause);return}
    const a=new Audio(L.file);player=a;a.playbackRate=S.rate;a.preservesPitch=true;
    a.onended=()=>{if(player===a)player=null;next()};a.onerror=()=>setTimeout(next,300);
    a.play().catch(()=>setTimeout(next,300))};
  next();
}
function playLines(lines,rate){
  stopSound();if(!synth)return;const tok=playTok;let i=0;
  const vm=voiceFor('MAN'),vg=voiceFor('GIRL'),fb=pickVoice();
  const next=()=>{if(tok!==playTok||i>=lines.length)return;const L=lines[i++];
    if(L.pause){setTimeout(next,L.pause);return}
    const u=new SpeechSynthesisUtterance(L.text);const man=L.role==='MAN'||L.role==='BOY';const v=(man?vm:vg)||fb;
    if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';
    if(!(man?vm:vg))u.pitch=man?0.7:1.35;
    u.rate=rate||S.rate;u.onend=()=>setTimeout(next,500);u.onerror=()=>setTimeout(next,300);synth.speak(u)};
  next();
}
TYPES.part1=function(ex,ctx){
  const room=ROOMS[ex.scene];
  const el=document.createElement('div');el.className='p1';
  const art=o=>{const k=picKey(o.name)||norm(o.name).replace(/\s/g,'');return room.pics&&room.pics[k]?`<img src="${room.pics[k]}" alt="">`:thing(o.name)};
  const btn=(o,i)=>`<button class="obj${o.example?' exo':''}" data-i="${i}" aria-label="${label(o.name)}"${o.example?' disabled':''}>${art(o)}</button>`;
  const top=ex.objects.slice(0,3),bot=ex.objects.slice(3);
  el.innerHTML=`<svg class="wire" aria-hidden="true"></svg><div class="orow" style="--n:${top.length}">${top.map((o,i)=>btn(o,i)).join('')}</div><div class="frame">${room.svg}</div><div class="orow" style="--n:${bot.length}">${bot.map((o,i)=>btn(o,i+3)).join('')}</div>`;
  const wire=el.querySelector('.wire'),roomEl=el.querySelector('.room'),objs=[...el.querySelectorAll('.obj')];
  const ends=ex.objects.map(o=>{if(!o.example)return null;const z=room.zones.find(z=>z.id===o.zone);return z?{x:z.x+z.w/2,y:z.y+z.h/2}:null});
  let cls=ex.objects.map(o=>o.example?'ex':''),sel=null,locked=false;
  const draw=()=>{const b=el.getBoundingClientRect(),r=roomEl.getBoundingClientRect();
    wire.innerHTML=ends.map((p,i)=>{if(!p)return'';const a=objs[i].getBoundingClientRect();const x1=a.left+a.width/2-b.left,y1=(i<3?a.bottom:a.top)-b.top,x2=r.left+p.x/room.w*r.width-b.left,y2=r.top+p.y/room.h*r.height-b.top;return`<line class="${cls[i]}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle class="${cls[i]}" cx="${x2}" cy="${y2}" r="6"/>`}).join('');
    objs.forEach((o,i)=>o.classList.toggle('sel',i===sel))};
  objs.forEach((o,i)=>o.onclick=()=>{if(locked)return;if(sel===i&&ends[i]){ends[i]=null;cls[i]='';sel=null}else sel=i;draw()});
  roomEl.addEventListener('click',e=>{if(locked||sel===null)return;const r=roomEl.getBoundingClientRect();ends[sel]={x:(e.clientX-r.left)/r.width*room.w,y:(e.clientY-r.top)/r.height*room.h};cls[sel]='';sel=null;draw()});
  if(window.ResizeObserver){const p1Obs=new ResizeObserver(draw);p1Obs.observe(el)}
  el.querySelectorAll('img').forEach(i=>i.addEventListener('load',draw));
  setTimeout(draw,50);
  const tested=ex.objects.map((o,i)=>i).filter(i=>!ex.objects[i].example);
  return{el,check(){
    const drawn=tested.filter(i=>ends[i]).length,need=ex.objects.filter(o=>!o.example&&o.zone).length;
    if(drawn<need)return null;
    let ok=true;
    let right=0;
    tested.forEach(i=>{const o=ex.objects[i];if(!ends[i]){if(!o.zone)return;ok=false;return}const z=zoneAt(room,ends[i].x,ends[i].y);const g=!!o.zone&&z&&(z.id===o.zone);cls[i]=g?'ok':'no';if(g)right++;if(!g)ok=false});
    draw();mark(right,need);return ok},
   reveal(){locked=true;sel=null;ex.objects.forEach((o,i)=>{if(o.example)return;if(o.zone){const z=room.zones.find(z=>z.id===o.zone);ends[i]={x:z.x+z.w/2,y:z.y+z.h/2};cls[i]='ok'}else{ends[i]=null}});draw()}};
};

/* ---------- Pages ---------- */
function setNav(v){['home','stars','teacher'].forEach(n=>document.getElementById('n-'+n).classList.toggle('on',n===v));const c=document.getElementById('chip'),m=me();c.hidden=!m;if(m)c.innerHTML=pic(m.pic)+esc(m.name)}
function myLessons(){const m=me();if(!m||!m.cls||!DATA.classes.length)return DATA.lessons;const c=DATA.classes.find(x=>x.Class===m.cls);const books=c?split(c.Books,','):[];return books.length?DATA.lessons.filter(l=>books.some(b=>norm(b)===norm(l.book))):DATA.lessons}
function best(lid){const m=me();if(!m)return 0;return S.results.filter(r=>r.learner===m.id&&r.lesson===lid).reduce((a,r)=>Math.max(a,r.stars),0)}
function heroArt(){return`<svg viewBox="0 0 420 220" aria-hidden="true"><circle cx="360" cy="50" r="30" fill="#ffc93c"/><path d="M30 70 q20-26 46-8 q18-20 40 0 q20 4 12 22 h-96z" fill="#fff" opacity=".9"/><path d="M0 170 Q110 120 220 160 T420 150 V220 H0Z" fill="#9fd97e"/><g transform="translate(60 92) scale(1.1)">${P.cat}</g><g transform="translate(170 70) scale(1.3)">${P.bird}</g><g transform="translate(290 100) scale(1.05)">${P.frog}</g><path d="M215 60 q10-14 20 0 M228 48 q14-20 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`}

function viewHome(){
  setNav('home');
  const m=me();
  const hero=`<section class="hero"><div class="in"><div><h1>${m?'Hi, '+esc(m.name)+'!':'English Quest'}</h1><p>Listen carefully, play the games and collect stars. You get three tries on every question.</p></div><div class="art">${heroArt()}</div></div></section>`;
  if(!m){app.innerHTML=hero+`<div class="main" id="who"></div>`;whoFlow(document.getElementById('who'));return}
  const ls=myLessons(),books=[...new Set(ls.map(l=>l.book))];
  app.innerHTML=hero+`<div class="main">${books.map(bk=>{const inBook=ls.filter(l=>l.book===bk),units=[...new Set(inBook.map(l=>l.unit))];return`<h2 class="lvl">${esc(bk)}</h2>${units.map(u=>`${u?`<h3 class="unit">Unit ${esc(u)}</h3>`:''}<div class="grid">${inBook.filter(l=>l.unit===u).map(card).join('')}</div>`).join('')}`}).join('')||'<p>No lessons yet.</p>'}${DATA.source==='sample'?'<p class="sample">These are sample lessons to try every kind of exercise.</p>':''}</div>`;
  app.querySelectorAll('.lesson').forEach(b=>b.onclick=()=>startLesson(b.dataset.id));
}
function card(l){const max=l.exercises.length*3,b=best(l.id);return`<button class="lesson" data-id="${esc(l.id)}"><span class="t">${esc(l.title)}</span><span class="m">${l.lesson?'Lesson '+esc(l.lesson)+' · ':''}${l.level?esc(l.level)+' · ':''}${l.exercises.length} exercises</span><span class="stars">${b?'★ '+b+' of '+max:'<span class="off">★</span> Not started'}</span><span class="types">${[...new Set(l.exercises.map(e=>e.type))].map(t=>`<span class="tag">${TYPE_NAME[t]}</span>`).join('')}</span></button>`}

/* Choosing who is playing: class, then name, then picture */
function whoFlow(box,done){
  let step={cls:null,name:null,pic:'cat'};
  const finish=()=>{const id=(step.cls||'')+'|'+step.name;let l=S.learners.find(x=>x.id===id);if(l)l.pic=step.pic;else{l={id,name:step.name,cls:step.cls,pic:step.pic};S.learners.push(l)}S.cur=id;save();(done||route)()};
  const draw=()=>{
    const known=S.learners;
    let h='<div class="card">';
    if(!step.name){
      if(known.length)h+=`<h2>Who is playing?</h2><div class="who">${known.map(l=>`<button data-me="${esc(l.id)}">${pic(l.pic)}${esc(l.name)}</button>`).join('')}</div><h3 style="margin-top:12px">Someone new</h3>`;
      else h+='<h2>Who is playing?</h2>';
      if(DATA.students.length){
        if(!step.cls){const cls=[...new Set(DATA.students.map(s=>s.Class))];h+=`<p>Tap your class.</p><div class="who">${cls.map(c=>`<button data-cls="${esc(c)}">${esc(c)}</button>`).join('')}</div>`}
        else h+=`<div class="steps">Class ${esc(step.cls)} <button data-back="1">Change</button></div><p>Tap your name.</p><div class="who">${DATA.students.filter(s=>s.Class===step.cls).map(s=>`<button data-name="${esc(s.Name)}">${esc(s.Name)}</button>`).join('')}</div>`;
      }else h+=`<form class="nf" style="display:flex;gap:10px;flex-wrap:wrap"><input type="text" maxlength="20" placeholder="Your name" aria-label="Your name" autocomplete="off"><button class="go">Next</button></form>`;
    }else{
      h+=`<h2>Hi, ${esc(step.name)}! Pick your picture.</h2><div class="pics">${AVATARS.map(a=>`<button data-p="${a}" aria-label="${a}" aria-pressed="${a===step.pic}">${pic(a)}</button>`).join('')}</div><div class="foot"><button data-back="2">Back</button><button class="go" data-go="1">Start</button></div>`;
    }
    box.innerHTML=h+'</div>';
    box.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{S.cur=b.dataset.me;save();(done||route)()});
    box.querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{step.cls=b.dataset.cls;draw()});
    box.querySelectorAll('[data-name]').forEach(b=>b.onclick=()=>{step.name=b.dataset.name;draw()});
    box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{step.pic=b.dataset.p;box.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
    box.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{if(b.dataset.back==='1')step.cls=null;else step.name=null;draw()});
    const go=box.querySelector('[data-go]');if(go)go.onclick=finish;
    const f=box.querySelector('.nf');if(f)f.onsubmit=e=>{e.preventDefault();const n=f.querySelector('input').value.trim();if(n){step.name=n;draw()}};
  };
  draw();
}

/* ---------- Lesson player ---------- */
let run=null;
function startLesson(id){run={lesson:DATA.lessons.find(l=>l.id===id),i:0,stars:[],first:[]};if(!run.lesson){run=null;return}showEx();window.scrollTo(0,0)}
function howText(ex){return{choose:'Listen, then tap the right answer.',fill:'Listen, then type in the box.',tfng:'Listen, then tap an answer for each sentence.',order:'Listen, then tap the words in the right order. Tap a word again to take it back.',lines:'Listen. Tap something on the left, then tap its match on the right to draw a line.',colour:'Listen. Tap a colour, then tap the thing in the picture.',shadow:'Listen to each line and say it out loud.',part1:'Listen. Tap a thing outside the picture, then tap where it goes in the picture to draw a line. Tap the thing twice to take the line away. The first line is the example.'}[ex.type]}
function showEx(){
  const L=run.lesson,ex=L.exercises[run.i],n=L.exercises.length;
  app.innerHTML=`<div class="main"><div class="prog"><button id="quit">Lessons</button><div class="bar"><i style="width:${run.i/n*100}%"></i></div><b>${run.i+1} of ${n}</b></div><section class="card ex"><span class="tag">${TYPE_NAME[ex.type]}</span><h2>${esc(ex.q)}</h2><p class="how">${howText(ex)}</p><div id="aud"></div><div id="body"></div><div class="foot"><span class="msg" id="msg" aria-live="polite"></span><button class="check" id="chk">${ex.type==='shadow'?'Done':'Check'}</button><button class="next" id="nx" hidden>${run.i+1<n?'Next':'Finish'}</button></div></section></div>`;
  document.getElementById('quit').onclick=()=>{stopSound();run=null;route()};
  if(ex.type!=='shadow')document.getElementById('aud').appendChild(audioBar(ex));
  let tries=0,done=false;
  const msg=document.getElementById('msg'),chk=document.getElementById('chk'),nx=document.getElementById('nx');
  const say=(t,c)=>{msg.textContent=t;msg.className='msg '+(c||'')};
  const finish=st=>{done=true;run.stars.push(st);chk.hidden=true;nx.hidden=false;nx.focus()};
  const ctx={check(){
    if(done)return;
    MARK=null;const r=x.check();
    if(r===null){say(ex.type==='shadow'?'Say every line, then tap "I said it".':ex.type==='colour'?'Colour the picture first.':'Answer every part first.');return}
    tries++;
    if(tries===1)run.first.push(MARK||{r:r?1:0,t:1});
    if(r){const st=3;say(['Great listening!','Well done!','Super!','You got it!'][Math.floor(Math.random()*4)]+' '+'★'.repeat(st),'good');finish(st)}
    else if(tries<3){say(`Not quite. Listen again and try. Try ${tries+1} of 3.`,'bad')}
    else{x.reveal();say('Here is the answer. Listen once more.','bad');finish(0)}
  }};
  const x=TYPES[ex.type](ex,ctx);
  document.getElementById('body').appendChild(x.el);
  if(x.auto)chk.hidden=true;
  chk.onclick=()=>ctx.check();
  nx.onclick=()=>{stopSound();run.i++;if(run.i<n){showEx();window.scrollTo(0,0)}else summary()};
}
function summary(){
  const L=run.lesson,got=run.stars.reduce((a,b)=>a+b,0),max=L.exercises.length*3,m=me();
  const fr=run.first.reduce((a,f)=>a+f.r,0),ft=run.first.reduce((a,f)=>a+f.t,0),firstText=run.first.map((f,i)=>`${i+1}: ${f.r}/${f.t}`).join(' · ');
  const before=badgeList().filter(b=>b.got).map(b=>b.id);
  S.results.push({learner:m.id,name:m.name,cls:m.cls||'',lesson:L.id,title:L.title,stars:got,max,date:day(),at:Date.now()});
  S.outbox.push({time:new Date().toISOString(),cls:m.cls||'',name:m.name,book:L.book,unit:L.unit,lesson:L.lesson,title:L.title,stars:got,max,detail:run.stars.join(' '),right:fr,total:ft,first:firstText});
  save();flush();
  const fresh=badgeList().filter(b=>b.got&&!before.includes(b.id)),five=Math.round(got/max*5);
  app.innerHTML=`<div class="main"><section class="card big"><div class="stars">${'★'.repeat(five)}<span class="off">${'★'.repeat(5-five)}</span></div><h2>${got===max?'Perfect!':got>=max*0.6?'Well done!':'Good try!'}</h2><p>You got <b>${got}</b> of ${max} stars in ${esc(L.title)}.</p>${fresh.length?`<p><b>New badge${fresh.length>1?'s':''}!</b></p><div class="badges" style="justify-content:center">${fresh.map(badgeHtml).join('')}</div>`:''}<div class="foot" style="justify-content:center"><button id="again">Play again</button><button class="go" id="home">More lessons</button></div></section></div>`;
  document.getElementById('again').onclick=()=>startLesson(L.id);
  document.getElementById('home').onclick=()=>{run=null;if(location.hash==='#home')route();else location.hash='home'};
  run=null;
}

/* ---------- Stars, badges, streak ---------- */
function mine(){const m=me();return m?S.results.filter(r=>r.learner===m.id):[]}
function streak(){const days=new Set(mine().map(r=>r.date));const d=new Date();if(!days.has(day(d)))d.setDate(d.getDate()-1);let n=0;while(days.has(day(d))){n++;d.setDate(d.getDate()-1)}return n}
function badgeList(){const r=mine(),tot=r.reduce((a,x)=>a+x.stars,0),done=new Set(r.map(x=>x.lesson));return[
 {id:'first',t:'First lesson',got:r.length>0},
 {id:'perfect',t:'Perfect lesson',got:r.some(x=>x.stars===x.max)},
 {id:'five',t:'5 lessons done',got:done.size>=5},
 {id:'s50',t:'50 stars',got:tot>=50},
 {id:'streak3',t:'3 days in a row',got:streak()>=3},
 {id:'streak7',t:'7 days in a row',got:streak()>=7}]}
const badgeHtml=b=>`<div class="badge${b.got?'':' locked'}">${pic('star')}${esc(b.t)}</div>`;
function viewStars(){
  setNav('stars');const m=me();
  if(!m){app.innerHTML=`<div class="main" id="who"></div>`;whoFlow(document.getElementById('who'));return}
  const r=mine(),tot=r.reduce((a,x)=>a+x.stars,0);
  app.innerHTML=`<div class="main"><h1 style="font-size:40px;margin:10px 0">${esc(m.name)}'s stars</h1><div class="nums"><div><b>${tot}</b>stars</div><div><b>${streak()}</b>day streak</div><div><b>${new Set(r.map(x=>x.lesson)).size}</b>lessons done</div></div><h2 class="lvl">Badges</h2><div class="badges">${badgeList().map(badgeHtml).join('')}</div><h2 class="lvl">Lessons</h2>${r.length?`<table class="stack"><thead><tr><th>Lesson</th><th>Stars</th><th>Day</th></tr></thead><tbody>${r.slice().reverse().map(x=>`<tr><td>${esc(x.title)}</td><td>${x.stars} of ${x.max}</td><td>${esc(x.date)}</td></tr>`).join('')}</tbody></table>`:'<p>No lessons yet. Pick one on the Lessons page.</p>'}</div>`;
}
function viewTeacher(){
  setNav('teacher');
  const src={sheet:`<div class="ok">Connected to your Google Sheet: ${DATA.lessons.length} lessons, ${DATA.students.length} students.</div>`,saved:'<div class="warn">The Google Sheet didn\'t answer, so this device is showing the lessons it saved last time.</div>',offline:'<div class="warn">The Google Sheet didn\'t answer, so the sample lessons are showing.</div>',sample:'<div class="note">Not connected to a Google Sheet yet, so the sample lessons are showing.</div>'}[DATA.source];
  const sheetLink=/^https:\/\/docs\.google\.com\//.test(CFG.SHEET_LINK||'')?`<p><a href="${esc(CFG.SHEET_LINK)}" target="_blank" rel="noopener">Open your Google Sheet</a> to add lessons and see every student's scores in the Results and Progress tabs.</p>`:'';
  const probs=DATA.problems.length?`<div class="warn"><b>${DATA.problems.length} row${DATA.problems.length>1?'s':''} in the Lessons tab need fixing, so ${DATA.problems.length>1?'they are':'it is'} skipped:</b><ul>${DATA.problems.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`:'';
  const r=S.results.slice().reverse();
  app.innerHTML=`<div class="main"><h1 style="font-size:40px;margin:10px 0">Teacher</h1>${src}${sheetLink}${probs}${S.outbox.length?`<p>${S.outbox.length} result${S.outbox.length>1?'s are':' is'} waiting to be sent from this device.</p>`:''}<h2 class="lvl">Played on this device</h2>${r.length?`<table class="stack"><thead><tr><th>Student</th><th>Lesson</th><th>Stars</th><th>Day</th></tr></thead><tbody>${r.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.title)}</td><td>${x.stars} of ${x.max} (${Math.round(x.stars/x.max*100)}%)</td><td>${esc(x.date)}</td></tr>`).join('')}</tbody></table>`:'<p>Nothing played on this device yet.</p>'}<div class="foot"><button id="rl">Reload lessons</button><button id="clr">Clear this device</button></div></div>`;
  document.getElementById('rl').onclick=async()=>{await loadData();viewTeacher()};
  document.getElementById('clr').onclick=()=>{openPop(`<h2>Clear this device?</h2><p>This removes the players, stars and results saved on this device. Results already sent to your Google Sheet stay there.</p><div class="foot"><button id="no">Keep them</button><button class="check" id="yes">Clear</button></div>`);document.getElementById('no').onclick=closePop;document.getElementById('yes').onclick=()=>{S.learners=[];S.results=[];S.cur=null;save();closePop();route()}};
}
const pop=document.getElementById('pop'),popc=document.getElementById('popc');
function openPop(h){popc.innerHTML=h;pop.hidden=false}
function closePop(){pop.hidden=true;popc.innerHTML=''}
pop.addEventListener('click',e=>{if(e.target===pop)closePop()});
document.getElementById('chip').onclick=()=>{openPop('<div id="pw"></div><div class="foot"><button id="cx">Close</button></div>');document.getElementById('cx').onclick=closePop;whoFlow(document.getElementById('pw'),()=>{closePop();route()})};

function route(){stopSound();run=null;const h=location.hash.slice(1);if(h==='stars')viewStars();else if(h==='teacher')viewTeacher();else viewHome()}
window.addEventListener('hashchange',route);
window.addEventListener('online',flush);
loadData().then(()=>{route();flush()});
}
