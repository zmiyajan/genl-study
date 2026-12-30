window.LESSONS=[
{topic:'nvidia',title:'أدوات NVIDIA: مين يسوي إيش؟',titleEn:'NeMo, Triton, TensorRT, NIM, RAPIDS',minutes:12,html:`
<p>هذا الدرس اللي سألت عنه. NVIDIA تسأل عن أدواتها بأسلوب واحد تقريباً: <b>«عندك موقف، أي أداة تستخدم؟»</b> فالمطلوب تعرف وظيفة كل أداة، مو تفاصيلها.</p>
<h3>القصة كاملة في سطر</h3>
<div class="callout">تجهز البيانات (<b>NeMo Curator</b>) ← تدرب وتخصص (<b>NeMo</b>) ← تسرّع (<b>TensorRT-LLM</b>) ← تنشر (<b>Triton</b> أو <b>NIM</b>) ← تحمي المحادثة (<b>NeMo Guardrails</b>)</div>
<h3>ما هو NeMo؟</h3>
<p>الـ <b>NeMo</b> إطار من NVIDIA لبناء و training وتخصيص نماذج الـ generative AI. بدأ بنماذج الصوت (speech recognition) وفهم اللغة، ثم توسع للـ LLMs. لو السؤال فيه customize أو fine-tune أو p-tuning أو LoRA، الجواب غالباً NeMo.</p>
<ul>
<li><b>NeMo Curator</b>: ينظف بيانات الـ training ويفلترها ويحذف المكرر.</li>
<li><b>NeMo Guardrails</b>: قواعد أمان وقت المحادثة، مثل منع مواضيع معينة ووقف jailbreak. تنكتب قواعده بلغة اسمها <b>Colang</b>.</li>
<li><b>Megatron</b>: training نماذج ضخمة موزعة على GPUs كثيرة.</li>
<li><b>Nemotron</b>: اسم عائلة نماذج لغوية من NVIDIA. نموذج، مو أداة.</li>
</ul>
<h3>أنواع الـ Guardrails</h3>
<table><tr><th>النوع</th><th>يفحص إيش</th></tr>
<tr><td>Input rails</td><td>سؤال المستخدم قبل النموذج</td></tr>
<tr><td>Dialog rails</td><td>مسار المحادثة</td></tr>
<tr><td>Retrieval rails</td><td>المقاطع المسترجعة في RAG</td></tr>
<tr><td>Execution rails</td><td>استدعاء الأدوات (tool calls)</td></tr>
<tr><td>Output rails</td><td>رد النموذج قبل ما يوصل للمستخدم</td></tr></table>
<h3>التسريع والنشر</h3>
<table><tr><th>الأداة</th><th>وظيفتها</th><th>كلمات تدل عليها</th></tr>
<tr><td>TensorRT</td><td>تحسين النموذج عشان يصير الـ inference أسرع</td><td>layer fusion، precision، multi-stream</td></tr>
<tr><td>TensorRT-LLM</td><td>نفس الفكرة، مخصص للـ LLMs</td><td>in-flight batching، KV cache</td></tr>
<tr><td>Triton Inference Server</td><td>سيرفر يستقبل الطلبات ويشغل النماذج</td><td>production، dynamic batching، multi-framework</td></tr>
<tr><td>NIM</td><td>container جاهز للنشر بـ API</td><td>microservice، prebuilt، API</td></tr></table>
<div class="compare"><b>الفرق اللي يلخبط:</b> الـ TensorRT يخلي النموذج نفسه أسرع. الـ Triton يستقبل طلبات الناس ويمررها للنموذج. يشتغلون مع بعض.</div>
<h3>RAPIDS: علم البيانات على GPU</h3>
<table><tr><th>المكتبة</th><th>مثل إيش على الـ CPU</th></tr>
<tr><td>cuDF</td><td>pandas (جداول)</td></tr><tr><td>cuML</td><td>scikit-learn (machine learning)</td></tr><tr><td>cuGraph</td><td>NetworkX (شبكات وعلاقات)</td></tr></table>
<p>سريعة لسببين: توازي على الـ GPU، والتوسع على أكثر من GPU (مع Dask). والبيانات تبقى في الـ GPU فيقل النقل.</p>
<h3>أسماء ثانية ممكن تطلع لك</h3>
<ul><li><b>CUDA</b>: المنصة الأساسية للحوسبة على GPU.</li><li><b>cuDNN</b>: عمليات جاهزة للشبكات العصبية.</li>
<li><b>NGC</b>: كتالوج containers ونماذج محسنة للـ GPU.</li>
<li><b>DeepStream</b>: تحليل فيديو.</li><li><b>Riva</b>: صوت.</li><li><b>DALI</b>: تحميل ومعالجة الصور والفيديو والصوت.</li>
<li><b>NCCL</b>: تواصل بين الـ GPUs.</li><li><b>MIG</b>: تقسيم GPU واحد لأجزاء معزولة.</li>
<li><b>NVIDIA AI Enterprise</b>: الباقة المدفوعة للشركات وتشمل NeMo و NIM.</li></ul>`,
key:['NeMo = بناء و training وتخصيص (fine-tune / LoRA / p-tuning)','NeMo Curator = تنظيف بيانات، NeMo Guardrails = أمان المحادثة (Colang)','TensorRT = تسريع: layer fusion + precision + multi-stream','TensorRT-LLM = تسريع LLM: in-flight batching + KV cache','Triton = سيرفر إنتاج: dynamic batching + multi-framework','NIM = container جاهز بـ API','cuDF = pandas، cuML = scikit-learn، cuGraph = NetworkX','NGC = كتالوج، DeepStream = فيديو، Riva = صوت، DALI = تحميل الصور والفيديو والصوت']},
{topic:'fundamentals',title:'أساسيات الـ AI والـ machine learning',titleEn:'AI/ML/DL Fundamentals',minutes:6,html:`
<h3>أنواع التعلم</h3><ul><li><b>Supervised</b>: بيانات معها الجواب (labels)، مثل تصنيف الإيميل.</li><li><b>Unsupervised</b>: بدون أجوبة، مثل تجميع العملاء (clustering).</li><li><b>Transfer learning</b>: تاخذ نموذج trained وتكيفه على مهمتك. مناسب لما بياناتك قليلة.</li></ul>
<h3>كيف يتعلم النموذج؟</h3><p>يتوقع، ثم الـ <b>loss</b> يقيس الخطأ، ثم الـ <b>backpropagation</b> يحسب كم كل وزن ساهم في الخطأ، ثم الـ <b>optimizer</b> (مثل AdamW) يعدل الأوزان. حجم التعديل اسمه <b>learning rate</b>. ومرور كامل على البيانات اسمه <b>epoch</b>.</p>
<h3>Overfitting و Underfitting</h3><table><tr><th></th><th>الـ training</th><th>بيانات جديدة</th><th>الحل</th></tr><tr><td>Overfitting</td><td>ممتاز</td><td>سيئ</td><td>dropout، L1/L2، بيانات أكثر، early stopping</td></tr><tr><td>Underfitting</td><td>سيئ</td><td>سيئ</td><td>نموذج أكبر، training أطول</td></tr></table>
<h3>دوال التفعيل</h3><p><b>ReLU</b> سريعة. <b>Sigmoid</b> تعطي بين 0 و1 (احتمال). <b>Softmax</b> توزع احتمالات مجموعها 1. <b>GELU</b> شائعة في الـ transformers.</p>
<h3>نماذج توليدية</h3><ul><li><b>GAN</b>: واحد يزيّف وواحد يكشف.</li><li><b>Diffusion</b>: الـ forward يضيف noise، والـ reverse يشيله ويولد.</li></ul>
<div class="callout"><b>Vanishing gradient</b> يعني الـ gradients صارت صغيرة جداً فالتعلم وقف. و <b>exploding</b> عكسه.</div>`,
key:['Supervised = labels، unsupervised = clustering','Overfitting = training ممتاز وvalidation سيئ، والعلاج dropout / L2','Backpropagation يحسب الـ gradients، والـ optimizer يعدل الأوزان','Learning rate = حجم الخطوة، epoch = مرور كامل على البيانات','Forward diffusion يضيف noise، reverse يولد','Limited labeled data = transfer learning']},
{topic:'transformer',title:'كيف يشتغل الـ Transformer',titleEn:'Transformer Architecture',minutes:8,html:`
<p>الـ transformer أساس كل الـ LLMs، من ورقة <b>Attention Is All You Need</b>. ميزته إنه يعالج الجملة كلها بالتوازي، مو كلمة كلمة مثل RNN.</p>
<h3>Self-attention بمثال مكتبة</h3><ul><li><b>Query (Q)</b>: وش أدور عليه؟</li><li><b>Key (K)</b>: عنوان كل كتاب.</li><li><b>Value (V)</b>: محتوى الكتاب.</li></ul>
<p>نقارن Q مع K، نقسم على √d<sub>k</sub> عشان الأرقام ما تكبر وتخرب الـ softmax، فتطلع الأوزان، ثم نجمع V حسبها.</p>
<h3>القطع الباقية</h3><ul><li><b>Multi-head</b>: كل head يركز على علاقة مختلفة.</li><li><b>Positional encoding / RoPE</b>: يعطي ترتيب الكلمات.</li><li><b>FFN</b>: تحويل غير خطي لكل token لحاله.</li><li><b>LayerNorm + residual</b>: يثبتون الـ training. <b>RMSNorm</b> نسخة أخف.</li><li><b>Causal mask</b>: يمنع النموذج يشوف الكلمات الجاية.</li></ul>
<h3>ثلاث عائلات</h3><table><tr><th>النوع</th><th>مثال</th><th>يناسب</th></tr><tr><td>Encoder-only</td><td>BERT</td><td>فهم وتصنيف و embeddings</td></tr><tr><td>Decoder-only</td><td>GPT</td><td>توليد نص</td></tr><tr><td>Encoder-decoder</td><td>T5</td><td>ترجمة وتلخيص</td></tr></table>
<h3>الأداء</h3><ul><li>حساب الـ attention يزيد بشكل تربيعي O(n²) مع طول النص.</li><li><b>KV cache</b>: يحفظ K و V القديمة بدل ما يعيد حسابها.</li><li><b>GQA</b>: كذا query head يتشاركون K و V، فالذاكرة أقل.</li><li><b>FlashAttention</b>: نفس النتيجة بذاكرة أقل وسرعة أعلى.</li><li><b>MoE</b>: خبراء كثير، ويشتغل بعضهم بس لكل token.</li></ul>`,
key:['Q = وش أدور، K = العنوان، V = المحتوى','القسمة على √dk تحمي الـ softmax من gradients صغيرة','Positional encoding = الترتيب، causal mask = ممنوع تشوف القدام','BERT = encoder (فهم)، GPT = decoder (توليد)، T5 = الاثنين','Attention = O(n²)، سياق أطول = أبطأ','KV cache يسرّع التوليد، GQA يقلل ذاكرته']},
{topic:'prompt',title:'هندسة الأوامر',titleEn:'Prompt Engineering',minutes:5,html:`
<h3>عد الأمثلة</h3><ul><li><b>Zero-shot</b>: بدون أمثلة. مثل: Translate to French: cheese =></li><li><b>One-shot</b>: مثال واحد محلول.</li><li><b>Few-shot</b>: أمثلة قليلة داخل الـ prompt، بدون أي training.</li></ul>
<h3>تقنيات</h3><ul><li><b>Chain-of-thought</b>: يفكر خطوة خطوة. للرياضيات والمسائل المركبة.</li><li><b>Self-consistency</b>: كذا حل، ثم ناخذ الأكثر تكراراً.</li><li><b>Prompt chaining</b>: تقسم المهمة، ومخرج كل خطوة يدخل في اللي بعدها.</li><li><b>System message</b>: تحدد الدور والحدود.</li><li><b>ReAct</b>: تفكير مع استخدام أدوات.</li></ul>
<h3>إعدادات التوليد</h3><table><tr><th>الإعداد</th><th>معناه</th></tr><tr><td>temperature</td><td>قريب من 0 ثابت، وعالي متنوع وأخطاؤه أكثر</td></tr><tr><td>top-k</td><td>يختار من أعلى k كلمات</td></tr><tr><td>top-p</td><td>يختار من أصغر مجموعة مجموع احتمالاتها يوصل p</td></tr><tr><td>max_tokens</td><td>أقصى طول للرد</td></tr></table>
<div class="callout"><b>Prompt injection</b>: نص خبيث داخل المدخلات يحاول يغير تعليمات النموذج.</div>`,
key:['Zero = 0 أمثلة، one = 1، few = أكثر','Multi-step reasoning = chain-of-thought','Temperature 0 = ثابت، عالية = عشوائية وهلوسة','Top-k = عدد ثابت، top-p = احتمال تراكمي','الدور والقيود = system message']},
{topic:'rag',title:'الـ RAG والـ embeddings',titleEn:'RAG & Embeddings',minutes:6,html:`
<p>الـ LLM ما يعرف مستنداتك ولا الأخبار الجديدة. الـ <b>RAG</b> يبحث لك في المستندات ويعطي النموذج المقاطع المناسبة مع السؤال، <b>بدون training</b>.</p>
<h3>الخطوات</h3><div class="callout">تنظيف ← <b>chunking</b> ← <b>embedding</b> ← تخزين في <b>vector database</b> ← بحث بالسؤال ← <b>reranking</b> ← الـ LLM يجاوب</div>
<ul><li><b>Embedding</b>: متجه أرقام يمثل المعنى. من Word2vec أو BERT أو نماذج أحدث.</li><li><b>Cosine similarity</b>: يقيس قرب المعنى بالزاوية.</li><li><b>Overlap</b>: تداخل بسيط بين المقاطع عشان المعنى ما ينقطع.</li><li><b>ANN / HNSW</b>: بحث تقريبي سريع.</li><li><b>Hybrid search</b>: BM25 (كلمات) + dense (معنى).</li><li><b>Bi-encoder</b> سريع للبحث، و <b>cross-encoder</b> أدق للترتيب.</li></ul>
<h3>RAG أو fine-tuning؟</h3><div class="compare">معلومات تتغير أو تحتاج مصدر = <b>RAG</b>. أسلوب أو صيغة أو مهارة جديدة = <b>fine-tuning</b>.</div>
<h3>كيف نقيسه؟</h3><p><b>Context precision</b> و <b>recall@k</b> للبحث. <b>Faithfulness</b>: هل الجواب مدعوم بالمقاطع؟ <b>Response relevancy</b>: هل يجاوب السؤال؟</p>`,
key:['RAG = بحث + توليد، بدون تغيير الأوزان','chunk ← embed ← store ← retrieve ← rerank ← generate','قرب المعنى = cosine similarity','Hybrid = BM25 + dense','يتغير أو يحتاج مصدر = RAG، أسلوب = fine-tuning','تقييم الدقة: relevancy + context precision (مو latency)']},
{topic:'finetune',title:'الـ training والـ fine-tuning',titleEn:'Training, Fine-Tuning & PEFT',minutes:6,html:`
<h3>من الأرخص للأغلى</h3><div class="callout">Prompt engineering ← RAG / prompt tuning ← LoRA ← Full fine-tuning ← Pretraining</div>
<h3>PEFT: تدرب جزء صغير بس</h3><ul><li><b>LoRA</b>: يجمد الأوزان الأصلية ويضيف مصفوفات صغيرة low-rank.</li><li><b>QLoRA</b>: نفس LoRA مع ضغط النموذج الأصلي إلى 4-bit.</li><li><b>Prompt tuning / p-tuning</b>: يدرب soft prompts.</li><li><b>Adapters</b>: طبقات صغيرة بين الطبقات المجمدة.</li></ul>
<h3>مصطلحات مهمة</h3><ul><li><b>SFT / instruction tuning</b>: training على سؤال وجواب مثالي.</li><li><b>Catastrophic forgetting</b>: يتعلم الجديد وينسى القديم.</li><li><b>Distillation</b>: نموذج صغير يقلد كبير.</li><li><b>Pruning</b>: حذف أوزان. <b>Quantization</b>: تقليل دقة الأرقام.</li><li><b>Gradient checkpointing</b>: ذاكرة أقل مقابل حساب أكثر.</li><li><b>Mixed precision</b>: خلط FP16/BF16 مع FP32.</li></ul>
<h3>training على أكثر من GPU</h3><table><tr><th>النوع</th><th>نقسم إيش</th></tr><tr><td>Data parallel</td><td>البيانات، وكل GPU عنده نسخة. المزامنة بـ ring all-reduce</td></tr><tr><td>Tensor parallel</td><td>الطبقة الواحدة</td></tr><tr><td>Pipeline parallel</td><td>الطبقات على أجهزة</td></tr></table>`,
key:['LoRA = تجميد + مصفوفات صغيرة، QLoRA = LoRA + 4-bit','Prompt tuning يدرب soft prompt، والنموذج ثابت','Validation loss يرتفع وtraining ينزل = overfitting','Distillation = طالب ومعلم، pruning = حذف، quantization = دقة أقل','Data / tensor / pipeline = بيانات / طبقة / طبقات','المزامنة = ring all-reduce']},
{topic:'data',title:'تجهيز وتحليل البيانات',titleEn:'Data Analysis & Preprocessing',minutes:6,html:`
<h3>Tokenization</h3><p>تقسيم النص لوحدات. الـ <b>BPE</b> و <b>WordPiece</b> يقسمون الكلمة النادرة لأجزاء معروفة، فما تصير مشكلة كلمات غير موجودة (OOV).</p>
<h3>تنظيف النص</h3><ul><li><b>Deduplication</b>: يقلل الحفظ ويوفر حساب.</li><li><b>Regex</b>: فلترة بكلمات أو أنماط.</li><li><b>Unicode normalization</b>: يوحد الترميز بين اللغات.</li><li><b>Stemming</b> يقص آخر الكلمة، و <b>lemmatization</b> يرجعها لأصلها في القاموس.</li><li><b>Stop words</b>: كلمات مثل the و is.</li></ul>
<h3>EDA والرسوم</h3><table><tr><th>تبغى تشوف</th><th>استخدم</th></tr><tr><td>علاقة بين رقمين</td><td>Scatter plot</td></tr><tr><td>توزيع متغير</td><td>Histogram</td></tr><tr><td>مقارنة فئات</td><td>Bar chart</td></tr><tr><td>تغير مع الوقت</td><td>Line chart</td></tr><tr><td>مجموعات في أبعاد كثيرة</td><td>t-SNE / UMAP</td></tr></table>
<ul><li><b>n-grams</b>: علاقة الكلمات المتجاورة. <b>TF-IDF</b>: كلمة مهمة هنا ونادرة في الباقي.</li><li><b>R²</b>: كم النموذج يفسر من التغير (explained variance).</li><li>الارتباط ما يعني السبب.</li><li><b>Data leakage</b>: قسّم البيانات أول، ثم جهزها.</li><li>dataset أكبر من الـ RAM = memory-mapped file.</li></ul>`,
key:['Subword (BPE) يحل مشكلة الكلمات النادرة','EDA = اكتشاف أنماط وشذوذ قبل الـ training','Keywords = regex، لغات متعددة = Unicode normalization','علاقة = scatter، توزيع = histogram','t-SNE / UMAP = تقليل أبعاد ورسم','R² = explained variance','أكبر من RAM = memory-mapped']},
{topic:'eval',title:'التقييم والمقاييس',titleEn:'Evaluation & Metrics',minutes:6,html:`
<h3>أي مقياس لأي مهمة؟</h3><table><tr><th>المقياس</th><th>المهمة</th></tr><tr><td>BLEU</td><td>ترجمة (precision)</td></tr><tr><td>ROUGE</td><td>تلخيص (recall)</td></tr><tr><td>Perplexity</td><td>نماذج اللغة، والأقل أحسن</td></tr><tr><td>F1 / precision / recall</td><td>تصنيف</td></tr><tr><td>GLUE</td><td>فهم اللغة (NLU)</td></tr><tr><td>MMLU</td><td>معرفة عامة بمواد كثيرة</td></tr></table>
<div class="callout"><b>انتبه:</b> سؤال 35 في ملف الـ95 معلّم ROUGE للترجمة وهذا غلط. الصح BLEU.</div>
<h3>Precision و Recall</h3><p><b>Precision</b>: من اللي قلت عنه «نعم»، كم كان صح؟ <b>Recall</b>: من كل الحالات الصحيحة، كم مسكت؟ والـ <b>F1</b> يوازن بينهم.</p>
<h3>تصميم التجربة</h3><ul><li>ما عندك test set = <b>cross-validation</b>.</li><li>فئات غير متوازنة = <b>stratified k-fold</b>.</li><li>نسختين على مستخدمين حقيقيين = <b>A/B testing</b>.</li><li>نموذجين على نفس البيانات بتوزيع طبيعي = <b>paired t-test</b>. ثلاثة أو أكثر = ANOVA.</li><li><b>Validity</b> = يقيس الشي الصح. <b>Reliability</b> = نتيجته ثابتة.</li></ul>
<h3>LLM-as-a-judge</h3><p>نموذج يقيم نموذج. سريع، لكن يتحيز لطول الجواب ومكانه.</p>`,
key:['BLEU = ترجمة، ROUGE = تلخيص','Perplexity أقل = أحسن','ما فيه test = cross-validation، غير متوازن = stratified','A/B = مقارنة نسختين على مستخدمين حقيقيين','Two models + normal = paired t-test','Validity = الصح، reliability = الثبات']},
{topic:'deploy',title:'النشر والتسريع',titleEn:'Deployment & Inference',minutes:5,html:`
<h3>تسريع التشغيل</h3><ul><li><b>Quantization</b>: FP32 إلى FP16 أو INT8. ذاكرة أقل مع نقص بسيط في الدقة.</li><li><b>Dynamic batching</b>: يجمع الطلبات القريبة.</li><li><b>Continuous / in-flight batching</b>: يدخل طلب جديد أول ما يخلص واحد.</li><li><b>Speculative decoding</b>: نموذج صغير يقترح والكبير يتأكد.</li></ul>
<div class="callout">ذاكرة نموذج 7B: الـ FP32 = 28 GB، الـ FP16 = 14 GB، الـ INT8 = 7 GB.</div>
<h3>قياس الأداء</h3><p><b>Latency</b> وقت الرد. <b>TTFT</b> وقت أول token. <b>Throughput</b> كم طلب في الثانية. <b>p95/p99</b> تكشف البطء اللي يخفيه المتوسط.</p>
<h3>بعد النشر</h3><ul><li><b>Canary</b>: تجرب على نسبة صغيرة من المستخدمين.</li><li><b>Data drift</b>: المدخلات تغيرت. <b>Concept drift</b>: العلاقة بين المدخل والجواب تغيرت.</li><li><b>Docker</b> بيئة ثابتة، و <b>Kubernetes</b> يدير الحاويات والتوسع.</li><li><b>ONNX</b>: صيغة موحدة لنقل النماذج بين الأدوات.</li></ul>`,
key:['Quantization = ذاكرة أقل ودقة أقل شوي','حساب الذاكرة: FP16 = عدد الـ parameters × 2 بايت','ONNX = نقل النموذج، TensorRT = تشغيله أسرع','Latency = وقت الرد، throughput = كم طلب','Data drift = المدخلات، concept drift = العلاقة','Canary = نشر تدريجي']},
{topic:'ethics',title:'الـ Trustworthy AI',titleEn:'Ethical & Trustworthy AI',minutes:5,html:`
<p>هذا المحور 10% من الاختبار، ودرجاته سهلة.</p>
<h3>مبادئ NVIDIA الأربعة</h3><div class="callout"><b>Privacy</b> خصوصية، <b>Safety and Security</b> أمان، <b>Transparency</b> شفافية، <b>Nondiscrimination</b> عدم تمييز</div>
<h3>مصطلحات متقاربة</h3><table><tr><th>المصطلح</th><th>المعنى</th></tr><tr><td>Accountability</td><td>فيه جهة مسؤولة عن الأثر وسوء الاستخدام</td></tr><tr><td>Explainability</td><td>نقدر نفهم ليش قرر كذا</td></tr><tr><td>Transparency</td><td>نوضح كيف يشتغل وحدوده</td></tr><tr><td>Certification</td><td>مطابق لمعايير القطاع ومناسب لغرضه</td></tr><tr><td>Confidential computing</td><td>حماية البيانات وقت المعالجة بالـ hardware</td></tr><tr><td>Differential privacy</td><td>إضافة noise محسوب لحماية الأفراد</td></tr></table>
<h3>الخصوصية والموافقة</h3><p>الموافقة (<b>consent</b>) لغرض محدد. غرض جديد يحتاج موافقة جديدة. وامسح البيانات الشخصية (PII) قبل الـ training.</p>
<h3>تقليل التحيز</h3><p>بيانات متنوعة، قياس لكل فئة، red-teaming، ومتابعة بعد النشر. والـ <b>model card</b> يوثق الاستخدام والحدود.</p>
<div class="compare">لو احترت، اختر الخيار اللي فيه <b>إنسان يراجع، أو شفافية، أو مصدر</b>.</div>`,
key:['Privacy، Safety & Security، Transparency، Nondiscrimination','Misuse / أثر على المجتمع = accountability','Certification = معايير، مو قوانين','Confidential computing = حماية البيانات أثناء المعالجة','غرض جديد = موافقة جديدة','RAG يزيد الثقة لأنه يذكر المصدر']},
{topic:'alignment',title:'الـ alignment والأمان',titleEn:'Alignment, RLHF & Safety',minutes:4,html:`
<h3>خطوات RLHF</h3><div class="callout">SFT ← ناس يقارنون الأجوبة ← <b>reward model</b> ← <b>PPO</b> يحسن النموذج</div>
<ul><li>الهدف: helpful و honest و harmless.</li><li><b>DPO</b>: يتعلم من التفضيلات مباشرة، بدون reward model وبدون RL.</li><li><b>Reward hacking</b>: يجيب درجة عالية بالتحايل بدون ما يحقق الهدف.</li><li><b>Constitutional AI</b>: النموذج ينتقد ويعدل ردوده حسب مبادئ مكتوبة.</li></ul>
<h3>الأمان</h3><ul><li><b>Red-teaming</b>: نهاجم نموذجنا بأنفسنا عشان نكشف المشاكل.</li><li><b>Jailbreak</b>: محاولة تجاوز الحماية.</li><li><b>Hallucination</b>: كلام مقنع لكنه غلط.</li><li><b>Guardrails</b>: فلترة المدخلات والمخرجات.</li></ul>`,
key:['RLHF: SFT ← reward model ← PPO','DPO = بدون reward model','Red-team = نهاجم عشان نكتشف','Hallucination = واثق وغلط','Reward hacking = تحايل على الدرجة']},
{topic:'python',title:'Python وتطوير التطبيقات',titleEn:'Python & Software Development',minutes:4,html:`
<h3>أي مكتبة لإيش؟</h3><table><tr><th>المكتبة</th><th>وظيفتها</th></tr><tr><td>PyTorch / Keras</td><td>بناء و training deep learning</td></tr><tr><td>Hugging Face Transformers</td><td>نماذج LLM جاهزة</td></tr><tr><td>LangChain</td><td>ربط خطوات تطبيق الـ LLM</td></tr><tr><td>spaCy</td><td>تحليل نصوص NLP</td></tr><tr><td>scikit-learn</td><td>machine learning تقليدي</td></tr><tr><td>NumPy / pandas</td><td>مصفوفات / جداول</td></tr><tr><td>Matplotlib</td><td>رسوم</td></tr><tr><td>Weights & Biases</td><td>تتبع التجارب</td></tr><tr><td>Milvus / FAISS</td><td>بحث في المتجهات</td></tr></table>
<h3>ممارسات</h3><ul><li><b>venv / conda</b>: يعزل مكتبات كل مشروع.</li><li><b>Git</b>: يتتبع التغييرات. <b>CI/CD</b>: اختبار ونشر تلقائي.</li><li><b>Unit test</b>: يختبر جزء واحد لحاله.</li><li><b>asyncio</b>: يخدم طلبات كثيرة وهو ينتظر الـ API.</li><li><b>REST / gRPC</b>: طريقة تواصل التطبيق مع النموذج.</li><li><b>RAD</b>: نماذج أولية سريعة مع رأي المستخدم.</li></ul>`,
key:['LLM library = Transformers، ربط الخطوات = LangChain','تحليل نصوص = spaCy، مصفوفات = NumPy','تتبع تجارب = Weights & Biases','Docker = بيئة ثابتة، Kubernetes = إدارة وتوسع','RAD = prototypes متكررة مع المستخدم']}
];
