// Voices: plays v_<id>.mp3 if you uploaded one, otherwise the phone reads the line.
let musicOn=true,voiceOn=true,ctx,master,loop,step=0,mood='',clip,token=0;
const CAST={AYUSHMAN:[.95,.95,'m'],SANCHITA:[1.1,1,'f'],TATYAM:[.85,1.05,'m'],BISHI:[1.05,1.1,'m'],AAFIA:[1.2,.98,'f'],LECTURER:[.95,.9,'f'],'':[1,.93,'f']};
const chosen={m:'',f:''};
try{Object.assign(chosen,JSON.parse(localStorage.getItem('phVoices')))}catch(e){}
const english=()=>window.speechSynthesis?speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)):[];
function voiceFor(sex){
  const all=english(),name=sex==='f'?/female|zira|samantha|heera|neerja|veena|swara|aria|jenny/i:/\bmale|david|ravi|prabhat|rishi|daniel|guy|mark/i;
  const india=v=>/IN/.test(v.lang)?0:1;
  return all.find(v=>v.name===chosen[sex])||all.filter(v=>name.test(v.name)).sort((a,b)=>india(a)-india(b))[0]||all.sort((a,b)=>india(a)-india(b))[0];
}
function lineId(s){let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)}
function expression(n,who){
  let [pitch,rate,sex]=CAST[who]||CAST[''],volume=1;
  const v=voiceFor(sex),both=voiceFor('m'),other=voiceFor('f');
  if(!v||(both&&other&&both.name===other.name))pitch*=sex==='m'?.72:1.18; // phone has one voice: separate by pitch
  const t=n.t;
  if(n.s.includes('THOUGHT')){rate*=.9;volume=.75;pitch*=.96}
  if(n.s.includes('WHISP')){volume=.45;rate*=.9}
  if(who&&who!=='NARRATION'){
    if(t.includes('!')){pitch*=1.1;rate*=1.08}
    else if(t.includes('?'))pitch*=1.05;
    if(/…|\.\.\./.test(t)){rate*=.88}
    if(/sorry|uncomfortable|nervous|scary|alone|don’t know/i.test(t)){rate*=.9;pitch*=.95}
    if(/laugh|😂|haha|glad|nice|love/i.test(t)){pitch*=1.07}
  }
  return {pitch:Math.min(2,pitch),rate,volume};
}
function hush(){
  token++;
  if(clip){clip.pause();clip=null}
  if(window.speechSynthesis)speechSynthesis.cancel();
  duck(false);
}
function speak(n){
  hush();
  if(!voiceOn||!n.t||n.choice||n.first||n.over)return;
  const who=n.s.replace(/ \(.*/,''),mine=token;
  const read=()=>{
    if(mine!==token||!window.speechSynthesis)return;
    const u=new SpeechSynthesisUtterance(n.t.replace(/[^\p{L}\p{N}\p{P}\s]/gu,''));
    Object.assign(u,expression(n,who));
    const v=voiceFor((CAST[who]||CAST[''])[2]);
    if(v){u.voice=v;u.lang=v.lang}else u.lang='en-IN';
    u.onstart=()=>duck(true);
    u.onend=()=>{if(mine===token)duck(false)};
    speechSynthesis.speak(u);
  };
  const play=ext=>{
    if(mine!==token)return;
    try{
      clip=new Audio('v_'+lineId(who+n.t)+ext);
      clip.onplay=()=>duck(true);clip.onended=()=>duck(false);
      clip.play().catch(()=>ext==='.webm'?play('.mp3'):read());
    }catch(e){read()}
  };
  play('.webm');
}
function duck(on){if(master)master.gain.setTargetAtTime(on?.35:1,ctx.currentTime,.2)}
// Original music, generated live: chord pad plus a gentle melody.
const TUNES={
  day:[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],
  dusk:[[65,69,72],[64,67,71],[62,65,69],[60,64,67]],
  rain:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  night:[[62,65,69],[58,62,65],[60,64,67],[57,60,64]]
};
function note(m,when,len,vol,type){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=440*2**((m-69)/12);
  g.gain.setValueAtTime(0,when);
  g.gain.linearRampToValueAtTime(vol,when+(type==='sine'?len/3:.03));
  g.gain.exponentialRampToValueAtTime(.0001,when+len);
  o.connect(g).connect(master);o.start(when);o.stop(when+len);
}
function bar(){
  if(!ctx||ctx.state!=='running')return;
  const c=(TUNES[mood]||TUNES.day)[step++%4],t=ctx.currentTime;
  c.forEach(m=>note(m-12,t,3.6,.025,'sine'));
  [0,1,2,1].forEach((i,k)=>note(c[i]+12,t+k*.8,1.2,.03,'triangle'));
}
function music(bg){
  mood=bg==='class'||!bg?'day':bg;
  if(!musicOn)return;
  try{
    if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination)}
    ctx.resume().then(()=>{if(!loop&&musicOn){bar();loop=setInterval(bar,3200)}});
  }catch(e){}
}
function stopMusic(){clearInterval(loop);loop=null;if(ctx)ctx.suspend()}
document.addEventListener&&document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hush();stopMusic()}else if(typeof g!=='undefined'&&g&&document.getElementById('play').classList.contains('on'))music(g.bg);
});
// Voice picker on the character page
function fillVoices(){
  for(const sex of 'mf'){
    const s=document.getElementById('v'+sex);
    if(!s||!s.options)return;
    s.length=1;english().forEach(v=>s.add(new Option(v.name+' ('+v.lang+')',v.name)));
    s.value=chosen[sex];if(s.selectedIndex<0)s.value='';
    s.onchange=()=>{
      chosen[sex]=s.value;try{localStorage.setItem('phVoices',JSON.stringify(chosen))}catch(e){}
      voiceOn=true;speak({s:sex==='m'?'AYUSHMAN':'SANCHITA',t:'Hi. I am glad we started talking.'});
    };
  }
}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=fillVoices;fillVoices()}
