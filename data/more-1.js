// Deeper notes and figures. Block format: @concept, how it works, +when to use, !exam trap, =figure (see figures.js).
(window.MORE_TEXT=window.MORE_TEXT||[]).push(String.raw`
@1
في الـ supervised كل مثال معه label، فالنموذج يتوقع ويقارن توقعه بالجواب ويصحح نفسه. في الـ unsupervised ما فيه جواب، فالخوارزمية تقيس تشابه النقاط وتجمع القريب مع بعض. فيه نوع ثالث self-supervised: البيانات تصنع الجواب من نفسها، مثل توقع الكلمة الجاية، وكذا يتدرب الـ LLM.
+Supervised: classification (سبام أو لا) و regression (سعر بيت). Unsupervised: clustering للعملاء، و PCA لتقليل الأبعاد.
!الـ classification و clustering يتشابهون بالاسم. الأول فئاته معروفة من قبل، والثاني يكتشف المجموعات لحاله. كلمة labeled في السؤال = supervised.
=plot|supervised|#يسار: الألوان معروفة ونرسم حد بينها. يمين: بدون ألوان، والخوارزمية تلقى المجموعات.
@2
كل طبقة تاخذ مخرجات اللي قبلها وتطلع ميزة أعقد. في الصور: أول طبقة تشوف حواف، بعدها أشكال، بعدها وجه كامل. هذا اسمه feature learning، وهو الفرق عن classical ML اللي يحتاج إنسان يجهز الـ features (feature engineering).
+صور، صوت، ونصوص مع بيانات كثيرة. لو عندك جدول صغير، غالباً XGBoost أسرع وأحسن.
!الـ deep learning نوع من ML، مو شي منفصل عنه. وكلمة deep تعني عدد الطبقات، مو عمق الفهم.
=flow|Pixels>Edges>Shapes>*Face|#كل طبقة تبني على اللي قبلها
=net|3,5,5,2
@3
النموذج يتعلم توزيع البيانات (كيف شكلها عادةً)، وبعدها يسحب منه عينة جديدة. العكس هو discriminative: يتعلم الحد بين الفئات ويعطيك تصنيف بس.
+النص: LLMs مثل GPT. الصور: diffusion و GAN. الصوت: text-to-speech.
!لو السؤال فيه classify أو predict a label فهو discriminative. لو فيه create أو generate new فهو generative.
=vs|Discriminative: صورة تدخل; يطلع اسم الفئة; يتعلم الحد بين الفئات|*Generative: طلب يدخل; تطلع صورة جديدة; يتعلم شكل البيانات
@4
يتدرب مرة وحدة على بيانات ضخمة بدون labels (self-supervised). بعدها تكيفه لمهمتك بـ prompt أو RAG أو fine-tuning بدل ما تبدأ من الصفر. الـ training الأول مكلف جداً، والتكييف أرخص بكثير.
+تبغى chatbot قانوني؟ خذ foundation model جاهز وخصصه، ما تحتاج تدرب واحد جديد.
!المهم في التعريف: بيانات ضخمة + ينفع لمهام كثيرة. مو شرط يكون الأفضل في benchmark، ولا شرط يكون نص بس.
=tree|Foundation model|Chatbot: SFT|Legal Q&A: RAG|Summaries: prompt|Code: LoRA
@5
النموذج الكبير تعلم مهام كثيرة وقت الـ pretraining والـ instruction tuning، فتغير المهمة بتغيير الـ prompt بس. النموذج الصغير تدربه على مهمة وحدة، ولو تبغى مهمة ثانية تدرب نموذج ثاني.
+مهام متنوعة أو ما عندك labels: LLM. مهمة وحدة ثابتة وطلبات بالملايين: نموذج صغير أرخص وأسرع.
!الـ LLM مرن، بس مو أسرع ولا أرخص في التشغيل لكل طلب. وتفسير قراراته أصعب من نموذج صغير.
=vs|*One LLM: ترجمة، تلخيص، تصنيف; تغير الـ prompt; أبطأ وأغلى لكل طلب|Small model: مهمة وحدة; يحتاج labels; سريع ورخيص
@6
بعد كل توقع نحسب رقم واحد: كم أنا بعيد عن الصح. الـ optimizer يستخدم هذا الرقم عشان يعدل الأوزان. الـ MSE مثلاً: تطرح التوقع من الحقيقي، تربّع الفرق، وتاخذ المتوسط. التربيع يخلي الخطأ الكبير يوجع أكثر.
+الـ regression (رقم) تستخدم MSE. الـ classification وتوقع الكلمات تستخدم cross-entropy.
!الـ loss يقيس الخطأ وقت الـ training. الـ metric مثل accuracy يقيس الجودة للناس. والـ activation function شي ثالث داخل الشبكة.
=flow|Input>Model>Prediction>*Loss>Update weights|↺ repeat|#الـ loss هو اللي يقول للـ training وين يروح
=math|\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (ŷ_{i} − y_{i})^{2}|~MSE = mean( (prediction − truth)² )|#ŷ توقع النموذج، y الصح، n عدد الأمثلة. الفرق تربيع، ثم المتوسط
@7
تشوف كم احتمال أعطى النموذج للجواب الصح، وتاخذ سالب اللوغاريتم. لو أعطاه 0.9 الـ loss تقريباً 0.1. لو أعطاه 0.01 الـ loss تقريباً 4.6. يعني الواثق الغلطان يتعاقب بقوة.
+التصنيف، و training الـ LLM على توقع الـ token الجاي.
!ثلاثة مرتبطة: softmax يطلع الاحتمالات، cross-entropy يقيس خطأها، والـ perplexity هو e مرفوعة للـ cross-entropy.
=plot|xent|#كل ما قل احتمال الجواب الصح، ارتفع الـ loss بسرعة
=math|\text{Loss} = {−\text{log}(p_{\text{correct}})}|~loss = −log( p(correct) )|#p هو الاحتمال اللي أعطاه النموذج للجواب الصح. كل ما زاد قل الخطأ
@8
فيه مرحلتين. الـ forward pass: البيانات تمشي للأمام ويطلع توقع و loss. الـ backward pass: نمشي للخلف بقاعدة السلسلة (chain rule) ونحسب الـ gradient لكل وزن، يعني كم تغييره يأثر على الخطأ.
+training كل الشبكات العصبية. وقت الـ inference ما فيه backpropagation.
!الـ backpropagation يحسب الـ gradients بس. اللي يغير الأوزان هو الـ optimizer (gradient descent أو AdamW).
=flow|Input>Layer 1>Layer 2>Loss|#Forward: من اليسار لليمين
=flow|*Loss>Gradient 2>Gradient 1>Update|#Backward: نرجع من الخطأ لأول طبقة
@9
الـ gradient يقول وين الطلوع، فنمشي عكسه. نكرر لين نوصل أقل نقطة. الـ learning rate حجم الخطوة: كبير مرة يقفز فوق القاع وممكن ينفجر الـ loss، وصغير مرة ياخذ وقت طويل.
+لو الـ loss يتذبذب أو يطلع NaN نزّل الـ learning rate. لو ينزل ببطء شديد ارفعه شوي. كثير يبدأون بـ warmup ثم ينزلونه تدريجياً.
!الـ learning rate هو hyperparameter تختاره أنت. الـ SGD يحسب من batch صغير مو من كل البيانات.
=plot|bowl|#خطوات متزنة توصل القاع، وخطوات كبيرة تنط من جهة لجهة
=math|w_{\text{new}} = w_{\text{old}} − η × \frac{∂L}{∂w}|~w = w − learning_rate × gradient|#η هي learning rate (حجم الخطوة)، والكسر هو gradient (الاتجاه)
@10
يحتفظ لكل وزن بشيئين: متوسط الـ gradients السابقة (momentum) ومتوسط مربعاتها. فالوزن اللي gradients حقه كبيرة ياخذ خطوة أصغر، والعكس. حرف W يعني weight decay: يصغّر الأوزان شوي كل خطوة، ومفصول عن الـ gradient.
+الاختيار المعتاد لـ training الـ transformers و LLMs.
!الـ SGD له learning rate واحد لكل الأوزان. الـ Adam يخلط الـ weight decay مع الـ gradient، والـ AdamW يفصلهم وهذا أحسن للتعميم.
=vs|SGD: خطوة وحدة لكل الأوزان; بسيط|Adam: خطوة خاصة لكل وزن; momentum|*AdamW: مثل Adam; weight decay مفصول
@11
الـ hyperparameters تختارها قبل الـ training وتجرب أكثر من قيمة على الـ validation set. الـ parameters يتعلمها النموذج لحاله. طرق البحث: grid search يجرب كل التركيبات، random search يجرب عشوائي، و Bayesian يتعلم من التجارب السابقة.
+أمثلة: learning rate، batch size، عدد الـ epochs، dropout، الـ rank في LoRA.
!لا تختار الـ hyperparameters على الـ test set، لأن النتيجة تصير متفائلة. ولما يقولون 7B فهذا عدد الـ parameters.
=vs|*Hyperparameters: أنت تختارها; learning rate; batch size; layers|Parameters: النموذج يتعلمها; weights; biases
@12
عندك 1000 مثال والـ batch size مية: كل epoch فيه 10 iterations. لو سويت 3 epochs يصير 30 تحديث للأوزان. الـ batch الكبير يستخدم الـ GPU أحسن بس ياكل ذاكرة أكثر.
+لو طلع out of memory صغّر الـ batch، أو استخدم gradient accumulation.
!epochs كثيرة مو دايماً أحسن، ممكن تسبب overfitting. نوقف بـ early stopping لما الـ validation loss يبدأ يرتفع.
=chips|100|100|100|100|100|100|100|100|100|100|#كل مربع batch فيه 100 مثال. عشرة مربعات = epoch واحد = 10 تحديثات
=math|\text{iterations} = \frac{\text{examples}}{\text{batch size}} × \text{epochs}|~iterations = (examples ÷ batch size) × epochs|#عدد الدفعات في الدورة × عدد الدورات
@13
بدون activation، مية طبقة خطية تساوي طبقة وحدة. الـ ReLU: السالب يصير صفر والموجب يبقى. الـ sigmoid: يضغط أي رقم بين 0 و1. الـ GELU: زي ReLU بس ناعم حول الصفر، والقيم السالبة الصغيرة ما تنعدم كلها.
+الـ hidden layers: ReLU في الشبكات العادية، و GELU في BERT و GPT. آخر طبقة: sigmoid لـ yes/no، و softmax لعدة فئات.
!الـ sigmoid يسبب vanishing gradient لأن طرفيه مسطحة. الـ ReLU مداه من 0 لما لا نهاية، مو من 0 إلى 1. والـ ReLU غير خطي رغم شكله.
=plot|activations
=math|\text{ReLU}(x) = \text{max}(0, x)|\text{sigmoid}(x) = \frac{1}{1 + e^{−x}}|~ReLU(x) = max(0, x)      sigmoid(x) = 1 / (1 + e^{−x})|#ReLU: السالب يصير 0 والموجب يبقى. sigmoid: أي رقم يصير بين 0 و1
@14
ياخذ الدرجات الخام (logits)، يرفع e لكل درجة، ويقسم على المجموع. مثلاً 2.0 و 1.0 و 0.1 تصير تقريباً 0.66 و 0.24 و 0.10. المجموع دايماً 1.
+آخر طبقة في التصنيف لعدة فئات، وداخل الـ attention، وعند اختيار الـ token الجاي.
!الـ sigmoid لكل فئة لحالها، والـ softmax يخلي الفئات تتنافس. الـ temperature تقسم الـ logits قبل الـ softmax.
=bars|cat (2.0)=66*|dog (1.0)=24|car (0.1)=10|#الدرجات بين القوسين، والاحتمالات بعد softmax
=math|\text{softmax}(z_{i}) = \frac{e^{z_{i}}}{\sum_{j} e^{z_{j}}}|~softmax(score) = e^{score} ÷ sum of all e^{score}|#فوق: درجة الكلمة هذي. تحت: مجموع كل الدرجات، فيطلع المجموع 1
@15
النموذج حفظ التفاصيل والضوضاء في بيانات الـ training بدل القاعدة العامة. العلامة: training loss ينزل و validation loss يرتفع. يصير أكثر لما النموذج كبير والبيانات قليلة.
+العلاج: بيانات أكثر، data augmentation، dropout، L1/L2، early stopping، أو نموذج أصغر.
!زيادة الـ epochs أو تكبير النموذج يزيد المشكلة. اسمه الثاني high variance.
=plot|fit|#نفس النقاط: خط بسيط زيادة، منحنى مناسب، ومنحنى حافظ كل نقطة
@16
النموذج ما لقط النمط أصلاً، فالـ loss عالي في الـ training والـ validation مع بعض. السبب: نموذج بسيط، training قصير، features ضعيفة، أو regularization قوي زيادة.
+العلاج: نموذج أكبر، training أطول، features أحسن، أو تخفيف الـ regularization.
!بيانات أكثر ما تحل الـ underfitting غالباً. اسمه الثاني high bias، وهذا غير bias الأخلاقي.
=vs|*Underfitting: Train سيئ; Validation سيئ; high bias|Good fit: Train جيد; Validation جيد|Overfitting: Train ممتاز; Validation سيئ; high variance
@17
الـ dropout يطفي نسبة عشوائية من العصبونات في كل خطوة training، فما يعتمد النموذج على عصبون واحد. الـ L1 يضيف مجموع القيم المطلقة للأوزان على الـ loss. الـ L2 يضيف مجموع مربعاتها.
+الـ L1 لما تبغى features أقل، لأنه يوصّل أوزان للصفر. الـ L2 هو المعتاد، يصغّر الأوزان بدون ما يصفرها.
!الـ dropout يشتغل وقت الـ training بس، ويتقفل وقت الـ inference.
=net|3,5,5,2|drop|#العصبونات الباهتة مطفية في هذي الخطوة، والخطوة الجاية تطفي غيرها
=vs|L1 (Lasso): بعض الأوزان = 0; يختار features|L2 (Ridge): كل الأوزان أصغر; ما توصل صفر
@18
في الـ backward pass نضرب مشتقات الطبقات ببعض. لو كل وحدة 0.25 (أعلى مشتقة للـ sigmoid)، بعد 10 طبقات يصير تقريباً 0.000001. الطبقات الأولى ما توصلها إشارة فما تتعلم.
+العلاج: ReLU أو GELU، residual connections، normalization، و initialization مناسب. في الـ RNN استخدموا LSTM و GRU.
!العكس اسمه exploding gradients: الأرقام تكبر وتطلع NaN، وعلاجه gradient clipping.
=bars|Layer 4 (near loss)=100*|Layer 3=45|Layer 2=18|Layer 1=5|#حجم الـ gradient يصغر كل ما رجعنا لأول الشبكة
@19
لكل feature نحسب المتوسط والانحراف من الـ batch، نطرح ونقسم، فتصير القيم حول الصفر. بعدها فيه رقمين يتعلمهم النموذج (scale و shift). وقت الـ inference نستخدم متوسطات محفوظة من الـ training.
+شبكات الصور (CNN) مع batch كبير.
!الـ transformers تستخدم LayerNorm مو BatchNorm، لأن أطوال الجمل مختلفة والـ batch ممكن يكون صغير. الـ BatchNorm يحسب عبر الأمثلة، والـ LayerNorm داخل المثال الواحد.
=grid|,f1,f2,f3|ex1:*,2,1|ex2:*,3,1|ex3:*,1,2|#BatchNorm يحسب العمود: نفس الـ feature عبر كل الأمثلة
@20
الطبقات الأولى تعلمت أشياء عامة تنفع لأي مهمة. تجمدها، تغير آخر طبقة لمهمتك، وتدربها على بياناتك القليلة. ممكن بعدها تفك تجميد كم طبقة بـ learning rate صغير.
+عندك 500 صورة أشعة بس؟ خذ نموذج trained على ملايين الصور وكمّل عليه.
!الـ transfer learning هو الفكرة العامة، والـ fine-tuning طريقة تطبيقها. لو السؤال فيه limited labeled data فالجواب غالباً transfer learning.
=stack|*New output layer (train)|Later layers (maybe train)|Early layers (frozen)|#نستفيد من اللي تعلمه من قبل
@21
الـ generator ياخذ أرقام عشوائية ويطلع صورة. الـ discriminator يشوف صور حقيقية ومزيفة ويحكم. كل واحد يتحسن بسبب الثاني. لما الـ discriminator ما يقدر يفرق (50%)، وصلنا.
+صور وجوه، تحسين دقة الصور، وتوليد بيانات صناعية.
!مشكلته المشهورة mode collapse: يكرر نفس الصورة تقريباً. الـ training حقه أصعب من الـ diffusion، بس توليده أسرع لأنه خطوة وحدة.
=flow|Noise>*Generator>Fake image>*Discriminator>Real or fake?|↺ feedback to both
@22
في الـ training: نضيف noise على صورة بمقدار معروف، ونعلم النموذج يتوقع الـ noise اللي انضاف. في التوليد: نبدأ من noise كامل ونشيل شوي شوي لين تطلع صورة. النص يوجه كل خطوة (conditioning).
+توليد صور من نص مثل Stable Diffusion.
!الـ forward يضيف noise وما فيه تعلم. الـ reverse هو اللي يتعلمه النموذج ويولد. أبطأ من GAN لأنه خطوات كثيرة.
=plot|diffusion|#Forward لليمين يضيف noise، و Reverse لليسار يشيله ويولد
@23
لما ترسم الخطأ مع حجم البيانات على مقياس لوغاريتمي يطلع خط مستقيم نازل. تقدر تتوقع كم تتحسن لو ضاعفت البيانات قبل ما تدفع. دراسة Chinchilla قالت: كبّر البيانات مع النموذج بالتوازي، تقريباً 20 token لكل parameter.
+تخطيط الميزانية: هل أزيد بيانات ولا أكبر النموذج؟
!فيه حد ما ينزل تحته الخطأ اسمه irreducible error، مهما زدت. والتحسن يصير أقل كل مرة (diminishing returns).
=plot|scaling|#كل زيادة تعطي تحسن أقل، وفيه أرضية ما ننزل تحتها
@24
الـ CPU فيه أنوية قليلة وقوية للمهام المتتالية. الـ GPU فيه آلاف الأنوية البسيطة تشتغل مع بعض. ضرب المصفوفات عبارة عن آلاف عمليات ضرب وجمع مستقلة، فيناسبه بالضبط. والـ Tensor Cores مخصصة لهذا.
+training و inference للشبكات، وتحليل البيانات بـ RAPIDS.
!الـ GPU مو أسرع في كل شي: كود متسلسل فيه if كثيرة أحسن على CPU. وغالباً العائق هو ذاكرة الـ GPU أو نقل البيانات، مو الحساب.
=vs|CPU: أنوية قليلة قوية; مهام متتالية; منطق معقد|*GPU: آلاف أنوية بسيطة; نفس العملية مع بعض; matrix multiply
@25
الـ training: forward + backward + تحديث أوزان، يتكرر أيام. الـ inference: forward بس والأوزان ثابتة، بس يتكرر مع كل مستخدم. لذلك الـ training يهمه الـ throughput، والـ inference يهمه الـ latency والتكلفة.
+الـ training: NeMo و Megatron-LM. الـ inference: TensorRT و Triton و NIM.
!أي سؤال عن deploy أو serve أو production فهو inference. المحادثة مع ChatGPT ما تغير أوزانه.
=vs|Training: forward + backward; الأوزان تتغير; ذاكرة كثيرة|*Inference: forward بس; الأوزان ثابتة; سرعة الرد مهمة
@26
تعريف المشكلة، جمع البيانات، تنظيفها، تقسيمها (train / validation / test)، الـ training، التقييم، النشر، ثم المراقبة. والمراقبة ممكن ترجعك لأول خطوة لو البيانات تغيرت.
+أي مشروع ML. أغلب الوقت يروح على البيانات مو الـ training.
!التقسيم لازم يكون قبل أي حساب على البيانات (مثل المتوسط) عشان ما يصير data leakage.
=flow|Collect>Preprocess>Train>*Evaluate>Deploy>Monitor|↺ retrain when data changes
@27
كل block فيه جزئين: attention يخلي الـ tokens تتبادل معلومات، و FFN يعالج كل token لحاله. حول كل جزء فيه residual و layer norm. الـ block يتكرر عشرات المرات. قبلها embedding و positional encoding، وبعدها طبقة تطلع احتمالات.
+أساس كل LLM حديث، وحتى الصور (ViT) والصوت.
!السبب الأول لتفوقه على RNN: التوازي، والعلاقات البعيدة. ما فيه recurrence ولا convolution.
=stack|Output probabilities (softmax)|Add & Norm|FFN|Add & Norm|*Self-attention|Embedding + position|#اقرأه من تحت لفوق. الأربعة اللي في النص تتكرر N مرة
@28
كل token يقارن نفسه بكل الـ tokens ويعطيها درجات. الدرجات تصير احتمالات بالـ softmax، وبعدها ناخذ متوسط موزون. النتيجة: كل كلمة تمثيلها صار يحمل السياق.
+في "The cat sat because it was tired" الـ attention يربط it مع cat.
!الـ self-attention: الـ Q و K و V من نفس النص. الـ cross-attention: الـ Q من الـ decoder، والـ K و V من الـ encoder.
=grid|,The,cat,sat,it|it:1,8,2,3|#كل ما غمق اللون زاد الانتباه: it تركز على cat
@29
كل token نضربه في ثلاث مصفوفات متعلمة فيطلع له Q و K و V. نضرب Q في كل الـ K (dot product) فتطلع درجات، نقسمها على √dk، نسوي softmax، ونضرب في V ونجمع.
+فكر في مكتبة: Q سؤالك، K عنوان الكتاب، V محتوى الكتاب.
!الدرجة تطلع من Q مع K، مو من V. واللي يتدرب هو المصفوفات (W_Q, W_K, W_V)، مو Q و K و V نفسها.
=flow|Q · K>÷ √dk>Softmax>*× V>Output
=math|\text{Attention}(Q, K, V) = \text{softmax}(\frac{Q K^{T}}{\sqrt{d_{k}}}) V|~Attention(Q,K,V) = softmax( QKᵀ / √dk ) V|#نقارن Q مع K، نقسم على جذر البعد، نحولها لأوزان، ثم نجمع V
@30
لما الأبعاد كثيرة، الـ dot product يكبر لأنه مجموع أرقام أكثر. الـ softmax مع أرقام كبيرة يعطي 1 لواحد و0 للباقي، والـ gradient يصير تقريباً صفر. القسمة على √dk ترجع الأرقام لمدى معقول.
+لو dk = 64 نقسم على 8.
!القسمة على الجذر التربيعي لبُعد الـ key، مو على عدد الـ heads ولا على البُعد نفسه.
=bars|Without: token A=98*|Without: token B=2|With: token A=62*|With: token B=38|#مثال تقريبي: بدون القسمة واحد ياخذ كل شي
@31
نقسم المتجه على الـ heads. مثلاً 512 على 8 يعني كل head يشتغل على 64. كل head له Q و K و V خاصة، وبعدها نلصق النتائج (concat) ونمررها على مصفوفة أخيرة.
+head ممكن يتابع الفاعل والفعل، وثاني يتابع الضمائر، وثالث الكلمات المجاورة.
!الحساب الكلي قريب من head واحد كبير لأننا قسمنا الأبعاد. الفايدة تنوع العلاقات، مو تقليل الحجم. وما يلغي الحاجة للـ positional encoding.
=flow|Input>8 heads in parallel>Concat>*Linear>Output
@32
نضيف لكل token متجه يعتمد على موقعه. الورقة الأصلية استخدمت موجات sine و cosine بترددات مختلفة، فكل موقع له بصمة فريدة. فيه طرق ثانية: learned positions، و RoPE.
+بدونه جملة "dog bites man" تساوي "man bites dog" عند الـ attention.
!الـ embedding = معنى، positional encoding = ترتيب، attention = أهمية. هذي الثلاثة تتكرر في الخيارات.
=plot|positional|#كل موقع ياخذ قيم مختلفة من الموجات، فتصير بصمته
=math|\text{input} = \text{token} + \text{position}|~input = token embedding + position encoding|#token = معنى الكلمة (embedding)، position = مكانها
@33
بدل ما نضيف رقم الموقع، ندوّر متجه Q و K بزاوية تعتمد على الموقع. فالـ dot product بينهم يعتمد على المسافة بين الكلمتين. عشان نطوّل السياق نضغط الزوايا (interpolation)، فالموقع 8000 يبان كأنه 4000.
+LLaMA وكثير من النماذج الحديثة. توسعة السياق بدون training من الصفر.
!الـ RoPE يدور Q و K بس، مو V. والتوسعة غالباً تحتاج شوية fine-tuning عشان ما تنقص الجودة.
=plot|rope|#كل موقع بعده يدور زيادة، والفرق بين الزوايا = المسافة
@34
طبقتين خطية وبينهم activation. توسع الأبعاد (غالباً 4 أضعاف) ثم ترجعها. نفس الأوزان تنطبق على كل token لحاله، والـ tokens ما تتكلم مع بعض هنا.
+فيه جزء كبير من الـ parameters، ويُعتقد إن كثير من "المعرفة" محفوظة فيه.
!الـ attention يخلط بين الـ tokens، والـ FFN يعالج كل token لحاله (position-wise). الـ MoE يستبدل الـ FFN مو الـ attention.
=flow|512>*2048 + GELU>512|#يوسع، يضيف non-linearity، ويرجع
@35
الـ residual: المخرج = المدخل + اللي حسبته الطبقة، فالـ gradient له طريق مختصر للخلف. الـ LayerNorm: يحسب المتوسط والانحراف لكل token على أبعاده ويوزنها.
+أي شبكة عميقة. النماذج الحديثة تحط الـ norm قبل الطبقة (Pre-LN) لأنه أثبت.
!الـ LayerNorm ما يعتمد على حجم الـ batch، والـ BatchNorm يعتمد عليه. الـ residual اسمه الثاني skip connection.
=flow|x>Layer>*+ x>LayerNorm>Output|#الـ x الأصلي يتخطى الطبقة وينضاف بعدها
=math|\text{output} = \text{LayerNorm}(x + \text{Layer}(x))|~output = LayerNorm( x + Layer(x) )|#x الأصلي ينضاف لناتج الطبقة، ثم نطبّع
@36
يقسم القيم على جذر متوسط مربعاتها بس. ما يطرح المتوسط وما فيه shift، فعملياته أقل، والنتيجة عملياً زي LayerNorm.
+LLaMA و Mistral وأغلب الـ LLMs المفتوحة الحديثة.
!LLaMA = RMSNorm + RoPE + SwiGLU. لو السؤال عن بديل LayerNorm في LLaMA فهو RMSNorm.
=vs|LayerNorm: يطرح المتوسط; يقسم على الانحراف|*RMSNorm: يقسم على RMS بس; أسرع
=math|\text{RMSNorm}(x) = γ × \frac{x}{\sqrt{\frac{1}{n} \sum_{i=1}^{n} x_{i}^{2}}}|~RMSNorm(x) = scale × x / √( mean(x²) )|#تحت: جذر متوسط المربعات. γ رقم يتعلمه النموذج
@37
يخفي 15% من الكلمات ويتوقعها من اليمين واليسار (Masked Language Modeling). الـ token الخاص [CLS] يلخص الجملة للتصنيف. تطلع منه embeddings مو نص جديد.
+تصنيف المشاعر، NER، البحث، والـ embeddings للـ RAG.
!BERT ما يولد نص طويل. لو السؤال classification أو understanding فهو encoder. لو generation فهو decoder.
=chips|The|cat|*[MASK]|on|the|mat|#يشوف قبل وبعد عشان يتوقع المخفي: sat
@38
يتوقع token، يضيفه للنص، ويعيد (loop). الـ training حقه بسيط: النص نفسه هو الجواب، كل كلمة هدفها الكلمة اللي بعدها. والـ causal mask يمنعه يغش ويشوف المستقبل.
+المحادثة، كتابة كود، تلخيص، وأي توليد. GPT و LLaMA و Nemotron.
!كلمة autoregressive = يعتمد على مخرجاته السابقة. ما يشوف الكلمات اللي بعد.
=flow|The cat>Model>*sat|↺ add "sat", predict again
@39
الـ encoder يقرأ المدخل كامل بالاتجاهين. الـ decoder يكتب كلمة كلمة، وفي كل خطوة يرجع يطالع المدخل عن طريق cross-attention.
+الترجمة والتلخيص. T5 يحول كل مهمة لنص يدخل ونص يطلع (text-to-text).
!الـ Transformer الأصلي (2017) كان encoder-decoder للترجمة. BERT أخذ النص الأول، و GPT أخذ الثاني.
=flow|English text>Encoder>*Cross-attention>Decoder>French text
@40
قبل الـ softmax نحط سالب ما لا نهاية في خانات المستقبل، فيصير وزنها صفر. كذا نقدر ندرب على كل الكلمات مع بعض بدون غش.
+كل decoder وقت الـ training والتوليد.
!غير الـ masking في BERT: هناك نخفي كلمات عشان يتوقعها. هنا نخفي المستقبل بس. و padding mask شي ثالث يخفي الفراغات.
=grid|,The,cat,sat,down|The:6,x,x,x|cat:4,6,x,x|sat:3,5,6,x|down:2,3,5,6|#كل صف يشوف نفسه واللي قبله بس، و × مخفي
@41
بدون cache، كل token جديد يعيد حساب K و V لكل اللي قبله. مع الـ cache نحسب للجديد بس ونضيفه. الثمن ذاكرة تكبر مع طول النص وعدد المستخدمين.
+كل توليد autoregressive. مرحلة قراءة الـ prompt اسمها prefill، والتوليد اسمه decode.
!الـ KV cache للـ inference بس. وهو غير response caching اللي يحفظ الجواب كامل. نحفظ K و V، مو Q.
=grid|,The,cat,sat,new|K:3,3,3,*new|V:3,3,3,*new|#الأزرق الفاتح محفوظ، ونحسب العمود الجديد بس
@42
مثلاً 32 query heads، كل 4 يشتركون في K و V وحدة، فيصير 8 بدل 32، والـ KV cache أصغر 4 مرات. الجودة تبقى قريبة من الكامل.
+LLaMA 2 70B و LLaMA 3 و Mistral. يفيد لما المستخدمين كثير والسياق طويل.
!ترتيبهم: multi-head (كل واحد له K/V)، GQA (كل مجموعة)، multi-query MQA (الكل يشترك في وحدة).
=vs|Multi-head: 32 Q; 32 K/V; cache كبير|*GQA: 32 Q; 8 K/V; cache ربع|MQA: 32 Q; 1 K/V; الأصغر
@43
الـ attention مصفوفة n × n. ألف token يعني مليون مقارنة، وألفين يعني أربعة ملايين. هذا يخص الوقت، ويخص الذاكرة لو خزنت المصفوفة كاملة.
+يفسر ليش السياق الطويل غالي، وليش طلعت حلول مثل sliding window و FlashAttention.
!الـ FlashAttention يقلل الذاكرة ويسرع، لكن عدد العمليات يبقى O(n²). الـ sliding window هو اللي يقللها إلى O(n × w).
=bars|1K tokens=6|2K tokens=25|4K tokens=100*|#ضاعفنا الطول مرتين، والشغل زاد 16 مرة
@44
لو النافذة 4 فكل token يشوف القريبة منه بس. لما تتكرر الطبقات، المعلومة تنتقل خطوة خطوة، فالطبقات العميقة توصلها معلومات من بعيد.
+مستندات طويلة. Mistral 7B استخدمها، و Longformer قبله.
!تقلل الحساب، بس ممكن تضيع علاقة بعيدة مباشرة. هي attention تقريبي، عكس FlashAttention اللي نتيجته نفسها بالضبط.
=grid|,1,2,3,4,5|1:6,x,x,x,x|2:6,6,x,x,x|3:6,6,6,x,x|4:x,6,6,6,x|5:x,x,6,6,6|#نافذة حجمها 3: كل token يشوف نفسه واثنين قبله
@45
المشكلة كانت حركة البيانات بين ذاكرة الـ GPU الكبيرة البطيئة (HBM) والصغيرة السريعة (SRAM). يقسم الحساب قطع تدخل في السريعة، وما يكتب المصفوفة الكبيرة كاملة.
+الـ training والـ inference للنصوص الطويلة، وموجود داخل PyTorch.
!النتيجة exact مو approximate. كلمات السؤال المفتاحية: IO-aware، memory-efficient.
=vs|Standard: يكتب مصفوفة n×n في HBM; نقل كثير|*FlashAttention: قطع صغيرة في SRAM; نفس الناتج; أسرع
@46
يشمل كل شي: الـ system prompt، المحادثة، المستندات، والجواب نفسه. لو تعديت الحد، القديم ينقطع أو يرفض الطلب. بالإنجليزي 1000 token تقريباً 750 كلمة، والعربي غالباً ياكل tokens أكثر.
+قبل ما تحط كتاب كامل، احسب الـ tokens. ولو كبير استخدم RAG.
!السياق مو ذاكرة دايمة: ينتهي مع المحادثة والأوزان ما تتغير. وسياق أكبر مو دايماً جواب أدق.
=chips|System|Chat history|Documents|Question|*Answer|#كلهم يتقاسمون نفس الحد
@47
الـ router شبكة صغيرة تعطي كل خبير درجة لكل token، وناخذ أعلى واحد أو اثنين. Mixtral 8x7B فيه 8 خبراء ويشغل 2. فالـ parameters كثيرة بس الحساب لكل token قليل.
+لما تبغى نموذج قوي بدون ما تزيد وقت الحساب بنفس النسبة.
!كل الخبراء لازم يكونون في الذاكرة، فالتوفير في الحساب مو الذاكرة. والخبراء مو متخصصين بمواضيع واضحة مثل "خبير طب".
=tree|Router|Expert 1|*Expert 2: active|Expert 3|*Expert 4: active|#لكل token نشغل خبيرين بس
@48
أربع قطع: المهمة، السياق، الشكل المطلوب، والقيود. اكتب المطلوب بالإيجاب ("اكتب 3 نقاط") أحسن من النفي ("لا تطوّل"). وجرب وعدل، لأن الـ prompt يتحسن بالتجربة.
+أول وأرخص شي تجربه قبل RAG أو fine-tuning.
!الـ prompt engineering ما يغير أوزان النموذج أبداً. لو الخيار فيه training أو weights فهو مو prompt engineering.
=vs|Weak: "Write about dogs"|*Strong: Task: "Write a guide"; Audience: new owners; Format: 5 bullets; Limit: 100 words
@49
المحادثة ثلاثة أدوار: system (القواعد)، user (المستخدم)، assistant (النموذج). الـ system يثبت طول المحادثة. الشخصية تأثر على الأسلوب والمصطلحات أكثر من صحة المعلومات.
+مساعد خدمة عملاء يرد بالعربي وما يتكلم عن المنافسين.
!الـ system message مو حماية كاملة: ممكن ينكسر بـ jailbreak. للحماية الجدية استخدم guardrails.
=stack|*system: You are a polite support agent|user: Where is my order?|assistant: I can help with that…
@50
يعتمد على اللي تعلمه وقت الـ training، خصوصاً الـ instruction tuning. تكتب المهمة بوضوح وبس.
+مهام معروفة: ترجمة، تلخيص، تصنيف مشاعر بسيط.
!الشرح الطويل مو مثال. الرقم (zero / one / few) يعد الأمثلة المحلولة بس. "Translate to French: cheese =>" هي zero-shot.
=chips|Classify the review:|"Great phone!"|*=> ?|#تعليمات بدون أي مثال محلول
@51
مثال واحد يوضح الشكل المطلوب بالضبط أحسن من فقرة شرح.
+لما الشكل غريب شوي: تنسيق تاريخ معين أو JSON بحقول محددة.
!عد الأمثلة المحلولة (اللي معها جواب). السؤال الأخير اللي ما له جواب ما ينعد.
=chips|sea otter => loutre de mer|*cheese => ?|#مثال محلول واحد، وبعده السؤال
@52
من 2 إلى 5 أمثلة غالباً تكفي. نوعها: كل فئة لها مثال، والترتيب مخلوط. النموذج يقلد الشكل والتوزيع، حتى الأخطاء.
+تصنيف بفئات خاصة بشركتك، أو أسلوب كتابة معين.
!كل الأمثلة positive؟ النموذج بيميل لـ positive. وأمثلة أكثر = tokens أكثر وتكلفة أعلى. وما فيه أي training هنا.
=chips|"Great!" => positive|"Broken" => negative|"Okay" => neutral|*"Love it" => ?
@53
النموذج يستنتج القاعدة من الأمثلة داخل الـ context window ويكملها. القدرة هذي طلعت لما كبرت النماذج (GPT-3). لما تنتهي المحادثة ينتهي "التعلم".
+تجربة سريعة قبل ما تقرر تسوي fine-tuning.
!الفرق عن fine-tuning: هناك الأوزان تتغير وتثبت. هنا مؤقت وداخل الـ prompt. الـ few-shot هو التطبيق، والـ in-context learning هو القدرة.
=vs|*In-context learning: أمثلة في الـ prompt; الأوزان ثابتة; مؤقت|Fine-tuning: أمثلة في الـ training; الأوزان تتغير; دايم
@54
كل خطوة مكتوبة تصير جزء من السياق، فالخطوة الجاية تبني عليها بدل ما يقفز للجواب. طريقتين: zero-shot CoT تضيف "Let's think step by step"، أو few-shot CoT تعطي أمثلة محلولة بخطواتها.
+حساب، منطق، ومسائل متعددة الخطوات.
!يزيد الـ tokens والوقت. ما يفيد كثير في سؤال معلومة بسيطة. والخطوات المكتوبة ممكن تكون مقنعة وغلط.
=flow|5 apples>eat 2: 5−2=3>buy 4: 3+4=7>*Answer: 7
@55
تشغل نفس السؤال مثلاً 5 مرات بـ temperature أعلى من صفر عشان تتنوع الحلول، وبعدها تصويت. لو 4 من 5 قالوا 7، ناخذ 7.
+مسائل حساب ومنطق مهمة، والدقة أهم من التكلفة.
!لازم فيه عشوائية، لأن temperature = 0 يعطي نفس الجواب. والتكلفة تتضاعف بعدد المحاولات. هو CoT + تصويت.
=bars|Answer 7=80*|Answer 9=20|#4 محاولات من 5 اتفقت
@56
كل خطوة لها prompt قصير وواضح، وتقدر تفحص الناتج بين الخطوات وتوقف لو فيه غلط. أسهل في الـ debugging من prompt واحد ضخم.
+تقرير طويل: استخرج النقاط، رتبها، اكتب، ثم راجع. LangChain يسهل هذا.
!الـ CoT: خطوات داخل رد واحد. الـ chaining: عدة طلبات منفصلة. والخطأ في أول خطوة ينتقل للباقي.
=flow|Extract facts>Outline>Draft>*Final edit|#كل مربع prompt لحاله
@57
الاسم من Reason + Act. الدورة: Thought (أحتاج السعر)، Action (ابحث)، Observation (النتيجة)، وتتكرر لين يجاوب. هذا أساس الـ agents.
+سؤال يحتاج معلومة حية أو آلة حاسبة أو قاعدة بيانات.
!الـ CoT يفكر بس ومن معرفته. الـ ReAct يفكر ويستخدم أدوات، فالهلوسة أقل. لازم تحط حد لعدد الدورات.
=flow|Thought>Action: search>Observation>*Answer|↺ repeat if needed
@58
نقسم الـ logits على الـ temperature قبل الـ softmax. رقم صغير يكبر الفروق فالأعلى يفوز دايماً. رقم كبير يقرب الاحتمالات من بعض.
+0 إلى 0.3: استخراج بيانات، كود، أسئلة لها جواب واحد. 0.7 إلى 1: كتابة إبداعية وأفكار.
!الـ temperature المنخفضة تعطي ثبات، مو صحة: ممكن يعطيك نفس الغلط كل مرة. وما تغير سرعة النموذج ولا معرفته.
=bars|T=0.2 mat=99*|T=0.2 sofa=1|T=1 mat=66*|T=1 sofa=24|T=1 moon=10|T=2 mat=50*|T=2 sofa=30|T=2 moon=20|#نفس الدرجات بثلاث قيم temperature، بأرقام تقريبية
@59
نرتب الكلمات بالاحتمال، ناخذ أعلى k، نرمي الباقي، ونعيد توزيع الاحتمالات. لو k = 1 صارت greedy.
+يمنع الكلمات الغريبة من الذيل الطويل. القيمة المعتادة 40 أو 50.
!العدد ثابت حتى لو النموذج واثق جداً أو محتار جداً. هذا عيبه مقابل top-p.
=bars|mat=50*|sofa=25*|floor=12*|moon=8-|car=5-|#k = 3: ناخذ أول ثلاثة مهما كانت نسبهم
@60
نجمع الاحتمالات من الأعلى لين نوصل p. لو النموذج واثق ممكن تكفي كلمة وحدة، ولو محتار ندخل كلمات أكثر.
+القيمة المعتادة 0.9 أو 0.95. الأفضل تغير temperature أو top-p، مو الاثنين مع بعض.
!top-k عدد ثابت، top-p مجموع احتمالات ثابت. اسمه الثاني nucleus sampling. كلمة cumulative في السؤال = top-p.
=bars|mat=50*|sofa=30*|floor=12*|moon=5-|car=3-|#نجمع من الأعلى: 50 ثم 80 ثم 92. تعدينا 90 فنوقف هنا
@61
الـ max_tokens يقطع الجواب عند الحد حتى لو الجملة ناقصة. الـ frequency penalty ينقص درجة الكلمة كل ما تكررت. الـ presence penalty ينقصها مرة وحدة لو ظهرت، فيشجع مواضيع جديدة.
+max_tokens للتحكم في التكلفة. الـ penalty لو النموذج يعلق ويكرر.
!max_tokens ما يخلي النموذج يختصر بذكاء، بس يقطع. لو تبغى اختصار اطلبه في الـ prompt. و penalty عالي زيادة يخرب النص.
=vs|max_tokens: حد لطول الجواب; يقطع فجأة|Frequency penalty: يزيد مع كل تكرار|Presence penalty: مرة وحدة لو ظهرت
@62
تعطي الـ schema في الـ prompt مع مثال، وتحط temperature منخفضة، وتتحقق من الناتج في الكود. فيه طريقة أقوى اسمها constrained decoding: تمنع أي token يخرب الشكل.
+استخراج بيانات من فاتورة، أو ربط LLM مع نظام ثاني (function calling).
!شكل JSON الصحيح ما يضمن إن القيم صحيحة. لازم validation و retry في الكود.
=flow|Invoice text>LLM + schema>*{"total": 250, "currency": "SAR"}>Your app
@63
التجارب بينت إن النماذج تتذكر أول الـ prompt وآخره أحسن من النص. والتكلفة تزيد مع كل token.
+حط أهم معلومة في البداية أو النهاية، واختصر، ورتب الـ chunks بالأهمية.
!نموذج بسياق 200K مو معناه تحط 200K. غالباً RAG بخمس مقاطع مناسبة أحسن من ملف كامل.
=plot|middle|#الدقة حسب مكان المعلومة: عالية في الأطراف وتنزل في النص
@64
تلف البيانات بعلامة واضحة وتقول للنموذج: اللي داخلها بيانات مو أوامر. مثل ### أو """ أو <document>.
+لما تحط إيميل أو مستند أو نص من المستخدم داخل الـ prompt.
!تقلل خطر الـ prompt injection وما تمنعه. المهاجم ممكن يقفل العلامة ويكتب أوامر بعدها.
=stack|Summarize the text inside the tags.|*<text>  user data here  </text>
@65
نوعين: direct (المستخدم يكتب "تجاهل التعليمات السابقة")، و indirect (الأمر مخفي في صفحة ويب أو ملف يقرأه النموذج). السبب إن النموذج ما يفرق تماماً بين الأوامر والبيانات.
+الحماية طبقات: فصل البيانات بـ delimiters، input rails، أقل صلاحيات للأدوات، وموافقة إنسان على الأفعال الخطيرة.
!الـ jailbreak هدفه يكسر قواعد السلامة. الـ injection هدفه يغير مهمة التطبيق عن طريق المدخلات. وما فيه حل واحد يضمن 100%.
=flow|Web page + hidden order>RAG / tool>*LLM obeys it>Data leak
@66
مرحلتين. التجهيز: قسم المستندات، حولها embeddings، وخزنها. وقت السؤال: حول السؤال embedding، جيب أقرب chunks، حطها في الـ prompt، والـ LLM يجاوب منها.
+وثائق شركة، سياسات تتغير، وأي شي يحتاج مصدر. تحدث المعلومة بتحديث المستند بس.
!الـ RAG يقلل الهلوسة وما يلغيها. وما يغير أوزان النموذج. لو السؤال فيه up-to-date أو private data أو cite sources فهو RAG.
=flow|Documents>Chunks>Embeddings>Vector DB|#مرة وحدة: التجهيز
=flow|Question>Retrieve top-k>*Prompt + chunks>LLM>Answer + source|#كل سؤال
@67
الـ RAG يعطي النموذج كتاب مفتوح وقت السؤال. الـ fine-tuning يخليه يذاكر ويغير طبعه. تقدر تجمعهم: fine-tune للأسلوب و RAG للمعلومات.
+أسعار تتغير كل يوم: RAG. يكتب بأسلوب شركتك دايماً: fine-tuning.
!الـ fine-tuning طريقة ضعيفة لإضافة حقائق جديدة، وتحديثها يحتاج training من جديد. هذا السؤال يتكرر كثير.
=vs|*RAG: معلومات تتغير; مصادر; بدون training|Fine-tuning: أسلوب وشكل; مهارة; يحتاج بيانات و training
@68
النموذج يحول النص لمتجه طوله ثابت، مثلاً 768 رقم. كل ما قرب المعنى قربت المتجهات. المثال المشهور: king − man + woman ≈ queen.
+البحث، RAG، التوصيات، كشف التكرار، والتجميع.
!الـ token ID رقم بدون معنى. الـ embedding متجه يحمل المعنى. وطول المتجه (dimension) ثابت مهما طال النص.
=plot|space|#القريب في المعنى قريب في المكان
@69
Word2vec جدول ثابت: كل كلمة لها سطر واحد. BERT يحسب المتجه من الجملة كاملة، فـ bank النهر غير bank الفلوس.
+Word2vec خفيف وسريع لمهام بسيطة. BERT وأشباهه للبحث الحديث والفهم.
!Word2vec نوعين: CBOW يتوقع الكلمة من جيرانها، و Skip-gram يتوقع الجيران من الكلمة. static مقابل contextual هو جوهر السؤال.
=vs|Word2vec: river bank = [0.2, 0.7]; money bank = [0.2, 0.7]; نفس المتجه|*BERT: river bank = [0.1, 0.9]; money bank = [0.8, 0.2]; حسب السياق
@70
تضرب المتجهين (dot product) وتقسم على طولهم. النتيجة: 1 نفس الاتجاه، 0 ما لهم علاقة، سالب 1 عكس بعض.
+مقارنة نصوص بأطوال مختلفة. فقرة وجملة عن نفس الموضوع يطلعون قريبين.
!لو المتجهات normalized (طولها 1) فالـ dot product يساوي cosine. الـ Euclidean يقيس المسافة ويتأثر بالطول.
=plot|cosine|#زاوية صغيرة = معنى قريب
=math|\text{cos}(A, B) = \frac{A · B}{‖A‖ × ‖B‖}|~cos(A,B) = (A · B) / ( ‖A‖ × ‖B‖ )|#فوق: dot product. تحت: طول المتجه الأول × طول الثاني
@71
chunk صغير: دقيق في البحث بس ناقص سياق. كبير: فيه سياق بس المعنى مخلوط والبحث يضعف. بداية معقولة 256 إلى 512 token مع overlap من 10% إلى 20%. الأحسن تقسم على حدود الفقرات والعناوين.
+أول شي تعدله لو نتائج الـ RAG ضعيفة.
!الـ overlap يحمي الجملة اللي تنقسم بين قطعتين، بس يزيد التخزين. وما فيه حجم مثالي لكل البيانات، لازم تجرب.
=chips|Chunk 1: A B C|*overlap: C|Chunk 2: C D E|*overlap: E|Chunk 3: E F G
@72
يخزن المتجه + النص الأصلي + metadata (تاريخ، مصدر). وقت البحث يرجع أقرب k، وتقدر تفلتر بالـ metadata مثل "مستندات 2026 بس".
+RAG، بحث صور، وتوصيات. أمثلة: Milvus و FAISS و Pinecone و Chroma و pgvector. و Milvus يقدر يستخدم الـ GPU.
!قواعد SQL العادية تبحث بالتطابق، وهذي تبحث بالتشابه. و FAISS مكتبة بحث مو قاعدة بيانات كاملة.
=flow|Query>Embed>*Vector DB: nearest k>Text chunks
@73
الـ HNSW طبقات: فوق نقاط قليلة تقفز فيها مسافات كبيرة، وتحت كل النقاط للبحث الدقيق. زي طريق سريع ثم شوارع الحي. البحث يزيد لوغاريتمياً بدل ما يمر على الكل.
+ملايين المتجهات. طريقة ثانية IVF تقسمها مجموعات وتبحث في الأقرب.
!approximate يعني ممكن يفوته الأقرب الحقيقي أحياناً، مقابل سرعة كبيرة. الـ HNSW سريع بس ياخذ ذاكرة.
=plot|hnsw|#تبدأ من فوق بقفزات كبيرة وتنزل للتفاصيل
@74
السؤال والمستندات يتحولون embeddings، ونرتب بالتشابه. "كيف أرجع المنتج" يلقى "سياسة الاسترداد" بدون كلمة مشتركة.
+بحث في أسئلة شائعة ووثائق، وناس تكتب بطرق مختلفة.
!ضعيف في الأكواد والأسماء النادرة وأرقام المنتجات، وهناك BM25 أحسن. الحل hybrid.
=vs|Keyword: "car" يلقى "car" بس|*Semantic: "car" يلقى; automobile; vehicle
@75
نشغل البحثين، كل واحد يعطي ترتيب، وندمجهم. طريقة الدمج المشهورة RRF: تجمع مقلوب المراكز. BM25 يعطي وزن للكلمة النادرة ويراعي طول المستند.
+وثائق تقنية فيها أكواد أخطاء ومعاني مع بعض. غالباً أحسن اختيار افتراضي للـ RAG.
!sparse = كلمات (BM25 / TF-IDF). dense = embeddings. hybrid = الاثنين.
=tree|Hybrid search|BM25: exact words|Dense: meaning|*Merge (RRF): final list
@76
مرحلتين: الـ bi-encoder يجيب 100 نتيجة بسرعة لأن متجهات المستندات محسوبة من قبل. الـ cross-encoder يقرأ السؤال مع كل نتيجة سوا ويعطي درجة دقيقة، وناخذ أحسن 5.
+لو الـ RAG يجيب المستند الصح بس في المركز 20، أضف reranker.
!الـ cross-encoder ما تقدر تخزن نتائجه من قبل، فلا تستخدمه على مليون مستند. NVIDIA عندها NeMo Retriever فيه embedding و reranking.
=flow|1M docs>Bi-encoder: top 100>*Cross-encoder: top 5>LLM
@77
كل نموذج له فضاء خاص. الرقم الأول في نموذج ما له علاقة بالرقم الأول في نموذج ثاني، حتى لو نفس الطول. فالمقارنة بينهم بدون معنى.
+قبل ما تغير نموذج الـ embedding، احسب تكلفة إعادة تحويل كل المستندات.
!تغيير الـ LLM ما يحتاج إعادة embedding. تغيير نموذج الـ embedding يحتاج. بعض النماذج تطلب بادئة مثل query: و passage: وهي نفس النموذج.
=vs|*Correct: Docs → model A; Query → model A|Wrong: Docs → model A; Query → model B; نتائج عشوائية
@78
النموذج العام يشوف "MI" حروف، والطبي يعرف إنها myocardial infarction. تقدر تسوي fine-tune لنموذج embedding بأزواج سؤال ومستند من مجالك.
+طب، قانون، كيمياء، ومصطلحات داخلية.
!قبل ما تغير، قيس Recall@k على أسئلتك. أحياناً hybrid search يكفي وأرخص.
=vs|General: "MI" ≈ mi, my, Miami|*Medical: "MI" ≈ heart attack
@79
كل ما زدت chunks زاد احتمال تلقى الجواب، بس زاد التشويش والتكلفة. بعد نقطة معينة الدقة تنزل.
+جيب 3 إلى 5 chunks قوية، واستخدم reranking.
!الحل مو نموذج بسياق أكبر دايماً. مرتبط بـ lost in the middle.
=bars|1 chunk=55|3 chunks=80|5 chunks=88*|20 chunks=70|50 chunks=52|#مثال توضيحي: الدقة ترتفع ثم تنزل مع الحشو
@80
طرق: مرادفات، الـ LLM يكتب 3 صيغ للسؤال ونبحث بها كلها (multi-query)، أو يكتب جواب افتراضي ونبحث به (HyDE).
+أسئلة قصيرة أو غامضة، ومستخدمين يكتبون بكلمات غير كلمات المستندات.
!يرفع الـ recall، بس ممكن ينزل الـ precision ويزيد الوقت لأنه بحث أكثر.
=tree|"laptop slow"|notebook performance|reduce startup time|high CPU usage
@81
نقيس الجزئين لحالهم. البحث: هل المستند الصح موجود (recall) وهل المقاطع مفيدة ومرتبة (precision). التوليد: هل كل جملة لها دليل (faithfulness) وهل جاوب السؤال (relevancy).
+مكتبة Ragas تحسب هذي المقاييس باستخدام LLM كحكم.
!جواب faithful ممكن يكون غلط لو المستند نفسه غلط أو غير مناسب. الـ latency مو مقياس صحة.
=vs|Retrieval: Recall@k; Context precision|*Generation: Faithfulness; Response relevancy
@82
خطوة وحدة تحسم: اقرأ الـ chunks اللي رجعت. الجواب مو فيها؟ المشكلة chunking أو embedding أو k. الجواب فيها والنموذج غلط؟ المشكلة prompt أو model.
+جهز 20 سؤال مع المستند الصح لكل واحد، وقيس بعد كل تعديل.
!لا تبدأ بـ fine-tuning للـ LLM. أغلب مشاكل الـ RAG من البحث.
=flow|Wrong answer>Read the chunks>*Answer inside?|#الجواب موجود؟ صلّح الـ prompt. مو موجود؟ صلّح البحث.
=vs|No: chunk size; embeddings; hybrid / rerank|Yes: prompt; temperature; better LLM
`);
