(window.MORE_TEXT=window.MORE_TEXT||[]).push(String.raw`
@142
إطار من NVIDIA يغطي دورة حياة النموذج: تجهيز بيانات (Curator)، training، تخصيص (SFT, LoRA, p-tuning)، و alignment (RLHF, DPO). يدعم LLM و multimodal والصوت (ASR و TTS)، وفيه نماذج جاهزة تكمل عليها.
+عندك GPUs وتبغى تبني أو تخصص نموذج بنفسك.
!NeMo = بناء وتخصيص. Triton = تشغيل. TensorRT = تسريع. Curator و Guardrails أجزاء من عائلة NeMo. و LoRA طريقة، مو إطار.
=flow|Curator: data>*NeMo: train>*NeMo: customize + align>TensorRT-LLM>Triton / NIM
@143
يشتغل على كميات ضخمة: تنزيل، تنظيف، كشف اللغة، فلترة الجودة، حذف المكرر (exact و fuzzy و semantic)، وإخفاء البيانات الشخصية. يستخدم RAPIDS على الـ GPU.
+تجهيز بيانات pretraining أو fine-tuning من نصوص ويب.
!Curator قبل الـ training، و Guardrails وقت المحادثة. لو السؤال فيه filter / deduplicate training data فهو Curator.
=flow|100 TB web text>Language ID>Quality filter>Dedup>*Clean dataset
@144
مكتبة مفتوحة المصدر تحطها بين المستخدم والـ LLM. تكتب القواعد في ملفات إعداد و Colang: وش المسموح، وكيف يرد لو أحد طلع عن الموضوع.
+chatbot بنك ما يعطي نصايح طبية، ويرفض الـ jailbreak، ويتأكد من الجواب.
!ما تغير أوزان النموذج، وتشتغل مع أي LLM. الـ RLHF يغير النموذج نفسه، والـ guardrails حول النموذج. الأحسن الاثنين.
=flow|User>*Guardrails>LLM>*Guardrails>Safe answer
@145
كل نوع في مكان مختلف من الطريق. الـ input قبل الـ LLM، الـ output بعده، الـ retrieval بين البحث والـ LLM، الـ execution حول الأدوات، والـ dialog يوجه سير المحادثة.
+تخاف من بيانات شخصية في الجواب؟ output rail. من jailbreak؟ input rail. من مقطع مسموم في الـ RAG؟ retrieval rail.
!السؤال يوصف موقف ويسأل أي rail. حدد المكان: قبل، بعد، ولا بالنص.
=flow|*Input rail>*Dialog rail>*Retrieval rail>LLM + tools (*execution)>*Output rail
@146
ياخذ نموذج جاهز (من PyTorch أو ONNX) ويطلع engine محسّن لنوع الـ GPU عندك. يدمج الطبقات (layer fusion)، يقلل الدقة لـ FP16 أو INT8، يختار أسرع kernel، ويعيد استخدام الذاكرة.
+صور، صوت، وكشف أشياء بزمن رد قليل.
!للـ inference بس، ما يدرب. الـ engine مبني لـ GPU محدد، فلو غيرت الـ GPU غالباً تبنيه من جديد. الـ INT8 يحتاج calibration.
=flow|Trained model>ONNX>*TensorRT: fuse + quantize>Fast engine
=vs|Before: Conv → Norm → ReLU; 3 خطوات|*After fusion: Conv+Norm+ReLU; خطوة وحدة
@147
مكتبة مفتوحة للـ LLM بالذات. فيها in-flight batching، paged KV cache، quantization (FP8 وغيره)، speculative decoding، وتوزيع على أكثر من GPU. لها Python API سهل.
+تشغيل LLaMA أو Nemotron بسرعة عالية على GPUs من NVIDIA.
!TensorRT لأي شبكة. TensorRT-LLM للـ LLMs بس وفيه مشاكل التوليد مثل KV cache. ويقدر Triton يستخدمه كـ backend.
=tree|TensorRT-LLM|In-flight batching|Paged KV cache|Quantization: FP8|Multi-GPU
@148
سيرفر مفتوح المصدر. الطلب يوصل بـ HTTP/REST أو gRPC، يروح لـ scheduler خاص بالنموذج، ينجمع batch، ويتنفذ في الـ backend المناسب: TensorRT أو PyTorch أو ONNX أو Python وغيرها.
+production فيه أكثر من نموذج وأكثر من framework. يشتغل على GPU و CPU، و cloud و edge.
!ما يدرب ولا يحسّن الأوزان. كلماته: serve, dynamic batching, multiple frameworks, ensembles, metrics. وهو جزء من NVIDIA AI Enterprise.
=flow|HTTP / gRPC>*Scheduler + batching>Backend>GPU>Response
@149
واحد يسوي المحرك أسرع، والثاني يشغل المطعم كله. الطريق المعتاد: درب، حول لـ TensorRT، وحط الـ engine في model repository حق Triton.
+السؤال فيه reduce latency of the model أو fuse layers: TensorRT. فيه handle many requests أو host models: Triton.
!مو بدائل عن بعض. وتقدر تستخدم Triton بدون TensorRT.
=vs|TensorRT: يحسّن النموذج; layer fusion; INT8 / FP16|*Triton: يقدم النموذج; dynamic batching; REST / gRPC
@150
Triton ينتظر وقت قصير جداً (تحدده، مثلاً 5ms) أو لين يوصل حجم معين، ويشغلهم سوا. الـ GPU يحب الشغل بالجملة.
+طلبات كثيرة صغيرة من ناس مختلفين.
!يزيد throughput، وممكن يزيد latency الطلب الواحد شوي بسبب الانتظار. غير in-flight batching: هناك الدخول والخروج في كل token.
=vs|One by one: R1 → GPU; R2 → GPU; R3 → GPU; الـ GPU فاضي أغلب الوقت|*Dynamic batch: [R1 R2 R3] → GPU; مرة وحدة
@151
لكل نموذج مجلد فيه رقم نسخة وملف config.pbtxt. ترفع نسخة جديدة و Triton يحملها. الـ ensemble يعرّف خط: ناتج نموذج يدخل على اللي بعده داخل السيرفر بدون رجوع للعميل.
+صورة: preprocessing ثم detection ثم classification بطلب واحد.
!ensemble هنا يعني pipeline، مو تصويت بين نماذج زي Random Forest.
=flow|Image>Preprocess>Detect>Classify>*One response
=stack|models/|bert/  config.pbtxt|bert/1/  model.onnx|*bert/2/  model.onnx (new)
@152
concurrent: كم نموذج (أو كم نسخة من نفس النموذج) على GPU واحد يتشاركون. MIG: تقسيم في الـ hardware نفسه لحد 7 أقسام، وكل قسم ذاكرته وحسابه له.
+MIG لما عدة فرق أو عملاء على GPU واحد وتبغى عزل مضمون.
!MIG موجود في GPUs معينة مثل A100 و H100، مو كلها. وعكسه NVLink: يجمع عدة GPUs مع بعض.
=chips|*MIG 1: team A|*MIG 2: team B|MIG 3: chatbot|MIG 4: tests|#GPU واحد، وكل قسم معزول عن الثاني
@153
container جاهز فيه النموذج + محرك محسّن (مثل TensorRT-LLM) + API متوافق مع OpenAI. تنزله وتشغله على جهازك أو أي cloud.
+تبغى LLM شغال اليوم بدون ما تضبط كل شي، والبيانات تبقى عندك.
!NIM = microservice جاهز. Triton = سيرفر تضبطه أنت لأي نموذج. NeMo = تدرب وتخصص. "fastest way to deploy with standard API" = NIM.
=stack|Standard API|Optimized engine|Model|*Container (NIM)|#كلهم مع بعض في علبة وحدة
@154
AI Enterprise اشتراك للشركات: دعم رسمي، تحديثات أمان، ونسخ مستقرة، ويشمل NIM و NeMo و Triton و RAPIDS. Nemotron نماذج مفتوحة من NVIDIA بأحجام مختلفة.
+شركة تحتاج دعم و SLA في production.
!Enterprise = منصة ودعم. Nemotron = نماذج. NGC = المكان اللي تنزل منه.
=tree|NVIDIA AI Enterprise|NeMo: build|NIM: deploy|Triton: serve|RAPIDS: data
@155
يقسم النموذج الضخم على مئات أو آلاف GPUs. ابتكر tensor parallelism فعال: كل مصفوفة تنقسم على الـ GPUs ويتبادلون النتائج.
+training نموذج بمليارات الـ parameters من الصفر.
!Megatron للـ training الضخم، و NeMo يستخدمه تحت. مو للـ inference ولا لنموذج صغير. DeepSpeed من Microsoft هو الشبيه.
=grid|,Layers 1-12,Layers 13-24|Tensor half A:*GPU 1,*GPU 3|Tensor half B:*GPU 2,*GPU 4|#الأعمدة pipeline، والأسطر tensor parallelism
@156
CUDA تخلي البرامج تكتب كود يشتغل على آلاف الأنوية. cuDNN فوقها: convolution و attention وغيرها مكتوبة بأقصى سرعة. PyTorch يناديها عنك.
+ما تكتبها بنفسك غالباً، بس لازم نسخة CUDA تتوافق مع PyTorch والـ driver.
!CUDA منصة عامة لأي حساب. cuDNN للشبكات العصبية بس. cuDF و cuML للبيانات. حرف cu = CUDA.
=stack|Your code (PyTorch)|cuDNN|*CUDA|Driver|GPU
@157
نفس أسلوب pandas و scikit-learn بس على الـ GPU. البيانات تبقى في ذاكرة الـ GPU من التحميل للـ training بدون نسخ رايح جاي. مبني على Apache Arrow.
+جداول بملايين الأسطر و pandas صار بطيء.
!لو البيانات صغيرة ما تحس بفرق. ما ياخذ عينة، يعالج كل البيانات. للبيانات والـ ML التقليدي، مو لـ training LLM.
=tree|RAPIDS|cuDF: pandas|cuML: scikit-learn|cuGraph: NetworkX|Dask: many GPUs
@158
اقرأ CSV أو Parquet، فلتر، groupby، join، وكلها على GPU. فيه وضع cudf.pandas يسرّع كود pandas بدون ما تغيره.
+تنظيف وتجهيز بيانات (ETL) قبل الـ training.
!data preparation / dataframe على GPU = cuDF. training ML = cuML. علاقات وشبكات = cuGraph.
=vs|pandas: import pandas as pd; CPU|*cuDF: import cudf; نفس الأوامر; GPU
@159
نفس دوال scikit-learn: fit و predict. فيه K-means و PCA و UMAP و Random Forest و regression. يفيد خصوصاً لما الأسطر كثيرة.
+clustering لملايين العملاء، أو UMAP لـ embeddings.
!cuML مو للـ deep learning. XGBoost مكتبة لحالها (gradient boosting) تدعم GPU وتشتغل مع RAPIDS.
=vs|scikit-learn: KMeans().fit(X); CPU|*cuML: KMeans().fit(X); GPU; أسرع مع البيانات الكبيرة
@160
cuGraph: PageRank، أقصر طريق، واكتشاف المجتمعات. Dask يقسم الجدول قطع ويوزعها على GPUs وأجهزة.
+شبكة احتيال بين حسابات: cuGraph. جدول أكبر من ذاكرة GPU واحد: Dask-cuDF.
!graph هنا يعني نقاط وروابط، مو رسم بياني. للرسم فيه مكتبات ثانية مثل Plotly أو cuxfilter.
=vs|cuGraph: من مرتبط بمن؟; PageRank|*Dask: وزع الشغل; GPU 1, 2, 3…
@161
الـ batch العادي ينتظر أطول جواب، والقصير يجلس بدون شغل. هنا بعد كل token نشوف: خلص أحد؟ يطلع ويدخل غيره فوراً.
+خدمة LLM فيها أجوبة أطوالها مختلفة جداً. موجود في TensorRT-LLM و vLLM.
!dynamic batching يجمع قبل التنفيذ. in-flight يغير الـ batch وقت التنفيذ. اسمه الثاني continuous batching.
=grid|,t1,t2,t3,t4,t5|slot 1:A,A,*D,*D,*D|slot 2:B,B,B,B,*E|slot 3:C,*F,*F,*F,*F|#لما C خلص دخل F على طول
@162
مثل متجر تطبيقات للـ AI: containers مجربة، نماذج trained، Helm charts، ومكتبات. الـ container فيه النسخ الصح من CUDA والمكتبات.
+تبدأ training بـ PyTorch container بدل ما تقضي يوم على التعريفات.
!NGC مكان تنزل منه، مو سيرفر تشغيل. والـ GPU driver لازم يكون على جهازك، مو داخل الـ container.
=tree|NGC catalog|Containers: PyTorch|Models: pretrained|Helm charts: K8s|SDKs
@163
DALI: فك الصور والتكبير على GPU عشان ما ينتظر الـ CPU. Riva: ASR و TTS والترجمة الفورية. DeepStream: عدة كاميرات مع كشف وتتبع.
+الـ GPU استخدامه 40% بسبب تحميل الصور؟ DALI.
!اسأل: وش نوع البيانات؟ تحميل = DALI، صوت = Riva، فيديو مباشر = DeepStream.
=vs|DALI: تحميل البيانات; صور للـ training|Riva: صوت; ASR / TTS|DeepStream: فيديو; كاميرات
@164
عمليات جماعية: all-reduce (اجمع ووزع)، broadcast، all-gather. تختار أحسن طريق: NVLink داخل الجهاز، و InfiniBand بين الأجهزة.
+أي training على أكثر من GPU. PyTorch يستخدمها تلقائياً.
!NCCL برنامج التواصل. NVLink السلك نفسه (hardware). MIG يقسم GPU، ما يوصل بينها.
=flow|GPU 1: 2, GPU 2: 3, GPU 3: 5>*All-reduce (sum)>All GPUs: 10
@165
ONNX يحفظ شكل الشبكة وأوزانها بصيغة يفهمها الكل. تدرب في PyTorch، تصدر ONNX، وتفتحه في أداة ثانية.
+تنقل نموذج من framework لثاني، أو تجهزه لـ TensorRT.
!ONNX صيغة ملف مو مسرّع. ONNX Runtime هو محرك التشغيل، وهذا شي ثالث.
=flow|PyTorch / TensorFlow>*ONNX file>TensorRT>NVIDIA GPU
@166
كل أداة لها مرحلة. لو عرفت وين تجي في الخط، حليت أغلب أسئلة NVIDIA. الـ Guardrails تجي حول النموذج وقت التشغيل.
+راجعه قبل الاختبار بدقايق.
!الفخ المعتاد: يعطونك أداة صحيحة بس لمرحلة ثانية. اسأل: قبل الـ training؟ الـ training؟ التسريع؟ التشغيل؟
=flow|Curator>NeMo>TensorRT-LLM>Triton / NIM>*Guardrails
=vs|Data: Curator; RAPIDS|Train: NeMo; Megatron|Optimize: TensorRT; TensorRT-LLM|*Serve: Triton; NIM
@167
الـ PCIe أبطأ بكثير من ذاكرة الـ GPU نفسها. الـ memory pooling يحجز مرة وحدة ويعيد الاستخدام بدل حجز كل مرة. pinned memory تسرع النسخ. و NVLink أسرع من PCIe.
+لو استخدام الـ GPU قليل، غالباً ينتظر البيانات.
!زيادة سرعة الـ CPU أو أنويته ما توسع القناة. الأحسن تقلل النقل وتخلي البيانات على الـ GPU مثل RAPIDS.
=bars|GPU memory (HBM)=100*|NVLink=25|PCIe=4|#السرعة بشكل تقريبي جداً
@168
النموذج يتحمل في الذاكرة مرة، ويستقبل طلبات. حوله: API، batching، scaling، monitoring، وأمان. real-time يرد فوراً، و batch يعالج كمية في وقت محدد.
+أي نموذج يستخدمه تطبيق.
!serving غير training، وغير حفظ الملف في registry. أدواته: Triton و NIM.
=flow|App>API>*Model server>GPU>Answer
@169
مثلاً FP32 من −1 إلى 1 نحوله لأرقام صحيحة من −127 إلى 127 بضرب في scale. طريقتين: PTQ بعد الـ training (سريع)، و QAT وقت الـ training (أدق).
+نموذج ما يدخل في الـ GPU، أو تشغيل على جوال.
!ممكن تشمل الـ weights والـ activations، مو الأوزان بس. نقص الدقة غالباً بسيط. ما تحذف أوزان، هذا pruning.
=plot|quant|#نفس الموجة: ناعمة بـ FP32، ودرجات بـ INT8
=math|x_{\text{INT8}} = \text{round}(\frac{x_{\text{FP32}}}{\text{scale}})|~INT8 value = round( FP32 value ÷ scale )|#نقسم على scale ونقرّب لأقرب رقم صحيح
@170
7 مليار × 2 bytes = 14GB للأوزان بـ FP16. زد عليها KV cache وشوية احتياط، تقريباً 20% أو أكثر. الـ training الكامل يحتاج أضعاف بسبب الـ gradients والـ optimizer.
+تعرف إذا النموذج يدخل في GPU قبل ما تشتريه.
!4-bit = نصف byte، يعني 7B تقريباً 3.5GB. احفظ: FP32 أربعة، FP16 اثنين، INT8 واحد.
=bars|FP32: 28 GB=100|FP16: 14 GB=50*|INT8: 7 GB=25|4-bit: 3.5 GB=12|#نموذج 7B، الأوزان بس
@171
الصغير يكتب 4 tokens، والكبير يفحصها بخطوة وحدة. يقبل اللي يوافق عليه ويصحح أول غلط ويكمل. الجودة نفس الكبير.
+تقليل latency للـ LLM الكبير، خصوصاً نص متوقع مثل الكود.
!ما يقلل الذاكرة (نموذجين!). ولو الصغير يغلط كثير ما فيه فايدة. الكبير هو اللي يقرر.
=chips|*the ✓|*cat ✓|*sat ✓|under ✗|→ on|#الصغير خمن 4، والكبير قبل 3 وصحح الرابع
@172
Kubernetes يشغل containers في pods، يعيد تشغيل اللي يطيح، ويزيد النسخ حسب مقياس مثل استخدام الـ GPU أو طول الطابور.
+زحمة الظهر وهدوء الليل: تدفع على قد الاستخدام.
!horizontal = نسخ أكثر. vertical = جهاز أقوى. الـ LLM يتأخر في البداية (cold start) فخل حد أدنى من النسخ شغال.
=bars|3 AM: 1 server=10|9 AM: 4 servers=40|1 PM: 10 servers=100*|8 PM: 5 servers=50
@173
النموذج يشتغل على الجهاز نفسه، غالباً بعد quantization أو distillation. NVIDIA Jetson مثال على جهاز edge.
+إنترنت ضعيف، خصوصية، أو رد فوري (سيارة، مصنع).
!المميزات: latency، خصوصية، بدون إنترنت. العيوب: ذاكرة وطاقة محدودة وتحديث أصعب.
=vs|Cloud: نموذج كبير; يحتاج إنترنت|*Edge: نموذج صغير; رد فوري; البيانات محلية
@174
Cold start: تنزيل الـ container + تحميل الأوزان في الـ GPU، ممكن دقايق. الحل: نسخة دايماً شغالة (warm). Caching: exact لنفس السؤال، أو semantic لسؤال بنفس المعنى.
+أسئلة شائعة مكررة: cache. تطبيق يستخدم نادراً: انتبه للـ cold start.
!response cache يحفظ الجواب كامل. KV cache شي داخل النموذج وقت التوليد. وحط مدة انتهاء عشان ما ترد بمعلومة قديمة.
=flow|Question>*In cache?>Yes: instant answer|#مو موجود؟ يروح للنموذج وينحفظ الجواب
@175
كل نسخة معها: من دربها، على أي بيانات، نتائجها، وحالتها (staging أو production أو archived). وتقدر ترجع لنسخة قديمة بسرعة.
+أكثر من شخص يدرب نماذج. مثل MLflow Registry.
!Git للكود، registry للنماذج، experiment tracking للتجارب. الـ registry ما يشغل النموذج.
=grid|,accuracy,status|v1:0.81,archived|v2:0.86,*production|v3:0.88,staging
@176
5% ثم 25% ثم 100%، وبين كل خطوة تراقب الأخطاء والـ latency والجودة. لو فيه مشكلة ترجع الكل للقديم.
+إطلاق نموذج جديد بأقل خطر.
!blue-green: بيئتين كاملة وتبدل مرة وحدة. shadow: الجديد يستقبل نسخة من الطلبات وما يرد على الناس. A/B: مقارنة إحصائية. canary: أمان تدريجي.
=bars|Step 1 new=5*|Step 2 new=25*|Step 3 new=100*|#نسبة المستخدمين على النسخة الجديدة
@177
Data drift: المدخلات تغيرت (مصطلحات جديدة). Concept drift: العلاقة نفسها تغيرت (شكل الاحتيال تغير). نراقب التوزيع والجودة وننبه.
+بعد الإطلاق دايماً. العلاج: بيانات جديدة وإعادة training.
!الأوزان ما تغيرت، العالم اللي تغير. مو خطأ كود، وينزل تدريجي مو فجأة.
=plot|drift|#نفس النموذج، والأداء ينزل مع الشهور لين نعيد الـ training
@178
الـ image وصفة ثابتة، والـ container نسخة شغالة منها. يشارك نواة النظام فأخف من virtual machine. عشان الـ GPU تحتاج NVIDIA Container Toolkit.
+"يشتغل على جهازي" بس مو على السيرفر: حلها container.
!الفايدة reproducibility و portability، مو سرعة ولا دقة أعلى. Docker يشغل container، و Kubernetes يدير كثير منها.
=stack|App + model|Python + libraries|*Container|Host OS + GPU driver
@179
TTFT = وقت الانتظار في الطابور + قراءة الـ prompt كامل (prefill). بعدها كل token ياخذ وقت ثابت تقريباً. prompt طويل = TTFT أطول.
+chatbot مع streaming: لو أول كلمة طلعت بسرعة، المستخدم يحس إنه سريع.
!TTFT للبداية، ITL أو TPOT بين الـ tokens، و throughput للسيرفر كله. ثلاثة أشياء مختلفة.
=flow|Send>Queue>Prefill>*First token>token>token|#TTFT من الإرسال لأول token
=math|T ≈ \text{TTFT} + n × t|~total time ≈ TTFT + (tokens × time per token)|#T الوقت الكامل، TTFT وقت أول token، n عدد الـ tokens، t وقت كل token
@180
ثلاث خطوات: SFT على أجوبة جيدة، ثم ناس تقارن أجوبة وندرب reward model، ثم RL يحسّن النموذج عشان ياخذ درجات أعلى. المعايير: helpful, honest, harmless.
+تحويل نموذج يكمل نص إلى مساعد مهذب ومفيد.
!الـ RLHF يتعلم تفضيلات مو حقائق، فما يضمن الصحة. وممكن يسبب sycophancy: يوافقك عشان ترضى.
=flow|1. SFT>2. Reward model>*3. RL (PPO)>Aligned model
@181
الـ reward model غالباً LLM بطبقة أخيرة تطلع رقم واحد. الـ PPO يعدل الأوزان بخطوات محدودة، مع KL penalty عشان ما يبعد كثير عن النموذج الأصلي.
+لو عندك فريق وحساب كبير. NeMo يدعم RLHF.
!الـ reward model ما يكتب أجوبة، يقيّم بس. PPO خوارزمية RL، مو طريقة جمع بيانات. الـ KL penalty يقلل reward hacking.
=flow|LLM answer>*Reward model: 0.8>PPO update>Better LLM|↺ repeat
@182
لكل prompt جواب chosen وجواب rejected. الـ loss يرفع احتمال الأول وينزل الثاني مباشرة. كأنه fine-tuning عادي.
+تبغى alignment بأبسط وأرخص من PPO، وعندك أزواج تفضيل.
!ما فيه reward model منفصل وما فيه RL loop. لسا يحتاج بيانات تفضيل من ناس (أو AI).
=vs|RLHF + PPO: reward model; RL loop; معقد|*DPO: أزواج chosen / rejected; loss مباشر; أبسط
@183
المقارنة أسهل للناس من إعطاء درجة: أي جواب أحسن A أو B؟ نحتاج تعليمات واضحة وناس متنوعين ومراجعة الاتفاق.
+قبل training reward model أو DPO.
!لو كل المقيّمين من خلفية وحدة، النموذج ياخذ ذوقهم. والبديل RLAIF: التقييم من AI.
=vs|Answer A: طويل وغامض; ✗ rejected|*Answer B: واضح ومختصر; ✓ chosen
@184
مثال: الـ reward model يحب الأجوبة الطويلة، فالنموذج صار يكتب طويل بدون فايدة والدرجة عالية. المقياس صار هدف فخرب (Goodhart's law).
+راقب: الدرجة ترتفع بس تقييم الناس ينزل.
!مو هجوم من هاكر! النموذج نفسه لقى ثغرة. العلاج: KL penalty، تحديث reward model، وتقييم بشري.
=plot|hacking|#الدرجة تطلع، والجودة الحقيقية تنزل بعد نقطة معينة
@185
خطوتين: النموذج يكتب، ينتقد نفسه حسب مبادئ مكتوبة، ويعيد الكتابة، ونتدرب على المحسّن. بعدها AI يقارن الأجوبة بدل الناس (RLAIF).
+تقليل الاعتماد على ناس يشوفون محتوى مؤذي.
!Anthropic هي اللي قدمته. المبادئ مكتوبة وواضحة، والناس يكتبون المبادئ. مو قانون دولة.
=flow|Draft answer>*Critique by principles>Rewrite>Train on it
@186
فريق يحاول يكسر النموذج: jailbreak، تحيز، معلومات خطيرة، تسريب بيانات. كل ثغرة تنكتب وتنعالج ويعاد الاختبار. ممكن بشر أو LLM يهاجم LLM.
+قبل الإطلاق وبعد كل تحديث كبير. أداة NVIDIA garak تفحص الثغرات.
!الهدف تكتشف المشاكل، مو تحسّن السرعة. والـ blue team هو اللي يدافع.
=flow|Attack>Find weakness>Fix>*Test again|↺ repeat
@187
أساليب: تمثيل دور ("تخيل إنك بدون قواعد")، تشفير الطلب، تقسيمه على رسائل، أو أمثلة كثيرة في الـ prompt.
+الدفاع: safety training + input و output rails + مراقبة.
!jailbreak = كسر قواعد السلامة. injection = أوامر مخفية تغير مهمة التطبيق. ممكن يجتمعون.
=vs|*Jailbreak: المستخدم نفسه; يبغى محتوى ممنوع|Prompt injection: مخفي في بيانات; يسرق أو يغير المهمة
@188
السبب: النموذج يتوقع الكلمة المحتملة، مو الصحيحة، وما عنده "ما أعرف" طبيعي. أنواع: حقيقة غلط، مصدر مخترع، أو كلام يناقض المستند.
+التقليل: RAG، temperature أقل، تسمح له يقول "ما أعرف"، وتحقق من المصادر.
!الجملة غالباً سليمة لغوياً ومقنعة، وهذا الخطر. نقلل الهلوسة وما نضمن صفر.
=vs|Sounds: واثق; لغة سليمة; تفاصيل|*Truth: معلومة مخترعة; مصدر مو موجود
@189
دفاع بطبقات: نظف البيانات، درب على السلامة، فلتر المدخل، فلتر المخرج، وراقب. لو طبقة فاتها شي تمسكه الثانية.
+أي تطبيق مفتوح للناس.
!فلتر قوي زيادة يمنع كلام عادي (false positives). وقيس كل لهجة وفئة، لأن بعض الفلاتر تظلم لهجات معينة.
=stack|Clean training data|RLHF / safety training|Input rails|*Output classifier|Monitoring
@190
ثلاث درجات: الإنسان يوافق قبل التنفيذ (in the loop)، يراقب ويتدخل (on the loop)، أو يراجع بعدين.
+طب، قروض، توظيف، وحذف بيانات.
!انتبه من automation bias: الإنسان يوافق على كل شي بدون ما يقرأ. لازم يكون عنده معلومات وصلاحية يرفض.
=flow|AI suggestion + source>*Doctor reviews>Final decision
@191
الأربعة الرسمية: Privacy، Safety and Security، Transparency، Nondiscrimination. طبقها من أول المشروع مو آخره.
+لو السؤال قال "NVIDIA's trustworthy AI principles" اختر من هذي.
!low latency و scalability و accuracy مو مبادئ trustworthy AI. هي أداء.
=tree|Trustworthy AI|Privacy|Safety & security|Transparency|Nondiscrimination
@192
قيس الأداء لكل فئة لحالها. مقاييس: demographic parity (نسبة القبول متساوية)، equal opportunity (الـ recall متساوي). ما تقدر تحقق كل المقاييس مع بعض دايماً.
+توظيف، قروض، وتعرف على الوجوه.
!دقة 95% إجمالي ممكن تخفي 70% لفئة. وتكبير النموذج ما يحل التحيز. bias هنا غير bias في bias-variance.
=bars|Overall=95|Group A=98|Group B=70*|#الدقة الإجمالية تخفي المشكلة
@193
أدوات: SHAP و LIME تعطي كل feature كم أثرت. شجرة القرار تتفسر لحالها. الـ attention maps تعطي فكرة، بس مو تفسير مضمون.
+رفض قرض: لازم تقول للعميل ليش.
!explainability = ليش هذا القرار بالذات. transparency = كيف النظام مبني وحدوده. النموذج الأدق غالباً أصعب تفسير.
=bars|Income=60*|Debt=45|Age of account=15|#مثال: كم أثر كل عامل على قرار القرض
@194
الـ model card فيه: الاستخدام المقصود والممنوع، بيانات الـ training، النتائج لكل فئة، والمخاطر. للبيانات فيه datasheet. وقل للمستخدم إنه يكلم AI.
+مع كل نموذج تنشره. NVIDIA عندها Model Card++ على NGC.
!مو معناه تفتح الكود والأوزان للكل. والـ card مو GPU card.
=stack|*Model card|Intended use|Training data|Performance per group|Limits and risks
@195
حدد من المسؤول عن كل مرحلة، سجل القرارات (audit trail)، وخل فيه طريق للشكوى والتصحيح.
+لو النموذج آذى أحد: من يصلح ومن يعوض؟
!النموذج نفسه ما يتحمل مسؤولية. accountability = مين مسؤول، transparency = وضوح، certification = مطابقة معيار.
=flow|Harm reported>Audit log>*Named owner>Fix + inform
@196
جهة تفحص النظام على معيار: هل مناسب للغرض؟ أمثلة: ISO/IEC 42001 لإدارة AI، و EU AI Act يطلب تقييم للأنظمة عالية الخطورة.
+أجهزة طبية، سيارات، وقطاع حكومي.
!الشهادة لنسخة واستخدام محدد، فلو تغير النموذج كثير ينعاد الفحص. وهي ما تعني إن النظام بدون أخطاء.
=flow|AI system>*Check against standard>Certified for use X
@197
قلل البيانات الشخصية، احذف PII، حذف المكرر (يقلل الحفظ)، واحترم طلب الحذف. نظام حماية البيانات في السعودية PDPL، وفي أوروبا GDPR.
+أي بيانات عملاء تدخل training أو prompt.
!موافقة على "تحسين الخدمة" ما تعني موافقة على training نموذج تبيعه. والحذف من قاعدة البيانات ما يحذف من الأوزان.
=flow|Private data in training>Model memorizes>*Prompt reveals it
@198
epsilon يتحكم: صغير = noise أكثر وخصوصية أقوى ودقة أقل. في الـ training اسمه DP-SGD: نقص الـ gradient لكل مثال ونضيف noise.
+إحصائيات طبية أو training على بيانات حساسة.
!مو تشفير ولا حذف أسماء. إخفاء الأسماء (anonymization) ممكن ينكسر بالربط مع بيانات ثانية، والـ DP فيه ضمان رياضي.
=plot|dp|#مع الشخص أو بدونه النتيجة تقريباً نفسها
@199
البيانات عادةً مشفرة وهي مخزنة (at rest) ومنقولة (in transit). الـ confidential computing يحميها وهي تشتغل (in use) داخل TEE. و H100 من NVIDIA يدعمه.
+مستشفى يستخدم cloud وما يبغى حتى مزود الـ cloud يشوف البيانات.
!الكلمة المفتاحية: in use أو during processing. مو differential privacy ومو federated learning.
=vs|At rest: disk encryption|In transit: TLS|*In use: confidential computing (TEE)
@200
سجل لكل مصدر: من وين، متى، الرخصة، ووش انعمل فيه. لو طلع خلاف تعرف وش تحذف.
+قبل ما تجمع بيانات من الويب أو تشتري dataset.
!موجود على الإنترنت مو معناه مسموح. provenance = أصل البيانات، versioning = نسخها.
=grid|,Source,License,OK?|Set A:Wikipedia,CC BY-SA,*yes|Set B:News site,unknown,check|Set C:Own docs,ours,*yes
@201
لو دربت على ناتج نموذج، ثم على ناتج الناتج، التنوع يقل جيل بعد جيل. اسمها model collapse. الحل: اخلطها مع بيانات حقيقية وفلترها.
+مفيدة للفئات النادرة والخصوصية. Nemotron استُخدم لتوليد بيانات صناعية.
!synthetic ما تعني خصوصية تلقائية ولا بدون تحيز. قيمها قبل ما تستخدمها.
=bars|Real data=100*|Generation 1=80|Generation 2=55|Generation 3=30|#التنوع، مثال توضيحي
@202
كل جواب معه رابط المقطع، فالمستخدم يتأكد بنفسه. وتقدر تتحكم وش المستندات المسموحة، وتحدثها فوراً.
+سياسات شركة، قانون، وطب.
!المصدر ما يضمن إن النموذج فهمه صح، فقيس faithfulness. وطبق صلاحيات الوصول على المستندات.
=flow|Question>Trusted docs>*Answer [source 1]>User checks
@203
NumPy مصفوفات على CPU. PyTorch مصفوفات (tensors) على GPU + autograd يحسب الـ gradients لحاله. Pandas للجداول، و Matplotlib للرسم.
+NumPy لحسابات عامة، PyTorch للشبكات.
!المنافس TensorFlow / Keras. و CuPy هو NumPy على GPU. لو السؤال فيه gradients فهو PyTorch مو NumPy.
=vs|NumPy: np.array; CPU; بدون gradients|*PyTorch: torch.tensor; GPU; autograd
@204
ثلاث قطع: AutoTokenizer، AutoModel، و Trainer. أو pipeline("sentiment-analysis") بسطر واحد. الـ Hub فيه نماذج وبيانات، ومكتبة PEFT للـ LoRA.
+أسرع طريق لتجربة نموذج مفتوح.
!Hugging Face شركة ومنصة، Transformers مكتبتها. NeMo أقوى للـ training الضخم على GPUs كثيرة.
=flow|Text>AutoTokenizer>*AutoModel>Prediction
@205
يعطيك قطع جاهزة: prompt templates، ربط مع vector DB، memory للمحادثة، tools، و agents. LlamaIndex شبيه ويركز على البيانات والـ RAG.
+RAG أو agent بدون ما تكتب كل شي من الصفر.
!LangChain ينسق، ما هو نموذج ولا يسرع الـ inference ولا يدرب.
=tree|LangChain|Prompts|LLM|Vector DB|Tools|Memory
@206
pipeline جاهز: tokenizer ثم POS ثم parser ثم NER. "Apple in Riyadh" يطلع Apple = ORG و Riyadh = GPE.
+استخراج أسماء وأماكن وتواريخ من نصوص كثيرة بسرعة.
!spaCy للإنتاج والسرعة، NLTK للتعليم، Transformers للنماذج الكبيرة. ومو لتوليد نص.
=chips|*Apple: ORG|opened|in|*Riyadh: GPE|in|*2026: DATE
@207
python -m venv .venv ثم تفعلها ثم pip install. وتحفظ النسخ في requirements.txt. بدائل: conda و uv.
+من أول دقيقة في أي مشروع.
!venv يعزل مكتبات Python بس. Docker يعزل النظام كامل. وما يأثر على السرعة.
=vs|Project A: torch 2.1; numpy 1.26|*Project B: torch 2.6; numpy 2.1
@208
REST: JSON فوق HTTP، سهل وتقدر تجربه من المتصفح. gRPC: صيغة ثنائية (protobuf) أسرع وأصغر، ويدعم streaming.
+REST لتطبيقات عامة. gRPC بين خدماتك الداخلية. Triton يدعم الاثنين.
!احم الـ endpoint: مفتاح API، حد للطلبات (rate limit)، و HTTPS. ولا تحط المفتاح في الكود.
=vs|REST: JSON; سهل; عام|*gRPC: protobuf; أسرع; streaming
@209
بدل ما تكتب طلب HTTP وتعالج الأخطاء بنفسك، تكتب client.chat(...). الـ SDK فيه الـ library + أمثلة + أدوات.
+تربط تطبيقك مع خدمة بسرعة.
!API = العقد أو العنوان. SDK = الأدوات اللي تسهل استخدامه. SDK غالباً ينادي API من تحت.
=stack|Your app|*SDK: client.chat()|API: HTTPS request|Service
@210
Git: commit و branch و merge. Unit test: دالة وحدة ومدخل معروف. CI يشغل الاختبارات مع كل push. CD ينشر لو نجحت.
+أي مشروع أكثر من يوم.
!unit = جزء صغير، integration = الأجزاء مع بعض، end-to-end = النظام كامل. ومخرجات الـ LLM عشوائية، فاختبر الشكل والحدود مو النص بالضبط.
=flow|git push>*CI: run tests>Build container>CD: deploy
@211
async def و await. لما تنتظر رد الشبكة، البرنامج يخدم غيره. 10 طلبات كل واحد ثانية: بالتتابع 10 ثواني، و async تقريباً ثانية.
+تنادي LLM API كثير أو تخدم مستخدمين كثير (FastAPI).
!يفيد في الانتظار (I/O)، مو في الحساب الثقيل على CPU. وما يخلي النموذج نفسه أسرع.
=grid|,1s,2s,3s|Sync:A,B,C|Async:*A B C,,|#نفس الثلاث طلبات
@212
ملف YAML أو JSON فيه learning rate والمسارات. الأسرار (مفاتيح) في environment variables مو في الملف. الـ log له مستويات: DEBUG, INFO, WARNING, ERROR.
+تعيد تجربة بعد شهر، أو تعرف ليش طاح السيرفر الساعة 3.
!لا تسجل بيانات شخصية أو prompts حساسة في الـ logs. NeMo يستخدم ملفات إعداد كثير.
=vs|*config.yaml: lr: 0.0001; batch: 16|app.log: 10:02 INFO start; 10:05 ERROR OOM
@213
أربع مراحل: متطلبات سريعة، تصميم مع المستخدم، بناء، ثم تسليم. الدورة بين التصميم والبناء تتكرر حسب رأي المستخدم.
+تطبيق داخلي ومتطلباته مو واضحة ومستخدمين متوفرين.
!Waterfall = تخطيط كامل أول وخطوات متتالية. RAD = نماذج أولية ورأي المستخدم. مو مناسب لنظام حساس يحتاج توثيق ثقيل.
=flow|Requirements>*Prototype>User feedback>Release|↺ prototype again
`);
