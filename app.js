'use strict';
// In study order: the home path, lessons list and summary all follow it.
const topics={fundamentals:'أساسيات AI و ML',transformer:'Transformers',prompt:'Prompt Engineering',rag:'RAG و Embeddings',finetune:'Fine-tuning و PEFT',data:'تحليل البيانات',eval:'التقييم والمقاييس',nvidia:'أدوات NVIDIA',deploy:'النشر والتسريع',alignment:'Alignment والأمان',ethics:'Trustworthy AI',python:'Python والتطوير'};
const order12=Object.keys(topics);
for(const t in topics)topics[t]='\u200f'+topics[t]; // keep mixed labels right-to-left
const domains=[
 ['Core ML & AI',30,['fundamentals','transformer','prompt','rag']],
 ['Software Development',24,['nvidia','deploy','python']],
 ['Experimentation',22,['finetune','eval']],
 ['Data Analysis',14,['data']],
 ['Trustworthy AI',10,['ethics','alignment']]
];
const pages={home:'الرئيسية',lessons:'الدروس',practice:'تدريب',exam:'محاكاة',errors:'أخطائي',sheet:'الخلاصة'};
const hidden={learn:'درس',quiz:'أسئلة الدرس',cards:'بطاقات',move:'نقل التقدم'}; // reachable, but not in the menu
const sources={bank200:'بنك 200',verified95:'ملف 95',predicted:'متوقعة'};
const questions=[...window.BANK||[],...window.VERIFIED||[],...window.PREDICTED||[]];
const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
const lessons=order12.flatMap(t=>(window.LESSONS||[]).filter(l=>l.topic===t)),cards=window.FLASHCARDS||[];
const concepts=window.CONCEPTS||[];
const conceptOf={};
for(const c of concepts)for(const id of c.qs)conceptOf[id]=c;
const ofTopic=t=>concepts.filter(c=>c.topic===t);
const $=s=>document.querySelector(s), main=$('main');
const escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeText;
const button=(text,action,cls='',attrs='')=>`<button class="${cls}" data-action="${e(action)}" ${attrs}>${text}</button>`;
const link=(text,path,cls='btn')=>`<a class="${cls}" href="#${e(path)}">${text}</a>`;
const percent=(n,total)=>total?Math.round(n*100/total):0;
const track=(n,cls='')=>`<div class="track ${cls}"><i style="width:${n}%"></i></div>`;
const metric=(name,n,total)=>`<div class="metric"><span><bdi>${e(name)}</bdi></span>${track(percent(n,total))}<b dir="ltr">${n}/${total}</b></div>`;
const empty=text=>`<p class="muted">${text}</p>`;
const key='nca-genl-study-v1';
const fresh=()=>({history:{},known:{},exam:null,seen:{},at:{},quiz:{},mock:null});
let state=fresh();
function storageWarning(){$('#warning').textContent='تعذّر حفظ التقدم على هذا الجهاز. أبقِ الصفحة مفتوحة.'}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{storageWarning()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storageWarning()}}
// White by default; the choice is kept apart from study progress.
function showTheme(){
 const dark=document.documentElement.dataset.theme==='dark',label=dark?'الوضع الفاتح':'الوضع الداكن';
 $('#theme').setAttribute('aria-label',label);$('#theme').title=label;
 $('#theme').innerHTML=`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>':'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'}</svg>`;
}
$('#theme').onclick=()=>{
 const root=document.documentElement;
 if(root.dataset.theme==='dark')delete root.dataset.theme;else root.dataset.theme='dark';
 try{localStorage.setItem('nca-genl-theme',root.dataset.theme||'light')}catch{storageWarning()}
 showTheme();
};
showTheme();
$('#reset').onclick=()=>{
 if(!confirm('تمسح كل التقدم والنتائج والاختبار الجاري؟'))return;
 state=fresh();save();location.hash='home';route();
};
function shuffle(items){
 const result=[...items];
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}
const correct=(q,answers)=>answers.length===q.correct.length&&q.correct.every(i=>answers.includes(i));
const order=q=>shuffle(q.options.map((_,i)=>i));
const domain=q=>domains.findIndex(d=>d[2].includes(q.topic));
function draw(size,pool=questions){
 const quotas=domains.map(d=>Math.floor(size*d[1]/100));
 const rest=size-quotas.reduce((a,b)=>a+b,0);
 domains.map((d,i)=>[i,size*d[1]%100]).sort((a,b)=>b[1]-a[1]).slice(0,rest).forEach(([i])=>quotas[i]++);
 // Exam-style sources come first most of the time; the easier 200 bank fills in.
 const rank=new Map(pool.map(q=>[q.id,Math.random()+(q.src==='bank200'&&Math.random()>.2?1:0)]));
 const buckets=domains.map((_,i)=>pool.filter(q=>domain(q)===i).sort((a,b)=>rank.get(a.id)-rank.get(b.id)));
 const slots=quotas.flatMap((n,i)=>Array(n).fill(i));
 // Match each domain slot to a unique group, moving prior picks if needed.
 const used=new Map(), picks=[];
 function match(slot,seen){
  for(const q of buckets[slots[slot]]){
   const group=q.group||q.id;
   if(seen.has(group))continue;
   seen.add(group);
   if(!used.has(group)||match(used.get(group),seen)){
    used.set(group,slot);picks[slot]=q;return true;
   }
  }
  return false;
 }
 return slots.every((_,i)=>match(i,new Set()))?shuffle(picks):[];
}
function record(q,ok){
 const h=state.history[q.id]||{streak:0};
 h.streak=ok?h.streak+1:0;
 h.wrong=!ok||!!h.wrong&&h.streak<2;
 h.ok=ok;state.history[q.id]=h;
}
const mistakes=()=>questions.filter(q=>state.history[q.id]?.wrong);
const mastered=q=>state.history[q.id]?.ok&&!state.history[q.id].wrong;
const seenIn=t=>ofTopic(t).filter(c=>state.seen[c.id]).length;
const lessonDone=t=>seenIn(t)===ofTopic(t).length;
function nextStep(){
 if(state.exam&&!state.exam.done)return {title:'اختبارك شغال',note:'الوقت يمشي، كمّل من نفس السؤال.',button:'كمّل الاختبار',path:'exam'};
 for(const t of order12){
  const n=seenIn(t),all=ofTopic(t).length;
  if(n<all)return {topic:t,title:topics[t],note:n?`وقفت عند المفهوم ${Math.min((state.at[t]||0)+1,all)} من ${all}.`:`${all} مفهوم قصير، وبعدها 10 أسئلة عليها.`,button:n?'كمّل الدرس':'ابدأ الدرس',path:'learn/'+t};
  if(!state.quiz[t])return {topic:t,title:topics[t],note:'خلصت المفاهيم. باقي 10 أسئلة تثبتها.',button:'ابدأ الأسئلة',path:'quiz/'+t};
 }
 if(!state.mock)return {title:'محاكاة الاختبار',note:'خلصت كل الدروس. جرّب 50 سؤال في 60 دقيقة زي الحقيقي.',button:'روح للمحاكاة',path:'exam'};
 if(mistakes().length)return {title:'راجع أخطاءك',note:`عندك ${mistakes().length} سؤال غلطت فيه.`,button:'ابدأ المراجعة',path:'errors'};
 return {title:'جاهز للاختبار',note:'اقرأ الخلاصة قبل ما تدخل. بالتوفيق.',button:'افتح الخلاصة',path:'sheet'};
}
function pathRow(n,title,path,info,pct,finished,current){
 return `<li><a href="#${path}" class="${finished?'finished':''} ${current?'current':''}"><span class="n">${finished?'✓':n}</span><strong>${title}</strong>${track(pct)}<small>${info}</small></a></li>`;
}
function home(){
 const step=nextStep(),wrong=mistakes().length;
 const moved=transfer.done;transfer.done=null;
 return `<div class="narrow">${moved===null?'':`<p class="moved" role="status">${moved?'✓ وصل تقدمك من الجهاز الثاني.':'الرابط ناقص أو غلط، وتقدمك هنا ما تغيّر. انسخ الرابط كامل وجرّب مرة ثانية.'}</p>`}<section class="now"><h1>${step.title}</h1><p>${step.note}</p>${link(step.button,step.path,'btn primary big')}</section>
 <h2>طريقك للاختبار</h2><p class="muted">امشِ بالترتيب. كل درس: تقرأ المفهوم بالإنجليزي وتحته العربي ومثال، وبعدها 10 أسئلة. اللي تغلط فيه ينحفظ في «أخطائي».</p>
 <ol class="path">${order12.map((t,i)=>{
  const n=seenIn(t),all=ofTopic(t).length,z=state.quiz[t];
  return pathRow(i+1,topics[t],'learn/'+t,z?`الأسئلة ${z.n} من ${z.of}`:n?`${n} من ${all}`:`${all} مفهوم`,percent(n,all),lessonDone(t)&&z&&z.n/z.of>=.7,step.topic===t);
 }).join('')}
 ${pathRow(13,'محاكاة الاختبار','exam',state.mock?`آخر نتيجة ${state.mock.score}٪`:'60 دقيقة',state.mock?.score||0,state.mock,step.path==='exam')}
 ${pathRow(14,'مراجعة الأخطاء','errors',wrong?`${wrong} سؤال`:'ما فيه أخطاء',0,state.mock&&!wrong,step.path==='errors')}
 ${pathRow(15,'الخلاصة قبل ما تدخل','sheet','كل درس في نقاط',0,false,step.path==='sheet')}</ol></div>`;
}
const points=l=>`<ul>${(l.key||[]).map(k=>`<li>${e(k)}</li>`).join('')}</ul>`;
const example=c=>`<div class="example"><b>مثال عشان تتذكر</b><mark>${e(c.ex)}</mark></div>`;
const term=(c,tag='h2')=>`<${tag} class="term en" lang="en">${e(c.term)}</${tag}>`;
const conceptHTML=(c,tag)=>`${term(c,tag)}<p class="say-en en" lang="en">${e(c.en)}</p><p class="say-ar">${e(c.ar)}</p>${example(c)}`;
let query='';
// English words match from their start, so "lora" does not find "exploratory".
const starts=(text,w)=>/^[a-z0-9]/.test(w)?text.split(/[^a-z0-9]+/).some(x=>x.startsWith(w.replace(/[^a-z0-9].*/,'')))&&text.includes(w):text.includes(w);
function found(){
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 if(!words.length)return `<ol class="path">${order12.map((t,i)=>pathRow(i+1,topics[t],'learn/'+t,`${seenIn(t)} من ${ofTopic(t).length}`,percent(seenIn(t),ofTopic(t).length),lessonDone(t)&&state.quiz[t]?.n/state.quiz[t]?.of>=.7,false)).join('')}</ol>`;
 const hits=concepts.map(c=>{const head=c.term.toLowerCase(),all=[head,c.en,c.ar,c.ex].join(' ').toLowerCase();return {c,rank:words.every(w=>starts(head,w))?0:words.every(w=>starts(all,w))?1:2}}).filter(x=>x.rank<2).sort((a,b)=>a.rank-b.rank);
 return hits.length?hits.slice(0,25).map(({c})=>`<section class="found">${conceptHTML(c)}</section>`).join(''):`<p class="space">ما لقيت «${e(query)}». جرّب كلمة إنجليزية وحدة، مثل LoRA.</p>`;
}
function lessonList(){
 return `<div class="narrow"><h1>الدروس</h1><input class="search" type="search" aria-label="ابحث عن مفهوم" placeholder="ابحث عن أي مفهوم، مثل NeMo أو BLEU" value="${e(query)}"><div id="found">${found()}</div></div>`;
}
function learn(){
 const list=ofTopic(part),details=sub==='details',l=lessons.find(x=>x.topic===part);
 const at=Math.min(state.at[part]||0,list.length),c=list[at];
 const tabs=`<h1>${topics[part]}</h1><div class="tabs"><a href="#learn/${part}" ${details?'':'aria-current="page"'}>المفاهيم</a><a href="#learn/${part}/details" ${details?'aria-current="page"':''}>تفاصيل وجداول</a></div>`;
 if(details)return `<article class="narrow prose">${tabs}${window.DEEP?.[part]||l?.html||empty('ما فيه تفاصيل لهذا الدرس.')}${l?`<h3>أهم النقاط</h3>${points(l)}`:''}<div class="actions">${link('ارجع للمفاهيم','learn/'+part)}</div></article>`;
 const toc=`<aside class="toc" aria-label="مفاهيم الدرس">${list.map((x,i)=>button(e(x.term),'at/'+i,`${state.seen[x.id]?'done':''} ${i===at?'here':''}`)).join('')}</aside>`;
 if(!c)return `<div class="lesson"><div>${tabs}<h2>خلصت مفاهيم الدرس</h2><p>الحين 10 أسئلة عليها. جاوب من ذاكرتك، ولو غلطت يطلع لك الشرح.</p><div class="actions">${link(state.quiz[part]?'أعد الأسئلة':'ابدأ الأسئلة','quiz/'+part,'btn primary big')}${button('ارجع لآخر مفهوم','at/'+(list.length-1))}</div></div>${toc}</div>`;
 return `<div class="lesson"><div>${tabs}<div class="row"><small>المفهوم ${at+1} من ${list.length}</small><a href="#quiz/${c.id}">اختبرني في هذا المفهوم</a></div>${track(percent(at+1,list.length))}
 ${conceptHTML(c)}
 <div class="move">${button('فهمت، التالي','understood','primary')}${button('السابق','at/'+(at-1),'',at?'':'disabled')}</div></div>${toc}</div>`;
}
function sheet(){
 return `<article class="narrow prose"><div class="row"><h1>الخلاصة</h1><div class="row">${link('بطاقات المراجعة','cards')}${button('طباعة','print')}</div></div>${lessons.map(l=>`<section><h3>${topics[l.topic]}</h3>${points(l)}</section>`).join('')}</article>`;
}
function questionHTML(q,seq,answers,show=false){
 const multi=q.correct.length>1;
 return `<h2 class="question en" lang="en">${e(q.q)}</h2>
 ${multi?`<p><strong>اختر ${q.correct.length} إجابات، حدّدت ${answers.length}</strong></p>`:''}
 ${seq.map((i,k)=>{
  const chosen=answers.includes(i),right=q.correct.includes(i);
  const style=show?(right?'right':chosen?'incorrect':''):chosen?'selected':'';
  const label=show?(right?(chosen?'✓ Your answer is correct':'✓ Correct answer'):chosen?'✗ Your answer':''):'';
  return button(`<b>${k+1}</b><span class="grow">${e(q.options[i])}${label?'<br><strong class="'+(right?'good':'bad')+'">'+label+'</strong>':''}</span>`,'pick/'+i,'option '+style,`dir="ltr" lang="en" aria-pressed="${chosen}" ${show?'disabled':''}`);
 }).join('')}`;
}
function feedback(q,a){
 const x=q.e||window.EXPLAIN?.[q.id]||{},c=conceptOf[q.id],ok=correct(q,a);
 const wrong=q.options.map((o,i)=>({o,i,why:window.WRONG?.[q.id]?.[i]||x.wrong?.[i],mine:a.includes(i)})).filter(w=>w.why&&!q.correct.includes(w.i)).sort((m,n)=>n.mine-m.mine);
 return `<div class="feedback" role="status"><h3 class="${ok?'good':'bad'}">${ok?'✓ صح':a.length?'✗ غلط، وهذا الشرح':'عادي، وهذا الشرح'}</h3>
 ${q.note?`<p class="notice">${e(q.note)}</p>`:''}
 ${c?`${term(c,'h4')}<p class="say-en en" lang="en">${e(c.en)}</p>`:''}
 <p class="say-ar">${e(x.ar||c?.ar)}</p>
 ${c?example(c):''}
 ${x.tip?`<p class="tip">في الاختبار: ${e(x.tip)}</p>`:''}
 ${wrong.length?`<div class="why"><h3>ليش الباقي غلط؟</h3><dl>${wrong.map(w=>`<dt class="en ${w.mine?'mine':''}" lang="en">${w.mine?'✗ ':''}${e(w.o)}</dt><dd>${e(w.why)}</dd>`).join('')}</dl></div>`:''}</div>`;
}
function choose(q,a,i){
 if(a.includes(i))return a.filter(v=>v!==i);
 if(q.correct.length===1)return [i];
 return a.length<q.correct.length?[...a,i]:a;
}
let page,part,sub,filters,session,deck;
function select(name,label,items){
 return `<label>${label}<select data-filter="${name}">${Object.entries(items).map(([v,t])=>`<option value="${e(v)}" ${String(filters[name])===v?'selected':''}>${e(t)}</option>`).join('')}</select></label>`;
}
// Ten questions for a lesson: never-seen and missed ones first, no near-duplicates.
function quizList(){
 if(conceptOf&&!topics[part])return concepts.find(c=>c.id===part)?.qs.map(id=>byId[id])||[];
 const groups=new Set(),rank=q=>state.history[q.id]?.wrong?0:!state.history[q.id]?1:2;
 return shuffle(questions.filter(q=>q.topic===part)).sort((a,b)=>rank(a)-rank(b)).filter(q=>{const g=q.group||q.id;return !groups.has(g)&&groups.add(g)}).slice(0,10);
}
function startPractice(){
 const f=filters;
 const list=page==='quiz'?quizList():page==='errors'?mistakes():part==='retry'?failed():questions.filter(q=>
 (!f.topic||q.topic===f.topic)&&(!f.source||q.src===f.source)&&
 (f.status==='all'||(f.status==='new'?!state.history[q.id]:state.history[q.id]?.wrong)));
 session={list:shuffle(list).slice(0,page==='practice'&&part!=='retry'&&+f.count||list.length),pos:0,score:0};
 prepare();
}
function prepare(){
 const q=session.list[session.pos];
 Object.assign(session,{q,seq:q?order(q):[],a:[],show:false});
}
function practiceEnd(){
 const {list,score}=session,errors=page==='errors',quiz=page==='quiz',c=concepts.find(x=>x.id===part);
 const title=list.length?`جاوبت صح على ${score} من ${list.length}`:errors?'ما عندك أخطاء للمراجعة':'ما فيه أسئلة بهذا الاختيار';
 let go;
 if(quiz&&c)go=link('ارجع للدرس','learn/'+c.topic,'btn primary');
 else if(quiz){
  const s=nextStep(),low=score/list.length<.7;
  go=(low?`<p>قبل ما تكمل، مرّ على المفاهيم مرة ثانية وأعد الأسئلة.</p>`:'')+`<div class="actions">${low?button('راجع المفاهيم','at/0','primary'):''}${link(s.topic?'الدرس الجاي: '+topics[s.topic]:s.button,s.path,low?'btn':'btn primary')}${button('أعد الأسئلة','again')}</div>`;
 }else go=`<div class="actions">${list.length&&(!errors||mistakes().length)?button('جولة ثانية','again','primary'):''}${errors||part==='retry'?link('روح للتدريب','practice'):link('راجع أخطائي','errors')}</div>`;
 return `<h2>${title}</h2>${quiz&&c?`<div class="actions">${go}</div>`:go}`;
}
function practice(){
 const {q,seq,a,show,pos,list}=session;
 const errors=page==='errors',retry=part==='retry',quiz=page==='quiz';
 const title=errors?'أخطائي':retry?'أسئلة غلطت فيها':quiz?(topics[part]?'أسئلة '+topics[part]:'اختبر نفسك'):'تدريب';
 const intro=errors?empty('جاوب السؤال صح مرتين ورا بعض ويطلع من القائمة. باقي '+mistakes().length+' سؤال.'):retry?`<p>${link('ارجع للنتيجة','exam','')}</p>`:quiz?'':
 `<div class="filters">${select('topic','الموضوع',{'':'كل المواضيع',...topics})}${select('source','المصدر',{'':'كل المصادر',...sources})}${select('status','الحالة',{all:'الكل',new:'جديد',wrong:'غلطت فيه'})}${select('count','عدد الأسئلة',{5:5,10:10,20:20,35:35,50:50,0:'الكل'})}</div>`;
 return `<div class="narrow"><h1>${title}</h1>${intro}<div class="space">
 ${q?`<div class="row"><small>السؤال ${pos+1} من ${list.length}</small></div>
 ${track(percent(pos+Number(show),list.length),'full')}${questionHTML(q,seq,a,show)}
 ${show?feedback(q,a)+`<div class="move">${button(pos+1===list.length?'شوف النتيجة':'السؤال التالي','next','primary')}</div>`:`<div class="actions">${q.correct.length>1?button('تأكيد الإجابة','confirm','primary',a.length!==q.correct.length?'disabled':''):''}${button('ما أعرف، اشرح لي','unknown')}</div>`}`:practiceEnd()}</div></div>`;
}
function reveal(unknown){
 const s=session;
 if(!s.q||s.show||(!unknown&&s.a.length!==s.q.correct.length))return;
 if(unknown)s.a=[];
 s.show=true;
 const ok=correct(s.q,s.a);
 s.score+=Number(ok);record(s.q,ok);save();render();
 $('.feedback')?.scrollIntoView({block:'nearest'});
}
const target='NVIDIA ما تعلن درجة النجاح، فخلّ هدفك هنا 80٪ أو أكثر.';
function begin(size){
 const list=draw(size);
 if(!list.length){alert('الأسئلة المتاحة لا تكفي لتوزيع الاختبار.');return}
 state.exam={end:Date.now()+(size===50?60:20)*60000,pos:0,items:list.map(q=>({id:q.id,seq:order(q),a:[],flag:false}))};
 save();render(true);
}
const answered=item=>item.a.length===byId[item.id]?.correct.length;
const failed=()=>state.exam?.done?state.exam.items.flatMap(x=>byId[x.id]&&!correct(byId[x.id],x.a)?[byId[x.id]]:[]):[];
function finish(auto){
 const ex=state.exam;
 if(!ex||ex.done)return;
 const left=ex.items.filter(x=>!answered(x)).length;
 if(!auto&&!confirm((left?'باقي '+left+' سؤال بدون إجابة مكتملة. ':'')+'تسلّم الاختبار الآن؟'))return;
 ex.done=true;ex.auto=auto;
 ex.items.forEach(x=>{const q=byId[x.id];if(q)record(q,correct(q,x.a))});
 if(ex.items.length>=50)state.mock={score:percent(ex.items.length-failed().length,ex.items.length)};
 save();
 if(page==='exam')render(true);
 else {$('#timeout').hidden=false;if(page==='home')render()}
}
function clockText(){
 const n=Math.max(0,Math.ceil((state.exam.end-Date.now())/1000));
 return [Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');
}
function tick(){
 const ex=state.exam;
 if(!ex||ex.done)return;
 if(ex.end<=Date.now()){finish(true);return}
 const clock=$('.timer');
 if(clock)clock.textContent=clockText();
}
function exam(){
 const ex=state.exam;
 if(!ex)return `<div class="narrow"><h1>محاكاة الاختبار</h1><p>زي الاختبار الحقيقي: 60 دقيقة، أسئلة بالإنجليزي، وبدون شرح لين تسلّم. الوقت يبدأ أول ما تضغط وما يوقف حتى لو قفلت الصفحة، فجهّز مكان هادي قبل.</p>
 <div class="actions">${button('ابدأ المحاكاة، 60 دقيقة','begin/50','primary big')}${button('تجربة سريعة، 20 دقيقة','begin/20')}</div><p class="muted">المحاكاة 50 سؤال، والتجربة السريعة 20 سؤال.</p>
 <h2 class="space">الأسئلة موزعة مثل الاختبار</h2><ul class="weights">${domains.map(([name,w])=>`<li><b>${w}٪</b><bdi>${name}</bdi></li>`).join('')}</ul>
 <p class="muted">${target}</p></div>`;
 if(ex.items.some(x=>!byId[x.id]))return `<div><p>بعض ملفات الأسئلة غير متاحة. أعد تحميل الصفحة بعد استعادتها لإكمال الاختبار.</p>${button('حذف الاختبار','discard')}</div>`;
 if(ex.done)return results(ex);
 const {items,pos}=ex,x=items[pos],q=byId[x.id],n=items.filter(answered).length;
 return `<div class="row countdown"><h1>${ex.items.length>=50?'محاكاة الاختبار':'تجربة سريعة'}</h1><div class="timer" aria-label="الوقت المتبقي">${clockText()}</div></div>
 <div class="exam"><div><div class="row"><b>السؤال ${pos+1} من ${items.length}</b>${button(x.flag?'⚑ معلّم للمراجعة':'⚐ علّم للمراجعة','flag',x.flag?'flagged':'')}</div>
 <div class="space">${questionHTML(q,x.seq,x.a)}</div>
 <div class="row space">${button('السابق','go/'+(pos-1),'',pos===0?'disabled':'')}${pos+1<items.length?button('التالي','go/'+(pos+1),'primary'):button('تسليم الاختبار','finish','primary')}</div></div>
 <aside><b>أجبت عن ${n} من ${items.length}</b>${track(percent(n,items.length),'full')}
 <small>الأزرق مجاوب، والأصفر معلّم للمراجعة</small><div class="grid">${items.map((item,i)=>button(i+1,'go/'+i,[i===pos?'current':'',answered(item)?'selected':'',item.flag?'flagged':''].join(' '),`aria-label="السؤال ${i+1} ${answered(item)?'مكتمل':'غير مكتمل'} ${item.flag?'للمراجعة':''}"`)).join('')}</div>${button('تسليم الاختبار','finish')}</aside></div>`;
}
function results(ex){
 const total=ex.items.length,n=total-failed().length,score=percent(n,total);
 return `<div class="narrow"><h1>نتيجة الاختبار</h1>
 <div><div class="score">${score}٪</div><p>جاوبت صح على ${n} من ${total}. ${ex.auto?'انتهى الوقت وسُلّم الاختبار تلقائيًا. ':''}${score>=80?'فوق الهدف، ممتاز.':'تحت الهدف. ابدأ بالمجال الأضعف تحت.'}</p><small>${target}</small>
 <div class="actions">${n<total?link('أعد الأسئلة التي أخطأت فيها','practice/retry','btn primary'):''}${button('اختبار جديد','discard')}</div></div>
 <div class="space"><h2>النتيجة حسب المجال</h2>${domains.map(([name],i)=>{const list=ex.items.filter(x=>domain(byId[x.id])===i);return metric(name,list.filter(x=>correct(byId[x.id],x.a)).length,list.length)}).join('')}</div>
 <div class="space"><h2>مراجعة كل الإجابات</h2>${ex.items.map((x,i)=>{
  const q=byId[x.id],ok=correct(q,x.a);
  return `<details><summary><b class="${ok?'good':'bad'}">${i+1}. ${ok?'✓ صح':x.a.length?'✗ غلط':'بدون إجابة'}</b> ${e(topics[q.topic])}${x.flag?' ⚑':''}<div class="en" dir="ltr">${e(q.q)}</div></summary>${questionHTML(q,x.seq,x.a,true)}${feedback(q,x.a)}</details>`;
 }).join('')}</div></div>`;
}
function flashcards(){
 const c=deck.list[deck.pos];
 return `<div class="narrow"><h1>بطاقات المراجعة</h1>
 <div class="filters">${select('topic','الموضوع',{'':'كل المواضيع',...topics})}</div>
 ${c?`<div class="row space"><b>البطاقة ${deck.pos+1} من ${deck.list.length}</b><small>عرفتها ${deck.list.filter(x=>state.known[x.id]).length}</small></div>
 ${button(`<p dir="ltr" class="en">${e(c.q)}</p>${deck.flip?`<p dir="ltr" class="en">${e(c.a)}</p><p dir="rtl">${e(c.ar)}</p>`:'<small>اضغط لعرض الإجابة</small>'}`,'flip','flip')}
 ${deck.flip?`<div class="actions">${button('عرفتها','known/yes','primary')}${button('ما عرفتها','known/no')}</div>`:''}`:
 `<div class="space">${deck.list.length?`<h2>انتهت الجولة</h2><p>عرفت ${deck.list.filter(x=>state.known[x.id]).length} من ${deck.list.length}</p>`:empty('لا توجد بطاقات لهذا الاختيار.')}
 <div class="actions">${button('جولة جديدة','deck')}${cards.some(x=>(!filters.topic||filters.topic===x.topic)&&state.known[x.id]===false)?button('راجع ما لم تعرفه','deck/unknown'):''}</div></div>`}</div>`;
}
function startCards(unknown=false){
 deck={list:shuffle(cards.filter(x=>(!filters.topic||filters.topic===x.topic)&&(!unknown||state.known[x.id]===false))),pos:0,flip:false};
}
function render(top=false){
 // One clock at a time: the study timer pauses and hides while the exam clock is on screen.
 const inExam=page==='exam'&&!!state.exam&&!state.exam.done;
 document.body.classList.toggle('in-exam',inExam);
 if(inExam){pomodoro.pause();pomodoro.close()}
 const active=document.activeElement?.dataset.action;
 main.innerHTML=({home,lessons:lessonList,learn,quiz:practice,practice,errors:practice,exam,cards:flashcards,sheet,move:transfer.page})[page]();
 const toc=$('.toc'),here=$('.toc .here');
 if(here)toc.scrollTop=here.offsetTop-toc.offsetTop-120;
 if(top){main.focus({preventScroll:true});window.scrollTo(0,0)}
 else if(active)Array.from(main.querySelectorAll('[data-action]')).find(b=>b.dataset.action===active)?.focus({preventScroll:true});
}
function route(){
 [page,part,sub]=location.hash.slice(1).split('/');
 if(page==='import'){
  transfer.done=transfer.unpack(part||'');page='home';
  history.replaceState(null,'','#home'); // a reload must not import again
 }
 if(page==='lessons'&&Object.hasOwn(topics,part))page='learn'; // old links
 if(!Object.hasOwn(pages,page)&&!Object.hasOwn(hidden,page)||page==='learn'&&!Object.hasOwn(topics,part))page='home';
 if(page==='exam'||!state.exam)$('#timeout').hidden=true;
 document.title=(pages[page]||hidden[page])+' | NCA-GENL';
 $('nav').innerHTML=Object.entries(pages).map(([p,t])=>`<a href="#${p}" ${(page===p||p==='lessons'&&['learn','quiz'].includes(page)||p==='sheet'&&page==='cards')?'aria-current="page"':''}>${t}</a>`).join('');
 $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 filters={topic:Object.hasOwn(topics,part)?part:'',source:part==='file95'?'verified95':'',status:'all',count:'20'};
 if(['practice','errors','quiz'].includes(page))startPractice();
 if(page==='cards')startCards();
 render(true);
}
main.onchange=ev=>{
 const el=ev.target;
 if(el.dataset.filter){
  filters[el.dataset.filter]=el.value;
  if(page==='cards')startCards();else startPractice();
  render();main.querySelector(`[data-filter="${el.dataset.filter}"]`).focus({preventScroll:true});
 }
};
main.oninput=ev=>{if(ev.target.matches('.search:not(#paste)')){query=ev.target.value;$('#found').innerHTML=found()}};
function action(value){
 const [type,arg]=value.split('/'),i=Number(arg),ex=state.exam;
 if(page==='exam'&&ex&&!ex.done&&Date.now()>=ex.end){finish(true);return}
 const item=ex?.items[ex.pos];
 switch(type){
 case 'share':case 'copy':case 'paste':transfer.act(type);return;
 case 'print':window.print();return;
 case 'understood':{
  const at=state.at[part]||0,c=ofTopic(part)[at];
  if(c)state.seen[c.id]=true;
  state.at[part]=at+1;save();render(true);return;
 }
 case 'at':state.at[part]=i;save();if(page==='learn')render(true);else location.hash='learn/'+part;return;
 case 'pick':
  if(page==='exam'){
   if(!item||ex.done)return;
   item.a=choose(byId[item.id],item.a,i);
  }else{
   if(session.show)return;
   session.a=choose(session.q,session.a,i);
   if(session.q.correct.length===1){reveal(false);return}
  }
  break;
 case 'confirm':reveal(false);return;
 case 'unknown':reveal(true);return;
 case 'next':
  session.pos++;prepare();
  if(page==='quiz'&&!session.q&&topics[part]){state.quiz[part]={n:session.score,of:session.list.length};save()}
  render(true);return;
 case 'again':startPractice();render(true);return;
 case 'begin':begin(i);return;
 case 'flag':item.flag=!item.flag;break;
 case 'go':ex.pos=i;save();render(true);return;
 case 'finish':finish(false);return;
 case 'discard':if(!confirm('تريد حذف هذا الاختبار؟ يبقى تقدمك في المواضيع والأخطاء محفوظًا.'))return;state.exam=null;save();render(true);return;
 case 'flip':deck.flip=!deck.flip;break;
 case 'known':state.known[deck.list[deck.pos].id]=arg==='yes';deck.pos++;deck.flip=false;break;
 case 'deck':startCards(arg==='unknown');break;
 }
 save();render();
}
main.onclick=ev=>{
 const b=ev.target.closest('[data-action]');
 if(b&&!b.disabled)action(b.dataset.action);
};
document.addEventListener('keydown',ev=>{
 if(ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||ev.target.closest('select,input,a,summary'))return;
 if(page==='learn'&&sub!=='details'){
  const move=ev.key==='ArrowLeft'||ev.key==='Enter'&&!ev.target.closest('button')?'understood':ev.key==='ArrowRight'?'at/'+((state.at[part]||0)-1):'';
  const b=move&&main.querySelector(`.move [data-action="${move}"]`);
  if(b&&!b.disabled){ev.preventDefault();action(move)}
  return;
 }
 const activeExam=page==='exam'&&state.exam&&!state.exam.done;
 const training=['practice','errors','quiz'].includes(page)&&session?.q;
 if(!activeExam&&!training)return;
 const opts=main.querySelectorAll('.option');
 if(!opts.length)return;
 if(/^[1-5]$/.test(ev.key)){ev.preventDefault();opts[Number(ev.key)-1]?.click()}
 if(ev.key==='Enter'&&!ev.target.closest('button:not(.option)')){
  ev.preventDefault();
  if(training)action(session.show?'next':'confirm');
  else if(state.exam.pos+1<state.exam.items.length)action('go/'+(state.exam.pos+1));
 }
});
window.addEventListener('hashchange',route);
document.addEventListener('visibilitychange',tick);
route();tick();setInterval(tick,1000);
