'use strict';
// Turns the short figure specs in data/more-*.js into HTML and SVG that follow the page colours.
const figures=(()=>{
 const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // A leading * marks the part to look at.
 const part=raw=>{const t=raw.trim(),hot=t[0]==='*'&&t.length>1;return {hot,text:hot?t.slice(1).trim():t}};
 const rtl=t=>/[\u0600-\u06ff]/.test(t)?' dir="rtl"':'';
 const box=(raw,cls)=>{const p=part(raw);return `<span class="${cls}${p.hot?' hot':''}"${rtl(p.text)}>${esc(p.text)}</span>`};
 const titled=raw=>{const p=part(raw),i=p.text.indexOf(':');return {...p,title:i<0?p.text:p.text.slice(0,i),rest:i<0?'':p.text.slice(i+1).trim()}};
 // Small LaTeX subset to MathML: \frac \sqrt \sum \text \under, _{} and ^{}. Browsers draw it without a library.
 function formula(src){
  let i=0;
  const group=()=>{while(src[i]===' ')i++;if(src[i]!=='{')throw Error('Formula: '+src);i++;const x=row();i++;return x};
  const raw=()=>{const end=src.indexOf('}',i),t=src.slice(i+1,end);i=end+1;return t};
  const row=()=>{let out='';while(i<src.length&&src[i]!=='}'&&src[i]!==')'){if(src[i]===' '){i++;continue}out+=scripts()}return `<mrow>${out}</mrow>`};
  function atom(){
   const cmd=src.slice(i).match(/^\\([a-z]+)/);
   if(cmd){
    i+=cmd[0].length;
    if(cmd[1]==='text')return `<mtext>${esc(raw())}</mtext>`;
    if(cmd[1]==='sum')return '<mo>∑</mo>';
    if(cmd[1]==='sqrt')return `<msqrt>${group()}</msqrt>`;
    if(cmd[1]==='frac')return `<mfrac>${group()}${group()}</mfrac>`;
    if(cmd[1]==='under')return `<munder>${group()}${group()}</munder>`;
    throw Error('Formula: '+src);
   }
   if(src[i]==='{')return group();
   // A bracket pair is one unit: both sides get the height of what is inside, and a power applies to the whole pair.
   if(src[i]==='('){i++;const x=row();if(src[i]!==')')throw Error('Formula: '+src);i++;return `<mrow><mo>(</mo>${x}<mo>)</mo></mrow>`}
   const n=src.slice(i).match(/^\d+/);
   if(n){i+=n[0].length;return `<mn>${n[0]}</mn>`}
   const c=src[i++];
   return /[\p{L}∂]/u.test(c)?`<mi>${c}</mi>`:`<mo>${esc(c)}</mo>`;
  }
  function scripts(){
   const base=atom(),big=base==='<mo>∑</mo>';let low='',high='';
   while(src[i]==='_'||src[i]==='^'){const mark=src[i++];if(mark==='_')low=group();else high=group()}
   const tag=low&&high?(big?'munderover':'msubsup'):low?(big?'munder':'msub'):high?(big?'mover':'msup'):'';
   return tag?`<${tag}>${base}${low}${high}</${tag}>`:base;
  }
  const all=row();
  if(i<src.length)throw Error('Formula: '+src);
  return all;
 }
 const kinds={
  flow:([steps,loop])=>`<div class="f-flow">${steps.split('>').map(s=>box(s,'f-box')).join('<i class="f-arrow" aria-hidden="true"></i>')}</div>${loop?`<div class="f-loop">${esc(loop)}</div>`:''}`,
  stack:rows=>`<div class="f-stack">${rows.map(r=>box(r,'f-box')).join('')}</div>`,
  chips:items=>`<div class="f-chips">${items.map(r=>box(r,'f-chip')).join('')}</div>`,
  // Both forms are in the page; the choice on <html data-math> shows one of them.
  math:rows=>{
   const plain=rows.at(-1)[0]==='~'?rows.pop().slice(1).replace(/\( /g,'(').replace(/ \)/g,')'):'';
   return `<div class="f-math">${rows.map(r=>`<math display="block">${formula(r)}</math>`).join('')}</div>${plain?`<div class="f-plain">${plain.split(/ {3,}/).map(x=>`<span>${esc(x).replace(/\^\{(.+?)\}/g,'<sup>$1</sup>')}</span>`).join('')}</div>`:''}`},
  vs:cols=>`<div class="f-vs">${cols.map(c=>{const p=titled(c);return `<div class="${p.hot?'hot':''}"${rtl(cols.join())}><b>${esc(p.title)}</b>${p.rest.split(';').filter(Boolean).map(l=>`<span>${esc(l.trim())}</span>`).join('')}</div>`}).join('')}</div>`,
  tree:([root,...kids])=>`<div class="f-tree"><span class="f-box root">${esc(root)}</span><div>${kids.map(k=>{const p=titled(k);return `<span class="f-box${p.hot?' hot':''}"${rtl(p.text)}>${esc(p.title)}${p.rest?`<small>${esc(p.rest)}</small>`:''}</span>`}).join('')}</div></div>`,
  bars:rows=>`<div class="f-bars">${rows.map(r=>{const m=r.match(/^(.*)=([\d.]+)([*-]?)$/);return `<span>${esc(m[1])}</span><i class="${m[3]==='*'?'hot':m[3]==='-'?'off':''}"><u style="width:${m[2]}%"></u></i>`}).join('')}</div>`,
  grid:([head,...rows])=>{
   const cell=c=>{const p=part(c);if(p.text==='x')return '<td class="no">×</td>';if(/^\d$/.test(p.text))return `<td style="--a:${p.text*10}%" class="heat"></td>`;return `<td class="${p.hot?'hot':''}">${esc(p.text)}</td>`};
   return `<table class="f-grid"><tr>${head.split(',').map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r=>{const i=r.indexOf(':');return `<tr><th>${esc(r.slice(0,i))}</th>${r.slice(i+1).split(',').map(cell).join('')}</tr>`}).join('')}</table>`},
  net:([sizes,mode])=>{
   const cols=sizes.split(',').map(Number),off={drop:['1-1','1-3','2-0','2-3'],prune:['1-2','1-4','2-1']}[mode]||[];
   const at=(c,i)=>[40+c*280/(cols.length-1),95+(i-(cols[c]-1)/2)*34],gone=(c,i)=>off.includes(c+'-'+i);
   let lines='',dots='';
   cols.forEach((n,c)=>{for(let i=0;i<n;i++){const [x,y]=at(c,i);dots+=`<circle cx="${x}" cy="${y}" r="10" class="${gone(c,i)?'gone':c&&c<cols.length-1?'mid':'end'}"/>`;
    if(c)for(let j=0;j<cols[c-1];j++)if(!gone(c,i)&&!gone(c-1,j)){const [a,b]=at(c-1,j);lines+=`<path d="M${a} ${b}L${x} ${y}" class="thin"/>`}}});
   return svg(lines+dots)},
  plot:([name])=>plots[name]()
 };
 const svg=(body,h=190)=>`<svg viewBox="0 0 360 ${h}" aria-hidden="true">${body}</svg>`;
 const T=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
 const L=(d,c='l1')=>`<path d="${d}" class="${c}"/>`;
 const dot=(x,y,c='d1',r=5)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="${c}"/>`;
 // A curve: f(t) with t from 0 to 1 gives y from 0 (bottom) to 1 (top) inside the frame.
 const curve=(f,c='l1',x0=40,x1=340,y0=155,y1=20)=>L('M'+Array.from({length:61},(_,i)=>{const t=i/60;return (x0+t*(x1-x0)).toFixed(1)+' '+(y0-Math.max(-.08,Math.min(1.05,f(t)))*(y0-y1)).toFixed(1)}).join('L'),c);
 const axes=(x,y)=>L('M40 15V155H345','axis')+T(192,178,x)+`<text transform="translate(24 88) rotate(-90)" text-anchor="middle">${esc(y)}</text>`;
 const pts=(list,c)=>list.map(([x,y])=>dot(x,y,c)).join('');
 const bell=(m,s)=>t=>Math.exp(-((t-m)**2)/(2*s*s));
 const arrow=(x,y,X,Y,c='l1')=>{const a=Math.atan2(Y-y,X-x),h=k=>`${(X-9*Math.cos(a+k)).toFixed(1)} ${(Y-9*Math.sin(a+k)).toFixed(1)}`;return L(`M${x} ${y}L${X} ${Y}M${h(.45)}L${X} ${Y}L${h(-.45)}`,c)};
 const A=[[45,60],[62,45],[70,72],[52,85],[85,55]],B=[[105,115],[122,100],[135,128],[112,135],[140,108]];
 const right=l=>l.map(([x,y])=>[x+185,y]);
 const plots={
  supervised:()=>svg(T(92,18,'Supervised','b')+pts(A,'d1')+pts(B,'d2')+L('M45 135L145 45','dash')+T(277,18,'Unsupervised','b')+pts(right(A),'d0')+pts(right(B),'d0')+`<ellipse cx="248" cy="63" rx="36" ry="33" class="ring"/><ellipse cx="308" cy="117" rx="34" ry="30" class="ring"/>`,155),
  xent:()=>svg(axes('probability given to the correct answer','loss')+curve(t=>-Math.log(.012+t*.988)/4.5)+dot(70,89,'d3')+T(82,86,'0.1: big loss','','start')+dot(310,152,'d2')+T(312,140,'0.9: small')),
  bowl:()=>{const y=x=>150-((x-190)**2)/180;const p=x=>[x,y(x)];
   return svg(L('M'+Array.from({length:61},(_,i)=>{const x=40+i*5;return x+' '+y(x).toFixed(1)}).join('L'),'l0')+[55,95,130,158,180,190].map(p).map(([x,b],i,a)=>(i?L(`M${a[i-1][0]} ${a[i-1][1]}L${x} ${b}`):'')+dot(x,b)).join('')+[[335,y(335)],[62,y(62)],[318,y(318)]].map(([x,b],i,a)=>(i?L(`M${a[i-1][0]} ${a[i-1][1]}L${x} ${b}`,'l3 dashed'):'')+dot(x,b,'d3')).join('')+T(190,176,'lowest loss')+T(112,98,'good step','c1','start')+T(190,78,'too big','c3'))},
  activations:()=>{const one=(x,name,f)=>L(`M${x} 105H${x+100}M${x+50} 25V145`,'axis')+T(x+50,168,name,'b')+L('M'+Array.from({length:41},(_,i)=>{const v=-4+i*.2;return [v,f(v)]}).filter(([,b])=>b<=1.02).map(([v,b])=>`${(x+50+v*12).toFixed(1)} ${(105-b*70).toFixed(1)}`).join('L'));
   return svg(one(10,'ReLU',v=>Math.max(0,v)/3.2)+one(130,'Sigmoid',v=>1/(1+Math.exp(-v)))+one(250,'GELU',v=>v*.5*(1+Math.tanh(v*.8+.05*v**3))/3.2)+T(186,33,'1','','start')+T(186,119,'0','','start'))},
  fit:()=>{const P=[[8,95],[25,62],[42,50],[60,40],[78,52],[95,88]];const one=(x,name,d,c)=>P.map(([a,b])=>dot(x+a,b+20,'d0',4)).join('')+L(d.replace(/X(\d+)/g,(_,n)=>x+ +n),c)+T(x+52,165,name,'b');
   return svg(one(8,'Underfit','MX5 100LX100 78','l3')+one(128,'Good fit','MX5 122QX52 10 X100 118','l2')+one(248,'Overfit','MX8 115CX14 40 X20 120 X25 82SX36 20 X42 70SX54 100 X60 60SX70 20 X78 72SX90 150 X95 108','l3'))},
  diffusion:()=>{let s='',r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
   for(let k=0;k<4;k++){const x=12+k*88;s+=`<rect x="${x}" y="45" width="72" height="72" rx="6" class="frame"/><circle cx="${x+36}" cy="76" r="${18}" class="sun" style="opacity:${1-k*.32}"/><path d="M${x+8} 108L${x+30} 88L${x+44} 100L${x+56} 92L${x+66} 108Z" class="hill" style="opacity:${1-k*.32}"/>`;for(let i=0;i<k*45;i++)s+=`<rect x="${(x+3+rnd()*63).toFixed(0)}" y="${(48+rnd()*63).toFixed(0)}" width="4" height="4" class="${rnd()>.5?'n1':'n2'}"/>`}
   return svg(arrow(30,28,330,28,'l3')+T(180,20,'Forward: add noise','c3')+s+arrow(330,136,30,136,'l1')+T(180,156,'Reverse: remove noise (learned)','c1'),165)},
  scaling:()=>svg(axes('more data, compute, parameters','error')+curve(t=>.18+.8/(1+9*t))+L('M40 131H340','dash')+T(338,147,'irreducible error','','end')),
  positional:()=>svg(axes('position in the sentence','value')+curve(t=>.5+.42*Math.sin(t*19))+curve(t=>.5+.42*Math.sin(t*7),'l2')+curve(t=>.5+.42*Math.sin(t*2.4),'l3')),
  rope:()=>svg([0,1,2,3].map(k=>{const x=48+k*88,a=-.25-k*.5;return `<circle cx="${x}" cy="75" r="34" class="ring"/>`+arrow(x,75,x+32*Math.cos(a),75+32*Math.sin(a))+T(x,135,'position '+(k+1))}).join(''),150),
  middle:()=>svg(axes('where the fact is in the prompt','accuracy')+curve(t=>.42+1.9*(t-.52)**2)+T(62,35,'start','c2','start')+T(192,90,'middle','c3')+T(335,35,'end','c2','end')),
  space:()=>svg(L('M30 15V165H345','axis')+[[80,50,'cat','d1'],[112,68,'kitten','d1'],[70,88,'dog','d1'],[250,55,'car','d2'],[290,75,'truck','d2'],[190,130,'apple','d3'],[232,145,'banana','d3']].map(([x,y,t,c])=>dot(x,y,c,6)+T(x,y-11,t)).join('')+`<ellipse cx="88" cy="66" rx="50" ry="46" class="ring"/><ellipse cx="270" cy="60" rx="50" ry="36" class="ring"/><ellipse cx="211" cy="131" rx="52" ry="32" class="ring"/>`),
  cosine:()=>svg(arrow(30,140,150,72)+arrow(30,140,138,105,'l2')+T(95,162,'small angle: cos ≈ 0.95')+L('M78 113Q86 118 84 123','dash')+arrow(215,140,215,45)+arrow(215,140,330,140,'l3')+T(270,162,'90°: cos = 0')+L('M215 122H233V140','dash')+T(152,64,'"car"')+T(140,122,'"auto"')+T(218,36,'"car"')+T(326,130,'"banana"')),
  hnsw:()=>{const lay=(y,n,hop)=>{const xs=Array.from({length:n},(_,i)=>70+i*265/(n-1));return L(`M55 ${y+16}H350`,'axis')+xs.map(x=>dot(x,y,'d0',5)).join('')+hop.map((h,i)=>(i?arrow(xs[hop[i-1]]+6,y,xs[h]-6,y):'')).join('')+hop.map(h=>dot(xs[h],y,'d1',6)).join('')};
   return svg(lay(30,3,[0,1])+arrow(202,38,202,76)+lay(84,5,[2,3])+arrow(269,92,269,130)+lay(138,9,[6,7])+dot(302,138,'d2',8)+T(50,34,'few','','end')+T(50,88,'more','','end')+T(50,142,'all','','end')+T(302,172,'nearest','c2'))},
  overfit:()=>svg(axes('epochs','loss')+curve(t=>.08+.85*Math.exp(-3.4*t))+curve(t=>.24+.7*Math.exp(-5*t)+.75*Math.max(0,t-.42)**1.5,'l3')+L('M172 20V155','dash')+T(172,14,'stop here')+T(335,128,'training','c1','end')+T(338,72,'validation','c3','end')),
  unstable:()=>svg(axes('training steps','loss')+curve(t=>.1+.6*Math.exp(-4*t))+curve(t=>.45+.12*Math.sin(t*38)*(1+3.5*t)+.25*t,'l3')+T(335,152,'good learning rate','c1','end')+T(60,30,'too high','c3','start')),
  ring:()=>{const P=[[180,30],[265,90],[180,150],[95,90]];return svg(P.map(([x,y],i)=>{const [X,Y]=P[(i+1)%4],k=t=>[x+(X-x)*t,y+(Y-y)*t];return arrow(...k(.32),...k(.7))}).join('')+P.map(([x,y],i)=>`<rect x="${x-32}" y="${y-15}" width="64" height="30" rx="7" class="frame"/>`+T(x,y+5,'GPU '+(i+1),'b')).join(''),175)},
  r2:()=>{const one=(x,n,name)=>L(`M${x} 20V140H${x+145}`,'axis')+L(`M${x+8} 130L${x+138} 32`)+[.05,.17,.28,.4,.5,.62,.74,.85,.95].map((t,i)=>dot(x+8+t*130,130-t*98+[-.6,.6,.7,-.8,1,-.5,.9,-1,.4][i]*n,'d0',4)).join('')+T(x+72,162,name,'b');return svg(one(20,6,'R² ≈ 0.97')+one(200,34,'R² ≈ 0.55'))},
  charts:()=>svg([[25,'Scatter','two numbers'],[110,'Histogram','distribution'],[195,'Bar','categories'],[280,'Line','over time']].map(([x,n,w])=>L(`M${x} 25V100H${x+65}`,'axis')+T(x+32,122,n,'b')+T(x+32,140,w,'s')).join('')+[[34,85],[43,74],[50,78],[58,60],[68,56],[78,40]].map(([x,y])=>dot(x,y,'d1',4)).join('')+[12,30,58,44,18].map((h,i)=>`<rect x="${113+i*12}" y="${100-h}" width="12" height="${h}" class="column"/>`).join('')+[40,62,28].map((h,i)=>`<rect x="${201+i*20}" y="${100-h}" width="12" height="${h}" class="column"/>`).join('')+L('M284 88L298 70L310 76L324 48L340 36'),150),
  outlier:()=>svg(L('M20 90H345','axis')+[30,38,46,54].map(x=>dot(x,90,'d1',6)).join('')+dot(330,90,'d3',7)+T(330,72,'100','c3')+T(42,72,'5 6 7 8')+arrow(46,140,46,102,'l2')+T(46,158,'median 7','c2')+arrow(105,140,105,96,'l3')+T(118,158,'mean 25.2','c3','start'),170),
  clusters:()=>{const c=(x,y,k)=>[[0,0],[12,-10],[-13,-6],[6,13],[-9,11],[18,5],[-20,4],[1,-19]].map(([a,b])=>dot(x+a,y+b,k,4)).join('');return svg(T(180,18,'768 dimensions → 2 dimensions','b')+c(85,75,'d1')+c(180,120,'d2')+c(280,70,'d3')+T(85,118,'sports')+T(180,162,'finance')+T(280,113,'health'),172)},
  normals:()=>svg(L('M20 150H345','axis')+curve(bell(.36,.13),'l1',20,345,150,35)+curve(bell(.62,.13),'l2',20,345,150,35)+L('M137 35V150M221 35V150','dash')+arrow(141,24,217,24,'l0')+T(179,17,'difference')+T(137,170,'model A','c1')+T(221,170,'model B','c2')),
  targets:()=>{const one=(x,P,a,b)=>[34,22,10].map(r=>`<circle cx="${x}" cy="55" r="${r}" class="ring"/>`).join('')+P.map(([p,q])=>dot(x+p,55+q,'d3',4)).join('')+T(x,112,a,'s')+T(x,130,b,'s');return svg(one(62,[[-1,-3],[4,2],[-4,3],[2,5]],'valid','reliable')+one(180,[[20,-18],[24,-13],[17,-13],[22,-21]],'not valid','reliable')+one(298,[[-25,8],[18,-22],[10,26],[-12,-20]],'not reliable',''),140)},
  calib:()=>svg(axes('confidence the model says','actually correct')+L('M40 155L340 20','dash')+curve(t=>t**1.7*.86)+T(150,78,'perfect','','end')+T(290,112,'overconfident','c1')),
  quant:()=>svg(T(92,16,'FP32','b')+T(272,16,'INT8','b')+L('M15 90H165M195 90H345','axis')+curve(t=>.5+.45*Math.sin(t*6.28),'l1',15,165,150,30)+curve(t=>.5+Math.round(.45*Math.sin(t*6.28)*7)/7,'l2',195,345,150,30),165),
  drift:()=>svg(axes('months after release','accuracy')+L('M40 38C110 40 150 60 220 108')+L('M220 108V42','dash')+L('M220 42C260 42 300 46 340 56','l2')+T(228,122,'retrain','c2','start')),
  hacking:()=>svg(axes('RL training steps','score')+curve(t=>.15+.8*(1-Math.exp(-2.6*t)))+curve(t=>.15+1.9*t*(1-t)*1.05-.12*t,'l3')+T(335,30,'reward score','c1','end')+T(250,120,'real quality','c3','end')),
  dp:()=>svg(L('M20 150H345','axis')+curve(bell(.47,.17),'l1',20,345,150,35)+curve(bell(.53,.17),'l2',20,345,150,35)+T(95,70,'with you','c1')+T(275,70,'without you','c2')+T(182,172,'published result'))
 };
 const mathSwitch=`<button class="math-switch" data-action="math"><span class="to-plain">${EN?'Show the simple form':'اعرض الصيغة المبسطة'}</span><span class="to-math">${EN?'Show the standard form':'اعرض الصيغة الاحترافية'}</span></button>`;
 function draw(spec){
  const parts=spec.split('|'),kind=parts.shift(),last=parts.at(-1);
  const caption=last[0]==='#'&&parts.length>1?parts.pop().slice(1):'';
  return `<figure class="fig fig-${kind}"><div dir="ltr" lang="en">${kinds[kind](parts)}</div>${caption?`<figcaption>${esc(caption)}</figcaption>`:''}${kind==='math'?mathSwitch:''}</figure>`;
 }
 // Parse the notes once: MORE['c12'] = {how, use, trap, figs}
 const MORE={};
 for(const block of (window.MORE_TEXT||[]).join('\n').split(/^@/m).slice(1)){
  const [id,...lines]=block.trim().split('\n'),m=MORE['c'+id.trim()]={how:'',use:'',trap:'',figs:[]};
  for(const l of lines){if(l[0]==='+')m.use=l.slice(1);else if(l[0]==='!')m.trap=l.slice(1);else if(l[0]==='=')m.figs.push(l.slice(1));else m.how+=l}
 }
 // English mode: same block format; its figure lines replace, in order, the ones that contain Arabic.
 if(EN)for(const block of (window.EN_MORE||'').split(/^@/m).slice(1)){
  const [id,...lines]=block.trim().split('\n'),m=MORE['c'+id.trim()],figs=lines.filter(l=>l[0]==='=').map(l=>l.slice(1));
  m.how=lines.filter(l=>!'+!='.includes(l[0])).join('');
  m.use=lines.find(l=>l[0]==='+').slice(1);m.trap=lines.find(l=>l[0]==='!').slice(1);
  m.figs=m.figs.map(s=>{if(!/[\u0600-\u06ff]/.test(s))return s;const en=figs.shift();return en[0]==='#'?s.replace(/#[^|]*$/,en):en}); // "=#text" changes the caption only
 }
 // A drawn picture replaces the first diagram of its concept; formulas and tables after it stay.
 const picture=(svg,caption)=>`<figure class="fig fig-art"><div dir="ltr" lang="en">${svg}</div>${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`;
 const ART_TEXT={ // captions that describe the drawn picture rather than the diagram it replaced
  c8:EN?'Forward runs left to right to the loss, then the gradients come back and the weights are updated':'Forward من اليسار لليمين لين الخطأ، وبعدها نرجع بالـ gradients ونعدّل الأوزان',
  c28:EN?'The thicker the line, the more attention: it focuses on cat':'كل ما ثخن الخط زاد الانتباه: it تركز على cat',
  c66:EN?'Top: preparing the documents once. Bottom: what happens for every question':'فوق: تجهيز المستندات مرة وحدة. تحت: اللي يصير مع كل سؤال'
 };
 const html=id=>{
  const figs=MORE[id]?.figs||[],art=window.ART?.[id];
  if(!art)return figs.map(draw).join('');
  const at=figs.findIndex(s=>!s.startsWith('math')),last=(figs[at]||'').split('|').at(-1);
  return picture(art,ART_TEXT[id]||(last[0]==='#'?last.slice(1):''))+figs.filter((s,i)=>i!==at&&!s.startsWith('flow')).map(draw).join('');
 };
 const mathOf=id=>MORE[id].figs.filter(s=>s.startsWith('math')).map(draw).join('');
 // Formulas inside sentences, questions and options: each one gets the standard form next to the typed form.
 const K='\\sqrt{d_{k}}',INLINE=[
  [/softmax\(QKᵀ\/√d[ₖk]\)V/,`\\text{softmax}(\\frac{Q K^{T}}{${K}}) V`],
  [/cos = \(A·B\) \/ \(\|A\| × \|B\|\)/,'\\text{cos}(A, B) = \\frac{A · B}{‖A‖ × ‖B‖}'],
  [/1\/√d[ₖk]/,`\\frac{1}{${K}}`],[/√d[ₖk]/,K],[/Q·Kᵀ/,'Q · K^{T}'],[/QKᵀ/,'Q K^{T}'],
  [/O\(n(?:²|\^2)\)/,'O(n^{2})'],[/O\(n × w\)/,'O(n × w)'],[/O\(log n\)/,'O(\\text{log } n)'],[/O\(n\)/,'O(n)'],[/O\(1\)/,'O(1)'],[/R²/,'R^{2}']];
 const ANY=RegExp(INLINE.map(x=>x[0].source).join('|'));
 const hasMath=t=>ANY.test(t);
 function inline(root){
  if(!root)return;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walk.nextNode())if(hasMath(walk.currentNode.data)&&!walk.currentNode.parentElement.closest('svg,math,.f-plain,.im,select,textarea'))nodes.push(walk.currentNode);
  for(let n of nodes)for(let m;m=n.data.match(ANY);){
   const at=n.splitText(m.index),after=at.splitText(m[0].length),tex=INLINE.find(x=>x[0].test(m[0]))[1],el=document.createElement('span');
   // A long formula in a question stands on its own line with the switch under it.
   const big=m[0].startsWith('softmax')&&at.parentElement.matches('.question');
   if(big)after.data=after.data.replace(/^,/,'');
   el.className=big?'im im-big':'im';el.dir='ltr';el.lang='en';
   el.innerHTML=`<span class="im-m"><math${/^(softmax|cos)/.test(m[0])?' displaystyle="true"':''}>${formula(tex)}</math></span><span class="im-p">${esc(m[0])}</span>${big?mathSwitch:''}`;
   at.replaceWith(el);n=after;
  }
 }
 return {MORE,html,mathOf,inline,hasMath,mathSwitch};
})();
