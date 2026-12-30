'use strict';
// Study timer in the header. Keeps its own storage key, so clearing study progress leaves it alone.
const pomodoro=(()=>{
 const KEY='nca-genl-pomodoro',MIN=60000;
 const modes={focus:{name:L('مذاكرة','Study'),step:5,max:180},short:{name:L('راحة','Break'),step:1,max:60},long:{name:L('راحة طويلة','Long break'),step:5,max:90}};
 const today=()=>new Date().toDateString();
 let s={mode:'focus',minutes:{focus:25,short:5,long:15},end:null,left:25*MIN,rounds:0,day:today()};
 const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v)s={...s,...v,minutes:{...s.minutes,...v.minutes}}}catch{}};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}};
 load();
 const total=()=>s.minutes[s.mode]*MIN;
 const left=()=>s.end?Math.max(0,s.end-Date.now()):s.left;
 const text=()=>{const n=Math.ceil(left()/1000);return [Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':')};
 const box=document.querySelector('#pomo'),chip=box.querySelector('.chip'),panel=box.querySelector('.pomo-panel');
 panel.innerHTML=`<div class="pomo-modes">${Object.entries(modes).map(([m,x])=>`<button data-pomo="mode/${m}">${x.name}</button>`).join('')}</div>
 <p class="pomo-note" role="status"></p><div class="pomo-time"></div><div class="track"><i></i></div>
 <div class="pomo-go"><button class="primary" data-pomo="toggle"></button><button data-pomo="reset">${L(`من جديد`,`Restart`)}</button></div>
 <div class="pomo-set">${Object.entries(modes).map(([m,x])=>`<div><label for="pomo-${m}">${L(`${x.name} (دقيقة)`,`${x.name} (minutes)`)}</label><span dir="ltr"><button data-pomo="less/${m}" aria-label="${L(`قلل وقت ${x.name}`,`Less time for ${x.name}`)}">−</button><input id="pomo-${m}" type="number" inputmode="numeric" min="1" max="${x.max}" data-minutes="${m}"><button data-pomo="more/${m}" aria-label="${L(`زد وقت ${x.name}`,`More time for ${x.name}`)}">+</button></span></div>`).join('')}</div>
 <small class="pomo-rounds"></small>`;
 const $p=q=>panel.querySelector(q);
 let audio,note='';
 function unlock(){ // phones allow sound only after a tap
  try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
 }
 function ring(){
  if(!audio)return;
  navigator.vibrate?.([200,120,200]);
  [0,.28,.56].forEach((t,i)=>{
   const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+t;
   o.frequency.value=[660,784,988][i];g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.25,at+.02);g.gain.exponentialRampToValueAtTime(.001,at+.5);
   o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.55);
  });
 }
 function open(v){panel.hidden=!v;chip.setAttribute('aria-expanded',v)}
 function draw(){
  const time=text(),running=!!s.end;
  chip.querySelector('b').textContent=time;
  chip.className='chip'+(running?' on':'')+(s.mode==='focus'?'':' rest');
  chip.setAttribute('aria-label',`${L(`عداد ${modes[s.mode].name}، ${running?'شغال':'واقف'}`,`${modes[s.mode].name} timer, ${running?'running':'stopped'}`)}`);
  if(panel.hidden)return;
  $p('.pomo-time').textContent=time;$p('.pomo-note').textContent=note;
  $p('.track i').style.width=100-left()/total()*100+'%';
  $p('[data-pomo=toggle]').textContent=running?L('إيقاف مؤقت','Pause'):left()<total()?L('كمّل','Continue'):L('ابدأ','Start');
  for(const m in modes){
   $p(`[data-pomo="mode/${m}"]`).setAttribute('aria-pressed',m===s.mode);
   const input=$p(`[data-minutes=${m}]`);if(document.activeElement!==input)input.value=s.minutes[m];
  }
  $p('.pomo-rounds').textContent=`${L(`جولات اليوم: ${s.day===today()?s.rounds:0}. بعد كل 4 جولات تجيك راحة طويلة.`,`Rounds today: ${s.day===today()?s.rounds:0}. A long break comes after every 4 rounds.`)}`;
 }
 function setMode(m){s.mode=m;s.end=null;s.left=total()}
 function pause(){if(s.end){s.left=left();s.end=null;save();draw()}}
 function setMinutes(m,value){
  const n=Math.min(modes[m].max,Math.max(1,Math.round(value)||s.minutes[m]));
  if(m===s.mode){ // keep the time already spent
   const next=Math.min(n*MIN,Math.max(MIN,left()+(n-s.minutes[m])*MIN));
   if(s.end)s.end=Date.now()+next;else s.left=next;
  }
  s.minutes[m]=n;
 }
 function tick(){
  if(s.end&&s.end<=Date.now()){
   if(s.mode==='focus'){
    if(s.day!==today()){s.day=today();s.rounds=0}
    s.rounds++;setMode(s.rounds%4?'short':'long');note=L('خلصت الجولة، خذ راحتك.','Round finished. Take a break.');
   }else{setMode('focus');note=L('خلصت الراحة، نرجع للمذاكرة؟','Break is over. Back to studying?')}
   save();ring();open(true);
  }
  draw();
 }
 chip.onclick=()=>{open(panel.hidden);draw()};
 panel.onclick=ev=>{
  const b=ev.target.closest('[data-pomo]');if(!b)return;
  const [type,m]=b.dataset.pomo.split('/');note='';
  if(type==='toggle'){unlock();if(s.end)pause();else s.end=Date.now()+s.left}
  if(type==='reset')setMode(s.mode);
  if(type==='mode')setMode(m);
  if(type==='less')setMinutes(m,s.minutes[m]-modes[m].step);
  if(type==='more')setMinutes(m,s.minutes[m]===1&&modes[m].step>1?modes[m].step:s.minutes[m]+modes[m].step);
  save();draw();
 };
 panel.onchange=ev=>{const m=ev.target.dataset.minutes;if(m){setMinutes(m,+ev.target.value);ev.target.value=s.minutes[m];save();draw()}};
 document.addEventListener('click',ev=>{if(!panel.hidden&&!ev.composedPath().includes(box))open(false)});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!panel.hidden){open(false);chip.focus()}});
 document.addEventListener('click',unlock,{once:true}); // a round can outlive a page reload
 document.addEventListener('visibilitychange',tick);
 window.addEventListener('storage',ev=>{if(ev.key===KEY){load();draw()}});
 tick();setInterval(tick,500);
 return {pause,close:()=>open(false)};
})();
