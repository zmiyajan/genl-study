'use strict';
// Interface language. Arabic mode teaches in both languages; English mode shows English only.
const EN=document.documentElement.lang==='en';
const L=(ar,en)=>EN?en:ar;
(()=>{
 const put=(s,text)=>{document.querySelector(s).textContent=text};
 const b=document.querySelector('#lang');
 b.innerHTML=`<span lang="${EN?'ar':'en'}">${EN?'عربي':'EN'}</span>`;
 b.title=EN?'النسخة العربية':'English only';b.setAttribute('aria-label',b.title);
 b.onclick=()=>{
  try{localStorage.setItem('nca-genl-lang',EN?'ar':'en')}catch{document.querySelector('#warning').textContent=L('تعذّر حفظ اللغة على هذا الجهاز.','The language could not be saved on this device.');return}
  location.reload();
 };
 if(!EN)return;
 document.querySelector('nav').setAttribute('aria-label','Sections');
 document.querySelector('#pomo-panel').setAttribute('aria-label','Study timer');
 document.querySelector('#timeout').innerHTML='Time is up and the exam was submitted automatically. <a href="#exam">See the result</a>';
 put('footer a','Move your progress to another device');put('#reset','Clear all progress');
})();
