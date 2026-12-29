const $=id=>document.getElementById(id);
const SCENES={'Normal Morning':['class','enter','look'],'New Classroom':['enter','class','look'],'Classroom Test':['lecturer','desk','glance'],'Little Doodle':['lecturer','desk','glance'],
'Walkway':['bell','help','group'],'Ignore':['friends','sad','gate'],'Misunderstanding':['gate','talk','evening'],'Kind Of Help':['group','friends','shops'],'Empty Classroom':['bell','study','glance'],'Library':['glance','study','talk'],
'Evening Walk':['evening','dusk','walk','talk'],'Walk Home':['walk','evening','dusk','talk'],'The Message':['bed','phonea','desk'],'Almost':['phones','sad'],'Last Message':['phones','bed','phonea']};
const WORDS=[[/motorbike/i,'bike'],[/step back|too close/i,'pull'],[/teasing|try not to laugh/i,'tease'],[/chocolate/i,'choco'],[/door opens/i,'enter'],[/glances up/i,'look'],[/bell rings/i,'bell'],
[/approaches|You came back/i,'glance'],[/storytelling event|brainstorm/i,'study'],[/laugh together|They (both )?laugh/i,'sunset'],[/message|phone/i,'phone']];
const FACES={AYUSHMAN:'look',SANCHITA:'enter',TATYAM:'tatyam',BISHI:'bishi',AAFIA:'aafia',LECTURER:'lecturer'};
function art(n){
  if(g.ended)g.art={A:'bench',B:'study',C:g.who==='ayushman'?'phonea':'phones',D:'team'}[g.end];
  if(g.ended&&g.end==='A'&&/chocolate/i.test(n.t||''))g.art='choco';
  else if(g.ended&&g.end==='A'&&/NARRATION/.test(n.s||''))g.art='tree';
  else{
    const hit=!n.choice&&WORDS.find(w=>w[0].test(n.t||''));
    const key=Object.keys(SCENES).find(k=>g.place.includes(k));
    const list=SCENES[key]||['class'];
    if(n.first)g.count=0;else g.count=(g.count||0)+1;
    if(hit)g.art=hit[1]==='phone'?(g.who==='ayushman'?'phonea':'phones'):hit[1];
    else if(!n.choice)g.art=list[Math.floor(g.count/3)%list.length];
  }
  const src=(g.art||'class')+'.jpg';
  if($('scene').getAttribute&&$('scene').getAttribute('src')!==src){$('scene').src=src;restart('scene')}
  if(/motorbike/i.test(n.t||''))restart('stage','shake');
}
function restart(id,cls='in'){const e=$(id);if(!e.classList.remove)return;e.classList.remove(cls);void e.offsetWidth;e.classList.add(cls)}
function hearts(){
  if(!document.body)return;
  for(let i=0;i<7;i++){const h=document.createElement('i');h.className='heart';h.textContent='♥';h.style.left=15+Math.random()*70+'%';h.style.animationDelay=i*.08+'s';document.body.append(h);setTimeout(()=>h.remove(),2200)}
}
const KEY='parallelHearts1';
let g=null,timer=null,full='',audio;

const store={
  get(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},
  set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
};
function show(id){
  clearInterval(timer);timer=null;
  if(id!=='play'){hush();stopMusic()}
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));
  $('cont').hidden=!store.get();
}
function beep(f){
  if(!musicOn)return;
  try{
    audio=audio||new (window.AudioContext||window.webkitAudioContext)();
    const o=audio.createOscillator(),v=audio.createGain();
    o.frequency.value=f;v.gain.setValueAtTime(.08,audio.currentTime);
    v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.25);
    o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+.25);
  }catch(e){}
}
function start(who){
  g={who,queue:[...STORY[who].nodes],vars:{},picks:{},cur:null,place:'',bg:''};
  show('play');next();
}
function setPlace(title,setting){
  const s=setting.toLowerCase();
  g.place=title;
  g.bg=/rain taps|library/.test(s+title.toLowerCase())?'rain':/night|room,/.test(s)&&!/classroom/.test(s)?'night':/evening|street|dusk|late afternoon/.test(s)?'dusk':/classroom/.test(s)?'class':'';
}
function ending(){
  const v=k=>g.vars[k]||0;
  const me=g.who==='ayushman';
  const close=v(me?'SANCHITA_TRUST':'AYUSHMAN_COMFORT');
  const brave=v(me?'COURAGE':'SELF_ADVOCACY');
  const team=v(me?'FRIEND_BOND':'GROUP_TRUST');
  const friendly=v('FRIENDLY');
  if(close>=3&&brave>=1&&!friendly)return 'A';
  if(team>=2)return 'D';
  if(!friendly&&close===0)return 'C';
  return 'B';
}
function next(){
  const n=g.queue.shift();
  if(!n){
    if(g.ended){g.cur={over:true};return render()}
    g.ended=true;
    g.end=ending();const e=STORY[g.who].ends[g.end];
    g.place=e.title;g.bg='dusk';
    g.queue=[{s:'',t:'Chapter ending: '+e.title},...e.lines];
    beep(523);return next();
  }
  if(n.scene){setPlace(n.scene,n.set);g.queue.unshift({s:'',t:n.scene,first:true});return next()}
  if(n.if){
    const c=n.if;
    const ok=c.flag?!!g.vars[c.flag]===c.v:c.in.includes(g.picks[c.pick]);
    if(ok)g.queue.unshift(...n.lines);
    return next();
  }
  g.cur=n;
  if(n.msg)beep(880);
  render();
}
function render(){
  const n=g.cur;
  store.set(g);
  $('play').className='screen on '+g.bg;
  $('place').textContent=g.place;
  $('choices').innerHTML='';
  art(n);
  music(g.bg);speak(n);
  $('face').hidden=true;
  clearInterval(timer);timer=null;
  if(n.choice){
    $('name').textContent=n.choice;
    $('text').textContent='Your choices will have consequences.';
    $('box').className='narr';$('hint').hidden=true;
    n.opts.forEach((o,i)=>{
      const b=document.createElement('button');
      b.textContent=o.t;
      b.onclick=()=>choose(i);
      $('choices').append(b);
    });
    return;
  }
  $('hint').hidden=false;
  if(n.over){
    $('name').textContent='End of chapter 1';
    $('text').textContent='Another choice, another path. Tap to play again from either side.';
    $('box').className='narr';return;
  }
  const who=n.s.replace(/ \(.*/,'');
  const thought=n.s.includes('THOUGHT');
  $('name').textContent=/^(NARRATION|NEXT)/.test(who)||!who?(who.startsWith('NEXT')?'Next chapter':''):who[0]+who.slice(1).toLowerCase()+(thought?' (thinking)':n.s.includes('WHISP')?' (whispering)':'');
  $('box').className=n.msg?'msg':thought?'thought':!who||who==='NARRATION'?'narr':'';
  const img=FACES[who];
  $('face').hidden=!img;
  if(img){$('face').src=img+'.jpg';restart('face','pop')}
  full=n.t;let i=0;
  $('text').textContent='';
  timer=setInterval(()=>{
    $('text').textContent=full.slice(0,i+=2);
    if(i>=full.length){clearInterval(timer);timer=null}
  },30);
}
function choose(i){
  const c=g.cur;
  g.picks[c.n]='ABC'[i];
  for(const [k,v] of Object.entries(c.opts[i].e))g.vars[k]=(g.vars[k]||0)+v;
  g.queue.unshift(...c.opts[i].lines);
  beep(660);hearts();next();
}
function advance(){
  if(!g||g.cur.choice)return;
  if(timer){clearInterval(timer);timer=null;$('text').textContent=full;return}
  if(g.cur.over){g=null;try{localStorage.removeItem(KEY)}catch(e){}return show('select')}
  next();
}
$('box').onclick=advance;
$('stage').onclick=advance;
$('box').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();advance()}};
$('start').onclick=()=>show('select');
$('cont').onclick=()=>{g=store.get();if(g){show('play');render()}};
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'Music on':'Music off';musicOn?music(g.bg):stopMusic()};
$('voice').onclick=()=>{voiceOn=!voiceOn;$('voice').textContent=voiceOn?'Voice on':'Voice off';voiceOn?speak(g.cur):hush()};
document.querySelectorAll('.home').forEach(b=>b.onclick=()=>show('title'));
document.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{
  if(!store.get()||$('select').dataset.ok===b.dataset.who)return start(b.dataset.who);
  $('select').dataset.ok=b.dataset.who;
  document.querySelector('.warn').textContent='Your choices will have consequences. Tap again to start over and replace your saved game.';
});
show('title');
