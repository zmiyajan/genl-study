window.VERIFIED=[
 {
  "id": "v1",
  "src": "verified95",
  "topic": "transformer",
  "q": "Why do we need positional encoding in transformer-based models?",
  "options": [
   "To represent the order of elements in a sequence.",
   "To prevent overfitting of the model.",
   "To reduce the dimensionality of the input data.",
   "To increase the throughput of the model."
  ],
  "correct": [
   0
  ],
  "group": "posenc",
  "e": {
   "ar": "الـ self-attention يشوف كل الكلمات دفعة وحدة وما يعرف مين جات أول. الـ positional encoding يضيف لكل token معلومة عن مكانه، فيفرق بين «الكلب عض الرجل» و«الرجل عض الكلب».",
   "tip": "positional = الترتيب (order)",
   "wrong": {
    "1": "منع الـ overfitting شغل dropout و regularization."
   }
  }
 },
 {
  "id": "v2",
  "src": "verified95",
  "topic": "rag",
  "q": "What is Retrieval Augmented Generation (RAG)?",
  "options": [
   "RAG is an architecture used to optimize the output of an LLM by retraining the model with domain-specific data.",
   "RAG is a methodology that combines an information retrieval component with a response generator.",
   "RAG is a method for manipulating and generating text-based data using Transformer-based LLMs.",
   "RAG is a technique used to fine-tune pre-trained LLMs for improved performance."
  ],
  "correct": [
   1
  ],
  "group": "rag",
  "e": {
   "ar": "الـ RAG فيه جزأين: retriever يجيب المعلومات من مستنداتك، و generator (الـ LLM) يكتب الجواب بناءً عليها. ما فيه أي إعادة training للنموذج.",
   "tip": "RAG = retrieval + generator، وأي خيار فيه retraining أو fine-tune غلط",
   "wrong": {
    "0": "الـ RAG ما يعيد training النموذج، يضيف المعلومة وقت السؤال بس.",
    "3": "الـ fine-tuning يغيّر الأوزان، والـ RAG ما يلمسها."
   }
  }
 },
 {
  "id": "v3",
  "src": "verified95",
  "topic": "eval",
  "q": "In the context of fine-tuning LLMs, which of the following metrics is most commonly used to assess the performance of a fine-tuned model?",
  "options": [
   "Model size",
   "Accuracy on a validation set",
   "Training duration",
   "Number of layers"
  ],
  "correct": [
   1
  ],
  "group": "valacc",
  "e": {
   "ar": "نقيس جودة النموذج بعد الـ fine-tuning على بيانات ما تدرب عليها (validation set). هذا يبين هل تعلم فعلاً ولا حفظ.",
   "tip": "الأداء = أرقام على validation set، مو الحجم ولا الوقت"
  }
 },
 {
  "id": "v4",
  "src": "verified95",
  "topic": "deploy",
  "q": "Which of the following claims is correct about quantization in the context of Deep Learning? (Pick the 2 correct responses)",
  "options": [
   "Quantization might help in saving power and reducing heat production.",
   "It consists of removing a quantity of weights whose values are zero.",
   "It leads to a substantial loss of model accuracy.",
   "Helps reduce memory requirements and achieve better cache utilization.",
   "It only involves reducing the number of bits of the parameters."
  ],
  "correct": [
   0,
   3
  ],
  "group": "quant",
  "e": {
   "ar": "الـ quantization يقلل دقة الأرقام، مثلاً من FP32 إلى INT8. النتيجة ذاكرة أقل واستفادة أحسن من الـ cache، وطاقة وحرارة أقل.",
   "tip": "quantization = أرقام أصغر = ذاكرة وطاقة أقل",
   "wrong": {
    "1": "حذف الأوزان اسمه pruning.",
    "2": "النقص في الدقة غالباً بسيط، مو substantial.",
    "4": "كلمة only تخرّبها: ممكن يشمل الـ activations بعد، مو بس الـ parameters."
   }
  }
 },
 {
  "id": "v5",
  "src": "verified95",
  "topic": "data",
  "q": "What is the primary purpose of applying various image transformation techniques (e.g., flipping, rotation, zooming) to a dataset?",
  "options": [
   "To simplify the model's architecture, making it easier to interpret the results.",
   "To artificially expand the dataset's size and improve the model's ability to generalize.",
   "To ensure perfect alignment and uniformity across all images in the dataset.",
   "To reduce the computational resources required for training deep learning models."
  ],
  "correct": [
   1
  ],
  "group": "augment",
  "e": {
   "ar": "قلب الصور وتدويرها وتكبيرها اسمه data augmentation. يعطيك أمثلة متنوعة أكثر من نفس البيانات، فالنموذج يعمم أحسن.",
   "tip": "flipping / rotation = data augmentation = generalize"
  }
 },
 {
  "id": "v6",
  "src": "verified95",
  "topic": "prompt",
  "q": "Which technique is used in prompt engineering to guide LLMs in generating more accurate and contextually appropriate responses?",
  "options": [
   "Training the model with additional data.",
   "Choosing another model architecture.",
   "Increasing the model's parameter count.",
   "Leveraging the system message."
  ],
  "correct": [
   3
  ],
  "group": "sysmsg",
  "e": {
   "ar": "الـ system message تحدد دور النموذج وأسلوبه وحدوده قبل ما يبدأ المستخدم. وهي الخيار الوحيد اللي فيه prompt engineering، والباقي يغير النموذج نفسه.",
   "tip": "السؤال قال prompt، فاستبعد كل شي فيه training أو architecture"
  }
 },
 {
  "id": "v7",
  "src": "verified95",
  "topic": "deploy",
  "q": "What are some methods to overcome limited throughput between CPU and GPU? (Pick the 2 correct responses)",
  "options": [
   "Increase the clock speed of the CPU.",
   "Using techniques like memory pooling.",
   "Upgrade the GPU to a higher-end model.",
   "Increase the number of CPU cores."
  ],
  "correct": [
   1,
   2
  ],
  "group": "cpugpu",
  "e": {
   "ar": "نقل البيانات بين الـ CPU والـ GPU عبر PCIe بطيء. الـ memory pooling يعيد استخدام ذاكرة محجوزة بدل الحجز كل مرة، والـ GPU الأحدث غالباً معه نقل أسرع (PCIe أحدث أو NVLink).",
   "tip": "المشكلة في الوصلة بينهم، مو في سرعة الـ CPU",
   "wrong": {
    "0": "سرعة ساعة الـ CPU ما توسّع قناة النقل.",
    "3": "أنوية أكثر ما توسّع قناة النقل."
   }
  }
 },
 {
  "id": "v8",
  "src": "verified95",
  "topic": "rag",
  "q": "What is 'chunking' in Retrieval-Augmented Generation (RAG)?",
  "options": [
   "Rewrite blocks of text to fill a context window.",
   "A method used in RAG to generate random text.",
   "A concept in RAG that refers to the training of large language models.",
   "A technique used in RAG to split text into meaningful segments."
  ],
  "correct": [
   3
  ],
  "group": "chunk",
  "e": {
   "ar": "الـ chunking يقسم المستند الطويل لمقاطع لها معنى قبل ما نسوي لها embeddings. كذا البحث يرجع المقطع المناسب بالضبط بدل كتاب كامل.",
   "tip": "chunk = قطعة، split into segments",
   "wrong": {
    "0": "الهدف التقسيم، مو إعادة الكتابة."
   }
  }
 },
 {
  "id": "v9",
  "src": "verified95",
  "topic": "eval",
  "q": "How does A/B testing contribute to the optimization of deep learning models' performance and effectiveness in real-world applications? (Pick the 2 correct responses)",
  "options": [
   "A/B testing helps validate the impact of changes or updates to deep learning models by statistically analyzing the outcomes of different versions to make informed decisions for model optimization.",
   "A/B testing allows for the comparison of different model configurations or hyperparameters to identify the most effective setup for improved performance.",
   "A/B testing in deep learning models is primarily used for selecting the best training dataset without requiring a model architecture or parameters.",
   "A/B testing guarantees immediate performance improvements in deep learning models without the need for further analysis or experimentation.",
   "A/B testing is irrelevant in deep learning as it only applies to traditional statistical analysis and not complex neural network models."
  ],
  "correct": [
   0,
   1
  ],
  "group": "ab",
  "e": {
   "ar": "الـ A/B testing يعطي مجموعة النسخة A ومجموعة النسخة B، ثم يقارن النتائج إحصائياً. يفيدك تتأكد من أثر التغيير وتختار أفضل إعداد.",
   "tip": "A/B = مقارنة إحصائية؛ استبعد guarantees و irrelevant",
   "wrong": {
    "3": "ما فيه شي يضمن تحسن فوري (guarantees)."
   }
  }
 },
 {
  "id": "v10",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "You are working on developing an application to classify images of animals and need to train a neural model. However, you have a limited amount of labeled data. Which technique can you use to leverage the knowledge from a model pre-trained on a different task to improve the performance of your new model?",
  "options": [
   "Dropout",
   "Random initialization",
   "Transfer learning",
   "Early stopping"
  ],
  "correct": [
   2
  ],
  "group": "transfer",
  "e": {
   "ar": "الـ transfer learning ياخذ نموذج trained على مهمة كبيرة ويكيفه على مهمتك. مناسب لما تكون بياناتك المصنفة قليلة.",
   "tip": "pre-trained + limited data = transfer learning",
   "wrong": {
    "0": "الـ dropout يقلل overfitting، وما ينقل معرفة.",
    "3": "الـ early stopping يوقف الـ training بدري، وما ينقل معرفة."
   }
  }
 },
 {
  "id": "v11",
  "src": "verified95",
  "topic": "python",
  "q": "What is the fundamental role of LangChain in an LLM workflow?",
  "options": [
   "To act as a replacement for traditional programming languages.",
   "To reduce the size of AI foundation models.",
   "To orchestrate LLM components into complex workflows.",
   "To directly manage the hardware resources used by LLMs."
  ],
  "correct": [
   2
  ],
  "group": "langchain",
  "e": {
   "ar": "الـ LangChain إطار يربط الـ LLM مع الـ prompts والأدوات والذاكرة والـ retriever في سلسلة خطوات وحدة.",
   "tip": "chain = يربط ويرتب = orchestrate"
  }
 },
 {
  "id": "v12",
  "src": "verified95",
  "topic": "transformer",
  "q": "What type of model would you use in emotion classification tasks?",
  "options": [
   "Auto-encoder model",
   "Siamese model",
   "Encoder model",
   "SVM model"
  ],
  "correct": [
   2
  ],
  "group": "encoder",
  "e": {
   "ar": "تصنيف المشاعر يحتاج فهم الجملة كاملة من الجهتين، وهذا شغل الـ encoder مثل BERT. الـ decoder مثل GPT للتوليد.",
   "tip": "classification = encoder، generation = decoder",
   "wrong": {
    "0": "الـ auto-encoder يضغط البيانات ويعيد بناءها.",
    "1": "الـ siamese يقارن شيئين ببعض.",
    "3": "الـ SVM ممكن يصنف، لكنه تقليدي وأضعف في فهم السياق."
   }
  }
 },
 {
  "id": "v13",
  "src": "verified95",
  "topic": "prompt",
  "q": "In the context of a natural language processing (NLP) application, which approach is most effective for implementing zero-shot learning to classify text data into categories that were not seen during training?",
  "options": [
   "Use rule-based systems to manually define the characteristics of each category.",
   "Use a large, labeled dataset for each possible category.",
   "Train the new model from scratch for each new category encountered.",
   "Use a pre-trained language model with semantic embeddings."
  ],
  "correct": [
   3
  ],
  "group": "zeroshot",
  "e": {
   "ar": "الـ zero-shot يصنف لفئات ما شافها في الـ training. النموذج الـ pre-trained يفهم معنى اسم الفئة من الـ embeddings ويقارنه بمعنى النص.",
   "tip": "unseen categories = pre-trained + semantic embeddings",
   "wrong": {
    "1": "بيانات مصنفة لكل فئة عكس فكرة zero-shot."
   }
  }
 },
 {
  "id": "v14",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which technology will allow you to deploy an LLM for production application?",
  "options": [
   "Git",
   "Pandas",
   "Falcon",
   "Triton"
  ],
  "correct": [
   3
  ],
  "group": "triton",
  "e": {
   "ar": "الـ Triton Inference Server هو سيرفر NVIDIA لتشغيل النماذج في الإنتاج واستقبال الطلبات عليها.",
   "tip": "production / deploy = Triton",
   "wrong": {
    "2": "الـ Falcon اسم نموذج LLM، مو أداة نشر."
   }
  }
 },
 {
  "id": "v15",
  "src": "verified95",
  "topic": "python",
  "q": "Which Python library is specifically designed for working with large language models (LLMs)?",
  "options": [
   "NumPy",
   "Pandas",
   "HuggingFace Transformers",
   "Scikit-learn"
  ],
  "correct": [
   2
  ],
  "group": "hf",
  "e": {
   "ar": "مكتبة HuggingFace Transformers فيها نماذج جاهزة وأدوات تحميلها والـ training وتشغيلها.",
   "tip": "LLM library = Transformers",
   "wrong": {
    "3": "الـ scikit-learn للتعلم الآلي التقليدي."
   }
  }
 },
 {
  "id": "v16",
  "src": "verified95",
  "topic": "transformer",
  "q": "Transformers are useful for language modeling because their architecture is uniquely suited for handling which of the following?",
  "options": [
   "Long sequences",
   "Embeddings",
   "Class tokens",
   "Translations"
  ],
  "correct": [
   0
  ],
  "group": "longseq",
  "e": {
   "ar": "الـ attention يربط أي كلمتين مباشرة مهما كانت المسافة بينهم. لذلك الـ transformer أقوى من RNN في التسلسلات الطويلة.",
   "tip": "transformer = long sequences / long-range",
   "wrong": {
    "3": "الترجمة تطبيق، مو سبب تصميم البنية."
   }
  }
 },
 {
  "id": "v17",
  "src": "verified95",
  "topic": "data",
  "q": "In the context of data preprocessing for Large Language Models (LLMs), what does tokenization refer to?",
  "options": [
   "Splitting text into smaller units like words or subwords.",
   "Converting text into numerical representations.",
   "Removing stop words from the text.",
   "Applying data augmentation techniques to generate more training data."
  ],
  "correct": [
   0
  ],
  "group": "tokenize",
  "e": {
   "ar": "الـ tokenization يقسم النص لوحدات صغيرة (كلمات أو أجزاء كلمات) قبل ما يدخل النموذج.",
   "tip": "token = splitting text",
   "wrong": {
    "1": "تحويل النص لأرقام يجي بعد التقسيم (token IDs ثم embeddings).",
    "2": "هذي stop word removal."
   }
  }
 },
 {
  "id": "v18",
  "src": "verified95",
  "topic": "rag",
  "q": "Which calculation is most commonly used to measure the semantic closeness of two text passages?",
  "options": [
   "Hamming distance",
   "Jaccard similarity",
   "Cosine similarity",
   "Euclidean distance"
  ],
  "correct": [
   2
  ],
  "group": "cosine",
  "e": {
   "ar": "الـ cosine similarity يقيس الزاوية بين متجهين. كل ما قربت القيمة من 1 صار المعنى أقرب، وطول المتجه ما يأثر.",
   "tip": "semantic closeness = cosine",
   "wrong": {
    "0": "الـ Hamming يعد المواقع المختلفة بين سلسلتين بنفس الطول.",
    "1": "الـ Jaccard يقيس تداخل مجموعات الكلمات، مو المعنى.",
    "3": "الـ Euclidean يتأثر بطول المتجه، فاستخدامه أقل في مقارنة النصوص."
   }
  }
 },
 {
  "id": "v19",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following contributes to the ability of RAPIDS to accelerate data processing? (Pick the 2 correct responses)",
  "options": [
   "Ensuring that CPUs are running at full clock speed.",
   "Subsampling datasets to provide rapid but approximate answers.",
   "Using the GPU for parallel processing of data.",
   "Enabling data processing to scale to multiple GPUs.",
   "Providing more memory for data analysis."
  ],
  "correct": [
   2,
   3
  ],
  "group": "rapids",
  "e": {
   "ar": "الـ RAPIDS يسرع البيانات بطريقتين: معالجة متوازية على GPU، والتوسع على أكثر من GPU.",
   "tip": "RAPIDS = GPU parallel + multi-GPU",
   "wrong": {
    "1": "ما ياخذ عينة، يعالج البيانات كاملة.",
    "4": "السرعة من التوازي، مو من زيادة الذاكرة."
   }
  }
 },
 {
  "id": "v20",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "In neural networks, the vanishing gradient problem refers to what problem or issue?",
  "options": [
   "The problem of overfitting in neural networks, where the model performs well on the training data but poorly on new, unseen data.",
   "The issue of gradients becoming too large during backpropagation, leading to unstable training.",
   "The problem of underfitting in neural networks, where the model fails to capture the underlying patterns in the data.",
   "The issue of gradients becoming too small during backpropagation, resulting in slow convergence or stagnation of the training process."
  ],
  "correct": [
   3
  ],
  "group": "vanish",
  "e": {
   "ar": "في الـ backpropagation الـ gradients تنضرب ببعضها طبقة ورا طبقة. لو كانت صغيرة تقرب من الصفر، والطبقات الأولى توقف تتعلم.",
   "tip": "vanishing = يختفي = too small",
   "wrong": {
    "0": "هذا overfitting.",
    "1": "هذي exploding gradients، العكس.",
    "2": "هذا underfitting."
   }
  }
 },
 {
  "id": "v21",
  "src": "verified95",
  "topic": "eval",
  "q": "What distinguishes BLEU scores from ROUGE scores when evaluating natural language processing models?",
  "options": [
   "BLEU scores determine the fluency of text generation, while ROUGE scores rate the uniqueness of generated text.",
   "BLEU scores analyze syntactic structures, while ROUGE scores evaluate semantic accuracy.",
   "BLEU scores evaluate the 'precision' of translations, while ROUGE scores focus on the 'recall' of summarized text.",
   "BLEU scores measure model efficiency, whereas ROUGE scores assess computational complexity."
  ],
  "correct": [
   2
  ],
  "group": "bleurouge",
  "e": {
   "ar": "الـ BLEU يركز على precision: كم من كلام النموذج موجود في المرجع (للترجمة). الـ ROUGE يركز على recall: كم من المرجع غطاه النموذج (للتلخيص).",
   "tip": "BLEU = Precision = ترجمة، ROUGE = Recall = تلخيص"
  }
 },
 {
  "id": "v22",
  "src": "verified95",
  "topic": "ethics",
  "q": "Which principle of Trustworthy AI primarily concerns the ethical implications of AI's impact on society and includes considerations for both potential misuse and unintended consequences?",
  "options": [
   "Certification",
   "Data Privacy",
   "Accountability",
   "Legal Responsibility"
  ],
  "correct": [
   2
  ],
  "group": "account",
  "e": {
   "ar": "الـ accountability يعني فيه جهة مسؤولة عن أثر النظام على المجتمع، ويشمل سوء الاستخدام والنتائج غير المقصودة.",
   "tip": "misuse + consequences = accountability",
   "wrong": {
    "0": "الـ certification إثبات مطابقة المعايير.",
    "1": "الـ data privacy عن حماية بيانات الأشخاص بس.",
    "3": "الالتزام بالقانون أضيق من المسؤولية الأخلاقية."
   }
  }
 },
 {
  "id": "v23",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What are the main advantages of instructed large language models over traditional, small language models (< 300M parameters)? (Pick the 2 correct responses)",
  "options": [
   "Trained without the need for labeled data.",
   "Smaller latency, higher throughput.",
   "It is easier to explain the predictions.",
   "Cheaper computational costs during inference.",
   "Single generic model can do more than one task."
  ],
  "correct": [
   3,
   4
  ],
  "group": "bigllm",
  "e": {
   "ar": "الأكيد هنا: نموذج واحد عام يسوي مهام كثيرة بالتعليمات بس. أما «cheaper inference» فغير دقيق علمياً، لأن النموذج الكبير يحتاج حساب أكثر من نموذج أقل من 300M.",
   "tip": "المضمون: one model, many tasks",
   "wrong": {
    "1": "النموذج الكبير أبطأ، مو أسرع.",
    "2": "تفسير قراراته أصعب، مو أسهل."
   }
  },
  "note": "الملف يعتبر D وE صح، وتركت جواب الملف كما هو. لكن D مشكوك فيه علمياً، وA (ما يحتاج labeled data لكل مهمة) منطقي أكثر. لو جاك السؤال اختر E أكيد، وفكر بين A وD."
 },
 {
  "id": "v24",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "When comparing and contrasting the ReLU and sigmoid activation functions, which statement is true?",
  "options": [
   "ReLU is a linear function while sigmoid is non-linear.",
   "ReLU is less computationally efficient than sigmoid, but it is more accurate than sigmoid.",
   "ReLU and sigmoid both have a range of 0 to 1.",
   "ReLU is more computationally efficient, but sigmoid is better for predicting probabilities."
  ],
  "correct": [
   3
  ],
  "group": "relu",
  "e": {
   "ar": "الـ ReLU عملية بسيطة max(0, x) فهي سريعة. الـ sigmoid يطلع رقم بين 0 و1، فيناسب الاحتمالات في الطبقة الأخيرة.",
   "tip": "ReLU = سرعة، sigmoid = احتمال",
   "wrong": {
    "0": "الـ ReLU غير خطية بعد.",
    "2": "مدى ReLU من 0 إلى ما لا نهاية، والـ sigmoid بس من 0 إلى 1."
   }
  }
 },
 {
  "id": "v25",
  "src": "verified95",
  "topic": "ethics",
  "q": "Which aspect in the development of ethical AI systems ensures they align with societal values and norms?",
  "options": [
   "Achieving the highest possible level of prediction accuracy in AI models.",
   "Implementing complex algorithms to enhance AI’s problem-solving capabilities.",
   "Developing AI systems with autonomy from human decision-making.",
   "Ensuring AI systems have explicable decision-making processes."
  ],
  "correct": [
   3
  ],
  "group": "explain",
  "e": {
   "ar": "لو النظام يقدر يشرح ليش قرر كذا، نقدر نراجعه ونحاسبه ونتأكد إنه ماشي مع قيم المجتمع.",
   "tip": "ethical + values = explicable",
   "wrong": {
    "2": "إبعاد الإنسان عن القرار عكس المطلوب."
   }
  }
 },
 {
  "id": "v26",
  "src": "verified95",
  "topic": "transformer",
  "q": "Which of the following best describes the purpose of attention mechanisms in transformer models?",
  "options": [
   "To focus on relevant parts of the input sequence for use in the downstream task.",
   "To compress the input sequence for faster processing.",
   "To generate random noise for improved model robustness.",
   "To convert text into numerical representations."
  ],
  "correct": [
   0
  ],
  "group": "attn",
  "e": {
   "ar": "الـ attention يخلي النموذج يركز على الأجزاء المهمة من الجملة لكل كلمة، بدل ما يعاملها كلها بنفس الأهمية.",
   "tip": "attention = focus on relevant parts",
   "wrong": {
    "3": "هذا شغل الـ embedding."
   }
  }
 },
 {
  "id": "v27",
  "src": "verified95",
  "topic": "data",
  "q": "Which tool would you use to select training data with specific keywords?",
  "options": [
   "ActionScript",
   "Tableau dashboard",
   "JSON parser",
   "Regular expression filter"
  ],
  "correct": [
   3
  ],
  "group": "regex",
  "e": {
   "ar": "الـ regular expression (regex) نمط بحث يطابق كلمات محددة، فتقدر تفلتر النصوص اللي فيها كلمة معينة.",
   "tip": "keywords = regex",
   "wrong": {
    "2": "الـ JSON parser يقرأ صيغة JSON بس، وما يبحث عن كلمات."
   }
  }
 },
 {
  "id": "v28",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which model deployment framework is used to deploy an NLP project, especially for high-performance inference in production environments?",
  "options": [
   "NVIDIA DeepStream",
   "HuggingFace",
   "NeMo",
   "NVIDIA Triton"
  ],
  "correct": [
   3
  ],
  "group": "triton",
  "e": {
   "ar": "الـ Triton مخصص لتشغيل النماذج في الإنتاج بأداء عالي. الـ NeMo للبناء والـ training، والـ DeepStream للفيديو.",
   "tip": "inference + production = Triton",
   "wrong": {
    "0": "الـ DeepStream لتحليل الفيديو.",
    "1": "الـ HuggingFace مكتبة ومنصة نماذج.",
    "2": "الـ NeMo لبناء وتخصيص النماذج، مو سيرفر التشغيل."
   }
  }
 },
 {
  "id": "v29",
  "src": "verified95",
  "topic": "python",
  "q": "In the context of machine learning model deployment, how can Docker be utilized to enhance the process?",
  "options": [
   "To automatically generate features for machine learning models.",
   "To provide a consistent environment for model training and inference.",
   "To reduce the computational resources needed for training models.",
   "To directly increase the accuracy of machine learning models."
  ],
  "correct": [
   1
  ],
  "group": "container",
  "e": {
   "ar": "الـ Docker يحط الكود مع مكتباته في container، فيشتغل بنفس الطريقة على أي جهاز.",
   "tip": "Docker = consistent environment"
  }
 },
 {
  "id": "v30",
  "src": "verified95",
  "topic": "eval",
  "q": "You have developed a deep learning model for a recommendation system. You want to evaluate the performance of the model using A/B testing. What is the rationale for using A/B testing with deep learning model performance?",
  "options": [
   "A/B testing allows for a controlled comparison between two versions of the model, helping to identify the version that performs better.",
   "A/B testing methodologies integrate rationale and technical commentary from the designers of the deep learning model.",
   "A/B testing ensures that the deep learning model is robust and can handle different variations of input data.",
   "A/B testing helps in collecting comparative latency data to evaluate the performance of the deep learning model."
  ],
  "correct": [
   0
  ],
  "group": "ab",
  "e": {
   "ar": "الـ A/B testing مقارنة مضبوطة بين نسختين على مستخدمين فعليين عشان تعرف أيهم أحسن.",
   "tip": "rationale for A/B = controlled comparison",
   "wrong": {
    "3": "ممكن تقيس الـ latency، لكنه مو السبب الأساسي."
   }
  }
 },
 {
  "id": "v31",
  "src": "verified95",
  "topic": "eval",
  "q": "You have access to training data but no access to test data. What evaluation method can you use to assess the performance of your AI model?",
  "options": [
   "Cross-validation",
   "Randomized controlled trial",
   "Average entropy approximation",
   "Greedy decoding"
  ],
  "correct": [
   0
  ],
  "group": "cv",
  "e": {
   "ar": "الـ cross-validation يقسم بيانات الـ training إلى k أجزاء، وكل مرة يدرب على بعضها ويختبر على الباقي. فيعطيك تقييم حتى لو ما عندك test set.",
   "tip": "no test data = cross-validation",
   "wrong": {
    "3": "الـ greedy decoding طريقة توليد، مو تقييم."
   }
  }
 },
 {
  "id": "v32",
  "src": "verified95",
  "topic": "data",
  "q": "What is a Tokenizer in Large Language Models (LLM)?",
  "options": [
   "A method to remove stop words and punctuation marks from text data.",
   "A machine learning algorithm that predicts the next word/token in a sequence of text.",
   "A tool used to split text into smaller units called tokens for analysis and processing.",
   "A technique used to convert text data into numerical representations called tokens for machine learning."
  ],
  "correct": [
   2
  ],
  "group": "tokenize",
  "e": {
   "ar": "الـ tokenizer أداة تقسم النص لوحدات اسمها tokens عشان النموذج يعالجها.",
   "tip": "tokenizer = tool that splits",
   "wrong": {
    "1": "هذا وصف الـ language model.",
    "3": "الـ tokens أجزاء نص، وتمثيلها بالأرقام خطوة بعدها. هذا الخيار فخ."
   }
  }
 },
 {
  "id": "v33",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What is the main difference between forward diffusion and reverse diffusion in diffusion models of Generative AI?",
  "options": [
   "Forward diffusion focuses on generating a sample from a given noise vector, while reverse diffusion reverses the process by estimating the latent space representation of a given sample.",
   "Forward diffusion uses feed-forward networks, while reverse diffusion uses recurrent networks.",
   "Forward diffusion uses bottom-up processing, while reverse diffusion uses top-down processing to generate samples from noise vectors.",
   "Forward diffusion focuses on progressively injecting noise into data, while reverse diffusion focuses on generating new samples from the given noise vectors."
  ],
  "correct": [
   3
  ],
  "group": "diffusion",
  "e": {
   "ar": "الـ forward diffusion يضيف noise للصورة شوي شوي لين تصير تشويش. الـ reverse يتعلم يشيل الـ noise ويطلع صورة جديدة.",
   "tip": "forward = يخرّب بالـ noise، reverse = يولّد",
   "wrong": {
    "0": "هذا الخيار عاكس الأدوار."
   }
  }
 },
 {
  "id": "v34",
  "src": "verified95",
  "topic": "python",
  "q": "Which of the following is a key characteristic of Rapid Application Development (RAD)?",
  "options": [
   "Iterative prototyping with active user involvement.",
   "Extensive upfront planning before any development.",
   "Linear progression through predefined project phases.",
   "Minimal user feedback during the development process."
  ],
  "correct": [
   0
  ],
  "group": "rad",
  "e": {
   "ar": "الـ RAD يعتمد على نماذج أولية سريعة (prototypes) تتكرر وتتعدل مع رأي المستخدمين.",
   "tip": "Rapid = iterative prototyping + users",
   "wrong": {
    "1": "التخطيط الطويل في البداية أسلوب Waterfall.",
    "2": "المراحل الخطية أسلوب Waterfall."
   }
  }
 },
 {
  "id": "v35",
  "src": "verified95",
  "topic": "eval",
  "q": "Which metric is commonly used to evaluate machine-translation models?",
  "options": [
   "F1 Score",
   "BLEU score",
   "ROUGE score",
   "Perplexity"
  ],
  "correct": [
   1
  ],
  "group": "mt",
  "e": {
   "ar": "مقياس الترجمة الآلية المعروف هو BLEU: يقارن n-grams بين ترجمة النموذج وترجمة بشرية مرجعية.",
   "tip": "translation = BLEU، summarization = ROUGE",
   "wrong": {
    "0": "الـ F1 للتصنيف.",
    "2": "الـ ROUGE للتلخيص.",
    "3": "الـ perplexity يقيس ثقة نموذج اللغة في توقع الكلمة الجاية."
   }
  },
  "note": "ملف الـ95 معلّم ROUGE وهذا غلط. صححته إلى BLEU، وملفك الأول (سؤال 48) وسؤال 21 في نفس الملف يأكدون هذا."
 },
 {
  "id": "v36",
  "src": "verified95",
  "topic": "prompt",
  "q": "Which of the following prompt engineering techniques is most effective for improving an LLM's performance on multi-step reasoning tasks?",
  "options": [
   "Retrieval-augmented generation without context",
   "Few-shot prompting with unrelated examples.",
   "Zero-shot prompting with detailed task descriptions.",
   "Chain-of-thought prompting with explicit intermediate steps."
  ],
  "correct": [
   3
  ],
  "group": "cot",
  "e": {
   "ar": "الـ chain-of-thought يطلب من النموذج يكتب خطوات التفكير قبل الجواب، وهذا يحسن المسائل متعددة الخطوات.",
   "tip": "multi-step reasoning = chain-of-thought",
   "wrong": {
    "1": "أمثلة ما لها علاقة (unrelated) تضر.",
    "2": "الـ zero-shot أضعف في المسائل متعددة الخطوات."
   }
  }
 },
 {
  "id": "v37",
  "src": "verified95",
  "topic": "prompt",
  "q": "What is the purpose of few-shot learning in prompt engineering?",
  "options": [
   "To give a model some examples",
   "To train a model from scratch",
   "To optimize hyperparameters",
   "To fine-tune a model on a massive dataset"
  ],
  "correct": [
   0
  ],
  "group": "fewshot",
  "e": {
   "ar": "الـ few-shot يعني تحط أمثلة قليلة داخل الـ prompt، والنموذج يقلد النمط بدون أي training.",
   "tip": "few-shot = few examples",
   "wrong": {
    "3": "هذا fine-tuning."
   }
  }
 },
 {
  "id": "v38",
  "src": "verified95",
  "topic": "data",
  "q": "When fine-tuning an LLM for a specific application, why is it essential to perform exploratory data analysis (EDA) on the new training dataset?",
  "options": [
   "To uncover patterns and anomalies in the dataset",
   "To select the appropriate learning rate for the model",
   "To assess the computing resources required for fine-tuning",
   "To determine the optimum number of layers in the neural network"
  ],
  "correct": [
   0
  ],
  "group": "eda",
  "e": {
   "ar": "الـ EDA يخليك تفهم البيانات قبل الـ training: الأنماط، القيم الشاذة، الأخطاء، وتوازن الفئات.",
   "tip": "EDA = patterns and anomalies"
  }
 },
 {
  "id": "v39",
  "src": "verified95",
  "topic": "transformer",
  "q": "In the Transformer architecture, which of the following statements about the Q (query), K (key), and V (value) matrices is correct?",
  "options": [
   "Q, K, and V are randomly initialized weight matrices used for positional encoding.",
   "K is responsible for computing the attention scores between the query and key vectors.",
   "Q represents the query vector used to retrieve relevant information from the input sequence.",
   "V is used to calculate the positional embeddings for each token in the input sequence."
  ],
  "correct": [
   2
  ],
  "group": "qkv",
  "e": {
   "ar": "الـ Query هو «وش أدور عليه؟»، والـ Key هو «وش عندي؟»، والـ Value هي المعلومة نفسها. نقارن Q مع K فتطلع الأوزان، ثم نجمع V بناءً عليها.",
   "tip": "Q = سؤال، K = عنوان، V = محتوى",
   "wrong": {
    "0": "ما لها علاقة بالـ positional encoding.",
    "1": "النتيجة تجي من Q مع K سوا، مو K لحاله."
   }
  }
 },
 {
  "id": "v40",
  "src": "verified95",
  "topic": "transformer",
  "q": "In the context of transformer-based large language models, how does the use of layer normalization mitigate the challenges associated with training deep neural networks?",
  "options": [
   "It reduces the computational complexity by normalizing the input embeddings.",
   "It stabilizes training by normalizing the inputs to each layer, reducing internal covariate shift.",
   "It increases the model’s capacity by adding additional parameters to each layer.",
   "It replaces the attention mechanism to improve sequence processing efficiency."
  ],
  "correct": [
   1
  ],
  "group": "layernorm",
  "e": {
   "ar": "الـ layer normalization يخلي مدخلات كل طبقة في مدى ثابت، فالـ training يصير مستقر حتى مع طبقات كثيرة.",
   "tip": "normalization = stabilizes",
   "wrong": {
    "3": "ما يستبدل الـ attention، يشتغل معه."
   }
  }
 },
 {
  "id": "v41",
  "src": "verified95",
  "topic": "prompt",
  "q": "When designing prompts for a large language model to perform a complex reasoning task, such as solving a multi-step mathematical problem, which advanced prompt engineering technique is most effective in ensuring robust performance across diverse inputs?",
  "options": [
   "Zero-shot prompting with a generic task description.",
   "Few-shot prompting with randomly selected examples.",
   "Chain-of-thought prompting with step-by-step reasoning examples.",
   "Retrieval-augmented generation with external mathematical databases."
  ],
  "correct": [
   2
  ],
  "group": "cot",
  "e": {
   "ar": "المسائل الرياضية متعددة الخطوات تحتاج chain-of-thought مع أمثلة توضح الحل خطوة خطوة.",
   "tip": "math / multi-step = chain-of-thought",
   "wrong": {
    "1": "الأمثلة العشوائية ما تعلم طريقة الحل.",
    "3": "الـ RAG يجيب معلومات، وما يعلم التفكير بالخطوات."
   }
  }
 },
 {
  "id": "v42",
  "src": "verified95",
  "topic": "alignment",
  "q": "In the development of trustworthy AI systems, what is the primary purpose of implementing red-teaming exercises during the alignment process of large language models?",
  "options": [
   "To optimize the model’s inference speed for production deployment.",
   "To identify and mitigate potential biases, safety risks, and harmful outputs.",
   "To increase the model’s parameter count for better performance.",
   "To automate the collection of training data for fine-tuning."
  ],
  "correct": [
   1
  ],
  "group": "redteam",
  "e": {
   "ar": "الـ red-teaming يعني ناس يحاولون يكسرون النموذج عمداً عشان نكتشف التحيز والمخاطر قبل المستخدمين.",
   "tip": "red team = attack to find risks"
  }
 },
 {
  "id": "v43",
  "src": "verified95",
  "topic": "nvidia",
  "q": "When using NVIDIA RAPIDS to accelerate data preprocessing for an LLM fine-tuning pipeline, which specific feature of RAPIDS cuDF enables faster data manipulation compared to traditional CPU-based Pandas?",
  "options": [
   "Automatic parallelization of Python code across CPU cores.",
   "GPU-accelerated columnar data processing with zero-copy memory access.",
   "Integration with cloud-based storage for distributed data access.",
   "Conversion of Pandas DataFrames to SQL tables for faster querying."
  ],
  "correct": [
   1
  ],
  "group": "cudf",
  "e": {
   "ar": "الـ cuDF يخزن الجداول بالأعمدة في ذاكرة الـ GPU ويعالجها بالتوازي. والـ zero-copy يقلل نسخ البيانات بين المكتبات.",
   "tip": "cuDF = GPU + columnar",
   "wrong": {
    "0": "التوازي على أنوية الـ CPU مو شغل RAPIDS."
   }
  }
 },
 {
  "id": "v44",
  "src": "verified95",
  "topic": "eval",
  "q": "In the context of evaluating a fine-tuned LLM for a text classification task, which experimental design technique ensures robust performance estimation when dealing with imbalanced datasets?",
  "options": [
   "Single hold-out validation with a fixed test set.",
   "Stratified k-fold cross-validation.",
   "Bootstrapping with random sampling.",
   "Grid search for hyperparameter tuning."
  ],
  "correct": [
   1
  ],
  "group": "strat",
  "e": {
   "ar": "الـ stratified k-fold يحافظ على نفس نسبة كل فئة في كل جزء. لو عندك فئة نادرة تضمن وجودها في كل اختبار.",
   "tip": "imbalanced = stratified",
   "wrong": {
    "0": "تقسيم واحد ممكن يطلع فيه الفئة النادرة قليلة جداً.",
    "3": "الـ grid search لاختيار hyperparameters."
   }
  }
 },
 {
  "id": "v45",
  "src": "verified95",
  "topic": "data",
  "q": "When preprocessing text data for an LLM fine-tuning task, why is it critical to apply subword tokenization (e.g., Byte-Pair Encoding) instead of word-based tokenization for handling rare or out-of-vocabulary words?",
  "options": [
   "Subword tokenization reduces the model’s computational complexity by eliminating embeddings.",
   "Subword tokenization creates a fixed-size vocabulary to prevent memory overflow.",
   "Subword tokenization breaks words into smaller units, enabling the model to generalize to unseen words.",
   "Subword tokenization removes punctuation and special characters to simplify text input."
  ],
  "correct": [
   2
  ],
  "group": "subword",
  "e": {
   "ar": "الـ BPE يقسم الكلمة الغريبة لأجزاء معروفة، مثل un + believ + able. فالنموذج يقدر يتعامل مع كلمات ما شافها.",
   "tip": "rare / OOV = subword",
   "wrong": {
    "1": "حجم الـ vocabulary ثابت فعلاً، لكن الهدف مو منع overflow."
   }
  }
 },
 {
  "id": "v46",
  "src": "verified95",
  "topic": "eval",
  "q": "When designing an experiment to compare the performance of two LLMs on a question-answering task, which statistical test is most appropriate to determine if the difference in their accuracy is significant, assuming the data follows a normal distribution?",
  "options": [
   "Chi-squared test",
   "Paired t-test",
   "Mann-Whitney U test",
   "ANOVA test"
  ],
  "correct": [
   1
  ],
  "group": "ttest",
  "e": {
   "ar": "نختبر النموذجين على نفس الأسئلة، فالنتائج مرتبطة (paired)، والتوزيع طبيعي. هذا بالضبط استخدام الـ paired t-test.",
   "tip": "two models + normal + same data = paired t-test",
   "wrong": {
    "0": "الـ chi-squared للبيانات الفئوية.",
    "2": "الـ Mann-Whitney لما التوزيع مو طبيعي.",
    "3": "الـ ANOVA لثلاث مجموعات أو أكثر."
   }
  }
 },
 {
  "id": "v47",
  "src": "verified95",
  "topic": "nvidia",
  "q": "In the context of developing an AI application using NVIDIA’s NGC containers, how does the use of containerized environments enhance the reproducibility of LLM training and deployment workflows?",
  "options": [
   "Containers automatically optimize the model’s hyperparameters for better performance.",
   "Containers encapsulate dependencies and configurations, ensuring consistent execution across systems.",
   "Containers reduce the model’s memory footprint by compressing the neural network.",
   "Containers enable direct access to GPU hardware without driver installation."
  ],
  "correct": [
   1
  ],
  "group": "ngc",
  "e": {
   "ar": "الـ NGC containers من NVIDIA فيها كل المكتبات والإعدادات بنسخ محددة، فنفس التجربة تطلع نفس البيئة على أي جهاز.",
   "tip": "container = encapsulate dependencies",
   "wrong": {
    "3": "الـ driver لازم يكون متثبت على الجهاز نفسه."
   }
  }
 },
 {
  "id": "v48",
  "src": "verified95",
  "topic": "python",
  "q": "Which feature of the HuggingFace Transformers library makes it particularly suitable for fine-tuning large language models on NVIDIA GPUs?",
  "options": [
   "Built-in support for CPU-based data preprocessing pipelines.",
   "Seamless integration with PyTorch and TensorRT for GPU-accelerated training and inference.",
   "Automatic conversion of models to ONNX format for cross-platform deployment.",
   "Simplified API for classical machine learning algorithms like SVM."
  ],
  "correct": [
   1
  ],
  "group": "hf",
  "e": {
   "ar": "مكتبة Transformers تشتغل مباشرة مع PyTorch للـ training على GPU، وفيه تكامل مع TensorRT لتسريع التشغيل.",
   "tip": "NVIDIA GPUs = PyTorch + TensorRT",
   "wrong": {
    "2": "التحويل لـ ONNX ممكن، لكنه مو تلقائي ولا هو سبب ملاءمتها للـ fine-tuning."
   }
  }
 },
 {
  "id": "v49",
  "src": "verified95",
  "topic": "nvidia",
  "q": "When deploying an LLM using NVIDIA Triton Inference Server for a real-time chatbot application, which optimization technique is most effective for reducing latency while maintaining high throughput?",
  "options": [
   "Increasing the model’s parameter count to improve response quality.",
   "Enabling dynamic batching to process multiple requests simultaneously.",
   "Reducing the input sequence length to minimize token processing.",
   "Switching to a CPU-based inference engine for better scalability."
  ],
  "correct": [
   1
  ],
  "group": "dynbatch",
  "e": {
   "ar": "الـ dynamic batching في Triton يجمع الطلبات اللي توصل في وقت قريب ويعالجها مع بعض، فيستغل الـ GPU أحسن.",
   "tip": "Triton + throughput = dynamic batching",
   "wrong": {
    "2": "تقصير المدخلات ممكن يسرع، لكنه يضيع معلومات وما هو تحسين في السيرفر.",
    "3": "الـ CPU أبطأ للـ LLM."
   }
  }
 },
 {
  "id": "v50",
  "src": "verified95",
  "topic": "data",
  "q": "In the context of preparing a multilingual dataset for fine-tuning an LLM, which preprocessing technique is most effective for handling text from diverse scripts (e.g., Latin, Cyrillic, Devanagari) to ensure consistent model performance?",
  "options": [
   "Normalizing all text to a single script using transliteration.",
   "Applying Unicode normalization to standardize character encodings.",
   "Removing all non-Latin characters to simplify the input.",
   "Converting text to phonetic representations for cross-lingual alignment."
  ],
  "correct": [
   1
  ],
  "group": "unicode",
  "e": {
   "ar": "نفس الحرف ممكن ينكتب بأكثر من ترميز. الـ Unicode normalization يوحدها، فالـ tokenizer ما يعتبرها حروف مختلفة.",
   "tip": "diverse scripts = Unicode",
   "wrong": {
    "0": "الـ transliteration يضيع معلومات من اللغة الأصلية.",
    "2": "حذف الحروف غير اللاتينية يحذف لغات كاملة."
   }
  }
 },
 {
  "id": "v51",
  "src": "verified95",
  "topic": "transformer",
  "q": "In transformer-based LLMs, how does the use of multi-head attention improve model performance compared to single-head attention, particularly for complex NLP tasks?",
  "options": [
   "Multi-head attention reduces the model’s memory footprint by sharing weights across heads.",
   "Multi-head attention allows the model to focus on multiple aspects of the input sequence simultaneously.",
   "Multi-head attention eliminates the need for positional encodings in the input sequence.",
   "Multi-head attention simplifies the training process by reducing the number of parameters."
  ],
  "correct": [
   1
  ],
  "group": "multihead",
  "e": {
   "ar": "كل head يركز على علاقة مختلفة، مثلاً واحد على القواعد وواحد على المعنى، ثم تنجمع النتائج.",
   "tip": "multi-head = multiple aspects simultaneously",
   "wrong": {
    "2": "الـ positional encoding باقي مطلوب."
   }
  }
 },
 {
  "id": "v52",
  "src": "verified95",
  "topic": "rag",
  "q": "Which of the following best describes Word2vec?",
  "options": [
   "A programming language used to build artificial intelligence models.",
   "A statistical technique used to analyze word frequency in a text corpus.",
   "A deep learning algorithm used to generate word embeddings from text data.",
   "A database management system designed for storing and querying word data."
  ],
  "correct": [
   2
  ],
  "group": "word2vec",
  "e": {
   "ar": "الـ Word2vec شبكة عصبية بسيطة تحول كل كلمة لمتجه أرقام، والكلمات المتشابهة تطلع متجهاتها قريبة.",
   "tip": "word → vec = embeddings",
   "wrong": {
    "1": "عد تكرار الكلمات أقرب لـ TF-IDF."
   }
  }
 },
 {
  "id": "v53",
  "src": "verified95",
  "topic": "transformer",
  "q": "In the context of language models, what does an autoregressive model predict?",
  "options": [
   "The probability of the next token in a text given the previous tokens.",
   "The probability of the next token using a Monte Carlo sampling of past tokens.",
   "The next token solely using recurrent network or LSTM cells.",
   "The probability of the next token by looking at the previous and future input tokens."
  ],
  "correct": [
   0
  ],
  "group": "autoreg",
  "e": {
   "ar": "الـ autoregressive يتوقع الـ token الجاي من اللي قبله بس، ثم يضيفه ويكرر. كذا يشتغل GPT.",
   "tip": "autoregressive = next given previous",
   "wrong": {
    "2": "ما يشترط RNN أو LSTM.",
    "3": "اللي يشوف قبل وبعد هو BERT (bidirectional)."
   }
  }
 },
 {
  "id": "v54",
  "src": "verified95",
  "topic": "transformer",
  "q": "In large-language models, what is the purpose of the attention mechanism?",
  "options": [
   "To measure the importance of the words in the output sequence.",
   "To determine the order in which words are generated.",
   "To capture the order of the words in the input sequence.",
   "To assign weights to each word in the input sequence."
  ],
  "correct": [
   3
  ],
  "group": "attn",
  "e": {
   "ar": "الـ attention يعطي كل كلمة في المدخلات وزن حسب أهميتها للكلمة الحالية.",
   "tip": "attention = assign weights to input",
   "wrong": {
    "0": "الأوزان على input، مو output.",
    "2": "الترتيب شغل الـ positional encoding."
   }
  }
 },
 {
  "id": "v55",
  "src": "verified95",
  "topic": "transformer",
  "q": "In the transformer architecture, what is the purpose of positional encoding?",
  "options": [
   "To remove redundant information from the input sequence.",
   "To encode the semantic meaning of each token in the input sequence.",
   "To add information about the order of each token in the input sequence.",
   "To encode the importance of each token in the input sequence."
  ],
  "correct": [
   2
  ],
  "group": "posenc",
  "e": {
   "ar": "الـ positional encoding يضيف معلومة مكان كل token، لأن الـ attention لحاله ما يعرف الترتيب.",
   "tip": "position = order",
   "wrong": {
    "1": "المعنى شغل الـ embeddings.",
    "3": "الأهمية شغل الـ attention."
   }
  }
 },
 {
  "id": "v56",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "Which technique is designed to train a deep learning model by adjusting the weights of the neural network based on the error between the predicted and actual outputs?",
  "options": [
   "Gradient Boosting",
   "Principal Component Analysis",
   "K-means Clustering",
   "Backpropagation"
  ],
  "correct": [
   3
  ],
  "group": "backprop",
  "e": {
   "ar": "الـ backpropagation يحسب الخطأ بين التوقع والصح، ويرجع للخلف يحسب كم كل وزن ساهم فيه، ثم تتعدل الأوزان.",
   "tip": "error + weights = backpropagation",
   "wrong": {
    "0": "الـ gradient boosting يجمع decision trees.",
    "1": "الـ PCA لتقليل الأبعاد.",
    "2": "الـ K-means للتجميع."
   }
  }
 },
 {
  "id": "v57",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What is a foundation model in the context of Large Language Models (LLMs)?",
  "options": [
   "A model that sets the state-of-the-art results for any of the tasks that compose the General Language Understanding Evaluation (GLUE) benchmark.",
   "Any model trained on vast quantities of data at scale whose goal is to serve as a starter that can be adapted to a variety of downstream tasks.",
   "Any model validated by the artificial intelligence safety institute as the foundation for building transformer-based applications.",
   "Any model based on the foundation paper \"Attention is all you need,\" that uses recurrent neural networks and convolution layers."
  ],
  "correct": [
   1
  ],
  "group": "foundation",
  "e": {
   "ar": "الـ foundation model trained على كمية ضخمة من البيانات، وتستخدمه كأساس وتكيفه لمهام كثيرة.",
   "tip": "foundation = أساس لمهام كثيرة (downstream)",
   "wrong": {
    "3": "ورقة Attention تخلت عن RNN والـ convolution أصلاً."
   }
  }
 },
 {
  "id": "v58",
  "src": "verified95",
  "topic": "transformer",
  "q": "Why is layer normalization important in transformer architectures?",
  "options": [
   "To enhance the model's ability to generalize to new data.",
   "To compress the model size for efficient storage.",
   "To stabilize the learning process by adjusting the inputs across the features.",
   "To encode positional information within the sequence."
  ],
  "correct": [
   2
  ],
  "group": "layernorm",
  "e": {
   "ar": "الـ layer norm يعدل القيم على مستوى الـ features لكل مثال، فالتعلم يصير مستقر.",
   "tip": "layer norm = stabilize across features",
   "wrong": {
    "3": "هذا positional encoding."
   }
  }
 },
 {
  "id": "v59",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What do we usually refer to as generative AI?",
  "options": [
   "A branch of artificial intelligence that focuses on creating models that can generate new and original data.",
   "A branch of artificial intelligence that focuses on auto generation of models for classification.",
   "A branch of artificial intelligence that focuses on improving the efficiency of existing models.",
   "A branch of artificial intelligence that focuses on analyzing and interpreting existing data."
  ],
  "correct": [
   0
  ],
  "group": "genai",
  "e": {
   "ar": "الـ generative AI ينتج محتوى جديد: نص، صورة، صوت، كود.",
   "tip": "generative = generate new data",
   "wrong": {
    "3": "التحليل شغل الـ AI التقليدي."
   }
  }
 },
 {
  "id": "v60",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "Which of the following is an activation function used in neural networks?",
  "options": [
   "Sigmoid function",
   "K-means clustering function",
   "Mean Squared Error function",
   "Diffusion function"
  ],
  "correct": [
   0
  ],
  "group": "relu",
  "e": {
   "ar": "الـ sigmoid دالة تفعيل تطلع قيمة بين 0 و1. الـ activation functions تضيف non-linearity للشبكة.",
   "tip": "activation = sigmoid / ReLU / GELU / tanh",
   "wrong": {
    "1": "الـ K-means خوارزمية تجميع.",
    "2": "الـ MSE دالة خسارة (loss)."
   }
  }
 },
 {
  "id": "v61",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "In ML applications, which machine learning algorithm is commonly used for creating new data based on existing data?",
  "options": [
   "Decision tree",
   "Support vector machine",
   "Generative adversarial network",
   "K-means clustering"
  ],
  "correct": [
   2
  ],
  "group": "gan",
  "e": {
   "ar": "الـ GAN فيه شبكتين: generator يصنع بيانات مزيفة، و discriminator يحاول يكشفها. المنافسة تخلي الناتج واقعي.",
   "tip": "creating new data = GAN"
  }
 },
 {
  "id": "v62",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What statement best describes the diffusion models in generative AI?",
  "options": [
   "Diffusion models are probabilistic generative models that progressively inject noise into data, then learn to reverse this process for sample generation.",
   "Diffusion models are discriminative models that use gradient-based optimization algorithms to classify data points.",
   "Diffusion models are unsupervised models that use clustering algorithms to group similar data points together.",
   "Diffusion models are generative models that use a transformer architecture to learn the underlying probability distribution of the data."
  ],
  "correct": [
   0
  ],
  "group": "diffusion",
  "e": {
   "ar": "الـ diffusion models تضيف noise تدريجياً ثم تتعلم تعكس العملية عشان تولد عينات جديدة.",
   "tip": "diffusion = noise ثم reverse",
   "wrong": {
    "1": "هي generative، مو discriminative.",
    "3": "الوصف الأساسي هو الـ noise، والـ transformer مو شرط."
   }
  }
 },
 {
  "id": "v63",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What is the main consequence of the scaling law in deep learning for real-world applications?",
  "options": [
   "With more data, it is possible to exceed the irreducible error region.",
   "The best performing model can be established even in the small data region.",
   "Small and medium error regions can approach the results of the big data region.",
   "In the power-law region, with more data it is possible to achieve better results."
  ],
  "correct": [
   3
  ],
  "group": "scaling",
  "e": {
   "ar": "قوانين الـ scaling تقول إن الخطأ ينزل بشكل متوقع مع زيادة البيانات، وهذا في منطقة الـ power-law.",
   "tip": "scaling law = more data → better (power-law)",
   "wrong": {
    "0": "الـ irreducible error ما يتجاوزه أحد، حتى مع بيانات أكثر."
   }
  }
 },
 {
  "id": "v64",
  "src": "verified95",
  "topic": "rag",
  "q": "In Natural Language Processing, there are a group of steps in problem formulation collectively known as word representations (also word embeddings). Which of the following are Deep Learning models that can be used to produce these representations for NLP tasks? (Choose two.)",
  "options": [
   "Word2vec",
   "WordNet",
   "Kubernetes",
   "TensorRT",
   "BERT"
  ],
  "correct": [
   0,
   4
  ],
  "group": "word2vec",
  "e": {
   "ar": "الـ Word2vec والـ BERT كلهم يطلعون embeddings. الـ Word2vec يعطي متجه ثابت للكلمة، والـ BERT يعطي متجه يتغير حسب السياق.",
   "tip": "embeddings = Word2vec + BERT",
   "wrong": {
    "1": "الـ WordNet قاموس علاقات كلمات، مو نموذج deep learning.",
    "3": "الـ TensorRT لتسريع التشغيل."
   }
  }
 },
 {
  "id": "v65",
  "src": "verified95",
  "topic": "nvidia",
  "q": "What is the purpose of the NVIDIA NeMo Toolkit?",
  "options": [
   "NeMo focuses on the morphology of a language by studying its words, and how they are formed.",
   "NeMo helps researchers to develop models that trade-off size with minimum loss impact.",
   "NeMo facilitates the creation of models for speech recognition and natural language understanding.",
   "NeMo helps researchers develop state-of-the-art models for computer vision based on convolutions."
  ],
  "correct": [
   2
  ],
  "group": "nemo",
  "e": {
   "ar": "الـ NeMo بدأ كأداة لبناء نماذج الصوت (speech recognition) وفهم اللغة، وتوسع للـ LLMs والـ generative AI.",
   "tip": "NeMo = speech + language models",
   "wrong": {
    "1": "تصغير الحجم أقرب لـ TensorRT.",
    "3": "الـ computer vision مو تركيز NeMo في هذا السؤال."
   }
  }
 },
 {
  "id": "v66",
  "src": "verified95",
  "topic": "finetune",
  "q": "Which of the following is a parameter-efficient fine-tuning approach that one can use to fine-tune LLMs in a memory-efficient fashion?",
  "options": [
   "TensorRT",
   "NeMo",
   "Chinchilla",
   "LoRA"
  ],
  "correct": [
   3
  ],
  "group": "lora",
  "e": {
   "ar": "الـ LoRA يجمّد أوزان النموذج ويدرب مصفوفات صغيرة بس، فيحتاج ذاكرة أقل بكثير.",
   "tip": "memory-efficient fine-tuning = LoRA",
   "wrong": {
    "1": "الـ NeMo إطار يدعم LoRA، لكنه مو الطريقة نفسها.",
    "2": "الـ Chinchilla نموذج مشهور بقوانين الـ scaling."
   }
  }
 },
 {
  "id": "v67",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which library is used to accelerate data preparation operations on the GPU?",
  "options": [
   "cuML",
   "XGBoost",
   "cuDF",
   "cuGraph"
  ],
  "correct": [
   2
  ],
  "group": "cudf",
  "e": {
   "ar": "الـ cuDF هو pandas على الـ GPU، لتجهيز وتنظيف الجداول.",
   "tip": "DF = DataFrame = data preparation",
   "wrong": {
    "0": "الـ cuML لخوارزميات machine learning.",
    "3": "الـ cuGraph للشبكات والعلاقات (graphs)."
   }
  }
 },
 {
  "id": "v68",
  "src": "verified95",
  "topic": "data",
  "q": "Why might stemming or lemmatizing text be considered a beneficial preprocessing step in the context of computing TF-IDF vectors for a corpus?",
  "options": [
   "It reduces the number of unique tokens by collapsing variant forms of a word into their root form, potentially decreasing noise in the data.",
   "It enhances the aesthetic appeal of the text, making it easier for readers to understand the document’s content.",
   "It increases the complexity of the dataset by introducing more unique tokens, enhancing the distinctiveness of each document.",
   "It guarantees an increase in the accuracy of TF-IDF vectors by ensuring more precise word usage distinction."
  ],
  "correct": [
   0
  ],
  "group": "stem",
  "e": {
   "ar": "الـ stemming والـ lemmatization يرجعون running و runs إلى run. فعدد الكلمات المختلفة يقل والـ TF-IDF يصير أنظف.",
   "tip": "stemming = أقل unique tokens",
   "wrong": {
    "3": "كلمة guarantees غالباً علامة خيار غلط."
   }
  }
 },
 {
  "id": "v69",
  "src": "verified95",
  "topic": "nvidia",
  "q": "You are using RAPIDS and Python for a data analysis project. Which pair of statements best explains how RAPIDS accelerates data science?",
  "options": [
   "RAPIDS enables on-GPU processing of computationally expensive calculations and minimizes CPU-GPU memory transfers.",
   "RAPIDS is a Python library that provides functions to accelerate the PCIe bus throughput via word- doubling.",
   "RAPIDS provides lossless compression of CPU-GPU memory transfers to speed up data analysis."
  ],
  "correct": [
   0
  ],
  "group": "rapids",
  "e": {
   "ar": "الـ RAPIDS يسوي الحسابات الثقيلة على الـ GPU ويخلي البيانات فيه، فما تروح وترجع للـ CPU كثير.",
   "tip": "RAPIDS = يبقى على GPU، أقل نقل"
  }
 },
 {
  "id": "v70",
  "src": "verified95",
  "topic": "data",
  "q": "When should one use data clustering and visualization techniques such as tSNE or UMAP?",
  "options": [
   "When there is a need to handle missing values and impute them in the dataset.",
   "When there is a need to perform regression analysis and predict continuous numerical values.",
   "When there is a need to reduce the dimensionality of the data and visualize the clusters in a lower-dimensional space.",
   "When there is a need to perform feature extraction and identify important variables in the dataset."
  ],
  "correct": [
   2
  ],
  "group": "tsne",
  "e": {
   "ar": "الـ t-SNE والـ UMAP ينزلون البيانات من أبعاد كثيرة إلى 2D أو 3D، فتقدر ترسمها وتشوف المجموعات.",
   "tip": "t-SNE / UMAP = reduce dimensions + visualize",
   "wrong": {
    "3": "الـ feature importance له طرق ثانية."
   }
  }
 },
 {
  "id": "v71",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following tasks is a primary application of XGBoost and cuML?",
  "options": [
   "Inspecting, cleansing, and transforming data",
   "Performing GPU-accelerated machine learning tasks",
   "Training deep learning models",
   "Data visualization and analysis"
  ],
  "correct": [
   1
  ],
  "group": "cuml",
  "e": {
   "ar": "الـ XGBoost والـ cuML يشغلون خوارزميات machine learning تقليدية على الـ GPU.",
   "tip": "ML = machine learning",
   "wrong": {
    "0": "تجهيز البيانات شغل cuDF.",
    "2": "الـ deep learning شغل PyTorch."
   }
  }
 },
 {
  "id": "v72",
  "src": "verified95",
  "topic": "data",
  "q": "In Exploratory Data Analysis (EDA) for Natural Language Understanding (NLU), which method is essential for understanding the contextual relationship between words in textual data?",
  "options": [
   "Computing the frequency of individual words to identify the most common terms in a text.",
   "Applying sentiment analysis to gauge the overall sentiment expressed in a text.",
   "Generating word clouds to visually represent word frequency and highlight key terms.",
   "Creating n-gram models to analyze patterns of word sequences like bigrams and trigrams."
  ],
  "correct": [
   3
  ],
  "group": "ngram",
  "e": {
   "ar": "الـ n-grams تشوف الكلمات المتجاورة مثل New York، فتعطيك سياق. عد الكلمات لحالها ما يبين العلاقات بينها.",
   "tip": "relationship between words = n-gram",
   "wrong": {
    "0": "التكرار الفردي بدون سياق.",
    "2": "الـ word cloud مجرد تكرار مرسوم."
   }
  }
 },
 {
  "id": "v73",
  "src": "verified95",
  "topic": "python",
  "q": "You are working with a data scientist on a project that involves analyzing and processing textual data to extract meaningful insights and patterns. There is not much time for experimentation and you need to choose a Python package for efficient text analysis and manipulation. Which Python package is best suited for the task?",
  "options": [
   "NumPy",
   "spaCy",
   "Pandas",
   "Matplotlib"
  ],
  "correct": [
   1
  ],
  "group": "spacy",
  "e": {
   "ar": "الـ spaCy مكتبة NLP جاهزة وسريعة: tokenization واستخراج أسماء وتحليل قواعد.",
   "tip": "text analysis = spaCy",
   "wrong": {
    "0": "الـ NumPy للمصفوفات.",
    "2": "الـ Pandas للجداول.",
    "3": "الـ Matplotlib للرسم."
   }
  }
 },
 {
  "id": "v74",
  "src": "verified95",
  "topic": "fundamentals",
  "q": "What is the correct order of steps in an ML project?",
  "options": [
   "Model evaluation, Data preprocessing, Model training, Data collection",
   "Model evaluation, Data collection, Data preprocessing, Model training",
   "Data preprocessing, Data collection, Model training, Model evaluation",
   "Data collection, Data preprocessing, Model training, Model evaluation"
  ],
  "correct": [
   3
  ],
  "group": "mlsteps",
  "e": {
   "ar": "تجمع البيانات، تنظفها، تدرب النموذج، ثم تقيمه.",
   "tip": "collect → preprocess → train → evaluate"
  }
 },
 {
  "id": "v75",
  "src": "verified95",
  "topic": "prompt",
  "q": "What is the prompt “Translate English to French: cheese =>” an example of?",
  "options": [
   "Few-shot learning",
   "Fine tuning a model",
   "One-shot learning",
   "Zero-shot learning"
  ],
  "correct": [
   3
  ],
  "group": "zeroshot",
  "e": {
   "ar": "الـ prompt فيه طلب بس بدون أي مثال محلول، فهو zero-shot. لو فيه مثال واحد محلول قبله صار one-shot.",
   "tip": "عد الأمثلة المحلولة: صفر = zero-shot",
   "wrong": {
    "2": "الـ one-shot يحتاج مثال واحد محلول مثل sea otter => loutre de mer."
   }
  }
 },
 {
  "id": "v76",
  "src": "verified95",
  "topic": "eval",
  "q": "Which metric is primarily used to evaluate the quality of the text generated by language models?",
  "options": [
   "Perplexity",
   "Precision",
   "Recall",
   "Accuracy"
  ],
  "correct": [
   0
  ],
  "group": "ppl",
  "e": {
   "ar": "الـ perplexity يقيس كم النموذج متفاجئ من النص. كل ما قل كان النموذج أحسن في توقع الكلمة الجاية.",
   "tip": "language model = perplexity (أقل = أحسن)",
   "wrong": {
    "3": "الـ accuracy للتصنيف."
   }
  }
 },
 {
  "id": "v77",
  "src": "verified95",
  "topic": "eval",
  "q": "In the field of AI experimentation, what is the GLUE benchmark used to evaluate performance of?",
  "options": [
   "AI models on speech recognition tasks.",
   "AI models on image recognition tasks.",
   "AI models on a range of natural language understanding tasks.",
   "AI models on reinforcement learning tasks."
  ],
  "correct": [
   2
  ],
  "group": "glue",
  "e": {
   "ar": "الـ GLUE مجموعة اختبارات لفهم اللغة (NLU) مثل المشاعر والتشابه والاستنتاج.",
   "tip": "GLUE: حرف L و U = Language Understanding"
  }
 },
 {
  "id": "v78",
  "src": "verified95",
  "topic": "transformer",
  "q": "Your company has upgraded from a legacy LLM model to a new model that allows for larger sequences and higher token limits. What is the most likely result of upgrading to the new model?",
  "options": [
   "The number of tokens is fixed for all existing language models, so there is no benefit to upgrading to higher token limits.",
   "The newer model allows for larger context, so the outputs will improve without increasing inference time overhead.",
   "The newer model allows the same context lengths, but the larger token limit will result in more comprehensive and longer outputs with more detail.",
   "The newer model allows larger context, so outputs will improve, but you will likely incur longer inference times."
  ],
  "correct": [
   3
  ],
  "group": "ctx",
  "e": {
   "ar": "السياق الأطول يخلي النموذج يشوف معلومات أكثر، لكن حساب الـ attention يزيد مع الطول فيصير أبطأ.",
   "tip": "larger context = أحسن + أبطأ",
   "wrong": {
    "1": "ما فيه زيادة سياق بدون زيادة وقت."
   }
  }
 },
 {
  "id": "v79",
  "src": "verified95",
  "topic": "eval",
  "q": "In evaluating the transformer model for translation tasks, what is a common approach to assess its performance?",
  "options": [
   "Analyzing the lexical diversity of the model’s translations compared to source texts.",
   "Comparing the model’s output with human-generated translations on a standard dataset.",
   "Evaluating the consistency of translation tone and style across different genres of text.",
   "Measuring the syntactic complexity of the model’s translations against a corpus of professional translations."
  ],
  "correct": [
   1
  ],
  "group": "mt",
  "e": {
   "ar": "نقارن ترجمة النموذج بترجمات بشرية على dataset قياسي، وهذا اللي يسويه BLEU.",
   "tip": "translation = compare to human reference"
  }
 },
 {
  "id": "v80",
  "src": "verified95",
  "topic": "eval",
  "q": "In the evaluation of Natural Language Processing (NLP) systems, what do ‘validity’ and ‘reliability’ imply regarding the selection of evaluation metrics?",
  "options": [
   "Validity involves the metric’s ability to predict future trends in data, and reliability refers to its capacity to integrate with multiple data sources.",
   "Validity ensures the metric accurately reflects the intended property to measure, while reliability ensures consistent results over repeated measurements.",
   "Validity is concerned with the metric’s computational cost, while reliability is about its applicability across different NLP platforms.",
   "Validity refers to the speed of metric computation, whereas reliability pertains to the metric’s performance in high-volume data processing."
  ],
  "correct": [
   1
  ],
  "group": "valid",
  "e": {
   "ar": "الـ validity: هل المقياس يقيس الشي الصح؟ الـ reliability: هل يعطي نفس النتيجة لو كررته؟",
   "tip": "validity = الصح، reliability = ثابت"
  }
 },
 {
  "id": "v81",
  "src": "verified95",
  "topic": "rag",
  "q": "What metrics would you use to evaluate the performance of a RAG workflow in terms of the accuracy of responses generated in relation to the input query? (Choose two.)",
  "options": [
   "Generator latency",
   "Retriever latency",
   "Tokens generated per second",
   "Response relevancy",
   "Context precision"
  ],
  "correct": [
   3,
   4
  ],
  "group": "ragmetrics",
  "e": {
   "ar": "السؤال عن دقة الجواب، فنحتاج response relevancy (هل الجواب يخص السؤال) و context precision (هل المقاطع المسترجعة مفيدة).",
   "tip": "accuracy = relevancy + precision، والباقي سرعة",
   "wrong": {
    "0": "الـ latency يقيس السرعة.",
    "1": "الـ latency يقيس السرعة.",
    "2": "الـ tokens per second يقيس السرعة."
   }
  }
 },
 {
  "id": "v82",
  "src": "verified95",
  "topic": "deploy",
  "q": "What is the Open Neural Network Exchange (ONNX) format used for?",
  "options": [
   "Representing deep learning models",
   "Reducing training time of neural networks",
   "Compressing deep learning models",
   "Sharing neural network literature"
  ],
  "correct": [
   0
  ],
  "group": "onnx",
  "e": {
   "ar": "الـ ONNX صيغة موحدة لتمثيل النماذج، فتنقل النموذج من PyTorch مثلاً إلى أداة ثانية.",
   "tip": "ONNX = exchange = تمثيل ونقل",
   "wrong": {
    "1": "ما له علاقة بوقت الـ training.",
    "2": "ما يضغط النموذج."
   }
  }
 },
 {
  "id": "v83",
  "src": "verified95",
  "topic": "nvidia",
  "q": "You are in need of customizing your LLM via prompt engineering, prompt learning, or parameter-efficient fine-tuning. Which framework helps you with all of these?",
  "options": [
   "NVIDIA TensorRT",
   "NVIDIA DALI",
   "NVIDIA Triton",
   "NVIDIA NeMo"
  ],
  "correct": [
   3
  ],
  "group": "nemo",
  "e": {
   "ar": "الـ NeMo يدعم كل طرق التخصيص: prompt engineering و prompt learning و PEFT مثل LoRA.",
   "tip": "customize LLM = NeMo",
   "wrong": {
    "0": "الـ TensorRT لتسريع التشغيل.",
    "1": "الـ DALI لتسريع تحميل ومعالجة الصور والفيديو والصوت.",
    "2": "الـ Triton لتشغيل النموذج في الإنتاج."
   }
  }
 },
 {
  "id": "v84",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following is a feature of the NVIDIA Triton Inference Server?",
  "options": [
   "Model quantization",
   "Dynamic batching",
   "Gradient clipping",
   "Model pruning"
  ],
  "correct": [
   1
  ],
  "group": "dynbatch",
  "e": {
   "ar": "الـ dynamic batching ميزة أساسية في Triton: يجمع الطلبات تلقائياً.",
   "tip": "Triton = dynamic batching",
   "wrong": {
    "0": "الـ quantization أقرب لـ TensorRT.",
    "2": "الـ gradient clipping للـ training، والـ Triton ما يدرب.",
    "3": "الـ pruning تصغير للنموذج، مو شغل السيرفر."
   }
  }
 },
 {
  "id": "v85",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following claims is correct about TensorRT and ONNX?",
  "options": [
   "TensorRT is used for model deployment and ONNX is used for model interchange.",
   "TensorRT is used for model deployment and ONNX is used for model creation.",
   "TensorRT is used for model creation and ONNX is used for model interchange.",
   "TensorRT is used for model creation and ONNX is used for model deployment."
  ],
  "correct": [
   0
  ],
  "group": "trtonnx",
  "e": {
   "ar": "تصدّر النموذج بصيغة ONNX (interchange)، ثم TensorRT يحسنه للتشغيل على GPU (deployment).",
   "tip": "ONNX = interchange، TensorRT = deployment"
  }
 },
 {
  "id": "v86",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following optimizations are provided by TensorRT? (Choose two.)",
  "options": [
   "Data augmentation",
   "Variable learning rate",
   "Multi-Stream Execution",
   "Layer Fusion",
   "Residual connections"
  ],
  "correct": [
   2,
   3
  ],
  "group": "trtopt",
  "e": {
   "ar": "الـ TensorRT يدمج الطبقات (layer fusion) عشان عمليات أقل، ويدعم multi-stream execution لمعالجة أكثر من مدخل بالتوازي.",
   "tip": "TensorRT = fusion + multi-stream + precision",
   "wrong": {
    "0": "الـ data augmentation قبل الـ training.",
    "1": "الـ learning rate للـ training بس.",
    "4": "الـ residual connections جزء من بنية النموذج."
   }
  }
 },
 {
  "id": "v87",
  "src": "verified95",
  "topic": "nvidia",
  "q": "What is the purpose of the NVIDIA NGC catalog?",
  "options": [
   "To provide a platform for testing and debugging software applications.",
   "To provide a platform for developers to collaborate and share software development projects.",
   "To provide a marketplace for buying and selling software development tools and resources.",
   "To provide a curated collection of GPU-optimized AI and data science software."
  ],
  "correct": [
   3
  ],
  "group": "ngc",
  "e": {
   "ar": "الـ NGC catalog مكان فيه containers ونماذج و SDKs جاهزة ومحسنة للـ GPU.",
   "tip": "NGC = GPU-optimized catalog",
   "wrong": {
    "2": "مو سوق بيع وشراء."
   }
  }
 },
 {
  "id": "v88",
  "src": "verified95",
  "topic": "data",
  "q": "Imagine you are training an LLM consisting of billions of parameters and your training dataset is significantly larger than the available RAM in your system. Which of the following would be an alternative?",
  "options": [
   "Using the GPU memory to extend the RAM capacity for storing the dataset and move the dataset in and out of the GPU, using the PCI bandwidth possibly.",
   "Using a memory-mapped file that allows the library to access and operate on elements of the dataset without needing to fully load it into memory.",
   "Discarding the excess of data and pruning the dataset to the capacity of the RAM, resulting in reduced latency during inference.",
   "Eliminating sentences that are syntactically different by semantically equivalent, possibly reducing the risk of the model hallucinating as it is trained to get to the point."
  ],
  "correct": [
   1
  ],
  "group": "mmap",
  "e": {
   "ar": "الـ memory-mapped file يخلي البرنامج يقرأ الجزء اللي يحتاجه من القرص بدون ما يحمل الملف كامل في الـ RAM.",
   "tip": "dataset أكبر من RAM = memory-mapped",
   "wrong": {
    "0": "ذاكرة الـ GPU عادة أصغر من الـ RAM أصلاً.",
    "2": "رمي البيانات خسارة."
   }
  }
 },
 {
  "id": "v89",
  "src": "verified95",
  "topic": "finetune",
  "q": "When implementing data parallel training, which of the following considerations needs to be taken into account?",
  "options": [
   "The model weights are synced across all processes/devices only at the end of every epoch.",
   "A master-worker method for syncing the weights across different processes is desirable due to its scalability.",
   "A ring all-reduce is an efficient algorithm for syncing the weights across different processes/devices.",
   "The model weights are kept independent for as long as possible increasing the model exploration."
  ],
  "correct": [
   2
  ],
  "group": "allreduce",
  "e": {
   "ar": "في data parallel كل GPU عنده نسخة ويحسب gradients. الـ ring all-reduce يوزع التجميع على شكل حلقة، فما فيه جهاز واحد يصير عنق زجاجة.",
   "tip": "data parallel sync = ring all-reduce",
   "wrong": {
    "0": "المزامنة كل خطوة، مو آخر الـ epoch.",
    "1": "الـ master يصير عنق زجاجة، فما يتوسع زين."
   }
  }
 },
 {
  "id": "v90",
  "src": "verified95",
  "topic": "alignment",
  "q": "“Hallucinations” is a term coined to describe when LLM models produce what?",
  "options": [
   "Outputs are only similar to the input data.",
   "Images from a prompt description.",
   "Correct sounding results that are wrong.",
   "Grammatically incorrect or broken outputs."
  ],
  "correct": [
   2
  ],
  "group": "halluc",
  "e": {
   "ar": "الـ hallucination كلام شكله صحيح وواثق، لكنه غلط أو مخترع.",
   "tip": "sounds correct but wrong",
   "wrong": {
    "3": "الجملة غالباً سليمة لغوياً، والمشكلة في المعلومة."
   }
  }
 },
 {
  "id": "v91",
  "src": "verified95",
  "topic": "nvidia",
  "q": "Which of the following options describes best the NeMo Guardrails platform?",
  "options": [
   "Ensuring scalability and performance of large language models in pre-training and inference.",
   "Developing and designing advanced machine learning models capable of interpreting and integrating various forms of data.",
   "Ensuring the ethical use of artificial intelligence systems by monitoring and enforcing compliance with predefined rules and regulations.",
   "Building advanced data factories for generative AI services in the context of language models."
  ],
  "correct": [
   2
  ],
  "group": "guardrails",
  "e": {
   "ar": "الـ NeMo Guardrails يحط قواعد تراقب مدخلات ومخرجات الـ LLM: يمنع مواضيع، ويوقف jailbreak، ويفلتر المحتوى.",
   "tip": "Guardrails = rules + safety",
   "wrong": {
    "0": "الأداء والتوسع شغل NeMo نفسه و TensorRT-LLM.",
    "3": "تجهيز البيانات شغل NeMo Curator."
   }
  }
 },
 {
  "id": "v92",
  "src": "verified95",
  "topic": "ethics",
  "q": "In the development of Trustworthy AI, what is the significance of ‘Certification’ as a principle?",
  "options": [
   "It ensures that AI systems are transparent in their decision-making processes.",
   "It requires AI systems to be developed with an ethical consideration for societal impacts.",
   "It involves verifying that AI models are fit for their intended purpose according to regional or industry-specific standards.",
   "It mandates that AI models comply with relevant laws and regulations specific to their deployment region and industry."
  ],
  "correct": [
   2
  ],
  "group": "cert",
  "e": {
   "ar": "الـ certification يتحقق إن النموذج مناسب لغرضه حسب معايير المنطقة أو القطاع.",
   "tip": "certification = standards + fit for purpose",
   "wrong": {
    "0": "هذي transparency.",
    "1": "هذي أقرب لـ accountability.",
    "3": "هذا legal compliance. الفخ هنا: laws مقابل standards."
   }
  }
 },
 {
  "id": "v93",
  "src": "verified95",
  "topic": "ethics",
  "q": "What is confidential computing?",
  "options": [
   "A technique for securing computer hardware and software from potential threats.",
   "A process for designing and applying AI systems in a manner that is explainable, fair, and verifiable.",
   "A technique for aligning the output of the AI models with human beliefs.",
   "A method for interpreting and integrating various forms of data in AI systems."
  ],
  "correct": [
   0
  ],
  "group": "confcomp",
  "e": {
   "ar": "الـ confidential computing يحمي البيانات وهي تحت المعالجة (data in use) داخل بيئة معزولة في الـ hardware. الخيار A هو الأقرب.",
   "tip": "confidential = secure hardware",
   "wrong": {
    "1": "هذا trustworthy AI.",
    "2": "هذا alignment."
   }
  }
 },
 {
  "id": "v94",
  "src": "verified95",
  "topic": "ethics",
  "q": "Which of the following principles are widely recognized for building trustworthy AI? (Choose two.)",
  "options": [
   "Conversational",
   "Low latency",
   "Privacy",
   "Scalability",
   "Nondiscrimination"
  ],
  "correct": [
   2,
   4
  ],
  "group": "principles",
  "e": {
   "ar": "مبادئ الـ trustworthy AI عند NVIDIA: privacy و safety and security و transparency و nondiscrimination.",
   "tip": "privacy + nondiscrimination + transparency + safety",
   "wrong": {
    "1": "الـ latency أداء.",
    "3": "الـ scalability أداء."
   }
  }
 },
 {
  "id": "v95",
  "src": "verified95",
  "topic": "ethics",
  "q": "How can Retrieval Augmented Generation (RAG) help developers to build a trustworthy AI system?",
  "options": [
   "RAG can enhance the security features of AI systems, ensuring confidential computing and encrypted traffic.",
   "RAG can improve the energy efficiency of AI systems, reducing their environmental impact and cooling requirements.",
   "RAG can align AI models with one another, improving the accuracy of AI systems through cross-checking.",
   "RAG can generate responses that cite reference material from an external knowledge base, ensuring transparency and verifiability."
  ],
  "correct": [
   3
  ],
  "group": "ragtrust",
  "e": {
   "ar": "الـ RAG يخلي الجواب مربوط بمصدر تقدر ترجع له وتتأكد، وهذي شفافية وقابلية تحقق.",
   "tip": "trust = cite + verify",
   "wrong": {
    "0": "التشفير موضوع ثاني."
   }
  }
 }
];
(function(g){for(const k in g)for(const n of g[k]){const q=(window.BANK||[]).find(x=>x.id==="b"+n);if(q)q.group=k}})({"posenc":[21],"rag":[49,86],"quant":[71,161,168],"augment":[79],"sysmsg":[47],"chunk":[85,84],"ab":[139],"transfer":[8],"triton":[143],"hf":[189],"tokenize":[114],"cosine":[83],"vanish":[10],"ngc":[],"encoder":[25],"attn":[19],"container":[174],"cot":[42],"fewshot":[40],"zeroshot":[41],"qkv":[34],"layernorm":[28],"redteam":[106],"subword":[116],"dynbatch":[148],"multihead":[22],"backprop":[5],"nemo":[142],"lora":[63,64],"ppl":[127],"guardrails":[107,146],"halluc":[109],"mt":[128],"bleurouge":[129],"explain":[177],"account":[186],"allreduce":[156],"kv":[32],"topp":[46],"dedup":[118,119],"drift":[172,173],"injection":[48]});
