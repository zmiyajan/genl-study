'use strict';
// Moves progress between devices inside a link. The data sits after "#", so it is never sent to a server.
const transfer=(()=>{
 const SITE='https://zmiyajan.github.io/genl-study/';
 // Fixed layout: 2 bits per question, 1 per concept, 2 per card, then bytes per topic and the last mock score.
 const layout=()=>[questions.length*2,concepts.length,cards.length*2].map(n=>Math.ceil(n/8));
 const size=()=>layout().reduce((a,b)=>a+b)+order12.length*3+1;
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
  if(bytes.length!==size()+2)return false;
  const check=bytes.splice(-2);
  if(sum(bytes)!==check[0]*256+check[1])return false;
  const [a,b,c]=layout(),read=(from,i,width)=>bytes[from+(i*width>>3)]>>(i*width&7)&(1<<width)-1;
  questions.forEach((q,i)=>{const v=read(0,i,2);if(v)state.history[q.id]={streak:v-1,wrong:v<3,ok:v>1}});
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
  return `<div class="narrow"><h1>انقل تقدمك لجهاز ثاني</h1><p>سوِّها كل مرة تبدّل الجهاز، من الجهاز اللي ذاكرت فيه آخر مرة.</p>
  <div class="move-ways"><section><h2>للجوال</h2><p>افتح كاميرا الجوال ووجّهها على الكود.</p><div class="qr">${qr.createSvgTag({cellSize:4,margin:16,scalable:true})}</div></section>
  <section><h2>للماك أو أي جهاز</h2><p>أرسل الرابط لنفسك وافتحه في الجهاز الثاني.</p><div class="actions">${navigator.share?button('أرسل الرابط','share','primary'):''}${button('انسخ الرابط','copy',navigator.share?'':'primary')}</div>
  <h2 class="space">وصلك رابط؟</h2><p>لو حاط الموقع على شاشة الجوال الرئيسية، الصق الرابط هنا من داخله.</p><input class="search en" id="paste" aria-label="رابط التقدم" placeholder="${SITE}#import/…" autocomplete="off"><div class="actions">${button('حدّث تقدمي','paste')}</div>
  <p class="tip" role="status">${message}</p></section></div>
  <p class="muted">ينتقل: الدروس والأسئلة والأخطاء والبطاقات ونتيجة المحاكاة. المحاكاة اللي ما خلصت تبقى في جهازها.</p></div>`;
 }
 function say(text){message=text;render();message=''}
 async function act(type){
  if(type==='share'){try{await navigator.share({title:'تقدمي في المذاكرة',url:url()})}catch(err){if(err.name!=='AbortError')say('ما انفتحت المشاركة. جرّب «انسخ الرابط».')}}
  if(type==='copy'){try{await navigator.clipboard.writeText(url());say('تم النسخ. افتح الرابط في الجهاز الثاني.')}catch{$('#paste').value=url();$('#paste').select()}}
  if(type==='paste'){
   const code=$('#paste').value.trim().split('#import/').pop();
   if(!code)return;
   if(unpack(code)){transfer.done=true;location.hash='home'}else say('الرابط ناقص أو غلط. انسخه كامل وجرّب مرة ثانية.');
  }
 }
 return {page,act,unpack,pack,done:null};
})();
