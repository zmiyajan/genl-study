window.DEEP=window.DEEP||{};
DEEP.fundamentals=`
<p>ابدأ من هنا حتى لو ما تعرف شي. كل الدروس الثانية مبنية على هذا الدرس.</p>
<h3>1. مين داخل مين؟</h3>
<p><b>AI</b> هو المجال الكبير: أي نظام يسوي شي يحتاج ذكاء. داخله <b>machine learning</b>: النظام يتعلم من البيانات بدل ما نكتب له القواعد. داخله <b>deep learning</b>: تعلم بشبكات عصبية فيها طبقات كثيرة. وداخله <b>generative AI</b>: نماذج تصنع محتوى جديد. والـ <b>LLM</b> نموذج توليدي متخصص في النص.</p>
<div class="callout"><b>الفرق اللي يسألون عنه:</b> الـ ML التقليدي يحتاج إنسان يختار الـ features (مثل: عدد الكلمات، طول الإيميل). الـ deep learning يكتشف الـ features لحاله، لكنه يحتاج بيانات أكثر.</div>
<h3>2. أنواع التعلم</h3>
<table><tr><th>النوع</th><th>البيانات</th><th>مثال</th></tr>
<tr><td>Supervised</td><td>معها الجواب (label)</td><td>إيميل: spam أو لا، توقع سعر بيت</td></tr>
<tr><td>Unsupervised</td><td>بدون جواب</td><td>تجميع العملاء المتشابهين (clustering)</td></tr>
<tr><td>Self-supervised</td><td>الجواب يطلع من البيانات نفسها</td><td>نخفي الكلمة الجاية والنموذج يتوقعها. كذا يتدرب الـ LLM</td></tr>
<tr><td>Reinforcement</td><td>مكافأة وعقاب</td><td>RLHF</td></tr></table>
<p>والـ supervised نوعين: <b>classification</b> الجواب فئة، و <b>regression</b> الجواب رقم.</p>
<h3>3. كيف يتعلم النموذج؟ خطوة خطوة</h3>
<p>تخيل واحد يتعلم يرمي السهم على هدف:</p>
<ol><li><b>Forward pass</b>: يرمي. النموذج ياخذ المدخل ويطلع توقع.</li>
<li><b>Loss function</b>: كم بعد عن الهدف؟ رقم واحد يقيس الخطأ.</li>
<li><b>Backpropagation</b>: يرجع من الخطأ للخلف ويحسب كم ساهم كل وزن (weight) فيه. هذا اسمه gradient.</li>
<li><b>Optimizer</b>: يعدل الأوزان في الاتجاه اللي يقلل الخطأ. الأشهر للـ LLMs هو <b>AdamW</b>.</li>
<li>يكرر آلاف المرات.</li></ol>
<div class="compare"><b>فخ:</b> الـ backpropagation <b>يحسب</b> الـ gradients، والـ optimizer (gradient descent) هو اللي <b>يعدل</b> الأوزان. لو ما فيه خيار للـ optimizer، اختر backpropagation.</div>
<h3>4. الإعدادات (hyperparameters)</h3>
<p>الـ <b>parameter</b> يتعلمه النموذج، مثل الأوزان. الـ <b>hyperparameter</b> تحدده أنت قبل الـ training.</p>
<ul><li><b>Learning rate</b>: حجم الخطوة. كبير جداً = الـ loss يقفز أو يصير NaN. صغير جداً = بطيء.</li>
<li><b>Batch size</b>: كم مثال يشوف قبل كل تعديل.</li>
<li><b>Epoch</b>: مرور كامل على كل البيانات. لو عندك 1000 مثال والـ batch 100، فالـ epoch الواحد = 10 تعديلات (iterations).</li></ul>
<h3>5. دوال الـ loss</h3>
<table><tr><th>المهمة</th><th>الـ loss</th></tr><tr><td>رقم (regression)</td><td>MSE = متوسط مربع الفرق</td></tr><tr><td>فئة، أو الكلمة الجاية في LLM</td><td>Cross-entropy</td></tr></table>
<p>فكرة الـ cross-entropy: لو النموذج أعطى الجواب الصح احتمال 0.9 فالخطأ صغير (0.1 تقريباً). ولو أعطاه 0.1 فالخطأ كبير (2.3). يعني يعاقب الثقة في الغلط.</p>
<h3>6. دوال التفعيل (activation functions)</h3>
<p>بدونها الشبكة كلها تصير معادلة خط مستقيم مهما زدنا الطبقات. هي اللي تضيف <b>non-linearity</b>.</p>
<table><tr><th>الدالة</th><th>المدى</th><th>وين نستخدمها</th></tr>
<tr><td>ReLU</td><td>0 إلى ∞</td><td>الطبقات المخفية. سريعة: السالب يصير 0</td></tr>
<tr><td>Sigmoid</td><td>0 إلى 1</td><td>آخر طبقة لو الجواب نعم/لا</td></tr>
<tr><td>Softmax</td><td>احتمالات مجموعها 1</td><td>آخر طبقة لو فيه فئات كثيرة، وفي الـ attention</td></tr>
<tr><td>GELU</td><td>مثل ReLU بس أنعم</td><td>BERT و GPT</td></tr>
<tr><td>Tanh</td><td>-1 إلى 1</td><td>RNN القديمة</td></tr></table>
<h3>7. Overfitting و Underfitting</h3>
<p><b>Overfitting</b>: طالب حفظ أسئلة السنوات الماضية وما فهم. ممتاز في الـ training وضعيف في الجديد. <b>Underfitting</b>: طالب ما ذاكر أصلاً. ضعيف في الاثنين.</p>
<div class="callout"><b>كيف تكتشفه من الرسم؟</b> الـ training loss ينزل والـ validation loss بدأ يرتفع = overfitting.</div>
<p>العلاج: <b>dropout</b> (يطفي neurons عشوائياً وقت الـ training)، <b>L1/L2</b> (يعاقب الأوزان الكبيرة، والـ L1 يصفّر بعضها)، بيانات أكثر أو augmentation، و <b>early stopping</b>.</p>
<p>مصطلح قريب: <b>bias عالي</b> = underfitting، و <b>variance عالي</b> = overfitting.</p>
<h3>8. تقسيم البيانات</h3>
<ul><li><b>Training</b>: يتعلم منها.</li><li><b>Validation</b>: تختار فيها الإعدادات وتكتشف الـ overfitting.</li><li><b>Test</b>: مرة وحدة في النهاية، تقييم محايد.</li></ul>
<h3>9. Vanishing و Exploding gradients</h3>
<p>في الـ backpropagation نضرب أرقام ببعض عبر الطبقات. مثلاً 0.5 مضروبة في نفسها 20 مرة تطلع 0.000001 تقريباً، فالطبقات الأولى ما تتعلم. هذا <b>vanishing</b>. لو الأرقام أكبر من 1 تنفجر، وهذا <b>exploding</b>.</p>
<p>حلول الـ vanishing: ReLU و residual connections و normalization. حل الـ exploding: <b>gradient clipping</b>.</p>
<h3>10. Normalization</h3>
<p><b>Batch norm</b> يوحد القيم عبر أمثلة الـ batch (مشهور في الصور). <b>Layer norm</b> يوحد القيم داخل المثال الواحد (المستخدم في الـ transformers). الاثنين يخلون الـ training مستقر وأسرع.</p>
<h3>11. Transfer learning و Foundation models</h3>
<p>بدل ما تعلم طفل من الصفر، تجيب مهندس وتعلمه شغلك في أسبوع. الـ <b>foundation model</b> trained على بيانات ضخمة ويتكيف مع مهام كثيرة. والتكييف اسمه <b>transfer learning</b> أو <b>fine-tuning</b>.</p>
<h3>12. النماذج التوليدية</h3>
<ul><li><b>GAN</b>: الـ generator يزور، والـ discriminator يكشف. يتنافسون لين يصير التزوير مقنع.</li>
<li><b>Diffusion</b>: الـ forward يضيف noise للصورة لين تصير تشويش. النموذج يتعلم الـ reverse: يشيل الـ noise خطوة خطوة. وقت التوليد يبدأ من noise ويطلع صورة.</li>
<li><b>VAE</b>: يضغط البيانات لمساحة صغيرة (latent space) ويولد منها.</li>
<li><b>Autoregressive (LLM)</b>: يتوقع token بعد token.</li></ul>
<h3>13. قوانين الـ scaling</h3>
<p>كل ما زدت البيانات والحساب وحجم النموذج، ينزل الخطأ بشكل متوقع يشبه power law. لكن فيه حد أدنى اسمه <b>irreducible error</b> ما تقدر تنزل تحته.</p>
<h3>14. ليش GPU؟</h3>
<p>الـ CPU مثل دكتور واحد ذكي. الـ GPU مثل آلاف الطلاب يحلون مسائل بسيطة بنفس الوقت. والشبكات العصبية كلها ضرب مصفوفات، يعني مسائل بسيطة كثيرة بالتوازي.</p>
<h3>15. خوارزميات ML تقليدية</h3>
<table><tr><th>الخوارزمية</th><th>وظيفتها</th></tr><tr><td>K-means</td><td>clustering، بدون labels</td></tr><tr><td>PCA</td><td>تقليل الأبعاد</td></tr><tr><td>Decision tree / Random forest</td><td>تصنيف وتوقع بأسئلة نعم/لا</td></tr><tr><td>XGBoost</td><td>أشجار كثيرة كل وحدة تصلح خطأ اللي قبلها، ممتاز للجداول</td></tr><tr><td>SVM</td><td>يلقى أفضل خط يفصل بين فئتين</td></tr></table>
<h3>16. ترتيب مشروع ML</h3>
<div class="callout">جمع البيانات ← تنظيفها ← training النموذج ← تقييمه ← نشره ← مراقبته</div>`;

DEEP.transformer=`
<p>هذا قلب الاختبار. افهم الـ attention وبتحل أغلب الأسئلة.</p>
<h3>1. ليش انخترع الـ transformer؟</h3>
<p>قبله كان الـ <b>RNN</b> و <b>LSTM</b> يقرؤون الجملة كلمة كلمة. فيه مشكلتين: بطيء لأنه ما يقدر يشتغل بالتوازي، وينسى أول الجملة لو طالت. في 2017 جات ورقة <b>Attention Is All You Need</b> (Vaswani وزملاؤه) وخلت كل كلمة تشوف كل الكلمات دفعة وحدة.</p>
<h3>2. رحلة الجملة داخل النموذج</h3>
<div class="callout">نص ← tokens ← أرقام (IDs) ← embeddings + معلومة المكان ← طبقات كثيرة (attention ثم FFN) ← logits ← softmax ← احتمال كل كلمة</div>
<h3>3. الـ self-attention بمثال</h3>
<p>خذ الجملة: «القطة شربت الحليب لأنها عطشانة». كلمة «لأنها» ترجع لمين؟ الـ attention يعطي وزن عالي لكلمة «القطة». يعني كل كلمة تجمع معلومات من الكلمات اللي تهمها.</p>
<p>كل token يطلع له ثلاث متجهات:</p>
<ul><li><b>Query (Q)</b>: وش أدور عليه؟</li><li><b>Key (K)</b>: وش أنا؟ عنواني.</li><li><b>Value (V)</b>: المعلومة اللي أعطيها.</li></ul>
<h3>4. المعادلة بدون خوف</h3>
<p data-math="c29"></p>
<ol><li><b>Q·Kᵀ</b>: كم سؤالي يطابق عنوان كل كلمة؟ تطلع درجات.</li>
<li><b>÷ √dₖ</b>: نصغّر الدرجات. لو كانت كبيرة، الـ softmax يعطي وحدة 1 والباقي 0، والـ gradients تصير شبه صفر.</li>
<li><b>softmax</b>: نحولها لنسب مجموعها 1. مثلاً الدرجات 2 و 1 و 0.1 تصير 66% و 24% و 10%.</li>
<li><b>× V</b>: ناخذ من معلومة كل كلمة حسب نسبتها.</li></ol>
<div class="compare"><b>فخ:</b> «K يحسب الـ attention scores» غلط، لأن الدرجات تطلع من Q <b>مع</b> K. والـ V ما يدخل في حساب الأوزان، بس ينجمع بعدها.</div>
<h3>5. Multi-head attention</h3>
<p>بدل عين وحدة عندك 8 أو أكثر، وكل عين تنتبه لشي: وحدة للقواعد، وحدة للمعنى، وحدة للضمائر. ثم ندمج النتائج. الصيغة في الاختبار: <i>jointly attend to information from different representation subspaces</i>.</p>
<h3>6. الترتيب: positional encoding</h3>
<p>لأن الـ attention يشوف الكل دفعة وحدة، ما يعرف الترتيب. نضيف لكل token معلومة عن مكانه. الأصلية تستخدم sin و cos، والحديثة تستخدم <b>RoPE</b> اللي يدوّر متجهات Q و K حسب المكان. وتعديل الـ RoPE (scaling / interpolation) يمدد طول السياق.</p>
<h3>7. باقي قطع الطبقة</h3>
<ul><li><b>FFN</b>: شبكة صغيرة تعالج كل token لحاله بتحويل غير خطي. الـ attention يخلط بين الكلمات، والـ FFN يفكر في كل كلمة.</li>
<li><b>Residual connection</b>: نجمع المدخل مع المخرج، فالمعلومة والـ gradient يمرون بدون ما يضيعون.</li>
<li><b>Layer norm</b>: يثبت القيم. <b>RMSNorm</b> نسخة أبسط وأسرع، تستخدمها LLaMA.</li></ul>
<h3>8. الأنواع الثلاثة</h3>
<table><tr><th></th><th>Encoder-only</th><th>Decoder-only</th><th>Encoder-decoder</th></tr>
<tr><td>مثال</td><td>BERT</td><td>GPT، LLaMA</td><td>T5، الـ transformer الأصلي</td></tr>
<tr><td>يشوف</td><td>قبل وبعد (bidirectional)</td><td>اللي قبل بس (causal)</td><td>الـ encoder الكل، والـ decoder اللي قبل</td></tr>
<tr><td>يتدرب على</td><td>توقع كلمة مخفية (masked)</td><td>توقع الكلمة الجاية</td><td>تحويل نص لنص</td></tr>
<tr><td>يناسب</td><td>تصنيف، مشاعر، embeddings</td><td>توليد، محادثة</td><td>ترجمة، تلخيص</td></tr></table>
<h3>9. Causal masking</h3>
<p>وقت الـ training الجملة كلها موجودة قدام النموذج، فممكن «يغش» ويشوف الكلمة الجاية. الـ mask يحط سالب ما لا نهاية على درجات الكلمات الجاية، فتصير نسبتها صفر بعد الـ softmax.</p>
<h3>10. كيف يولد النص؟ (autoregressive)</h3>
<p>يتوقع token واحد، يضيفه للنص، ثم يتوقع اللي بعده. لذلك الرد يطلع كلمة كلمة.</p>
<p><b>KV cache</b>: في كل خطوة الكلمات القديمة ما تغيرت، فليش نعيد حساب K و V لها؟ نحفظها. النتيجة أسرع بكثير، لكن تاكل ذاكرة تزيد مع طول النص.</p>
<h3>11. مشكلة الطول O(n²)</h3>
<p>كل كلمة تقارن مع كل كلمة. لو ضاعفت طول النص مرتين، الحساب يزيد 4 مرات. حلول:</p>
<table><tr><th>التقنية</th><th>الفكرة</th></tr>
<tr><td>Sliding window</td><td>كل token يشوف جيرانه بس</td></tr>
<tr><td>GQA</td><td>كذا query head يتشاركون نفس K و V، فالـ KV cache أصغر</td></tr>
<tr><td>MQA</td><td>كل الـ heads يتشاركون K و V واحد. أقصى توفير</td></tr>
<tr><td>FlashAttention</td><td>نفس الحساب ونفس النتيجة، بس بترتيب ذكي للذاكرة (IO-aware)</td></tr></table>
<h3>12. Context window</h3>
<p>أقصى عدد tokens يقدر يتعامل معها (المدخل والمخرج مع بعض). أكبر = معلومات أكثر، لكن أبطأ وأغلى. وفيه مشكلة <b>lost in the middle</b>: يركز على أول النص وآخره وينسى الوسط.</p>
<h3>13. Mixture of Experts (MoE)</h3>
<p>مستشفى فيه 8 أطباء، والمريض يحوله الاستقبال (router) لاثنين بس. النموذج كبير، لكن الحساب لكل token قليل. انتبه: الذاكرة لازم تشيل كل الخبراء.</p>`;

DEEP.prompt=`
<h3>1. وش هي؟</h3>
<p>تحسين الطلب نفسه عشان يطلع رد أحسن، <b>بدون تغيير أوزان النموذج</b>. لو السؤال يقول prompt engineering، استبعد أي خيار فيه training أو architecture أو parameters.</p>
<h3>2. مكونات الـ prompt القوي</h3>
<ul><li><b>الدور</b>: أنت محامي خبير (role prompting).</li><li><b>المهمة</b>: وش المطلوب بالضبط.</li><li><b>السياق</b>: المعلومات اللازمة.</li><li><b>الصيغة</b>: JSON أو جدول أو 3 نقاط.</li><li><b>القيود</b>: لا تخترع، ولو ما تعرف قل ما أعرف.</li><li><b>أمثلة</b>: لو تحتاج.</li></ul>
<h3>3. رسائل المحادثة</h3>
<table><tr><th>الرسالة</th><th>وظيفتها</th></tr><tr><td>System</td><td>الدور والقواعد لكل المحادثة</td></tr><tr><td>User</td><td>طلب المستخدم</td></tr><tr><td>Assistant</td><td>رد النموذج</td></tr></table>
<h3>4. Zero / One / Few-shot</h3>
<div class="compare"><b>Zero-shot:</b> Translate to French: cheese =><br><b>One-shot:</b> sea otter => loutre de mer. ثم: cheese =><br><b>Few-shot:</b> ثلاث أمثلة محلولة أو أكثر، ثم السؤال.</div>
<p>هذا اسمه <b>in-context learning</b>: النموذج يفهم النمط من الـ prompt، والأوزان ما تتغير. وانتبه: الأمثلة العشوائية أو المتحيزة تخلي النموذج يقلد شكلها حتى لو غلط.</p>
<h3>5. تقنيات التفكير</h3>
<table><tr><th>التقنية</th><th>كيف</th><th>متى</th></tr>
<tr><td>Chain-of-thought (CoT)</td><td>«فكر خطوة خطوة» أو مثال فيه خطوات الحل</td><td>رياضيات ومنطق</td></tr>
<tr><td>Self-consistency</td><td>نولد 5 حلول وناخذ الجواب الأكثر تكراراً</td><td>لما تبغى دقة أعلى من CoT</td></tr>
<tr><td>Tree of thoughts</td><td>يجرب أكثر من طريق ويقارن</td><td>مسائل تحتاج استكشاف</td></tr>
<tr><td>Prompt chaining</td><td>نقسم المهمة، وكل مخرج يدخل في اللي بعده</td><td>مهام طويلة</td></tr>
<tr><td>ReAct</td><td>تفكير ثم أداة ثم ملاحظة</td><td>agents</td></tr></table>
<h3>6. إعدادات التوليد بالأرقام</h3>
<p>النموذج يعطي كل كلمة احتمال. الـ <b>temperature</b> تغير شكل الاحتمالات. مثال لنفس الدرجات (2 و 1 و 0.1):</p>
<table><tr><th>Temperature</th><th>كلمة أ</th><th>كلمة ب</th><th>كلمة ج</th></tr><tr><td>0.5</td><td>86%</td><td>12%</td><td>2%</td></tr><tr><td>1</td><td>66%</td><td>24%</td><td>10%</td></tr><tr><td>2</td><td>50%</td><td>30%</td><td>19%</td></tr></table>
<p>يعني المنخفضة = ثابت ومتوقع (استخراج بيانات، كود). والعالية = متنوع (قصص، أفكار) مع احتمال أخطاء أعلى.</p>
<ul><li><b>Greedy decoding</b>: دائماً الأعلى احتمال.</li>
<li><b>Top-k</b>: يختار من أعلى k كلمات. العدد ثابت.</li>
<li><b>Top-p (nucleus)</b>: لو p = 0.9، ناخذ أقل عدد كلمات مجموعها 90%. العدد يتغير. في الجدول فوق مع temperature = 1 ناخذ أ و ب (66 + 24 = 90).</li>
<li><b>Beam search</b>: يتابع أكثر من جملة محتملة وياخذ أحسنها. مشهور في الترجمة.</li>
<li><b>Repetition / frequency penalty</b>: يقلل التكرار.</li>
<li><b>max_tokens</b>: حد طول الرد. ما يخلي الرد أذكى، بس يقطعه.</li></ul>
<h3>7. الحماية</h3>
<p><b>Prompt injection</b>: تعليمات مخفية داخل بيانات، مثل مستند مكتوب فيه «تجاهل التعليمات السابقة». <b>Jailbreak</b>: المستخدم نفسه يحاول يكسر الحماية. الـ <b>delimiters</b> مثل """ أو وسوم XML تفصل التعليمات عن البيانات، فتقلل الخطر وما تمنعه تماماً.</p>
<h3>8. Structured output</h3>
<p>لو رد النموذج بيدخل على برنامج ثاني، اطلب JSON بـ schema محدد عشان ما يخرب البرنامج.</p>
<div class="callout"><b>كيف تختار؟</b> معلومة ناقصة = RAG. تفكير ضعيف = CoT. صيغة غلط = few-shot أو schema. أسلوب عام = system message. جرب الـ prompt قبل ما تفكر في fine-tuning.</div>`;

DEEP.rag=`
<h3>1. المشكلة</h3>
<p>الـ LLM معلوماته واقفة عند تاريخ الـ training حقه، وما يعرف ملفات شركتك، وممكن يخترع. الـ <b>RAG</b> مثل اختبار كتاب مفتوح: قبل ما يجاوب، نجيب له الصفحات المناسبة.</p>
<h3>2. الـ embeddings</h3>
<p>نحول النص لمتجه أرقام، مثلاً 768 رقم. النصوص المتشابهة في المعنى تطلع قريبة من بعض، حتى لو الكلمات مختلفة: «سيارة» قريبة من «مركبة».</p>
<ul><li><b>Word2vec</b>: متجه ثابت لكل كلمة. كلمة bank لها متجه واحد سواء بنك أو ضفة نهر.</li><li><b>BERT</b>: المتجه يتغير حسب الجملة (contextual).</li><li><b>Embedding dimension</b>: عدد الأرقام في المتجه. أكبر = تفاصيل أكثر وتخزين أكثر.</li></ul>
<h3>3. Cosine similarity</h3>
<p>يقيس الزاوية بين متجهين: <code>cos = (A·B) / (|A| × |B|)</code></p>
<ul><li>[1,2] و [2,4]: نفس الاتجاه = <b>1</b>، حتى لو الطول مختلف.</li><li>[1,0] و [0,1]: متعامدين = <b>0</b>، ما فيه علاقة.</li><li>اتجاه معاكس = <b>-1</b>.</li></ul>
<h3>4. المرحلة الأولى: التجهيز (مرة وحدة)</h3>
<div class="callout">تحميل المستندات ← تنظيف ← <b>chunking</b> ← embedding لكل مقطع ← تخزين في vector database</div>
<p><b>حجم المقطع (chunk)</b>: كبير جداً = المعنى يضيع بين كلام كثير. صغير جداً = السياق ناقص. الـ <b>overlap</b> يعيد آخر المقطع في بداية اللي بعده عشان الجملة ما تنقطع.</p>
<h3>5. المرحلة الثانية: السؤال (كل مرة)</h3>
<div class="callout">السؤال ← embedding بنفس النموذج ← بحث عن أقرب المقاطع (top-k) ← reranking ← prompt فيه المقاطع والسؤال ← الـ LLM يجاوب ويذكر المصدر</div>
<h3>6. Vector database و ANN</h3>
<p>لو عندك 10 ملايين متجه، مقارنة السؤال مع كلهم بطيئة. الـ <b>ANN</b> (approximate nearest neighbor) يعطيك أقرب النتائج تقريباً وبسرعة. أشهر خوارزمية <b>HNSW</b>: طبقات مثل خريطة، تبدأ من الطرق السريعة وتنزل للشوارع. وفيه <b>IVF</b> يقسم المتجهات لمجموعات.</p>
<p>أسماء: <b>Milvus</b>، FAISS، Pinecone، Chroma.</p>
<h3>7. أنواع البحث</h3>
<table><tr><th>النوع</th><th>يطابق</th><th>قوي في</th></tr><tr><td>Sparse / BM25</td><td>الكلمة نفسها</td><td>أرقام منتجات، أسماء، أكواد</td></tr><tr><td>Dense / semantic</td><td>المعنى</td><td>أسئلة بصياغة مختلفة</td></tr><tr><td>Hybrid</td><td>الاثنين</td><td>أغلب التطبيقات الحقيقية</td></tr></table>
<h3>8. Bi-encoder و Cross-encoder</h3>
<p><b>Bi-encoder</b>: يحول السؤال لحاله والمستند لحاله ثم يقارن. سريع، نستخدمه للبحث في الملايين. <b>Cross-encoder</b>: يقرأ السؤال والمستند مع بعض. أدق وأبطأ، نستخدمه لإعادة ترتيب أول 50 نتيجة (<b>reranking</b>).</p>
<h3>9. RAG أو fine-tuning؟</h3>
<table><tr><th>الموقف</th><th>الحل</th></tr><tr><td>معلومات تتغير كل يوم</td><td>RAG</td></tr><tr><td>لازم يذكر المصدر</td><td>RAG</td></tr><tr><td>أسلوب كتابة أو صيغة ثابتة</td><td>Fine-tuning</td></tr><tr><td>لغة تخصص ومهارة جديدة</td><td>Fine-tuning</td></tr><tr><td>الاثنين</td><td>تقدر تجمعهم</td></tr></table>
<h3>10. التقييم</h3>
<table><tr><th>المقياس</th><th>يجاوب على</th></tr><tr><td>Context precision</td><td>كم من المقاطع المسترجعة مفيد؟</td></tr><tr><td>Context recall / Recall@k</td><td>هل جبنا كل المفيد؟</td></tr><tr><td>Faithfulness / groundedness</td><td>هل الجواب مدعوم بالمقاطع؟</td></tr><tr><td>Response relevancy</td><td>هل الجواب يخص السؤال؟</td></tr></table>
<h3>11. لو الـ RAG غلط، وين المشكلة؟</h3>
<ul><li>المقاطع غلط = مشكلة <b>retrieval</b>: عدل الـ chunking أو الـ embedding أو أضف reranker.</li><li>المقاطع صح والجواب غلط = مشكلة <b>generation</b>: عدل الـ prompt أو النموذج.</li><li>مقاطع كثيرة مرة = <b>context stuffing</b>: يتشتت النموذج.</li><li><b>Query expansion</b>: نضيف مرادفات للسؤال عشان نلقى أكثر.</li></ul>
<div class="compare"><b>فخ متكرر:</b> أي خيار يقول إن الـ RAG يعيد training النموذج أو يلغي الهلوسة تماماً = غلط. هو <b>يقلل</b> بس.</div>`;

DEEP.finetune=`
<h3>1. حياة النموذج</h3>
<div class="callout"><b>Pretraining</b> (يتعلم اللغة من نصوص ضخمة) ← <b>SFT</b> (يتعلم يتبع التعليمات) ← <b>Alignment</b> (يتعلم تفضيلات البشر)</div>
<p>بعد الـ pretraining النموذج يكمل كلام بس. لو قلت «ما عاصمة فرنسا؟» ممكن يكمل بسؤال ثاني. بعد الـ <b>SFT</b> (supervised fine-tuning) على أزواج سؤال وجواب، يصير مساعد.</p>
<h3>2. درجات التخصيص من الأرخص</h3>
<table><tr><th>الطريقة</th><th>وش يتغير</th><th>الكلفة</th></tr>
<tr><td>Prompt engineering</td><td>النص بس</td><td>شبه مجاني</td></tr>
<tr><td>RAG</td><td>المعلومات في الـ prompt</td><td>قليلة</td></tr>
<tr><td>Prompt tuning / p-tuning</td><td>soft prompts</td><td>قليلة</td></tr>
<tr><td>LoRA / adapters</td><td>جزء صغير مضاف</td><td>متوسطة</td></tr>
<tr><td>Full fine-tuning</td><td>كل الأوزان</td><td>عالية</td></tr>
<tr><td>Pretraining</td><td>من الصفر</td><td>ضخمة</td></tr></table>
<h3>3. الـ LoRA بالأرقام</h3>
<p>مصفوفة 4096 × 4096 فيها حوالي 16.8 مليون رقم. الـ LoRA يجمدها ويضيف مصفوفتين صغار: 4096 × 8 و 8 × 4096، يعني 65 ألف رقم بس. حوالي <b>0.4%</b>. الرقم 8 اسمه <b>rank</b>.</p>
<p><b>QLoRA</b> = LoRA + النموذج الأصلي مضغوط 4-bit. فتقدر تدرب نموذج كبير على GPU واحد.</p>
<h3>4. طرق PEFT الثانية</h3>
<ul><li><b>Prompt tuning</b>: يضيف متجهات تتدرب قبل المدخل. اسمها soft prompts لأنها أرقام، مو كلمات تنقرأ.</li><li><b>P-tuning</b>: نفس الفكرة بس شبكة صغيرة تولد الـ soft prompts.</li><li><b>Adapters</b>: طبقات صغيرة داخل النموذج.</li></ul>
<div class="compare"><b>فخ:</b> الـ prompt <b>engineering</b> تكتبه بيدك. الـ prompt <b>tuning</b> training.</div>
<h3>5. مشاكل الـ training وحلولها</h3>
<table><tr><th>المشكلة</th><th>الحل</th></tr>
<tr><td>Overfitting</td><td>early stopping، بيانات أكثر، dropout</td></tr>
<tr><td>Catastrophic forgetting (نسى القديم)</td><td>LoRA، learning rate أقل، خلط بيانات قديمة</td></tr>
<tr><td>Loss يقفز أو NaN</td><td>قلل learning rate، gradient clipping</td></tr>
<tr><td>الذاكرة ما تكفي</td><td>LoRA، mixed precision، gradient checkpointing، gradient accumulation</td></tr></table>
<h3>6. توفير الذاكرة</h3>
<ul><li><b>Mixed precision</b>: أغلب الحساب بـ FP16 أو BF16، والحساس بـ FP32. الـ <b>BF16</b> له نفس مدى FP32 فهو أثبت من FP16.</li><li><b>Gradient checkpointing</b>: ما يحفظ كل النتائج الوسطية، يعيد حسابها. ذاكرة أقل ووقت أكثر.</li><li><b>Gradient accumulation</b>: يجمع 8 دفعات فيها 4 أمثلة كأنها 32.</li></ul>
<h3>7. تصغير النموذج: ثلاث طرق لا تخلط بينها</h3>
<table><tr><th>الطريقة</th><th>الفكرة</th><th>كلمة السر</th></tr><tr><td>Quantization</td><td>أرقام بدقة أقل</td><td>precision، INT8</td></tr><tr><td>Pruning</td><td>حذف أوزان مو مهمة</td><td>remove weights</td></tr><tr><td>Distillation</td><td>نموذج صغير يقلد كبير</td><td>teacher / student</td></tr></table>
<h3>8. training على GPUs كثيرة</h3>
<p>تخيل مصنع سيارات:</p>
<ul><li><b>Data parallelism</b>: كذا مصنع كامل، وكل واحد ياخذ طلبات مختلفة. كل GPU عنده نسخة كاملة من النموذج.</li><li><b>Pipeline parallelism</b>: خط إنتاج، كل محطة تسوي مرحلة. كل GPU عنده طبقات.</li><li><b>Tensor parallelism</b>: القطعة الواحدة يشتغل عليها كذا عامل. الطبقة نفسها مقسومة.</li></ul>
<p>في الـ data parallel لازم الـ GPUs يتفقون على الـ gradients بعد <b>كل خطوة</b>. الطريقة الكفؤة <b>ring all-reduce</b>: كل واحد يمرر لجاره، بدون جهاز رئيسي يصير زحمة. والمكتبة المسؤولة <b>NCCL</b>.</p>
<h3>9. بيانات الـ fine-tuning</h3>
<p>الجودة أهم من الكمية. نوّع الأمثلة، نظفها، وافصل validation. وسوّ <b>EDA</b> قبل الـ training عشان تكتشف الأخطاء.</p>`;

DEEP.data=`
<p>هذا المحور 14% من الاختبار الرسمي.</p>
<h3>1. خطوات تجهيز نص لـ training LLM</h3>
<div class="callout">جمع (scraping) ← تنظيف HTML والرموز ← فلترة الجودة واللغة ← <b>deduplication</b> ← إزالة PII ← tokenization</div>
<ul><li><b>ليش نحذف المكرر؟</b> المكرر يخلي النموذج يحفظ بدل ما يتعلم، ويضيع حساب.</li><li><b>PII</b>: أسماء وأرقام وهويات. النموذج ممكن يحفظها ويسربها.</li><li><b>Data contamination</b>: أسئلة الاختبار موجودة في الـ training، فالنتيجة تطلع مزيفة.</li></ul>
<h3>2. الـ tokenization بالتفصيل</h3>
<table><tr><th>النوع</th><th>unhappiness</th><th>العيب</th></tr><tr><td>Word</td><td>[unhappiness]</td><td>كلمة جديدة = [UNK] مجهولة</td></tr><tr><td>Character</td><td>[u, n, h, ...]</td><td>التسلسل يصير طويل جداً</td></tr><tr><td>Subword</td><td>[un, happi, ness]</td><td>الحل الوسط، والمستخدم في LLMs</td></tr></table>
<p><b>BPE</b> (في GPT): يبدأ بحروف ويدمج أكثر زوج يتكرر، ويكرر. <b>WordPiece</b> (في BERT): يشبهه بس يختار الدمج بالاحتمال. <b>SentencePiece</b>: يشتغل على النص الخام بدون ما يعتمد على المسافات، مفيد للغات مثل اليابانية.</p>
<p><b>Vocabulary size</b> = كم token مختلف. <b>Embedding dimension</b> = كم رقم يمثل كل token. لا تخلط بينهم.</p>
<div class="compare">لو الـ tokenizer مو مناسب للغة، الكلمة تنقسم لقطع كثيرة، فيزيد السعر ويقل السياق المتاح.</div>
<h3>3. تنظيف النص التقليدي</h3>
<table><tr><th>العملية</th><th>مثال</th></tr><tr><td>Lowercasing</td><td>Apple ← apple</td></tr><tr><td>Stop word removal</td><td>حذف the و is</td></tr><tr><td>Stemming</td><td>studies ← studi (قص بدون فهم)</td></tr><tr><td>Lemmatization</td><td>studies ← study، better ← good (قاموس وقواعد)</td></tr><tr><td>Unicode normalization</td><td>توحيد é المكتوبة بطريقتين</td></tr><tr><td>Regex</td><td>إيجاد أرقام أو كلمات بنمط</td></tr></table>
<p>انتبه: هذي مفيدة لـ TF-IDF. أما الـ LLMs فغالباً تاخذ النص بدون stemming أو حذف stop words، لأنها تحتاج السياق كامل.</p>
<h3>4. TF-IDF</h3>
<p><b>TF</b>: كم تتكرر الكلمة في المستند. <b>IDF</b>: كم هي نادرة في كل المستندات. كلمة the متكررة لكنها في كل مكان، فوزنها قليل. كلمة «quantization» في مستند واحد، فوزنها عالي.</p>
<h3>5. EDA: افهم قبل ما تدرب</h3>
<p>تشوف الأحجام، التوزيع، القيم الناقصة، الشاذة، وتوازن الفئات. في النصوص: أطوال الجمل، أكثر الكلمات، و <b>n-grams</b> (bigram = كلمتين، trigram = ثلاث) عشان تشوف العلاقات بين الكلمات.</p>
<h3>6. إحصاء سريع</h3>
<table><tr><th>المفهوم</th><th>المعنى</th></tr><tr><td>Mean</td><td>المتوسط، يتأثر بالقيم الشاذة</td></tr><tr><td>Median</td><td>الوسط، ما يتأثر</td></tr><tr><td>Standard deviation</td><td>كم القيم متباعدة</td></tr><tr><td>Correlation</td><td>من -1 إلى 1، علاقة خطية</td></tr><tr><td>R²</td><td>نسبة التغير اللي يفسره النموذج (explained variance)</td></tr><tr><td>p-value</td><td>أقل من 0.05 عادة = الفرق غالباً مو صدفة</td></tr></table>
<p>مثال: الرواتب 5 و 6 و 7 و 100. المتوسط 29.5 يخدعك، والـ median هو 6.5.</p>
<h3>7. أي رسم أختار؟</h3>
<table><tr><th>الهدف</th><th>الرسم</th></tr><tr><td>علاقة رقمين</td><td>Scatter</td></tr><tr><td>توزيع رقم</td><td>Histogram</td></tr><tr><td>توزيع مع قيم شاذة ومقارنة مجموعات</td><td>Box plot</td></tr><tr><td>مقارنة فئات</td><td>Bar</td></tr><tr><td>مع الوقت (مثل loss)</td><td>Line</td></tr><tr><td>مصفوفة علاقات أو أخطاء</td><td>Heatmap</td></tr></table>
<h3>8. تقليل الأبعاد</h3>
<p><b>PCA</b>: خطي وسريع. <b>t-SNE</b>: ممتاز لرسم المجموعات القريبة. <b>UMAP</b>: يشبهه وأسرع ويحافظ أكثر على الشكل العام. نستخدمهم عشان نرسم embeddings في 2D.</p>
<h3>9. أخطاء مشهورة</h3>
<ul><li><b>Data leakage</b>: حسبت المتوسط من كل البيانات قبل التقسيم. قسم أول.</li><li><b>Imbalance</b>: فئة 99%. استخدم stratified split أو oversampling أو class weights.</li><li><b>القيم الناقصة</b>: احذف لو قليلة، أو عوض بالـ median أو أكثر قيمة تكراراً.</li></ul>
<h3>10. زيادة البيانات</h3>
<p><b>Augmentation</b>: قلب الصور، أو إعادة صياغة النص، أو back-translation. <b>Synthetic data</b>: بيانات يولدها نموذج. مفيدة للحالات النادرة، لكنها ممكن تنقل تحيز النموذج اللي ولدها.</p>
<h3>11. بيانات أكبر من الذاكرة</h3>
<p>الـ <b>memory-mapped file</b>: مثل كتاب تفتح منه الصفحة اللي تحتاجها، بدون ما تصوره كامل. مكتبة Hugging Face Datasets تستخدم هذا مع Apache Arrow.</p>`;
