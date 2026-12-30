'use strict';
// Arabic mode: gives every English term, number or formula inside Arabic text its own left-to-right box,
// so symbols such as C++, −1, 80% or f(x, y) and lists such as "LoRA, QLoRA" keep the right order.
const bidi=(()=>{
 const ARABIC=/[\u0600-\u06ff]/,LATIN=/[A-Za-z0-9\u0370-\u03ff]/;
 const words=s=>s.trim().split(/\s+/).length;
 // Splits text after the given marks, outside brackets.
 function cut(text,marks){
  const out=[];let depth=0,from=0;
  for(let i=0;i<text.length;i++){
   if('([{'.includes(text[i]))depth++;
   else if(')]}'.includes(text[i]))depth=Math.max(0,depth-1);
   else if(!depth&&marks.includes(text[i])&&text[i+1]===' '){out.push(text.slice(from,i+1));from=i+1}
  }
  out.push(text.slice(from));
  return out;
 }
 // Sentences always stand alone; lists such as "LoRA, QLoRA" do too, but a full English phrase stays in one piece.
 const pieces=text=>cut(text,'.!?').flatMap(p=>{const list=cut(p,',:;');return list.some(x=>words(x)>4)?[p]:list})
  .flatMap(p=>p.split('(').length===p.split(')').length?[p]:p.split(/(?<=[()])|(?=[()])/));
 // Leaves outer spaces, punctuation, loose operators and unpaired brackets to the Arabic sentence.
 function core(s){
  let a=0,b=s.length,moved=true;
  const count=c=>s.slice(a,b).split(c).length-1;
  while(moved&&a<b){
   moved=false;
   const text=s.slice(a,b),start=text.match(/^(?:\s+|[.,:;!?"'”“)\]…]+|[=+×÷→\-−–—/·|&<>]+(?=\s|$))/),end=text.match(/(?:\s+|[.,:;!?"'”“(\[…]+|(?:^|\s)[=+×÷→\-−–—/·|&<>]+)$/);
   if(start){a+=start[0].length;moved=true}
   else if(end){b-=end[0].length;moved=true}
   else if('(['.includes(text[0])&&count('(')+count('[')>count(')')+count(']')){a++;moved=true}
   else if(')]'.includes(text.at(-1))&&count(')')+count(']')>count('(')+count('[')){b--;moved=true}
  }
  return [a,b];
 }
 function wrap(node){
  const parts=node.data.split(/([\u0600-\u06ff\u200f\u066a-\u066c«»←↺]+(?:[^A-Za-z0-9\u0370-\u03ff(\[√+\-−±≈~<>=]*[\u0600-\u06ff«»←↺]+)*)/),box=document.createDocumentFragment();
  let changed=false;
  parts.forEach((part,n)=>{
   if(n%2||!LATIN.test(part)){box.append(part);return}
   // "BLEU = Precision = ترجمة" reads in one direction only when each side stands alone.
   const chain=n<parts.length-1&&/=\s*$/.test(part)||n&&/^\s*=/.test(part)||n&&/[\u0620-\u064a]$/.test(parts[n-1])&&!/[\d√×+]/.test(part);
   for(const piece of pieces(part).flatMap(p=>chain?p.split(/(?<=\s=\s)|(?=\s=\s)/):[p])){
    const [a,b]=core(piece);
    if(!LATIN.test(piece.slice(a,b))){box.append(piece);continue}
    const el=document.createElement('bdi');el.dir='ltr';el.textContent=piece.slice(a,b);
    box.append(piece.slice(0,a),el,piece.slice(b));changed=true;
   }
  });
  if(changed)node.replaceWith(box);
 }
 return root=>{
  if(EN||!root)return;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walk.nextNode())if(LATIN.test(walk.currentNode.data))nodes.push(walk.currentNode);
  for(const n of nodes){
   const near=n.parentElement.closest('[dir],.en,[lang=en],code,svg,select,textarea,bdi,.toc,.terms');
   if(near?.dir==='rtl')wrap(n);
  }
 };
})();
