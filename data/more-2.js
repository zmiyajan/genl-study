(window.MORE_TEXT=window.MORE_TEXT||[]).push(String.raw`
@83
تاخذ نموذج جاهز وتكمل الـ training حقه على بيانات أقل ومحددة، بـ learning rate صغير عشان ما يخرب اللي تعلمه. فيه طريقتين: continued pretraining على نصوص المجال بدون labels، و supervised fine-tuning على أزواج سؤال وجواب.
+تبغى النموذج يفهم مصطلحات قانونية، أو يكتب تقارير بشكل ثابت.
!جودة البيانات أهم من كثرتها: ألف مثال نظيف أحسن من مية ألف فيها أخطاء. وغير RAG، هنا الأوزان تتغير.
=flow|General LLM>+ medical data>*Medical LLM
@84
امشِ من الأرخص للأغلى، ووقف أول ما تنجح. كل درجة تعطي تحكم أكثر، بس تحتاج بيانات وحساب ووقت أكثر.
+الأسلوب غلط؟ جرب prompt. المعلومة ناقصة؟ RAG. السلوك ما يثبت؟ LoRA. تغيير جذري وعندك بيانات كثيرة؟ full fine-tuning.
!السؤال غالباً يعطيك قيد: "limited GPU" يعني LoRA أو QLoRA، "data changes daily" يعني RAG، "no training" يعني prompt engineering.
=bars|Prompt engineering=8*|RAG=25|Prompt tuning=35|LoRA=50|Full fine-tuning=100|#التكلفة والجهد بشكل تقريبي
@85
البيانات: instruction + response مثالي. الـ loss ينحسب على الجواب. بعد SFT النموذج يفهم إنه لازم ينفذ الطلب، مو يكمل النص بس.
+تحويل base model إلى chat model. غالباً تجي بعده RLHF أو DPO.
!الترتيب: pretraining ثم SFT ثم alignment. الـ SFT يحتاج جواب صحيح واحد، والـ RLHF يحتاج مقارنة بين جوابين.
=flow|Pretraining>*SFT: prompt + good answer>RLHF / DPO>Chat model
@86
مظلة تجمع طرق كثيرة: LoRA و adapters و prompt tuning و p-tuning. كلها تجمد النموذج وتدرب جزء صغير، غالباً أقل من 1%.
+عدة عملاء على نفس النموذج: نموذج أساسي واحد، وملف صغير لكل عميل بحجم ميغابايتات.
!الـ PEFT عائلة، و LoRA واحد منها. NeMo إطار يدعمها، مو طريقة PEFT.
=tree|PEFT|LoRA: low-rank matrices|Adapters: extra layers|Prompt tuning: soft prompts|P-tuning: prompt encoder
@87
بدل ما نعدل مصفوفة W الكبيرة، نضيف جنبها A و B صغار. مثال: 4096 × 4096 تقريباً 16.8 مليون رقم. مع rank = 8 نحتاج 65 ألف بس. بعد الـ training تقدر تدمجهم في W فما تبطئ الـ inference.
+الاختيار الأول لأغلب مشاريع التخصيص. جرب rank من 8 إلى 32.
!rank أعلى = قدرة أكثر وذاكرة أكثر. الأوزان الأصلية مجمدة. و LoRA يقلل ذاكرة الـ training، مو ذاكرة النموذج الأساسي نفسه.
=tree|Input|W: frozen, big|*A × B: trained, small|#الـ input يمر على الاثنين، ونجمع الناتجين
=math|W′ = W + \under{A}{d × r} × \under{B}{r × d}|~W′ = W + A × B      (d × r) × (r × d)|#W مجمّدة. A و B صغيرة لأن r أصغر بكثير من d
@88
النموذج الأساسي محفوظ بـ 4-bit (نوع اسمه NF4)، وطبقات LoRA بدقة 16-bit تتدرب فوقه. الورقة الأصلية دربت نموذج 65B على GPU واحد بـ 48GB.
+عندك GPU واحد وتبغى تخصص نموذج كبير.
!QLoRA = Quantization + LoRA. أوفر في الذاكرة بس ممكن أبطأ شوي من LoRA. الـ adapters نفسها مو 4-bit.
=bars|Full FT 16-bit=100|LoRA=40|QLoRA=14*|#ذاكرة الـ training بشكل تقريبي
@89
نضيف قبل النص كم متجه (مثلاً 20) يتعلمهم الـ training. ما هي كلمات تقدر تقرأها، أرقام بس. الـ p-tuning يستخدم شبكة صغيرة (LSTM أو MLP) تولد هذي المتجهات.
+مهمة وحدة محددة بأقل عدد parameters. NeMo يدعمها، ويسميها prompt learning.
!hard prompt = كلمات تكتبها أنت (prompt engineering). soft prompt = متجهات تتدرب (prompt tuning). virtual tokens = soft prompt.
=chips|*v1|*v2|*v3|Classify|this|review|#الملون متجهات تتدرب، والباقي نص عادي، والنموذج مجمد
@90
داخل كل block نحط طبقة صغيرة: تنزل الأبعاد، activation، وترجعها. البداية قريبة من صفر فما تخرب النموذج.
+تبديل بين مهام: تركب adapter مختلف لكل مهمة.
!الـ adapter يضيف طبقات على الطريق فيبطئ الـ inference شوي. الـ LoRA بالتوازي وتقدر تدمجه فما يبطئ.
=stack|FFN (frozen)|*Adapter (trained)|Attention (frozen)
@91
لما تدرب على مهمة جديدة بس، الأوزان تتحرك لصالحها وتنسى القديم. مثل واحد ذاكر فرنسي سنة فخرب إيطاليه.
+العلاج: PEFT، تجميد طبقات، learning rate صغير، أو تخلط شوية بيانات قديمة (rehearsal).
!مو overfitting: في الـ overfitting ينزل أداءه على بيانات جديدة لنفس المهمة. هنا ينزل على مهام قديمة كان يعرفها.
=vs|Before: Math 80%; Medical 40%|After full FT: Math 45%; Medical 85%|*With LoRA: Math 78%; Medical 82%
@92
بعد كل epoch تقيس على validation. طول ما الاثنين ينزلون كمّل. أول ما الـ validation يرتفع والـ training ينزل، وقف وارجع لأحسن checkpoint (early stopping).
+تراقبها في Weights & Biases أو TensorBoard.
!الاثنين عاليين = underfitting. الـ validation تستخدمه وانت تدرب، والـ test مرة وحدة في الأخير.
=plot|overfit|#وقف عند الخط المنقط، بعده النموذج يحفظ
@93
في الصور: قلب، تدوير، قص، تغيير إضاءة. في النص: إعادة صياغة، back-translation (ترجم وارجع)، وتبديل مرادفات. الـ label ما يتغير.
+بيانات قليلة أو فئة نادرة.
!لازم التغيير ما يغير المعنى: قلب صورة رقم 6 يصير 9! وتطبقه على الـ training بس، مو على الـ test.
=tree|Cat photo|Flipped: cat|Rotated: cat|Cropped: cat|Darker: cat
@94
لو الـ gradient كبير والخطوة كبيرة، الأوزان تنط لقيم ضخمة ويطلع NaN. الـ gradient clipping يحط سقف لحجم الـ gradient.
+ترتيب الفحص: نزّل الـ learning rate، زد warmup، فعّل clipping، وافحص البيانات من قيم غريبة.
!مع FP16 ممكن يطلع NaN بسبب مدى الأرقام الصغير، والحل loss scaling أو BF16.
=plot|unstable|#الأحمر learning rate عالي، والأزرق مناسب
@95
الـ FP16 نصف حجم FP32، فالنقل والحساب أسرع. الأشياء الحساسة مثل جمع الـ loss تبقى FP32. الـ FP16 مداه صغير فيحتاج loss scaling. الـ BF16 مداه زي FP32 بس دقته أقل، فما يحتاجه.
+شبه أساسي في أي training LLM على GPUs من NVIDIA (Tensor Cores).
!هذا للـ training. الـ quantization إلى INT8 أو 4-bit غالباً للـ inference. الاثنين يقللون الـ bits بس الهدف مختلف.
=vs|FP32: 32 bits; مدى كبير; الأدق|FP16: 16 bits; مدى صغير; loss scaling|*BF16: 16 bits; مدى FP32; الأشهر للـ LLM
@96
الـ backward يحتاج activations من الـ forward. بدل ما نخزنها كلها، نخزن كم وحدة ونعيد حساب الباقي وقت الحاجة. يزيد الوقت تقريباً 20% إلى 30%.
+طلع out of memory والـ batch أصلاً صغير.
!الاسم يخدع: مو حفظ نسخة من النموذج على الديسك. ذاك اسمه model checkpoint.
=chips|*saved|recompute|recompute|*saved|recompute|recompute|*saved|#نخزن بعض الطبقات بس
@97
الـ GPU ما يشيل batch من 32؟ شغل 4 مرات بـ 8، اجمع الـ gradients، وبعدها حدّث مرة وحدة. النتيجة قريبة من batch 32.
+GPU واحد بذاكرة محدودة وتبغى batch كبير.
!ما يسرع الـ training، بس يخليه ممكن. والـ checkpointing يوفر من الـ activations، والـ accumulation من حجم الـ batch.
=flow|Batch 8>Batch 8>Batch 8>Batch 8>*1 update (= 32)
@98
الطالب يتعلم من احتمالات المعلم كلها (soft labels)، مو الجواب بس. لو المعلم قال "قطة 80%، نمر 18%" الطالب يتعلم إن القطة تشبه النمر. وهذي معلومة أكثر من label واحد.
+نموذج يشتغل على جوال أو يخدم ملايين. DistilBERT أصغر من BERT بـ 40% ويحتفظ بـ 97% من أدائه تقريباً.
!distillation = نموذج جديد أصغر. pruning = نفس النموذج نحذف منه. quantization = نفس النموذج بأرقام أقل دقة. يجيبونهم مع بعض!
=flow|Input>Teacher (large)>*Soft labels>Student (small)
@99
نحذف الأوزان القريبة من الصفر لأن تأثيرها قليل، وبعدها ندرب شوي عشان ترجع الدقة. unstructured: نحذف أوزان متفرقة. structured: نحذف عصبونات أو heads كاملة.
+تصغير نموذج للـ edge.
!الـ structured هو اللي يسرع فعلاً على GPU عادي. الـ unstructured يعطي مصفوفة فيها أصفار بس نفس الحجم. والـ dropout مؤقت، والـ pruning دايم.
=net|4,5,4,2|prune|#العصبونات الباهتة انحذفت نهائياً
@100
البيانات كبيرة والنموذج يدخل في GPU واحد؟ data parallelism. النموذج نفسه ما يدخل؟ tensor أو pipeline. النماذج الضخمة تستخدم الثلاثة مع بعض (3D parallelism).
+Megatron-LM يطبق الثلاثة.
!split the data = data. split a layer / matrix = tensor. split the layers (كل مجموعة طبقات على GPU) = pipeline. والـ pipeline عيبه وقت انتظار (bubbles).
=vs|Data: GPU1 كامل + data A; GPU2 كامل + data B|*Tensor: GPU1 نص الطبقة; GPU2 النص الثاني|Pipeline: GPU1 طبقات 1-12; GPU2 طبقات 13-24
@101
كل GPU يرسل جزء من الـ gradients لجاره ويستقبل من الثاني. بعد لفتين الكل عنده المجموع الكامل. حجم الإرسال لكل GPU تقريباً ثابت مهما زاد عددهم.
+مزامنة الـ gradients في data parallel. NCCL تنفذه على GPUs من NVIDIA.
!البديل القديم master-worker (parameter server): الكل يرسل لواحد فيختنق. اللي يتزامن هو الـ gradients كل خطوة.
=plot|ring|#كل GPU يكلم جاره بس
@102
النص ينقسم tokens، وكل token له رقم (ID) من الـ vocabulary، والرقم يصير embedding. النموذج ما يشوف الحروف أبداً.
+قبل أي training أو inference. تكلفة الـ API محسوبة بالـ tokens.
!tokenization = تقسيم. embedding = تحويل لمتجه يحمل معنى. لو السؤال فيه splitting فهو tokenization.
=flow|"unhappy cats">un · happy · cats>*[403, 8057, 11875]>Embeddings|#الأرقام للتوضيح
@103
يبدأ بالحروف. يعد أكثر زوج متكرر ويدمجه، ويعيد آلاف المرات لين يوصل حجم الـ vocabulary. كلمة جديدة تنقسم لأجزاء معروفة.
+GPT يستخدم BPE. BERT يستخدم WordPiece. LLaMA و T5 استخدموا SentencePiece، ويشتغل على النص الخام بدون ما يعتمد على المسافات.
!الفايدة الأساسية: يحل مشكلة الكلمات اللي برا القاموس (out-of-vocabulary). كلمات كاملة = قاموس ضخم. حروف = تسلسل طويل.
=chips|l o w|low|low e r|*low er|*low est|#الدمج المتكرر يطلع أجزاء مشتركة مثل low
@104
GPT-2 عنده 50,257 token. القاموس الكبير يخلي النص أقصر بالـ tokens، بس طبقة الـ embedding والطبقة الأخيرة تكبر.
+لغات كثيرة تحتاج قاموس أكبر.
!vocabulary size = عدد الأسطر في جدول الـ embedding. embedding dimension = عدد الأعمدة. context window = كم token تدخل مع بعض. ثلاثة أرقام مختلفة.
=grid|,dim 1,dim 2,dim 3|cat:.2,.7,.1|dog:.3,.6,.1|car:.9,.1,.5|#الأسطر = vocabulary size، والأعمدة = embedding dimension
@105
tokenizer trained على الإنجليزي ممكن يقسم كلمة عربية إلى 5 أو 6 قطع، فنفس المعنى يكلف أكثر وياكل السياق أسرع.
+قيسها: عدد الـ tokens ÷ عدد الكلمات. لو أعلى من 2 بكثير فالـ tokenizer مو مناسب.
!لو غيرت الـ tokenizer لازم تدرب الـ embeddings من جديد، ما تقدر تبدله على نموذج جاهز كذا.
=bars|English sentence=30*|Arabic, poor tokenizer=90|Arabic, good tokenizer=40|#عدد tokens لنفس المعنى، مثال تقريبي
@106
الخطوات: شيل HTML والنص المكسور، فلتر اللغة، فلتر الجودة، احذف المكرر، واحذف البيانات الشخصية. التكرار نوعين: exact (نفس النص بالـ hash) و fuzzy (متشابه، بـ MinHash).
+NeMo Curator يسويها على GPUs لكميات ضخمة.
!الفايدة: حفظ أقل (memorization)، حساب أقل، وتقييم أنظف. وكمان لازم تحذف من الـ training أي شي موجود في الـ test (decontamination).
=flow|Raw web text>Clean>Quality filter>*Deduplicate>Training set
@107
Stemming قص سريع بقواعد: studies تصير studi. Lemmatization يستخدم قاموس ويعرف نوع الكلمة: studies تصير study، و better تصير good.
+TF-IDF والبحث التقليدي والتصنيف الكلاسيكي.
!مع الـ LLMs و BERT ما نسويها غالباً، لأنهم يحتاجون الكلمة كاملة وسياقها. وحذف stop words ممكن يحذف not ويعكس المعنى!
=vs|Stemming: studies → studi; سريع; ممكن مو كلمة|*Lemmatization: studies → study; أدق; أبطأ
@108
TF: كم مرة طلعت الكلمة في هذا المستند. IDF: كم هي نادرة في باقي المستندات. نضربهم. كلمة the موجودة في كل مكان فدرجتها تقريباً صفر.
+بحث بسيط، كلمات مفتاحية، و baseline سريع للتصنيف.
!ما يفهم المعنى ولا الترتيب: car و automobile ما لهم علاقة عنده. الـ BM25 نسخة محسنة منه.
=bars|"the"=2|"model"=30|"LoRA"=95*|#درجات TF-IDF لكلمات في مقال عن LoRA
=math|\text{TF-IDF} = \text{TF} × \text{log}(\frac{N}{\text{df}})|~TF-IDF = TF × log( N / documents containing the word )|#TF تكرار الكلمة هنا، N عدد المستندات، df كم مستند فيه الكلمة
@109
unigram كلمة، bigram كلمتين، trigram ثلاث. نموذج n-gram يحسب احتمال الكلمة من اللي قبلها بالعد.
+في الـ EDA تشوف العبارات المتكررة مثل "credit card". وداخل BLEU و ROUGE.
!يشوف سياق قصير بس، وكل ما زاد n صارت أغلب التركيبات نادرة (sparsity). الـ word cloud يعطي تكرار كلمات بس بدون سياق.
=chips|the cat|cat sat|sat on|on the|the mat|#Bigrams لجملة: the cat sat on the mat
@110
رموز تصف شكل النص: \d رقم، + مرة أو أكثر، | يعني أو، [A-Z] حرف كبير. مثلاً 05\d{8} يلقى رقم جوال سعودي.
+فلترة بيانات الـ training بكلمات محددة، وتنظيف إيميلات وأرقام (PII).
!الـ regex يطابق الشكل مو المعنى. لو تبغى المعنى استخدم embeddings أو NER.
=flow|"Call 0551234567 now">*05\d{8}>0551234567
@111
حرف é ممكن ينحفظ كرمز واحد أو كحرف e + علامة. شكلهم واحد للعين ومختلفين للكمبيوتر. NFC يوحدها مدموجة، و NFKC يوحد كمان الأشكال الخاصة مثل أشكال الحروف العربية المتصلة.
+بيانات متعددة اللغات، قبل الـ tokenization والـ deduplication.
!مو ترجمة ولا transliteration (كتابة اللغة بحروف ثانية). بس توحيد طريقة التخزين.
=vs|Before: é (1 code); e + ´ (2 codes); نفس الشكل، مختلفين|*After NFC: é (1 code); é (1 code)
@112
شوف الحجم والأنواع، القيم الناقصة، التوزيعات، توازن الفئات، العلاقات، والقيم الشاذة. في النص: أطوال، تكرار كلمات، n-grams، ومكررات.
+أول شي بعد ما تجيب البيانات. ساعة هنا توفر أيام training.
!الـ EDA ما يختار learning rate ولا عدد الطبقات. هدفه patterns و anomalies. وعلى GPU نسويه بـ cuDF.
=tree|EDA|Missing values: 12%|Classes: 95 / 5|Outliers: age 999|Duplicates: 3K
@113
اكتب تعليمات واضحة، وخل شخصين يعنونون نفس العينة وقيس اتفاقهم (Cohen's kappa). اتفاق ضعيف = التعليمات غامضة.
+توفير: الـ active learning يختار الأمثلة اللي النموذج محتار فيها عشان الناس تعنونها أول.
!labels غلط تحط سقف لجودة النموذج. ونموذج أكبر ما يحلها.
=flow|Raw text>Guidelines>2 annotators>*Agreement check>Labels
@114
أنواعه: تمثيل ناقص (فئة قليلة)، تاريخي (قرارات قديمة ظالمة)، و labeling (رأي المعنونين). النموذج ممكن يكبّر الفرق مو بس ينسخه.
+قبل الـ training عد كل فئة. بعده قيس الأداء لكل فئة لحالها.
!حذف عمود الجنس ما يكفي، لأن أعمدة ثانية تدل عليه (proxy) مثل اسم الجامعة أو الحي.
=bars|Group A in data=90|Group B in data=10*|#النموذج بيتعلم A زين و B ضعيف
@115
مثل Git بس للبيانات. تربط كل تجربة برقم نسخة البيانات والكود والإعدادات، فتقدر تعيدها بالضبط.
+أداة DVC أو LakeFS، أو Artifacts في W&B.
!Git نفسه مو مناسب لملفات ضخمة. والهدف reproducibility، مو تكبير البيانات.
=flow|data v1>data v2: cleaned>*data v3: + Arabic|#Model A ← v2، Model B ← v3
@116
يقارن نموذجك بنموذج بسيط يتوقع المتوسط دايماً. 0.85 يعني يفسر 85% من التغير. صفر يعني زي المتوسط. ممكن يطلع سالب لو أسوأ منه.
+تقييم regression. مع MAE أو RMSE عشان تعرف الخطأ بالوحدة الحقيقية.
!الـ R² مو accuracy ولا للتصنيف. وعالي على الـ training بس ممكن يكون overfitting.
=plot|r2|#يسار: النقاط قريبة من الخط. يمين: متفرقة
=math|R^{2} = 1 − \frac{\sum_{i} (y_{i} − ŷ_{i})^{2}}{\sum_{i} (y_{i} − ȳ)^{2}}|~R² = 1 − (model error ÷ error of always guessing the mean)|#فوق: خطأ نموذجك. تحت: خطأ واحد يخمّن المتوسط ȳ دايماً
@117
اسأل نفسك وش السؤال: علاقة، توزيع، مقارنة، ولا تغير مع الوقت؟ الـ box plot يبين الوسيط والقيم الشاذة. الـ heatmap للعلاقات بين أعمدة كثيرة أو confusion matrix.
+الـ loss مع الـ epochs: line. أطوال النصوص: histogram. عدد كل فئة: bar.
!الـ histogram للأرقام المتصلة وأعمدته متلاصقة. الـ bar للفئات وبينها فراغ. الـ pie يصعب المقارنة لو الأجزاء كثيرة.
=plot|charts
@118
الآيس كريم والغرق يزيدون سوا، والسبب الحر. هذا العامل الثالث اسمه confounder. الـ correlation من −1 إلى 1: القوة والاتجاه بس.
+عشان تثبت السبب سوّ تجربة عشوائية، مثل A/B test.
!correlation = 0 يعني ما فيه علاقة خطية، بس ممكن فيه علاقة منحنية. ولو قال "proves that X causes Y" من بيانات مشاهدة بس، فهو غلط.
=tree|Hot weather|Ice cream sales: ↑|Drowning: ↑|#السبب واحد، والاثنين ما يسببون بعض
@119
أمثلة: حسبت المتوسط على كل البيانات قبل التقسيم، نفس المريض في train و test، أو عمود يكشف الجواب. في الـ LLMs: أسئلة الـ benchmark موجودة في بيانات الـ training.
+علامته: نتيجة ممتازة بشكل مريب، وتنهار في الواقع.
!قسم أول، وبعدها fit للـ scaler على الـ train بس، ثم طبقه على الـ test. في السلاسل الزمنية قسم بالتاريخ مو عشوائي.
=vs|Wrong: Scale all data; then split; test leaked|*Right: Split first; fit on train; apply to test
@120
رواتب: 5، 6، 7، 8، 100. المتوسط 25.2 وما يمثل أحد. الوسيط 7 يمثلهم. فالوسيط أقوى قدام القيم الشاذة.
+أرقام فيها outliers: median. فئات: الأكثر تكراراً (mode). ناقص كثير جداً: ممكن تحذف العمود.
!لا تحذف الـ outlier تلقائياً، ممكن يكون أهم شي (احتيال!). اسأل: خطأ إدخال ولا حقيقي؟
=plot|outlier|#الـ mean انسحب ناحية القيمة الشاذة، والـ median ثابت
@121
يحاولون يخلون الجيران جيران لما ننزل من 768 بُعد إلى 2. الـ UMAP أسرع ويحافظ على الشكل العام أحسن. موجودين في cuML على GPU.
+تشوف embeddings: هل الفئات منفصلة؟ فيه عينات في مكان غلط؟
!المسافات بين المجموعات البعيدة وحجمها في t-SNE ما لها معنى دقيق. للرسم مو لـ training نموذج. الـ PCA خطي وأسرع.
=plot|clusters|#من مئات الأبعاد إلى رسمة تشوفها بعينك
@122
نظام التشغيل يربط الملف بالذاكرة ويحمل الصفحات اللي تطلبها بس. مكتبة Hugging Face Datasets تستخدم Apache Arrow بهالطريقة.
+dataset بـ 500GB وجهازك 32GB RAM.
!مو ضغط ولا حذف بيانات. وذاكرة الـ GPU مو بديل، غالباً أصغر من الـ RAM.
=flow|500 GB on disk>*Load page 42 only>RAM (32 GB)>Training
@123
التقسيم المعتاد 80 / 10 / 10. تتعلم من train، تختار الإعدادات من validation، وتقيس مرة وحدة على test. كل ما تستخدم الـ test أكثر صارت نتيجته متفائلة.
+أي نموذج. لو البيانات قليلة استخدم cross-validation.
!validation = وانت تعدل. test = النتيجة النهائية. يخلطون بينهم كثير.
=chips|Train 80%|*Validation 10%|*Test 10%|#كل قسم له وظيفة وحدة
@124
مثال: 100 إيميل، 10 سبام. النموذج علّم 8، منهم 6 صح. Precision = 6/8 = 75%. Recall = 6/10 = 60%. F1 تقريباً 67%.
+الـ recall أهم لما يفوتك شي خطير (سرطان، احتيال). الـ precision أهم لما الإنذار الغلط مزعج (سبام).
!لو رفعت الـ threshold: precision غالباً يزيد و recall ينقص. الـ F1 متوسط توافقي، فلو واحد منهم ضعيف ينزل.
=grid|,Predicted spam,Predicted ok|Real spam:*TP 6,FN 4|Real ok:FP 2,*TN 88|#Confusion matrix للمثال
=math|\text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}}|\text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}}|\text{F1} = \frac{2 × P × R}{P + R}|~Precision = TP/(TP+FP)    Recall = TP/(TP+FN)    F1 = 2PR/(P+R)|#TP مسكناه صح، FP إنذار كاذب، FN حالة فاتتنا. P هي Precision و R هي Recall
@125
ألف معاملة فيها 10 احتيال. نموذج يقول "سليم" دايماً دقته 99% وما مسك ولا وحدة، يعني recall = 0.
+استخدم F1 أو PR-AUC. وفي الـ training: class weights أو oversampling للفئة القليلة.
!كلمة imbalanced في السؤال = لا تختار accuracy. والـ oversampling يكون بعد التقسيم وعلى الـ train بس.
=bars|Accuracy=99|Recall for fraud=1*|#نفس النموذج، والرقم الأول يخدع
@126
يحسب كم n-gram (من 1 إلى 4) في ترجمة النموذج موجودة في المرجع، ويعاقب الترجمة القصيرة زيادة (brevity penalty). النتيجة من 0 إلى 1، أو 0 إلى 100.
+الترجمة الآلية. يفضل يكون عندك أكثر من ترجمة مرجعية.
!BLEU = ترجمة = precision. ROUGE = تلخيص = recall. احفظها كذا، تجي كثير.
=chips|*the|*cat|is|*on|*the|mat|#المرجع: the cat sat on the rug. الملون موجود فيه، يعني 4 كلمات من 6
@127
ROUGE-1 كلمات مفردة، ROUGE-2 أزواج، ROUGE-L أطول تسلسل مشترك بالترتيب. السؤال: كم من الملخص المرجعي غطيت؟
+تلخيص أخبار أو تقارير لما عندك ملخص بشري.
!ملخص طويل ينسخ كل شي ممكن ياخذ recall عالي، فشوف الـ F1 حقه. وما يكشف الهلوسة.
=vs|BLEU: ترجمة; precision; كم من كلامي صح؟|*ROUGE: تلخيص; recall; كم من المرجع غطيت؟
@128
المرجع: "The meeting was cancelled". النموذج: "They called off the meeting". نفس المعنى، ودرجة BLEU قليلة جداً.
+استخدم BERTScore (يقارن المعنى بالـ embeddings)، أو LLM-as-a-judge، أو ناس.
!والعكس: جملة تفرق بكلمة "not" تاخذ درجة عالية ومعناها عكس! المقاييس هذي ما تفهم.
=bars|n-gram overlap=20|Meaning similarity=95*|#نفس الجملتين بمقياسين
@129
لو perplexity = 10، كأن النموذج محتار بين 10 كلمات متساوية كل مرة. تنحسب من الـ cross-entropy.
+مقارنة نماذج لغة على نفس النص، ومتابعة الـ pretraining.
!الأقل أحسن. تقارن بين نموذجين بشرط نفس الـ tokenizer ونفس البيانات. وما تقيس صحة المعلومات ولا الفايدة.
=bars|Bad model=90|OK model=40|Good model=12*|#Perplexity: الأقل أحسن
=math|\text{perplexity} = e^{\text{cross-entropy}}|~perplexity = e^{cross-entropy}|#خسارة أقل = perplexity أقل = أحسن
@130
GLUE تسع مهام فهم لغة (مشاعر، تشابه جمل، استنتاج)، و SuperGLUE أصعب منها. MMLU اختيارات في 57 مادة. غيرها: HumanEval للكود، GSM8K لحساب المدرسة، و TruthfulQA للصدق.
+مقارنة أولية بين نماذج قبل ما تختبر على بياناتك.
!نتيجة عالية ممكن تكون بسبب إن الأسئلة كانت في الـ training (contamination). وبنشمارك عام ما يضمن مهمتك.
=tree|Benchmarks|GLUE: language understanding|MMLU: 57 subjects|HumanEval: code|GSM8K: math
@131
أداة مفتوحة من EleutherAI. تختار النموذج والمهام وتشغل أمر واحد، وكل النماذج تنقاس بنفس الـ prompts ونفس طريقة الحساب.
+بعد fine-tuning: هل خرب شي كان يعرفه؟ شغل MMLU قبل وبعد.
!أداة تقييم مو training. وتغيير عدد الـ few-shot أو الـ prompt يغير النتيجة، فثبتهم.
=flow|Model A, Model B>*Same tasks, same prompts>Comparable scores
@132
حط معايير واضحة (صحة، وضوح، فايدة)، أكثر من مقيّم، ولا يعرفون أي نموذج كتب (blind). قيس الاتفاق بينهم.
+القرار النهائي قبل الإطلاق، والمحتوى الحساس.
!gold standard بس غالي وبطيء وفيه رأي شخصي. غالباً نجمعه مع مقاييس تلقائية.
=vs|Automatic: سريع; رخيص; ما يفهم كل شي|*Human: يفهم المعنى; بطيء; غالي
@133
تعطي النموذج السؤال والجوابين ومعايير، ويختار أو يعطي درجة مع السبب.
+تقييم آلاف الأجوبة في ساعات.
!تحيزاته: position bias (يفضل الأول)، verbosity bias (يفضل الطويل)، self-preference (يفضل كلام نفسه). الحل: بدل الترتيب، وقارن عينة مع بشر.
=flow|Answer A + Answer B>*Judge LLM + rubric>A wins, reason
@134
قسم المستخدمين عشوائياً، حدد مقياس النجاح قبل ما تبدأ، شغلها مدة كافية، وبعدها اختبار إحصائي (p-value أقل من 0.05).
+بعد التقييم offline: هل النموذج الجديد فعلاً يفيد المستخدمين؟
!لا توقف أول ما تشوف نتيجة حلوة. ما يضمن تحسن، بس يثبت الفرق. غير canary: هناك الهدف الأمان مو المقارنة الإحصائية.
=tree|Users (random split)|Version A: 12% click|*Version B: 15% click
@135
قسم k = 5. درب على 4 وقيس على 1، وكرر 5 مرات بحيث كل جزء ياخذ دوره. خذ المتوسط والانحراف.
+بيانات قليلة، أو ما عندك test set.
!يكلف k مرات training، فنادر مع الـ LLMs الضخمة. ما ينفع عشوائي مع بيانات زمنية.
=grid|,part 1,part 2,part 3,part 4,part 5|run 1:*test,2,2,2,2|run 2:2,*test,2,2,2|run 3:2,2,*test,2,2|run 4:2,2,2,*test,2|run 5:2,2,2,2,*test
@136
لو 10% من البيانات سبام، كل جزء بيكون فيه 10% سبام. التقسيم العادي ممكن يعطي جزء بدون ولا سبام.
+تصنيف بفئات غير متوازنة.
!stratified = نحافظ على النسبة، مو نسوي الفئات متساوية. كلمة imbalanced + evaluation = stratified k-fold.
=vs|Random folds: Fold 1: 2% spam; Fold 2: 19% spam|*Stratified: Fold 1: 10% spam; Fold 2: 10% spam
@137
نفس الأسئلة على النموذجين، ناخذ الفرق لكل سؤال، ونشوف هل متوسط الفرق بعيد عن الصفر أكثر من الصدفة. p أقل من 0.05 غالباً نقول الفرق حقيقي.
+نموذج A جاب 81% و B جاب 83%: فرق حقيقي ولا حظ؟
!نفس البيانات = paired. مجموعتين مختلفة = unpaired. أكثر من مجموعتين = ANOVA. فئات (صح / غلط) = chi-squared أو McNemar. ما فيه توزيع طبيعي = Wilcoxon.
=plot|normals|#كل ما بعد المنحنيين عن بعض، صار الفرق أوضح
@138
الميزان اللي يعطيك 70 كل مرة وانت 80: reliable بس مو valid. نبغى الاثنين.
+اسأل عن أي metric: هل يقيس اللي يهمني؟ وهل يثبت لو عدته؟
!reliability بدون validity ممكنة. بس لو القياس كل مرة رقم مختلف ما تقدر تعتمد عليه.
=plot|targets|#الهدف: قريب من المركز (valid) ومتقارب (reliable)
@139
نجمع كل التوقعات اللي قال فيها "80% واثق" ونشوف كم منها صح. لو 60% بس فهو overconfident. المقياس ECE.
+طب، مالية، وأي قرار يعتمد على درجة الثقة. العلاج temperature scaling.
!نموذج دقيق ممكن يكون غير calibrated، والعكس. الـ calibration عن صدق الثقة مو عن الدقة.
=plot|calib|#الخط المنقط مثالي، والمنحنى تحته يعني واثق زيادة
@140
batch أكبر: throughput أعلى لأن الـ GPU مشغول، بس كل طلب ينتظر أكثر. للـ LLM نقيس TTFT (أول token) و ITL (بين كل token والثاني) و tokens/sec.
+chatbot: الأهم latency. معالجة مليون مستند بالليل: الأهم throughput.
!نقيس p95 أو p99 مو المتوسط بس، لأن المتوسط يخفي الطلبات البطيئة.
=vs|*Latency: وقت الرد الواحد; ms; chatbot|Throughput: كم رد في الثانية; requests/s; batch jobs
@141
سطرين في الكود، ويسجل الـ hyperparameters والـ loss واستخدام الـ GPU تلقائياً، ويرسمها لك. تقدر تسوي sweeps يبحث عن أحسن إعدادات.
+لما تسوي أكثر من 3 تجارب وتنسى وش غيرت. بدائل: MLflow و TensorBoard.
!يسجل ويقارن، وما يدرب النموذج ولا ينشره. وغير Git: ذاك للكود.
=grid|,lr,batch,val loss|run 1:1e-3,16,0.92|run 2:1e-4,16,*0.41|run 3:1e-5,32,0.67|#تشوف بسرعة إن run 2 أحسن
`);
