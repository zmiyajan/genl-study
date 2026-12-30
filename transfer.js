'use strict';
// Moves progress between devices inside a link. The data sits after "#", so it is never sent to a server.
const transfer=(()=>{
 const SITE='https://zmiyajan.github.io/genl-study/';
 // Fixed layout: 2 bits per question, 1 per concept, 2 per card, then bytes per topic and the last mock score.
 const layout=(n=questions.length)=>[n*2,concepts.length,cards.length*2].map(n=>Math.ceil(n/8));
 const size=n=>layout(n).reduce((a,b)=>a+b)+order12.length*3+1;
 const sum=bytes=>bytes.reduce((a,b)=>(a*31+b)%65521,7);
 function pack(){
  const out=[];
  const bits=(values,width)=>{const b=new Uint8Array(Math.ceil(values.length*width/8));values.forEach((v,i)=>{b[i*width>>3]|=v<<(i*width&7)});out.push(...b)};
  bits(questions.map(q=>{const h=state.history[q.id];return !h?0:!h.wrong?3:h.streak?2:1}),2);
  bits(concepts.map(c=>state.seen[c.id]?1:0),1);
  bits(cards.map(c=>{const k=state.known[c.id];return k===undefined?0:k?2:1}),2);
  order12.forEach(t=>{const z=state.quiz[t];out.push(state.at[t]||0,z?z.of:0,z?z.n:0)});
  out.push(state.mock?state.mock.score+1:0);
  const check=sum(out);out.push(check>>8,check&255);
  return '1'+btoa(String.fromCharCode(...out)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 }
 // The sender is the device used last, so its answers win; anything only this device has is kept.
 function unpack(code){
  let bytes;
  try{if(code[0]!=='1')return false;bytes=[...atob(code.slice(1).replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0))}catch{return false}
  // Links made before the "repeated" questions were added hold fewer questions.
  const total=[questions.length,questions.filter(q=>q.src!=='repeated').length].find(n=>bytes.length===size(n)+2);
  if(!total)return false;
  const check=bytes.splice(-2);
  if(sum(bytes)!==check[0]*256+check[1])return false;
  const [a,b,c]=layout(total),read=(from,i,width)=>bytes[from+(i*width>>3)]>>(i*width&7)&(1<<width)-1;
  questions.slice(0,total).forEach((q,i)=>{const v=read(0,i,2);if(v)state.history[q.id]={streak:v-1,wrong:v<3,ok:v>1}});
  concepts.forEach((x,i)=>{if(read(a,i,1))state.seen[x.id]=true});
  cards.forEach((x,i)=>{const v=read(a+b,i,2);if(v)state.known[x.id]=v===2});
  let p=a+b+c;
  for(const t of order12){const at=bytes[p++],of=bytes[p++],n=bytes[p++];if(at)state.at[t]=at;if(of)state.quiz[t]={n,of}}
  if(bytes[p])state.mock={score:bytes[p]-1};
  save();return true;
 }
 const base=()=>location.protocol==='https:'?location.origin+location.pathname:SITE;
 const url=()=>base()+'#import/'+pack();
 let message='';
 function page(){
  const qr=qrcode(0,'L');qr.addData(url());qr.make();
  return `<div class="narrow"><h1>${L(`انقل تقدمك لجهاز ثاني`,`Move your progress to another device`)}</h1><p>${L(`سوِّها كل مرة تبدّل الجهاز، من الجهاز اللي ذاكرت فيه آخر مرة.`,`Do this each time you switch, starting from the device you studied on last.`)}</p>
  <div class="move-ways"><section><h2>${L(`للجوال`,`To your phone`)}</h2><p>${L(`افتح كاميرا الجوال ووجّهها على الكود.`,`Open the phone camera and point it at the code.`)}</p><div class="qr">${qr.createSvgTag({cellSize:4,margin:16,scalable:true})}</div></section>
  <section><h2>${L(`للماك أو أي جهاز`,`To a Mac or any device`)}</h2><p>${L(`أرسل الرابط لنفسك وافتحه في الجهاز الثاني.`,`Send yourself the link and open it on the other device.`)}</p><div class="actions">${navigator.share?button(L('أرسل الرابط','Send the link'),'share','primary'):''}${button(L('انسخ الرابط','Copy the link'),'copy',navigator.share?'':'primary')}</div>
  <h2 class="space">${L(`وصلك رابط؟`,`Got a link?`)}</h2><p>${L(`لو حاط الموقع على شاشة الجوال الرئيسية، الصق الرابط هنا من داخله.`,`If the site is on your phone's home screen, paste the link here from inside it.`)}</p><input class="search en" id="paste" aria-label="${L(`رابط التقدم`,`Progress link`)}" placeholder="${SITE}#import/…" autocomplete="off"><div class="actions">${button(L('حدّث تقدمي','Update my progress'),'paste')}</div>
  <p class="tip" role="status">${message}</p></section></div>
  <p class="muted">${L(`ينتقل: الدروس والأسئلة والأخطاء والبطاقات ونتيجة المحاكاة. المحاكاة اللي ما خلصت تبقى في جهازها.`,`What moves: lessons, questions, mistakes, cards and the mock exam score. An unfinished mock exam stays on its device.`)}</p></div>`;
 }
 function say(text){message=text;render();message=''}
 async function act(type){
  if(type==='share'){try{await navigator.share({title:L('تقدمي في المذاكرة','My study progress'),url:url()})}catch(err){if(err.name!=='AbortError')say(L('ما انفتحت المشاركة. جرّب «انسخ الرابط».','Sharing did not open. Try "Copy the link".'))}}
  if(type==='copy'){try{await navigator.clipboard.writeText(url());say(L('تم النسخ. افتح الرابط في الجهاز الثاني.','Copied. Open the link on the other device.'))}catch{$('#paste').value=url();$('#paste').select()}}
  if(type==='paste'){
   const code=$('#paste').value.trim().split('#import/').pop();
   if(!code)return;
   if(unpack(code)){transfer.done=true;location.hash='home'}else say(L('الرابط ناقص أو غلط. انسخه كامل وجرّب مرة ثانية.','The link is incomplete or wrong. Copy all of it and try again.'));
  }
 }
 return {page,act,unpack,pack,done:null};
})();
