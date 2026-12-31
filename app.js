'use strict';
// In study order: the home path, lessons list and summary all follow it.
const topics={fundamentals:L('أساسيات AI و ML','AI and ML basics'),transformer:'Transformers',prompt:'Prompt Engineering',rag:L('RAG و Embeddings','RAG and embeddings'),finetune:L('Fine-tuning و PEFT','Fine-tuning and PEFT'),data:L('تحليل البيانات','Data analysis'),eval:L('التقييم والمقاييس','Evaluation and metrics'),nvidia:L('أدوات NVIDIA','NVIDIA tools'),deploy:L('النشر والتسريع','Deployment and speed'),alignment:L('Alignment والأمان','Alignment and safety'),ethics:'Trustworthy AI',python:L('Python والتطوير','Python and development')};
const order12=Object.keys(topics);
if(!EN)for(const t in topics)topics[t]='\u200f'+topics[t]; // keep mixed labels right-to-left
const domains=[
 ['Core ML & AI',30,['fundamentals','transformer','prompt','rag']],
 ['Software Development',24,['nvidia','deploy','python']],
 ['Experimentation',22,['finetune','eval']],
 ['Data Analysis',14,['data']],
 ['Trustworthy AI',10,['ethics','alignment']]
];
const pages={home:L('الرئيسية','Home'),lessons:L('الدروس','Lessons'),practice:L('تدريب','Practice'),exam:L('محاكاة','Exam'),errors:L('أخطائي','Mistakes'),sheet:L('الخلاصة','Summary')};
const hidden={learn:L('درس','Lesson'),check:L('اختبر نفسك','Test yourself'),ref:L('مرجع','Reference'),quiz:L('أسئلة الدرس','Lesson quiz'),cards:L('بطاقات','Cards'),move:L('نقل التقدم','Move progress'),final:L('المراجعة النهائية','Final review'),drill:L('المراجعة النهائية','Final review')}; // reachable, but not in the menu
const sources={bank200:L('بنك 200','200 bank'),verified95:L('ملف 95','95 file'),predicted:L('متوقعة','Predicted'),repeated:L('أسئلة جديدة','New questions')};
const questions=[...window.BANK||[],...window.VERIFIED||[],...window.PREDICTED||[]];
const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
// Final review: what the practice banks repeat. Each row: question id, banks, exam reports, group.
const final=(window.FINAL||[]).filter(r=>byId[r[0]]),finalOf=g=>final.filter(r=>r[3]===+g).map(r=>byId[r[0]]);
// Repeated ideas without the easy group: practice, lesson quizzes and the mock exam favor these.
const core=new Set(final.filter(r=>r[3]<2).map(r=>r[0]));
const lessons=order12.flatMap(t=>(window.LESSONS||[]).filter(l=>l.topic===t)),cards=window.FLASHCARDS||[];
const concepts=window.CONCEPTS||[];
const conceptOf={};
for(const c of concepts)for(const id of c.qs)conceptOf[id]=c;
const ofTopic=t=>concepts.filter(c=>c.topic===t);
const $=s=>document.querySelector(s), main=$('main');
const escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeText;
// Buttons are flex boxes: plain text goes in one span so spaces around numbers survive bidi().
const whole=t=>/</.test(t)?t:`<span>${t}</span>`;
const button=(text,action,cls='',attrs='')=>`<button class="${cls}" data-action="${e(action)}" ${attrs}>${whole(text)}</button>`;
const link=(text,path,cls='btn')=>`<a class="${cls}" href="#${e(path)}">${whole(text)}</a>`;
const percent=(n,total)=>total?Math.round(n*100/total):0;
const track=(n,cls='')=>`<div class="track ${cls}"><i style="width:${n}%"></i></div>`;
const metric=(name,n,total)=>`<div class="metric"><span><bdi>${e(name)}</bdi></span>${track(percent(n,total))}<b dir="ltr">${n}/${total}</b></div>`;
const empty=text=>`<p class="muted">${text}</p>`;
const key='nca-genl-study-v1';
const fresh=()=>({history:{},known:{},exam:null,seen:{},at:{},quiz:{},mock:null,redo:{},mode:'full'});
let state=fresh();
function storageWarning(){$('#warning').textContent=L('تعذّر حفظ التقدم على هذا الجهاز. أبقِ الصفحة مفتوحة.',"Progress can't be saved on this device. Keep this page open.")}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{storageWarning()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storageWarning()}}
// White by default; the choice is kept apart from study progress.
function showTheme(){
 const dark=document.documentElement.dataset.theme==='dark',label=dark?L('الوضع الفاتح','Light mode'):L('الوضع الداكن','Dark mode');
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
try{if(localStorage.getItem('nca-genl-math')==='simple')document.documentElement.dataset.math='simple'}catch{}
$('#reset').onclick=()=>{
 if(!confirm(L('تمسح كل التقدم والنتائج والاختبار الجاري؟','Clear all progress, results and the exam in progress?')))return;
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
 // Repeated ideas come first most of the time; the other questions fill in.
 const rank=new Map(pool.map(q=>[q.id,Math.random()+(!core.has(q.id)&&Math.random()>.15?1:0)]));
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
 if(state.exam&&!state.exam.done)return {title:L('اختبارك شغال','Your exam is running'),note:L('الوقت يمشي، كمّل من نفس السؤال.','The clock is ticking. Continue from the same question.'),button:L('كمّل الاختبار','Continue the exam'),path:'exam'};
 for(const t of order12){
  const n=seenIn(t),all=ofTopic(t).length;
  if(n<all)return {topic:t,title:topics[t],note:n?`${L(`وقفت عند المفهوم ${Math.min((state.at[t]||0)+1,all)} من ${all}.`,`You stopped at concept ${Math.min((state.at[t]||0)+1,all)} of ${all}.`)}`:`${L(`${all} مفهوم على جولات قصيرة، وبعدها 10 أسئلة.`,`${all} concepts in short rounds, then 10 questions.`)}`,button:n?L('كمّل الدرس','Continue the lesson'):L('ابدأ الدرس','Start the lesson'),path:'learn/'+t};
  if(!state.quiz[t])return {topic:t,title:topics[t],note:L('خلصت المفاهيم. باقي 10 أسئلة تثبتها.','Concepts done. 10 questions left to make them stick.'),button:L('ابدأ الأسئلة','Start the questions'),path:'quiz/'+t};
 }
 if(!state.mock)return {title:L('محاكاة الاختبار','Mock exam'),note:L('خلصت كل الدروس. جرّب 50 سؤال في 60 دقيقة زي الحقيقي.','All lessons done. Try 50 questions in 60 minutes, like the real exam.'),button:L('روح للمحاكاة','Go to the mock exam'),path:'exam'};
 if(mistakes().length)return {title:L('راجع أخطاءك','Review your mistakes'),note:`${L(`عندك ${mistakes().length} سؤال غلطت فيه.`,`Questions you missed: ${mistakes().length}.`)}`,button:L('ابدأ المراجعة','Start the review'),path:'errors'};
 return {title:L('جاهز للاختبار','Ready for the exam'),note:L('اقرأ الخلاصة قبل ما تدخل. بالتوفيق.','Read the summary before you go in. Good luck.'),button:L('افتح الخلاصة','Open the summary'),path:'sheet'};
}
function pathRow(n,title,path,info,pct,finished,current){
 return `<li><a href="#${path}" class="${finished?'finished':''} ${current?'current':''}"><span class="n">${finished?'✓':n}</span><strong>${title}</strong>${track(pct)}<small>${info}</small></a></li>`;
}
function home(){
 const step=nextStep(),wrong=mistakes().length;
 const moved=transfer.done;transfer.done=null;
 return `<div class="narrow">${moved===null?'':`<p class="moved" role="status">${moved?L('✓ وصل تقدمك من الجهاز الثاني.','✓ Your progress arrived from the other device.'):L('الرابط ناقص أو غلط، وتقدمك هنا ما تغيّر. انسخ الرابط كامل وجرّب مرة ثانية.','The link is incomplete or wrong, and your progress here has not changed. Copy the whole link and try again.')}</p>`}<section class="now"><h1>${step.title}</h1><p>${step.note}</p>${link(step.button,step.path,'btn primary big')}</section>
 <a class="last" href="#final"><b>${hidden.final}</b><span>${L(`${final.length} فكرة تتكرر في بنوك الأسئلة، مرتبة من الأكثر تكرارًا`,`${final.length} ideas that practice banks repeat, most repeated first`)}</span></a>
 <h2>${L(`طريقك للاختبار`,`Your path to the exam`)}</h2><p class="muted">${L(`امشِ بالترتيب. تقرأ كم مفهوم، وتنختبر فيها على طول، واللي تغلط فيه يرجع لك بعد شوي.`,`Go in order. Read a few concepts, get tested on them right away, and see the ones you missed again soon.`)}</p>${modeSwitch()}
 <ol class="path">${order12.map((t,i)=>{
  const n=seenIn(t),all=ofTopic(t).length,z=state.quiz[t];
  return pathRow(i+1,topics[t],'learn/'+t,z?`${L(`الأسئلة ${z.n} من ${z.of}`,`Quiz ${z.n} of ${z.of}`)}`:n?`${L(`${n} من ${all}`,`${n} of ${all}`)}`:`${L(`${all} مفهوم`,`${all} concepts`)}`,percent(n,all),lessonDone(t)&&z&&z.n/z.of>=.7,step.topic===t);
 }).join('')}
 ${pathRow(13,L('محاكاة الاختبار','Mock exam'),'exam',state.mock?`${L(`آخر نتيجة ${state.mock.score}٪`,`Last score ${state.mock.score}%`)}`:L('60 دقيقة','60 minutes'),state.mock?.score||0,state.mock,step.path==='exam')}
 ${pathRow(14,L('مراجعة الأخطاء','Review mistakes'),'errors',wrong?`${L(`${wrong} سؤال`,`To review: ${wrong}`)}`:L('ما فيه أخطاء','No mistakes'),0,state.mock&&!wrong,step.path==='errors')}
 ${pathRow(15,L('الخلاصة قبل ما تدخل','Summary before the exam'),'sheet',L('كل درس في نقاط','Every lesson in points'),0,false,step.path==='sheet')}
 ${pathRow(16,hidden.final,'final',`${L(`${final.filter(r=>mastered(byId[r[0]])).length} من ${final.length}`,`${final.filter(r=>mastered(byId[r[0]])).length} of ${final.length}`)}`,percent(final.filter(r=>mastered(byId[r[0]])).length,final.length),final.every(r=>mastered(byId[r[0]])),false)}</ol></div>`;
}
const points=l=>`<ul>${(l.key||[]).map(k=>`<li>${e(k)}</li>`).join('')}</ul>`;
const example=c=>`<div class="example"><b>${L(`مثال عشان تتذكر`,`Example to remember`)}</b><mark>${e(c.ex)}</mark></div>`;
const term=(c,tag='h2')=>`<${tag} class="term en" lang="en">${e(c.term)}</${tag}>`;
// Reading a few concepts and then recalling them beats paging through one by one.
const modes={quick:{name:L('سريع','Quick'),size:5,note:L('5 مفاهيم مختصرة، ثم أسئلة عليها','5 short concepts, then questions on them')},full:{name:L('كامل','Full'),size:3,note:L('3 مفاهيم برسومات وشرح عميق، ثم أسئلة عليها','3 concepts with figures and a deep explanation, then questions on them')}};
const mode=()=>modes[state.mode]||modes.full;
const modeSwitch=()=>`<div class="mode"><div role="group" aria-label="${L(`طريقة المذاكرة`,`Study mode`)}">${Object.entries(modes).map(([m,x])=>button(x.name,'mode/'+m,'',`aria-pressed="${x===mode()}"`)).join('')}</div><small>${mode().note}</small></div>`;
const docs={c27:'https://arxiv.org/abs/1706.03762',c66:'https://arxiv.org/abs/2005.11401',c87:'https://arxiv.org/abs/2106.09685',c88:'https://arxiv.org/abs/2305.14314',c142:'https://docs.nvidia.com/nemo-framework/user-guide/latest/overview.html',c143:'https://docs.nvidia.com/nemo/curator/latest/',c144:'https://docs.nvidia.com/nemo/guardrails/latest/index.html',c145:'https://docs.nvidia.com/nemo/guardrails/latest/index.html',c146:'https://docs.nvidia.com/tensorrt/index.html',c147:'https://nvidia.github.io/TensorRT-LLM/',c148:'https://docs.nvidia.com/triton-inference-server/',c150:'https://docs.nvidia.com/triton-inference-server/',c151:'https://docs.nvidia.com/triton-inference-server/',c152:'https://docs.nvidia.com/datacenter/tesla/mig-user-guide/',c153:'https://docs.nvidia.com/nim/index.html',c154:'https://docs.nvidia.com/ai-enterprise/',c155:'https://github.com/NVIDIA/Megatron-LM',c156:'https://docs.nvidia.com/cuda/',c157:'https://docs.rapids.ai/',c158:'https://docs.rapids.ai/api/cudf/stable/',c159:'https://docs.rapids.ai/api/cuml/stable/',c160:'https://docs.rapids.ai/api/cugraph/stable/',c162:'https://catalog.ngc.nvidia.com/',c165:'https://onnx.ai/'};
function deep(c){
 const m=figures.MORE[c.id];
 return m?`<dl class="deep"><dt>${L(`كيف يشتغل`,`How it works`)}</dt><dd>${e(m.how)}</dd><dt>${L(`متى تستخدمه`,`When to use`)}</dt><dd>${e(m.use)}</dd><dt>${L(`لا تتلخبط`,`Don't mix up`)}</dt><dd>${e(m.trap)}</dd>${docs[c.id]?`<dt>${L(`المصدر</dt>`,`Source</dt>`)}<dd><a href="${docs[c.id]}" target="_blank" rel="noopener">${L(`افتح المرجع الرسمي`,`Open the official reference`)}</a></dd>`:''}</dl>`:'';
}
const brief=(c,tag)=>`${term(c,tag)}<p class="say-en en" lang="en">${e(c.en)}</p>${EN?'':`<p class="say-ar">${e(c.ar)}</p>`}`;
const fullHTML=(c,tag)=>`${brief(c,tag)}${figures.html(c.id)}${example(c)}${deep(c)}`;
const quickHTML=(c,tag)=>`${brief(c,tag)}${example(c)}<details class="more"><summary>${L(`الرسم والشرح العميق`,`Figure and deep explanation`)}</summary>${figures.html(c.id)}${deep(c)}</details>`;
let query='';
// English words match from their start, so "lora" does not find "exploratory".
const starts=(text,w)=>/^[a-z0-9]/.test(w)?text.split(/[^a-z0-9]+/).some(x=>x.startsWith(w.replace(/[^a-z0-9].*/,'')))&&text.includes(w):text.includes(w);
function found(){
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 if(!words.length)return `<ol class="path">${order12.map((t,i)=>pathRow(i+1,topics[t],'learn/'+t,`${L(`${seenIn(t)} من ${ofTopic(t).length}`,`${seenIn(t)} of ${ofTopic(t).length}`)}`,percent(seenIn(t),ofTopic(t).length),lessonDone(t)&&state.quiz[t]?.n/state.quiz[t]?.of>=.7,false)).join('')}</ol>
 <h2 class="space">${L(`المرجع</h2>`,`Reference</h2>`)}<p class="muted">${L(`كل المفاهيم برسوماتها وشرحها. ارجع لها أي وقت.`,`Every concept with its figure and explanation. Come back any time.`)}</p>${order12.map(t=>`<details><summary><b>${topics[t]}</b></summary><div class="terms">${ofTopic(t).map(c=>`<a href="#ref/${c.id}" lang="en">${e(c.term)}</a>`).join('')}</div></details>`).join('')}`;
 const hits=concepts.map(c=>{const head=c.term.toLowerCase(),all=[head,c.en,c.ar,c.ex,...Object.values(figures.MORE[c.id]||{}).slice(0,3)].join(' ').toLowerCase();return {c,rank:words.every(w=>starts(head,w))?0:words.every(w=>starts(all,w))?1:2}}).filter(x=>x.rank<2).sort((a,b)=>a.rank-b.rank);
 return hits.length?hits.slice(0,25).map(({c})=>`<section class="found">${quickHTML(c)}</section>`).join(''):`<p class="space">${L(`ما لقيت «${e(query)}». جرّب كلمة إنجليزية وحدة، مثل LoRA.`,`Nothing found for "${e(query)}". Try a single word, such as LoRA.`)}</p>`;
}
function lessonList(){
 return `<div class="narrow"><h1>${L(`الدروس والمرجع`,`Lessons and reference`)}</h1><input class="search" type="search" aria-label="${L(`ابحث عن مفهوم`,`Search for a concept`)}" placeholder="${L(`ابحث عن أي مفهوم، مثل NeMo أو BLEU`,`Search any concept, such as NeMo or BLEU`)}" value="${e(query)}"><div id="found">${found()}</div></div>`;
}
let roundNote='';
const redoList=t=>(state.redo?.[t]||[]).map(id=>concepts.find(c=>c.id===id)).filter(Boolean);
const group=t=>{const at=state.at[t]||0;return ofTopic(t).slice(at,at+mode().size)};
// One question per concept just read, plus up to three that were missed earlier.
function checkList(t){
 const now=group(t),used=new Set(),rank=q=>!state.history[q.id]?0:state.history[q.id].wrong?1:2;
 return [...now,...redoList(t).filter(c=>!now.includes(c)).slice(0,now.length?3:10)].flatMap(c=>{
  const q=shuffle(c.qs.map(id=>byId[id])).sort((a,b)=>rank(a)-rank(b)).find(x=>!used.has(x.id));
  if(q)used.add(q.id);
  return q?[q]:[];
 });
}
function endRound(t,results){
 for(const c of group(t))state.seen[c.id]=true;
 state.at[t]=Math.min((state.at[t]||0)+mode().size,ofTopic(t).length);
 const redo=new Set(state.redo?.[t]||[]);
 for(const [id,ok] of results)ok?redo.delete(id):redo.add(id);
 state.redo={...state.redo,[t]:[...redo]};
 if(results.length){
  const right=results.filter(r=>r[1]).length,all=results.length;
  roundNote=`${L(`جاوبت ${right} من ${all}. ${right===all?'ممتاز، كمّل.':'اللي غلطت فيه يرجع لك في الجولة الجاية.'}`,`You got ${right} of ${all}. ${right===all?'Excellent, keep going.':'What you missed comes back in the next round.'}`)}`;
 }
 save();
}
function learn(){
 const list=ofTopic(part),details=sub==='details',l=lessons.find(x=>x.topic===part);
 const at=Math.min(state.at[part]||0,list.length),now=group(part),quick=mode()===modes.quick;
 const tabs=`<h1>${topics[part]}</h1><div class="tabs"><a href="#learn/${part}" ${details?'':'aria-current="page"'}>${L(`المفاهيم</a>`,`Concepts</a>`)}<a href="#learn/${part}/details" ${details?'aria-current="page"':''}>${L(`تفاصيل وجداول`,`Details and tables`)}</a></div>`;
 if(details)return `<article class="narrow prose">${tabs}${(window.DEEP?.[part]||l?.html)?.replace(/<p data-math="(c\d+)"><\/p>/g,(_,id)=>figures.mathOf(id))||empty(L('ما فيه تفاصيل لهذا الدرس.','No details for this lesson.'))}${l?`<h3>${L(`أهم النقاط`,`Key points`)}</h3>${points(l)}`:''}<div class="actions">${link(L('ارجع للمفاهيم','Back to the concepts'),'learn/'+part)}</div></article>`;
 const note=roundNote?`<p class="moved" role="status">${roundNote}</p>`:'';roundNote='';
 const toc=`<aside class="toc" aria-label="${L(`مفاهيم الدرس"`,`Concepts in this lesson"`)}>${list.map((x,i)=>button(e(x.term),'at/'+i,`${state.seen[x.id]?'done':''} ${now.includes(x)?'here':''}`)).join('')}</aside>`;
 if(!now.length){
  const redo=redoList(part);
  return `<div class="lesson"><div>${tabs}${note}<h2>${L(`خلصت مفاهيم الدرس`,`You finished this lesson's concepts`)}</h2>${redo.length?`<p>${L(`باقي ${redo.length} غلطت فيها. راجعها أول، وبعدها 10 أسئلة على الدرس كله.`,`Still to fix: ${redo.length}. Review those first, then answer 10 questions on the whole lesson.`)}</p>`:L('<p>الحين 10 أسئلة على الدرس كله. جاوب من ذاكرتك، ولو غلطت يطلع لك الشرح.</p>','<p>Now 10 questions on the whole lesson. Answer from memory. If you miss one, you get the explanation.</p>')}<div class="actions">${redo.length?link(L('راجع اللي غلطت فيه','Review what you missed'),'check/'+part,'btn primary big'):''}${link(state.quiz[part]?L('أعد الأسئلة','Redo the questions'):L('ابدأ الأسئلة','Start the questions'),'quiz/'+part,redo.length?'btn':'btn primary big')}${button(L('ارجع للمفاهيم','Back to the concepts'),'at/0')}</div></div>${toc}</div>`;
 }
 return `<div class="lesson"><div>${tabs}${note}${modeSwitch()}<p class="where"><small>${now.length>1?`${L(`المفاهيم ${at+1} إلى ${at+now.length}`,`Concepts ${at+1} to ${at+now.length}`)}`:`${L(`المفهوم ${at+1}`,`Concept ${at+1}`)}`}${L(' من ',' of ')}${list.length}</small></p>${track(percent(at,list.length))}
 ${now.map(c=>`<section class="concept ${quick?'quick':''}">${quick?quickHTML(c):fullHTML(c)}</section>`).join('')}
 <div class="move">${link(L('قريتها، اختبرني','I read them, test me'),'check/'+part,'btn primary')}${button(L('تخطّى','Skip'),'skip')}${at?button(L('السابق','Previous'),'at/'+Math.max(0,at-mode().size)):''}</div></div>${toc}</div>`;
}
function reference(){
 const c=concepts.find(x=>x.id===part),list=ofTopic(c.topic),i=list.indexOf(c);
 return `<div class="narrow"><p><a href="#lessons">${L(`الدروس والمرجع`,`Lessons and reference`)}</a></p>${fullHTML(c,'h1')}<div class="actions">${link(L('اختبرني فيه','Test me on it'),'quiz/'+c.id,'btn primary')}${i?link(L('السابق','Previous'),'ref/'+list[i-1].id):''}${list[i+1]?link(L('التالي','Next'),'ref/'+list[i+1].id):''}</div></div>`;
}
function sheet(){
 return `<article class="narrow prose"><div class="row"><h1>${L(`الخلاصة`,`Summary`)}</h1><div class="row">${link(hidden.final,'final')}${link(L('بطاقات المراجعة','Flashcards'),'cards')}${button(L('طباعة','Print'),'print')}</div></div>${lessons.map(l=>`<section><h3>${topics[l.topic]}</h3>${points(l)}</section>`).join('')}</article>`;
}
const groups3=[
 [L('الأهم','Most important'),L('تكررت في 8 بنوك أو أكثر، أو في 5 بنوك وذكر موضوعها ناس اختبروا. لو وقتك قصير ابدأ وخلص هنا.','Repeated in 8 or more banks, or in 5 with a topic that test-takers reported. If time is short, start and finish here.')],
 [L('مكررة كمان','Also repeated'),L('تكررت أقل، وفيها أسئلة مواقف وتفريق بين الأدوات.','Repeated less often, with scenarios and choices between tools.')],
 [L('أساسيات سريعة','Quick basics'),L('مكررة بس سهلة. مرّ عليها مرة وحدة.','Repeated but easy. One quick pass is enough.')]
];
// The answer stays hidden until opened, so each row is a small memory test.
function finalRow([id,banks,reports],n){
 const q=byId[id],h=state.history[id],x=q.e||window.EXPLAIN?.[id]||{},c=conceptOf[id];
 return `<li><details><summary><span class="n">${n}</span><span class="grow"><bdi class="en fq" dir="ltr" lang="en">${e(q.q)}</bdi><small>${L(`في ${banks} بنك`,`In ${banks} banks`)}${reports?L(` · ذكر موضوعه ${reports} من 9 اختبروا`,` · topic reported by ${reports} of 9 test-takers`):''}${h?` · <b class="${h.wrong?'bad':'good'}">${h.wrong?L('✗ غلطت فيه','✗ Missed'):L('✓ جاوبته','✓ Answered')}</b>`:''}</small></span></summary>
 <div class="ans">${q.correct.map(i=>`<p class="en right-line" dir="ltr" lang="en">✓ ${e(q.options[i])}</p>`).join('')}<p>${e(x.ar||c?.ar)}</p>${x.tip?`<p class="tip">${e(x.tip)}</p>`:''}${q.note?`<p class="notice">${e(q.note)}</p>`:''}${c?link(L('افتح المفهوم','Open the concept'),'ref/'+c.id,''):''}</div></details></li>`;
}
function finalPage(){
 return `<div class="narrow final"><h1>${hidden.final}</h1><p>${L(`جمعنا 21 بنك أسئلة: ملفاتك الاثنين و19 بنك عام من GitHub، وطلعنا الأفكار اللي تتكرر بينها. جاوب في بالك، وبعدها افتح السؤال وتأكد.`,`We compared 21 question banks: your two files and 19 public ones from GitHub, and kept the ideas they repeat. Answer in your head, then open the question to check.`)}</p>
 <p class="muted">${L(`التكرار يعني إن الفكرة مهمة، وما يضمن إنها تجي في الاختبار. الأسئلة من ملفاتك وموقعك، والناقص انكتب له سؤال جديد.`,`Repetition means an idea matters. It does not guarantee it will be in the exam. The questions come from your files and this site, with new ones written for the gaps.`)}</p>
 ${groups3.map(([t,d],g)=>{const rows=final.filter(r=>r[3]===g),k=rows.filter(r=>mastered(byId[r[0]])).length;
  return `<section><h2>${t}</h2><p class="muted">${d}</p>${metric(L('جاوبت صح','Answered right'),k,rows.length)}<div class="actions">${link(L(`اختبرني في 20 منها`,`Test me on 20 of them`),'drill/'+g,'btn primary')}</div><ol class="flist">${rows.map((r,i)=>finalRow(r,i+1)).join('')}</ol></section>`}).join('')}</div>`;
}
// Twenty at a time: new and missed ones first, most repeated first.
function drillList(){
 const rank=q=>{const h=state.history[q.id];return h?.wrong?0:h?2:1};
 return finalOf(part).map((q,i)=>[q,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).slice(0,20).map(x=>x[0]);
}
function questionHTML(q,seq,answers,show=false){
 const multi=q.correct.length>1;
 return `<h2 class="question en" lang="en">${e(q.q)}</h2>
 ${multi?`<p><strong>${L(`اختر ${q.correct.length} إجابات، حدّدت ${answers.length}`,`Choose ${q.correct.length} answers, ${answers.length} selected`)}</strong></p>`:''}
 ${seq.map((i,k)=>{
  const chosen=answers.includes(i),right=q.correct.includes(i);
  const style=show?(right?'right':chosen?'incorrect':''):chosen?'selected':'';
  const label=show?(right?(chosen?'✓ Your answer is correct':'✓ Correct answer'):chosen?'✗ Your answer':''):'';
  return button(`<b>${k+1}</b><span class="grow">${e(q.options[i])}${label?'<br><strong class="'+(right?'good':'bad')+'">'+label+'</strong>':''}</span>`,'pick/'+i,'option '+style,`dir="ltr" lang="en" aria-pressed="${chosen}" ${show?'disabled':''}`);
 }).join('')}${figures.hasMath(q.options.join(' '))?figures.mathSwitch:''}`;
}
function feedback(q,a){
 const x=q.e||window.EXPLAIN?.[q.id]||{},c=conceptOf[q.id],ok=correct(q,a);
 const wrong=q.options.map((o,i)=>({o,i,why:window.WRONG?.[q.id]?.[i]||x.wrong?.[i],mine:a.includes(i)})).filter(w=>w.why&&!q.correct.includes(w.i)).sort((m,n)=>n.mine-m.mine);
 return `<div class="feedback" role="status"><h3 class="${ok?'good':'bad'}">${ok?L('✓ صح','✓ Correct'):a.length?L('✗ غلط، وهذا الشرح','✗ Wrong, here is why'):L('عادي، وهذا الشرح','No problem, here is the explanation')}</h3>
 ${q.note?`<p class="notice">${e(q.note)}</p>`:''}
 ${c?`${term(c,'h4')}<p class="say-en en" lang="en">${e(c.en)}</p>`:''}
 <p class="say-ar">${e(x.ar||c?.ar)}</p>
 ${c?figures.html(c.id)+example(c):''}
 ${x.tip?`<p class="tip">${L(`في الاختبار: ${e(x.tip)}`,`In the exam: ${e(x.tip)}`)}</p>`:''}
 ${wrong.length?`<div class="why"><h3>${L(`ليش الباقي غلط؟`,`Why are the others wrong?`)}</h3><dl>${wrong.map(w=>`<dt class="${w.mine?'mine':''}">${w.mine?'✗ ':''}<bdi dir="ltr" lang="en">${e(w.o)}</bdi></dt><dd>${e(w.why)}</dd>`).join('')}</dl></div>`:''}
 ${c?`<details class="more"><summary>${L(`اشرح لي المفهوم أكثر`,`Explain the concept more`)}</summary>${deep(c)}</details>`:''}</div>`;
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
 const groups=new Set(),rank=q=>state.history[q.id]?.wrong?0:!state.history[q.id]?(core.has(q.id)?1:2):3;
 return shuffle(questions.filter(q=>q.topic===part)).sort((a,b)=>rank(a)-rank(b)).filter(q=>{const g=q.group||q.id;return !groups.has(g)&&groups.add(g)}).slice(0,10);
}
function startPractice(){
 const f=filters;
 const list=page==='check'?checkList(part):page==='quiz'?quizList():page==='drill'?drillList():page==='errors'?mistakes():part==='retry'?failed():questions.filter(q=>
 (!f.topic||q.topic===f.topic)&&(!f.source||(f.source==='core'?core.has(q.id):q.src===f.source))&&
 (f.status==='all'||(f.status==='new'?!state.history[q.id]:state.history[q.id]?.wrong)));
 session={list:shuffle(list).slice(0,page==='practice'&&part!=='retry'&&+f.count||list.length),pos:0,score:0,results:[]};
 prepare();
}
function prepare(){
 const q=session.list[session.pos];
 Object.assign(session,{q,seq:q?order(q):[],a:[],show:false});
}
function practiceEnd(){
 const {list,score}=session,errors=page==='errors',quiz=page==='quiz',c=concepts.find(x=>x.id===part);
 const title=list.length?`${L(`جاوبت صح على ${score} من ${list.length}`,`You got ${score} of ${list.length} right`)}`:errors?L('ما عندك أخطاء للمراجعة','No mistakes to review'):L('ما فيه أسئلة بهذا الاختيار','No questions match this choice');
 let go;
 if(quiz&&c)go=link(L('ارجع للمفهوم','Back to the concept'),'ref/'+c.id,'btn primary');
 else if(page==='drill')go=`<div class="actions">${button(L('20 سؤال ثانية','Another 20'),'again','primary')}${link(L('ارجع للقائمة','Back to the list'),'final')}${link(L('راجع أخطائي','Review my mistakes'),'errors')}</div>`;
 else if(quiz){
  const s=nextStep(),low=score/list.length<.7;
  go=(low?`<p>${L(`قبل ما تكمل، مرّ على المفاهيم مرة ثانية وأعد الأسئلة.`,`Before you move on, go over the concepts again and redo the questions.`)}</p>`:'')+`<div class="actions">${low?button(L('راجع المفاهيم','Review the concepts'),'at/0','primary'):''}${link(s.topic?L('الدرس الجاي: ','Next lesson: ')+topics[s.topic]:s.button,s.path,low?'btn':'btn primary')}${button(L('أعد الأسئلة','Redo the questions'),'again')}</div>`;
 }else go=`<div class="actions">${list.length&&(!errors||mistakes().length)?button(L('جولة ثانية','Another round'),'again','primary'):''}${errors||part==='retry'?link(L('روح للتدريب','Go to practice'),'practice'):link(L('راجع أخطائي','Review my mistakes'),'errors')}</div>`;
 return `<h2>${title}</h2>${quiz&&c?`<div class="actions">${go}</div>`:go}`;
}
function practice(){
 const {q,seq,a,show,pos,list}=session;
 const errors=page==='errors',retry=part==='retry',drill=page==='drill',quiz=page==='quiz'||drill;
 const check=page==='check',title=check?L('جاوب من ذاكرتك','Answer from memory'):errors?L('أخطائي','Mistakes'):retry?L('أسئلة غلطت فيها','Questions you missed'):drill?hidden.drill+': '+groups3[part][0]:quiz?(topics[part]?L('أسئلة ','Quiz: ')+topics[part]:L('اختبر نفسك','Test yourself')):L('تدريب','Practice');
 const intro=errors?empty(L('جاوب السؤال صح مرتين ورا بعض ويطلع من القائمة. باقي ','Answer a question right twice in a row and it leaves the list. Left: ')+mistakes().length+L(' سؤال.','.')):retry?`<p>${link(L('ارجع للنتيجة','Back to the result'),'exam','')}</p>`:quiz||check?'':
 `<div class="filters">${select('topic',L('الموضوع','Topic'),{'':L('كل المواضيع','All topics'),...topics})}${select('source',L('المصدر','Source'),{core:L('المكررة بس','Repeated only'),'':L('كل المصادر','All sources'),...sources})}${select('status',L('الحالة','Status'),{all:L('الكل','All'),new:L('جديد','New'),wrong:L('غلطت فيه','Missed')})}${select('count',L('عدد الأسئلة','Number of questions'),{5:5,10:10,20:20,35:35,50:50,0:L('الكل','All')})}</div>`;
 return `<div class="narrow"><h1>${title}</h1>${intro}<div class="space">
 ${q?`<div class="row"><small>${L(`السؤال ${pos+1} من ${list.length}`,`Question ${pos+1} of ${list.length}`)}</small></div>
 ${track(percent(pos+Number(show),list.length),'full')}${questionHTML(q,seq,a,show)}
 ${show?feedback(q,a)+`<div class="move">${button(pos+1<list.length?L('السؤال التالي','Next question'):check?L('كمّل الدرس','Continue the lesson'):L('شوف النتيجة','See the result'),'next','primary')}</div>`:`<div class="actions">${q.correct.length>1?button(L('تأكيد الإجابة','Confirm answer'),'confirm','primary',a.length!==q.correct.length?'disabled':''):''}${button(L('ما أعرف، اشرح لي',"I don't know, explain it"),'unknown')}</div>`}`:practiceEnd()}</div></div>`;
}
function reveal(unknown){
 const s=session;
 if(!s.q||s.show||(!unknown&&s.a.length!==s.q.correct.length))return;
 if(unknown)s.a=[];
 s.show=true;
 const ok=correct(s.q,s.a);
 s.score+=Number(ok);record(s.q,ok);if(conceptOf[s.q.id])s.results.push([conceptOf[s.q.id].id,ok]);save();render();
 $('.feedback')?.scrollIntoView({block:'nearest'});
}
const target=L('NVIDIA ما تعلن درجة النجاح، فخلّ هدفك هنا 80٪ أو أكثر.','NVIDIA does not publish the passing score, so aim for 80% or more here.');
function begin(size){
 const list=draw(size);
 if(!list.length){alert(L('الأسئلة المتاحة لا تكفي لتوزيع الاختبار.','There are not enough questions for the exam mix.'));return}
 state.exam={end:Date.now()+(size===50?60:20)*60000,pos:0,items:list.map(q=>({id:q.id,seq:order(q),a:[],flag:false}))};
 save();render(true);
}
const answered=item=>item.a.length===byId[item.id]?.correct.length;
const failed=()=>state.exam?.done?state.exam.items.flatMap(x=>byId[x.id]&&!correct(byId[x.id],x.a)?[byId[x.id]]:[]):[];
function finish(auto){
 const ex=state.exam;
 if(!ex||ex.done)return;
 const left=ex.items.filter(x=>!answered(x)).length;
 if(!auto&&!confirm((left?L('باقي ','Unanswered questions: ')+left+L(' سؤال بدون إجابة مكتملة. ','. '):'')+L('تسلّم الاختبار الآن؟','Submit the exam now?')))return;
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
 if(!ex)return `<div class="narrow"><h1>${L(`محاكاة الاختبار`,`Mock exam`)}</h1><p>${L(`زي الاختبار الحقيقي: 60 دقيقة، أسئلة بالإنجليزي، وبدون شرح لين تسلّم. الوقت يبدأ أول ما تضغط وما يوقف حتى لو قفلت الصفحة، فجهّز مكان هادي قبل.`,`Like the real exam: 60 minutes, questions in English, and no explanations until you submit. The clock starts when you press the button and keeps running even if you close the page, so find a quiet place first.`)}</p>
 <div class="actions">${button(L('ابدأ المحاكاة، 60 دقيقة','Start the mock exam, 60 minutes'),'begin/50','primary big')}${button(L('تجربة سريعة، 20 دقيقة','Short trial, 20 minutes'),'begin/20')}</div><p class="muted">${L(`المحاكاة 50 سؤال، والتجربة السريعة 20 سؤال.`,`The mock exam has 50 questions, the short trial has 20.`)}</p>
 <h2 class="space">${L(`الأسئلة موزعة مثل الاختبار`,`Questions are weighted like the exam`)}</h2><ul class="weights">${domains.map(([name,w])=>`<li><b>${L(`${w}٪`,`${w}%`)}</b><bdi>${name}</bdi></li>`).join('')}</ul>
 <p class="muted">${target}</p></div>`;
 if(ex.items.some(x=>!byId[x.id]))return `<div><p>${L(`بعض ملفات الأسئلة غير متاحة. أعد تحميل الصفحة بعد استعادتها لإكمال الاختبار.`,`Some question files are missing. Restore them and reload the page to continue the exam.`)}</p>${button(L('حذف الاختبار','Delete the exam'),'discard')}</div>`;
 if(ex.done)return results(ex);
 const {items,pos}=ex,x=items[pos],q=byId[x.id],n=items.filter(answered).length;
 return `<div class="row countdown"><h1>${ex.items.length>=50?L('محاكاة الاختبار','Mock exam'):L('تجربة سريعة','Short trial')}</h1><div class="timer" aria-label="${L(`الوقت المتبقي`,`Time left`)}">${clockText()}</div></div>
 <div class="exam"><div><div class="row"><b>${L(`السؤال ${pos+1} من ${items.length}`,`Question ${pos+1} of ${items.length}`)}</b>${button(x.flag?L('⚑ معلّم للمراجعة','⚑ Marked for review'):L('⚐ علّم للمراجعة','⚐ Mark for review'),'flag',x.flag?'flagged':'')}</div>
 <div class="space">${questionHTML(q,x.seq,x.a)}</div>
 <div class="row space">${button(L('السابق','Previous'),'go/'+(pos-1),'',pos===0?'disabled':'')}${pos+1<items.length?button(L('التالي','Next'),'go/'+(pos+1),'primary'):button(L('تسليم الاختبار','Submit the exam'),'finish','primary')}</div></div>
 <aside><b>${L(`أجبت عن ${n} من ${items.length}`,`Answered ${n} of ${items.length}`)}</b>${track(percent(n,items.length),'full')}
 <small>${L(`الأزرق مجاوب، والأصفر معلّم للمراجعة`,`Blue is answered, yellow is marked for review`)}</small><div class="grid">${items.map((item,i)=>button(i+1,'go/'+i,[i===pos?'current':'',answered(item)?'selected':'',item.flag?'flagged':''].join(' '),`aria-label="${L(`السؤال ${i+1} ${answered(item)?'مكتمل':'غير مكتمل'} ${item.flag?'للمراجعة':''}`,`Question ${i+1} ${answered(item)?'answered':'not answered'} ${item.flag?'marked for review':''}`)}"`)).join('')}</div>${button(L('تسليم الاختبار','Submit the exam'),'finish')}</aside></div>`;
}
function results(ex){
 const total=ex.items.length,n=total-failed().length,score=percent(n,total);
 return `<div class="narrow"><h1>${L(`نتيجة الاختبار`,`Exam result`)}</h1>
 <div><div class="score">${L(`${score}٪`,`${score}%`)}</div><p>${L(`جاوبت صح على ${n} من ${total}. ${ex.auto?'انتهى الوقت وسُلّم الاختبار تلقائيًا. ':''}${score>=80?'فوق الهدف، ممتاز.':'تحت الهدف. ابدأ بالمجال الأضعف تحت.'}`,`You got ${n} of ${total} right. ${ex.auto?'Time ran out and the exam was submitted automatically. ':''}${score>=80?'Above the target, excellent.':'Below the target. Start with your weakest domain below.'}`)}</p><small>${target}</small>
 <div class="actions">${n<total?link(L('أعد الأسئلة التي أخطأت فيها','Redo the questions you missed'),'practice/retry','btn primary'):''}${button(L('اختبار جديد','New exam'),'discard')}</div></div>
 <div class="space"><h2>${L(`النتيجة حسب المجال`,`Result by domain`)}</h2>${domains.map(([name],i)=>{const list=ex.items.filter(x=>domain(byId[x.id])===i);return metric(name,list.filter(x=>correct(byId[x.id],x.a)).length,list.length)}).join('')}</div>
 <div class="space"><h2>${L(`مراجعة كل الإجابات`,`Review all answers`)}</h2>${ex.items.map((x,i)=>{
  const q=byId[x.id],ok=correct(q,x.a);
  return `<details><summary><b class="${ok?'good':'bad'}">${i+1}. ${ok?L('✓ صح','✓ Correct'):x.a.length?L('✗ غلط','✗ Wrong'):L('بدون إجابة','No answer')}</b> ${e(topics[q.topic])}${x.flag?' ⚑':''}<div class="en" dir="ltr">${e(q.q)}</div></summary>${questionHTML(q,x.seq,x.a,true)}${feedback(q,x.a)}</details>`;
 }).join('')}</div></div>`;
}
function flashcards(){
 const c=deck.list[deck.pos];
 return `<div class="narrow"><h1>${L(`بطاقات المراجعة`,`Flashcards`)}</h1>
 <div class="filters">${select('topic',L('الموضوع','Topic'),{'':L('كل المواضيع','All topics'),...topics})}</div>
 ${c?`<div class="row space"><b>${L(`البطاقة ${deck.pos+1} من ${deck.list.length}`,`Card ${deck.pos+1} of ${deck.list.length}`)}</b><small>${L(`عرفتها ${deck.list.filter(x=>state.known[x.id]).length}`,`Known: ${deck.list.filter(x=>state.known[x.id]).length}`)}</small></div>
 ${button(`<p dir="ltr" class="en">${e(c.q)}</p>${deck.flip?`<p dir="ltr" class="en">${e(c.a)}</p><p dir="${EN?'ltr':'rtl'}">${e(c.ar)}</p>`:`<small>${L('اضغط لعرض الإجابة','Tap to see the answer')}</small>`}`,'flip','flip')}
 ${deck.flip?`<div class="actions">${button(L('عرفتها','I knew it'),'known/yes','primary')}${button(L('ما عرفتها',"I didn't know it"),'known/no')}</div>`:''}`:
 `<div class="space">${deck.list.length?`<h2>${L(`انتهت الجولة`,`Round finished`)}</h2><p>${L(`عرفت ${deck.list.filter(x=>state.known[x.id]).length} من ${deck.list.length}`,`You knew ${deck.list.filter(x=>state.known[x.id]).length} of ${deck.list.length}`)}</p>`:empty(L('لا توجد بطاقات لهذا الاختيار.','No cards match this choice.'))}
 <div class="actions">${button(L('جولة جديدة','New round'),'deck')}${cards.some(x=>(!filters.topic||filters.topic===x.topic)&&state.known[x.id]===false)?button(L('راجع ما لم تعرفه',"Review what you didn't know"),'deck/unknown'):''}</div></div>`}</div>`;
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
 main.innerHTML=({home,lessons:lessonList,learn,ref:reference,check:practice,quiz:practice,practice,errors:practice,exam,final:finalPage,drill:practice,cards:flashcards,sheet,move:transfer.page})[page]();
 figures.inline(main);bidi(main);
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
 if(!Object.hasOwn(pages,page)&&!Object.hasOwn(hidden,page)||['learn','check'].includes(page)&&!Object.hasOwn(topics,part)||page==='ref'&&!concepts.some(c=>c.id===part)||page==='drill'&&!['0','1','2'].includes(part))page='home';
 if(page==='exam'||!state.exam)$('#timeout').hidden=true;
 document.title=(pages[page]||hidden[page])+' | NCA-GENL';
 $('nav').innerHTML=Object.entries(pages).map(([p,t])=>`<a href="#${p}" ${(page===p||p==='lessons'&&['learn','check','ref','quiz'].includes(page)||p==='sheet'&&['cards','final','drill'].includes(page))?'aria-current="page"':''}>${t}</a>`).join('');
 $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 filters={topic:Object.hasOwn(topics,part)?part:'',source:part==='file95'?'verified95':page==='practice'?'core':'',status:'all',count:'20'};
 if(['practice','errors','quiz','check','drill'].includes(page)){
  startPractice();
  if(page==='check'&&!session.q){location.replace('#learn/'+part);return}
 }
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
main.oninput=ev=>{if(ev.target.matches('.search:not(#paste)')){query=ev.target.value;$('#found').innerHTML=found();figures.inline($('#found'));bidi($('#found'))}};
function action(value){
 const [type,arg]=value.split('/'),i=Number(arg),ex=state.exam;
 if(page==='exam'&&ex&&!ex.done&&Date.now()>=ex.end){finish(true);return}
 const item=ex?.items[ex.pos];
 switch(type){
 case 'share':case 'copy':case 'paste':transfer.act(type);return;
 case 'print':window.print();return;
 case 'math':{
  const root=document.documentElement,simple=root.dataset.math!=='simple';
  if(simple)root.dataset.math='simple';else delete root.dataset.math;
  try{localStorage.setItem('nca-genl-math',simple?'simple':'standard')}catch{storageWarning()}
  return;
 }
 case 'mode':state.mode=arg;break;
 case 'skip':endRound(part,[]);render(true);return;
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
  if(page==='check'&&!session.q){endRound(part,session.results);history.pushState(null,'','#learn/'+part);route();return}
  if(page==='quiz'&&!session.q&&topics[part]){state.quiz[part]={n:session.score,of:session.list.length};ofTopic(part).forEach(c=>{state.seen[c.id]=true});save()}
  render(true);return;
 case 'again':startPractice();render(true);return;
 case 'begin':begin(i);return;
 case 'flag':item.flag=!item.flag;break;
 case 'go':ex.pos=i;save();render(true);return;
 case 'finish':finish(false);return;
 case 'discard':if(!confirm(L('تريد حذف هذا الاختبار؟ يبقى تقدمك في المواضيع والأخطاء محفوظًا.','Delete this exam? Your progress in topics and mistakes stays saved.')))return;state.exam=null;save();render(true);return;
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
 const activeExam=page==='exam'&&state.exam&&!state.exam.done;
 const training=['practice','errors','quiz','check','drill'].includes(page)&&session?.q;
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
