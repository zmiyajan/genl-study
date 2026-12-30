'use strict';
// English mode only: swaps the Arabic teaching text for its English version before the app starts.
// Question text: "@id", the explanation, ">tip", "optionIndex reason" lines, and an optional "*note".
window.EN_Q={};
for(const block of (window.EN_QT||'').split(/^@/m).slice(1)){
 const [id,...lines]=block.trim().split('\n'),x=EN_Q[id.trim()]=['','',{}];
 for(const l of lines){
  const r=l.match(/^([0-9]) (.*)/);
  if(r)x[2][r[1]]=r[2];else if(l[0]==='>')x[1]=l.slice(1);else if(l[0]==='*')x[3]=l.slice(1);else x[0]+=l;
 }
}
for(const q of [...BANK,...VERIFIED,...PREDICTED]){
 const x=EN_Q[q.id];if(!x)continue;
 q.e={ar:x[0],tip:x[1]};WRONG[q.id]=x[2];
 if(x[3])q.note=x[3];
}
CONCEPTS.forEach((c,i)=>{c.ex=EN_EX[i]||c.ex});
FLASHCARDS.forEach((c,i)=>{c.ar=EN_CARDS[i]||c.ar});
for(const l of LESSONS){l.key=EN_KEYS[l.topic]||l.key;DEEP[l.topic]=EN_DEEP[l.topic]||DEEP[l.topic]||l.html}
