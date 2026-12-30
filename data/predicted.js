window.PREDICTED=[
 {
  "id": "p1",
  "src": "predicted",
  "topic": "nvidia",
  "group": "pick",
  "q": "A team wants to customize a foundation model with LoRA and then align it. Which NVIDIA offering is designed for this?",
  "options": [
   "NVIDIA NeMo",
   "NVIDIA Triton Inference Server",
   "NVIDIA TensorRT",
   "NVIDIA DeepStream"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NeMo إطار NVIDIA لدورة حياة النموذج: تجهيز بيانات، training، تخصيص (PEFT / LoRA)، و alignment.",
   "tip": "customize / fine-tune / align = NeMo",
   "wrong": {
    "1": "الـ Triton يشغّل النموذج بعد ما يجهز، وما يدربه.",
    "2": "الـ TensorRT يسرّع الـ inference بس.",
    "3": "الـ DeepStream لتحليل الفيديو."
   }
  }
 },
 {
  "id": "p2",
  "src": "predicted",
  "topic": "nvidia",
  "group": "curator",
  "q": "You must clean, filter and deduplicate terabytes of raw text before pretraining. Which NeMo component fits best?",
  "options": [
   "NeMo Curator",
   "NeMo Guardrails",
   "NVIDIA NIM",
   "TensorRT-LLM"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NeMo Curator يجهز بيانات الـ training على نطاق كبير: فلترة الجودة، حذف المكرر، وتنظيف النص باستخدام الـ GPU.",
   "tip": "Curator = أمين متحف ينقّي = data curation",
   "wrong": {
    "1": "الـ Guardrails يحمي المحادثة وقت التشغيل.",
    "2": "الـ NIM لنشر النماذج.",
    "3": "لتسريع الـ inference."
   }
  }
 },
 {
  "id": "p3",
  "src": "predicted",
  "topic": "nvidia",
  "group": "guardrails",
  "q": "A support chatbot must refuse political topics and block jailbreak attempts at runtime. What should you add?",
  "options": [
   "NeMo Guardrails",
   "NeMo Curator",
   "NVIDIA DALI",
   "cuGraph"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NeMo Guardrails يحط قواعد قابلة للبرمجة بين المستخدم والـ LLM، فيمنع مواضيع معينة ويفلتر المدخلات والمخرجات.",
   "tip": "runtime + topics + safety = Guardrails",
   "wrong": {
    "1": "ينظف بيانات الـ training، مو المحادثة.",
    "2": "لتحميل ومعالجة الصور والفيديو والصوت.",
    "3": "لتحليل الشبكات والعلاقات."
   }
  }
 },
 {
  "id": "p4",
  "src": "predicted",
  "topic": "nvidia",
  "group": "colang",
  "q": "What is Colang used for in NeMo Guardrails?",
  "options": [
   "Defining conversational flows and guardrail logic",
   "Writing CUDA kernels",
   "Tokenizing multilingual text",
   "Storing vector embeddings"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Colang لغة بسيطة داخل NeMo Guardrails تكتب فيها مسار المحادثة: لو المستخدم سأل كذا، البوت يرد كذا.",
   "tip": "Colang = Conversation language",
   "wrong": {
    "1": "الـ CUDA kernels تنكتب بـ C++ أو Python.",
    "2": "هذا شغل الـ tokenizer.",
    "3": "هذا شغل الـ vector database."
   }
  }
 },
 {
  "id": "p5",
  "src": "predicted",
  "topic": "nvidia",
  "group": "rails",
  "q": "In NeMo Guardrails, which rail type filters the chunks fetched in a RAG pipeline before they reach the LLM?",
  "options": [
   "Retrieval rails",
   "Input rails",
   "Output rails",
   "Execution rails"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "أنواع الـ rails خمسة: input للسؤال، dialog لمسار المحادثة، retrieval للمقاطع المسترجعة، execution للأدوات، output للرد.",
   "tip": "الاسم يشرح مكانه: retrieval = المقاطع المسترجعة",
   "wrong": {
    "1": "تفحص رسالة المستخدم.",
    "2": "تفحص رد النموذج بعد توليده.",
    "3": "تفحص استدعاء الأدوات (tool calls)."
   }
  }
 },
 {
  "id": "p6",
  "src": "predicted",
  "topic": "nvidia",
  "group": "triton",
  "q": "Which statement best describes the difference between TensorRT and Triton Inference Server?",
  "options": [
   "TensorRT optimizes a model for fast inference; Triton serves models to clients",
   "TensorRT trains models; Triton labels data",
   "Triton optimizes model graphs; TensorRT serves HTTP requests",
   "They are two names for the same product"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ TensorRT يخلي النموذج نفسه أسرع. الـ Triton هو السيرفر اللي يستقبل الطلبات ويمررها للنموذج. كثير يستخدمونهم مع بعض.",
   "tip": "TensorRT = المحرك، Triton = المطعم اللي يستقبل الزباين",
   "wrong": {
    "1": "ولا واحد منهم للـ training أو التصنيف.",
    "2": "معكوسة.",
    "3": "منتجين مختلفين ويشتغلون مع بعض."
   }
  }
 },
 {
  "id": "p7",
  "src": "predicted",
  "topic": "nvidia",
  "group": "tritonfw",
  "q": "Which is a key benefit of NVIDIA Triton Inference Server?",
  "options": [
   "It serves models from multiple frameworks such as TensorRT, PyTorch and ONNX",
   "It only serves models trained with NeMo",
   "It removes the need for any GPU or CPU",
   "It automatically labels training data"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Triton مفتوح المصدر ويشغّل نماذج من أكثر من framework على نفس السيرفر، على GPU أو CPU.",
   "tip": "Triton = multi-framework serving",
   "wrong": {
    "1": "يدعم أكثر من framework.",
    "2": "يحتاج جهاز يشتغل عليه.",
    "3": "ما له علاقة بالـ training."
   }
  }
 },
 {
  "id": "p8",
  "src": "predicted",
  "topic": "nvidia",
  "group": "concurrent",
  "q": "How can Triton Inference Server increase utilization of a single GPU?",
  "options": [
   "By running multiple models or model instances concurrently on it",
   "By increasing the learning rate",
   "By converting text to images",
   "By disabling batching"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Triton يدعم concurrent model execution: أكثر من نموذج أو نسخة على نفس الـ GPU بنفس الوقت.",
   "tip": "GPU فاضي نصه؟ شغّل أكثر من نموذج",
   "wrong": {
    "1": "الـ learning rate للـ training.",
    "2": "ما له علاقة.",
    "3": "الـ batching هو اللي يرفع الاستفادة."
   }
  }
 },
 {
  "id": "p9",
  "src": "predicted",
  "topic": "nvidia",
  "group": "nim",
  "q": "A developer wants a prebuilt, optimized container that exposes an LLM through an OpenAI-compatible API. What should they use?",
  "options": [
   "NVIDIA NIM",
   "NVIDIA cuDF",
   "NeMo Curator",
   "NVIDIA NCCL"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NIM هو microservice جاهز: النموذج مع محرك تشغيله في container، تكلمه عن طريق API قياسي.",
   "tip": "prebuilt container + API = NIM",
   "wrong": {
    "1": "للجداول على GPU.",
    "2": "لتجهيز البيانات.",
    "3": "للاتصال بين الـ GPUs."
   }
  }
 },
 {
  "id": "p10",
  "src": "predicted",
  "topic": "nvidia",
  "group": "trtllm",
  "q": "Which library is specialized in accelerating large language model inference on NVIDIA GPUs?",
  "options": [
   "TensorRT-LLM",
   "cuML",
   "NeMo Curator",
   "Megatron-LM"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ TensorRT-LLM مخصص لتشغيل الـ LLMs بسرعة: in-flight batching و paged KV cache و quantization.",
   "tip": "LLM + inference = TensorRT-LLM، LLM + training = Megatron",
   "wrong": {
    "1": "لـ machine learning التقليدي.",
    "2": "للبيانات.",
    "3": "لـ training النماذج الضخمة، مو تشغيلها."
   }
  }
 },
 {
  "id": "p11",
  "src": "predicted",
  "topic": "nvidia",
  "group": "inflight",
  "q": "What does in-flight batching in TensorRT-LLM do?",
  "options": [
   "Finished sequences leave the batch and new requests join without waiting for the whole batch",
   "It batches only identical prompts",
   "It trains several models at once",
   "It waits for a fixed batch size before starting"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "في الـ LLM كل رد طوله مختلف. الـ in-flight batching يطلع الرد اللي خلص ويدخل طلب جديد مكانه فوراً، فالـ GPU ما يفضى.",
   "tip": "in-flight = continuous batching",
   "wrong": {
    "1": "ما يشترط تكون متشابهة.",
    "2": "للـ inference بس.",
    "3": "هذا static batching."
   }
  }
 },
 {
  "id": "p12",
  "src": "predicted",
  "topic": "nvidia",
  "group": "megatron",
  "q": "Which NVIDIA project is best known for tensor and pipeline parallelism when training very large transformers?",
  "options": [
   "Megatron-LM",
   "Triton Inference Server",
   "cuDF",
   "NeMo Guardrails"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Megatron-LM يقسم النموذج نفسه على عدة GPUs لأنه أكبر من ذاكرة GPU واحد.",
   "tip": "Megatron = ضخم = training موزع",
   "wrong": {
    "1": "للتشغيل، مو للـ training.",
    "2": "للجداول.",
    "3": "للأمان."
   }
  }
 },
 {
  "id": "p13",
  "src": "predicted",
  "topic": "nvidia",
  "group": "cuml",
  "q": "Your scikit-learn K-means job is too slow on a CPU. Which RAPIDS library offers a similar API on GPU?",
  "options": [
   "cuML",
   "cuDF",
   "cuGraph",
   "cuDNN"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ cuML فيه خوارزميات machine learning بواجهة تشبه scikit-learn.",
   "tip": "cuDF = pandas، cuML = scikit-learn، cuGraph = NetworkX",
   "wrong": {
    "1": "بديل pandas، للجداول.",
    "2": "بديل NetworkX، للشبكات.",
    "3": "عمليات أساسية للشبكات العصبية."
   }
  }
 },
 {
  "id": "p14",
  "src": "predicted",
  "topic": "nvidia",
  "group": "cugraph",
  "q": "Which RAPIDS library is designed for GPU-accelerated graph analytics?",
  "options": [
   "cuGraph",
   "cuML",
   "cuDF",
   "Dask"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ cuGraph يحلل العلاقات بين العناصر مثل شبكات التواصل، وهو مقابل NetworkX.",
   "tip": "graph = cuGraph",
   "wrong": {
    "1": "لـ machine learning.",
    "2": "للجداول.",
    "3": "للتوزيع على عدة أجهزة."
   }
  }
 },
 {
  "id": "p15",
  "src": "predicted",
  "topic": "nvidia",
  "group": "dask",
  "q": "Which library is commonly paired with RAPIDS to scale processing across multiple GPUs and nodes?",
  "options": [
   "Dask",
   "Matplotlib",
   "spaCy",
   "ONNX"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Dask يوزع الشغل على عدة GPUs وأجهزة، ويستخدم cuDF و cuML تحته.",
   "tip": "multi-GPU / multi-node RAPIDS = Dask",
   "wrong": {
    "1": "للرسم.",
    "2": "لـ NLP.",
    "3": "صيغة نقل نماذج."
   }
  }
 },
 {
  "id": "p16",
  "src": "predicted",
  "topic": "nvidia",
  "group": "cuda",
  "q": "Which layer do cuDNN, TensorRT and RAPIDS all build on?",
  "options": [
   "CUDA",
   "Docker",
   "Colang",
   "Kubernetes"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ CUDA منصة NVIDIA للحوسبة المتوازية على الـ GPU، وكل المكتبات الثانية مبنية فوقها.",
   "tip": "CUDA = الأساس تحت كل شي",
   "wrong": {
    "1": "للحاويات.",
    "2": "لغة Guardrails.",
    "3": "لإدارة الحاويات."
   }
  }
 },
 {
  "id": "p17",
  "src": "predicted",
  "topic": "nvidia",
  "group": "dali",
  "q": "Which NVIDIA library accelerates loading and augmentation of images, video and audio for training?",
  "options": [
   "NVIDIA DALI",
   "NVIDIA Triton",
   "NeMo Guardrails",
   "cuGraph"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ DALI (Data Loading Library) ينقل تجهيز الصور والفيديو والصوت للـ GPU عشان الـ training ما ينتظر البيانات.",
   "tip": "DALI = DAta loading LIbrary",
   "wrong": {
    "1": "للتشغيل في الإنتاج.",
    "2": "للأمان.",
    "3": "للشبكات."
   }
  }
 },
 {
  "id": "p18",
  "src": "predicted",
  "topic": "nvidia",
  "group": "riva",
  "q": "Which NVIDIA product is focused on real-time speech AI such as speech recognition and text-to-speech?",
  "options": [
   "NVIDIA Riva",
   "NVIDIA DeepStream",
   "cuDF",
   "TensorRT"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Riva لتطبيقات الصوت الجاهزة: تحويل الكلام لنص والعكس. والـ NeMo تبني فيه نماذج الصوت نفسها.",
   "tip": "صوت مباشر = Riva، فيديو = DeepStream",
   "wrong": {
    "1": "للفيديو.",
    "2": "للجداول.",
    "3": "لتسريع النماذج عموماً."
   }
  }
 },
 {
  "id": "p19",
  "src": "predicted",
  "topic": "nvidia",
  "group": "trtopt",
  "q": "Which TWO techniques does TensorRT use to speed up inference? (Choose two.)",
  "options": [
   "Layer and tensor fusion",
   "Precision calibration to FP16 or INT8",
   "Adding more transformer layers",
   "Backpropagation",
   "Data labeling"
  ],
  "correct": [
   0,
   1
  ],
  "e": {
   "ar": "الـ TensorRT يدمج الطبقات عشان عمليات أقل، ويقلل الدقة إلى FP16 أو INT8 عشان حساب أسرع.",
   "tip": "TensorRT = دمج + دقة أقل",
   "wrong": {
    "2": "يبطئ النموذج.",
    "3": "للـ training، والـ TensorRT للـ inference.",
    "4": "لتجهيز البيانات."
   }
  }
 },
 {
  "id": "p20",
  "src": "predicted",
  "topic": "nvidia",
  "group": "flow",
  "q": "What is a sensible order for these tools in an LLM project?",
  "options": [
   "NeMo Curator → NeMo → TensorRT-LLM → Triton",
   "Triton → TensorRT-LLM → NeMo → NeMo Curator",
   "TensorRT-LLM → NeMo Curator → Triton → NeMo",
   "NeMo → Triton → NeMo Curator → TensorRT-LLM"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "تجهز البيانات (Curator)، تدرب وتخصص (NeMo)، تسرّع (TensorRT-LLM)، ثم تنشر (Triton).",
   "tip": "بيانات ← training ← تسريع ← نشر",
   "wrong": {
    "1": "معكوس بالكامل.",
    "2": "ما تحسن نموذج قبل ما تدربه.",
    "3": "البيانات لازم تجهز أول."
   }
  }
 },
 {
  "id": "p21",
  "src": "predicted",
  "topic": "nvidia",
  "group": "nccl",
  "q": "Which library provides fast collective communication such as all-reduce between NVIDIA GPUs?",
  "options": [
   "NCCL",
   "cuDF",
   "Triton",
   "Colang"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NCCL مسؤولة عن تبادل البيانات بين الـ GPUs وقت الـ training الموزع، مثل جمع الـ gradients.",
   "tip": "CCL = Collective Communications Library",
   "wrong": {
    "1": "للجداول.",
    "2": "للتشغيل.",
    "3": "لغة Guardrails."
   }
  }
 },
 {
  "id": "p22",
  "src": "predicted",
  "topic": "nvidia",
  "group": "mig",
  "q": "What does Multi-Instance GPU (MIG) do?",
  "options": [
   "Partitions one GPU into isolated instances with dedicated resources",
   "Joins several GPUs into one large GPU",
   "Compresses model weights",
   "Schedules training epochs"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ MIG يقسم GPU واحد لأجزاء معزولة، كل جزء له ذاكرته وحسابه. مفيد لما عندك أكثر من مستخدم أو نماذج صغيرة.",
   "tip": "Multi-Instance = GPU واحد يصير كذا جزء",
   "wrong": {
    "1": "عكس الفكرة.",
    "2": "هذا quantization.",
    "3": "ما له علاقة."
   }
  }
 },
 {
  "id": "p23",
  "src": "predicted",
  "topic": "nvidia",
  "group": "nemorag",
  "q": "In a RAG application, what do NVIDIA embedding and reranking models contribute?",
  "options": [
   "Finding relevant passages and ordering them by relevance",
   "Training the LLM from scratch",
   "Reducing GPU temperature",
   "Replacing the need for documents"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ embedding model يجيب المقاطع القريبة بسرعة، والـ reranker يعيد ترتيبها بدقة أعلى قبل ما تروح للـ LLM.",
   "tip": "embed = يجيب، rerank = يرتب",
   "wrong": {
    "1": "الـ RAG ما يدرب النموذج.",
    "2": "ما له علاقة.",
    "3": "المستندات أساس الـ RAG."
   }
  }
 },
 {
  "id": "p24",
  "src": "predicted",
  "topic": "finetune",
  "group": "peft",
  "q": "Which method trains a small set of virtual token embeddings while the LLM stays frozen?",
  "options": [
   "Prompt tuning (p-tuning)",
   "Full fine-tuning",
   "Prompt engineering",
   "Quantization"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ prompt learning (مثل prompt tuning و p-tuning) يدرب «كلمات وهمية» تنحط قبل السؤال، والنموذج نفسه ما يتغير. ومدعوم في NeMo.",
   "tip": "soft prompt = يتدرب، prompt عادي = تكتبه",
   "wrong": {
    "1": "يغير كل الأوزان.",
    "2": "تكتب النص بيدك، بدون training.",
    "3": "يقلل دقة الأرقام."
   }
  }
 },
 {
  "id": "p25",
  "src": "predicted",
  "topic": "finetune",
  "group": "custom",
  "q": "Which customization option usually needs the LEAST compute and data?",
  "options": [
   "Prompt engineering",
   "LoRA fine-tuning",
   "Full fine-tuning",
   "Pretraining from scratch"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الترتيب من الأرخص للأغلى: prompt engineering، ثم RAG أو prompt learning، ثم LoRA، ثم full fine-tuning، ثم pretraining.",
   "tip": "ابدأ دائماً بالأرخص",
   "wrong": {
    "1": "يحتاج training بسيط.",
    "2": "يحتاج training كل الأوزان.",
    "3": "الأغلى على الإطلاق."
   }
  }
 },
 {
  "id": "p26",
  "src": "predicted",
  "topic": "finetune",
  "group": "ragft",
  "q": "Company policies change every week and answers must cite the source. What is the best approach?",
  "options": [
   "RAG",
   "Full fine-tuning every week",
   "Increasing the temperature",
   "Pruning the model"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "المعلومات المتغيرة مع الحاجة لمصدر = RAG، لأنك تحدث المستندات بس. الـ fine-tuning مناسب للأسلوب والمهارة.",
   "tip": "معلومة متغيرة = RAG، أسلوب = fine-tuning",
   "wrong": {
    "1": "مكلف وما يعطيك مصدر.",
    "2": "يزيد العشوائية.",
    "3": "يصغر النموذج بس."
   }
  }
 },
 {
  "id": "p27",
  "src": "predicted",
  "topic": "finetune",
  "group": "lr",
  "q": "Training loss jumps up and down and then becomes NaN. What is the most likely first fix?",
  "options": [
   "Lower the learning rate",
   "Raise the learning rate",
   "Remove the validation set",
   "Increase the vocabulary"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "القفزات والـ NaN علامة إن الخطوة كبيرة. نقلل الـ learning rate، وممكن نضيف gradient clipping أو warmup.",
   "tip": "loss يقفز = learning rate عالي",
   "wrong": {
    "1": "يزيد المشكلة.",
    "2": "ما يغير الـ training.",
    "3": "ما له علاقة."
   }
  }
 },
 {
  "id": "p28",
  "src": "predicted",
  "topic": "finetune",
  "group": "accum",
  "q": "GPU memory only allows a batch of 4, but you want the effect of a batch of 32. Which technique helps?",
  "options": [
   "Gradient accumulation",
   "Early stopping",
   "Data augmentation",
   "Beam search"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ gradient accumulation يجمع gradients من 8 دفعات صغيرة (4×8=32) قبل ما يحدث الأوزان مرة وحدة.",
   "tip": "accumulate = تجميع = batch أكبر وهمياً",
   "wrong": {
    "1": "يوقف الـ training بدري.",
    "2": "يزيد البيانات.",
    "3": "طريقة توليد."
   }
  }
 },
 {
  "id": "p29",
  "src": "predicted",
  "topic": "eval",
  "group": "cm",
  "q": "A fraud model must avoid missing real fraud cases. Which metric matters most?",
  "options": [
   "Recall",
   "Precision",
   "BLEU",
   "Perplexity"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ recall = كم حالة حقيقية قدرنا نمسكها. لو تفويت الحالة خطير نهتم فيه. الـ precision = كم من اللي مسكناه كان صح.",
   "tip": "لا يفوتك شي = recall",
   "wrong": {
    "1": "يهم لما الإنذار الكاذب هو المشكلة.",
    "2": "للترجمة.",
    "3": "لنماذج اللغة."
   }
  }
 },
 {
  "id": "p30",
  "src": "predicted",
  "topic": "eval",
  "group": "acc",
  "q": "A dataset has 99% negative samples. Why is accuracy misleading?",
  "options": [
   "A model that always predicts negative scores 99% but is useless",
   "Accuracy cannot be computed on such data",
   "Accuracy only works for regression",
   "Accuracy is always lower than F1"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "لو الفئات غير متوازنة، النموذج يقول «لا» دائماً وياخذ 99%. استخدم F1 أو precision و recall.",
   "tip": "imbalanced = F1 مو accuracy",
   "wrong": {
    "1": "ينحسب، بس يخدع.",
    "2": "العكس، هو للتصنيف.",
    "3": "مو صحيح."
   }
  }
 },
 {
  "id": "p31",
  "src": "predicted",
  "topic": "eval",
  "group": "mmlu",
  "q": "Which tool is commonly used to run many standard benchmarks on an LLM in a consistent way?",
  "options": [
   "LM Evaluation Harness",
   "Milvus",
   "Matplotlib",
   "Docker"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ LM Evaluation Harness يشغل اختبارات مثل MMLU و HellaSwag بنفس الطريقة على أي نموذج، فالمقارنة تصير عادلة.",
   "tip": "evaluation harness = يشغل benchmarks",
   "wrong": {
    "1": "قاعدة بيانات متجهات.",
    "2": "للرسم.",
    "3": "للحاويات."
   }
  }
 },
 {
  "id": "p32",
  "src": "predicted",
  "topic": "eval",
  "group": "wandb",
  "q": "Which tool is typically used to track experiments, metrics and hyperparameters?",
  "options": [
   "Weights & Biases",
   "spaCy",
   "FAISS",
   "ONNX"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Weights & Biases يسجل كل تجربة: الإعدادات والـ loss والنتائج، فتقدر تقارن بينها.",
   "tip": "track experiments = W&B",
   "wrong": {
    "1": "لـ NLP.",
    "2": "للبحث في المتجهات.",
    "3": "صيغة نماذج."
   }
  }
 },
 {
  "id": "p33",
  "src": "predicted",
  "topic": "data",
  "group": "r2",
  "q": "In regression, what does R² (proportion of explained variance) tell you?",
  "options": [
   "How much of the variation in the target the model explains",
   "The number of features used",
   "The probability that the model is correct",
   "The training time"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ R² قريب من 1 يعني النموذج يفسر أغلب التغير في القيم. قريب من 0 يعني ما يفسر شي تقريباً.",
   "tip": "explained variance = R²",
   "wrong": {
    "1": "ما يعد الـ features.",
    "2": "مو احتمال.",
    "3": "ما له علاقة."
   }
  }
 },
 {
  "id": "p34",
  "src": "predicted",
  "topic": "data",
  "group": "plot",
  "q": "Which chart best shows the relationship between two continuous variables?",
  "options": [
   "Scatter plot",
   "Pie chart",
   "Histogram",
   "Bar chart"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "كل نقطة في الـ scatter plot تمثل قيمتين، فتشوف هل يزيدون مع بعض أو لا.",
   "tip": "علاقة = scatter، توزيع = histogram، فئات = bar",
   "wrong": {
    "1": "للنسب من الكل.",
    "2": "لتوزيع متغير واحد.",
    "3": "لمقارنة فئات."
   }
  }
 },
 {
  "id": "p35",
  "src": "predicted",
  "topic": "data",
  "group": "hist",
  "q": "You want to inspect the distribution of document lengths in tokens. Which plot should you use?",
  "options": [
   "Histogram",
   "Line chart over time",
   "Scatter plot",
   "Pie chart"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ histogram يوريك كم مستند في كل مدى طول، فتعرف كم واحد يتعدى حد السياق.",
   "tip": "distribution = histogram",
   "wrong": {
    "1": "للتغير مع الوقت.",
    "2": "لعلاقة متغيرين.",
    "3": "للنسب."
   }
  }
 },
 {
  "id": "p36",
  "src": "predicted",
  "topic": "data",
  "group": "corr",
  "q": "Ice cream sales and drowning cases rise together. What is the right conclusion?",
  "options": [
   "Correlation does not imply causation; a third factor may drive both",
   "Ice cream causes drowning",
   "The data must be wrong",
   "There is no correlation"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الاثنين يزيدون في الصيف. العامل الثالث (الحر) هو السبب، واسمه confounder.",
   "tip": "correlation ≠ causation",
   "wrong": {
    "1": "خلط بين الارتباط والسبب.",
    "2": "البيانات ممكن تكون صحيحة.",
    "3": "فيه ارتباط فعلاً."
   }
  }
 },
 {
  "id": "p37",
  "src": "predicted",
  "topic": "data",
  "group": "leak",
  "q": "You scale features using statistics from the full dataset before splitting it. What problem is this?",
  "options": [
   "Data leakage",
   "Data augmentation",
   "Underfitting",
   "Vanishing gradients"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "معلومات من الـ test تسربت للـ training، فالنتيجة تطلع أحسن من الواقع. الصح: قسّم أول، ثم احسب من الـ training بس.",
   "tip": "split أول، ثم preprocess",
   "wrong": {
    "1": "زيادة أمثلة.",
    "2": "النموذج أبسط من البيانات.",
    "3": "مشكلة training."
   }
  }
 },
 {
  "id": "p38",
  "src": "predicted",
  "topic": "data",
  "group": "missing",
  "q": "What is a reasonable way to handle missing values in a numeric column with outliers?",
  "options": [
   "Impute with the median",
   "Impute with the maximum",
   "Ignore the issue and train",
   "Replace them with random text"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ median ما يتأثر بالقيم الشاذة مثل الـ mean.",
   "tip": "outliers = median",
   "wrong": {
    "1": "يشوه البيانات.",
    "2": "كثير نماذج تطلع خطأ.",
    "3": "العمود رقمي."
   }
  }
 },
 {
  "id": "p39",
  "src": "predicted",
  "topic": "data",
  "group": "tfidf",
  "q": "A word appears often in one document but rarely in the rest. What will its TF-IDF score be?",
  "options": [
   "High",
   "Zero",
   "Negative",
   "The same as the word \"the\""
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ TF عالي لأنها متكررة هنا، والـ IDF عالي لأنها نادرة في الباقي، فالنتيجة عالية.",
   "tip": "مهمة هنا + نادرة هناك = عالي",
   "wrong": {
    "1": "الصفر للكلمة الموجودة في كل المستندات غالباً.",
    "2": "في الصيغة المعتادة ما تكون سالبة.",
    "3": "كلمة the موجودة في كل مكان، فوزنها منخفض."
   }
  }
 },
 {
  "id": "p40",
  "src": "predicted",
  "topic": "rag",
  "group": "vdb",
  "q": "Which of these is a vector database often used in RAG systems?",
  "options": [
   "Milvus",
   "Keras",
   "Triton",
   "Matplotlib"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ Milvus يخزن الـ embeddings ويبحث عن الأقرب بسرعة، ويدعم التسريع بالـ GPU. مثله FAISS (مكتبة) و Pinecone و Chroma.",
   "tip": "vector DB = Milvus",
   "wrong": {
    "1": "لبناء الشبكات العصبية.",
    "2": "لتشغيل النماذج.",
    "3": "للرسم."
   }
  }
 },
 {
  "id": "p41",
  "src": "predicted",
  "topic": "rag",
  "group": "sameembed",
  "q": "Why must queries and documents be embedded with the same (or a paired) embedding model?",
  "options": [
   "So their vectors live in the same space and can be compared",
   "To reduce the learning rate",
   "Because each model supports only one language",
   "To avoid tokenization"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "كل نموذج له «خريطة» خاصة. متجه من خريطة وسؤال من خريطة ثانية ما ينقارنون، ولو غيرت النموذج لازم تعيد فهرسة المستندات.",
   "tip": "نفس الخريطة للسؤال والمستند",
   "wrong": {
    "1": "ما فيه training هنا.",
    "2": "مو صحيح.",
    "3": "الـ tokenization يصير في كل الحالات."
   }
  }
 },
 {
  "id": "p42",
  "src": "predicted",
  "topic": "rag",
  "group": "badrag",
  "q": "A RAG bot gives wrong answers, and the retrieved chunks are irrelevant. What should you fix first?",
  "options": [
   "Retrieval: chunking, embeddings or reranking",
   "Increase the temperature",
   "Buy a larger LLM",
   "Remove the documents"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "لو المقاطع اللي وصلت للنموذج غلط، الجواب بيطلع غلط مهما كان النموذج قوي. ابدأ بالبحث.",
   "tip": "garbage in, garbage out",
   "wrong": {
    "1": "يزيد العشوائية.",
    "2": "المقاطع بتبقى غلط.",
    "3": "يلغي فكرة الـ RAG."
   }
  }
 },
 {
  "id": "p43",
  "src": "predicted",
  "topic": "prompt",
  "group": "oneshot",
  "q": "A prompt contains exactly one solved example before the task. What is this called?",
  "options": [
   "One-shot prompting",
   "Zero-shot prompting",
   "Few-shot prompting",
   "Fine-tuning"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "عد الأمثلة المحلولة: صفر = zero-shot، واحد = one-shot، أكثر = few-shot.",
   "tip": "عد الأمثلة",
   "wrong": {
    "1": "بدون أمثلة.",
    "2": "أكثر من مثال.",
    "3": "يغير الأوزان."
   }
  }
 },
 {
  "id": "p44",
  "src": "predicted",
  "topic": "prompt",
  "group": "temp",
  "q": "You need consistent, repeatable answers for data extraction. Which setting is best?",
  "options": [
   "Temperature close to 0",
   "Temperature of 1.5",
   "A very high top_p with high temperature",
   "Random seeds on every call"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ temperature المنخفضة تخلي النموذج يختار الكلمة الأعلى احتمال، فالجواب ثابت تقريباً.",
   "tip": "استخراج بيانات = 0، إبداع = أعلى",
   "wrong": {
    "1": "عشوائي جداً.",
    "2": "يزيد التنوع.",
    "3": "يزيد الاختلاف."
   }
  }
 },
 {
  "id": "p45",
  "src": "predicted",
  "topic": "prompt",
  "group": "react",
  "q": "Which prompting pattern interleaves reasoning steps with tool calls?",
  "options": [
   "ReAct",
   "Zero-shot prompting",
   "Nucleus sampling",
   "Self-consistency"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ ReAct = Reasoning + Acting: يفكر، يستخدم أداة، يشوف النتيجة، ويفكر مرة ثانية. أساس الـ agents.",
   "tip": "ReAct = Reason + Act",
   "wrong": {
    "1": "بدون أمثلة ولا أدوات.",
    "2": "طريقة اختيار tokens.",
    "3": "يولد كذا جواب وياخذ الأكثر تكراراً."
   }
  }
 },
 {
  "id": "p46",
  "src": "predicted",
  "topic": "transformer",
  "group": "bertmlm",
  "q": "How is BERT pretrained?",
  "options": [
   "By predicting masked tokens using context from both sides",
   "By predicting only the next token",
   "By denoising images",
   "By clustering documents"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ BERT يخفي كلمات ويتوقعها من اللي قبلها وبعدها (Masked Language Modeling).",
   "tip": "BERT = Masked، GPT = Next",
   "wrong": {
    "1": "هذا GPT.",
    "2": "هذا diffusion.",
    "3": "هذا K-means."
   }
  }
 },
 {
  "id": "p47",
  "src": "predicted",
  "topic": "transformer",
  "group": "t5",
  "q": "Which architecture is the natural fit for sequence-to-sequence tasks such as translation, as in T5?",
  "options": [
   "Encoder-decoder",
   "Encoder-only",
   "Decoder-only",
   "Convolution-only"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ encoder يفهم الجملة الأصلية والـ decoder يكتب الجملة الجديدة.",
   "tip": "BERT = encoder، GPT = decoder، T5 = الاثنين",
   "wrong": {
    "1": "للفهم والتصنيف مثل BERT.",
    "2": "للتوليد مثل GPT، ويقدر يترجم لكنه مو التصميم الأصلي.",
    "3": "للصور غالباً."
   }
  }
 },
 {
  "id": "p48",
  "src": "predicted",
  "topic": "fundamentals",
  "group": "softmax",
  "q": "Which function converts a vector of logits into probabilities that sum to 1?",
  "options": [
   "Softmax",
   "ReLU",
   "Mean squared error",
   "Layer normalization"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ softmax آخر خطوة في الـ LLM: يعطي كل token في الـ vocabulary احتمال، ومجموعها 1.",
   "tip": "sum to 1 = softmax",
   "wrong": {
    "1": "تصفّر السالب بس.",
    "2": "دالة خسارة.",
    "3": "توحيد القيم، مو احتمالات."
   }
  }
 },
 {
  "id": "p49",
  "src": "predicted",
  "topic": "fundamentals",
  "group": "ce",
  "q": "Which loss function is standard for training language models to predict the next token?",
  "options": [
   "Cross-entropy",
   "Mean absolute error",
   "Hinge loss",
   "Cosine similarity"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "توقع الكلمة الجاية تصنيف بين آلاف الكلمات، والـ cross-entropy هي خسارة التصنيف. والـ perplexity هو exp لها.",
   "tip": "تصنيف = cross-entropy، أرقام = MSE",
   "wrong": {
    "1": "للأرقام (regression).",
    "2": "للـ SVM.",
    "3": "مقياس تشابه."
   }
  }
 },
 {
  "id": "p50",
  "src": "predicted",
  "topic": "fundamentals",
  "group": "biasvar",
  "q": "A model has high error on both training and validation data. What is happening?",
  "options": [
   "Underfitting (high bias)",
   "Overfitting (high variance)",
   "Data leakage",
   "Perfect generalization"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "لو حتى الـ training نتيجته سيئة، النموذج أبسط من المشكلة. الحل: نموذج أكبر أو training أطول أو features أحسن.",
   "tip": "الاثنين سيئين = under، الـ training بس ممتاز = over",
   "wrong": {
    "1": "فيه يكون خطأ الـ training منخفض.",
    "2": "يعطي نتائج أحسن من الواقع.",
    "3": "الخطأ عالي في الاثنين."
   }
  }
 },
 {
  "id": "p51",
  "src": "predicted",
  "topic": "ethics",
  "group": "consent",
  "q": "Users agreed to data use for support only. Can the company also use it to train a marketing model?",
  "options": [
   "No, a new purpose needs its own consent",
   "Yes, any collected data can be reused",
   "Yes, if the model is small",
   "Yes, if the data is stored on GPUs"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الموافقة (consent) مرتبطة بغرض محدد. استخدام جديد يحتاج موافقة جديدة، وهذا محور رسمي في الاختبار: data privacy و consent.",
   "tip": "غرض جديد = موافقة جديدة",
   "wrong": {
    "1": "الموافقة محددة بغرض.",
    "2": "الحجم ما له علاقة.",
    "3": "مكان التخزين ما له علاقة."
   }
  }
 },
 {
  "id": "p52",
  "src": "predicted",
  "topic": "ethics",
  "group": "minbias",
  "q": "Which action most directly helps minimize bias in an AI system?",
  "options": [
   "Using diverse, representative data and testing results across groups",
   "Hiding the training data sources",
   "Training for more epochs",
   "Removing human oversight"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "التحيز غالباً يجي من البيانات. نوّعها، وقس الأداء لكل فئة لحالها، وتابع بعد النشر.",
   "tip": "bias = بيانات متنوعة + قياس لكل فئة",
   "wrong": {
    "1": "عكس الشفافية.",
    "2": "ممكن يثبت التحيز.",
    "3": "الإنسان يساعد يكتشف التحيز."
   }
  }
 },
 {
  "id": "p53",
  "src": "predicted",
  "topic": "ethics",
  "group": "trustprin",
  "q": "Which TWO are among NVIDIA's stated principles for trustworthy AI? (Choose two.)",
  "options": [
   "Transparency",
   "Safety and security",
   "Maximum model size",
   "Low latency",
   "Vendor exclusivity"
  ],
  "correct": [
   0,
   1
  ],
  "e": {
   "ar": "مبادئ NVIDIA الأربعة: privacy، safety and security، transparency، nondiscrimination.",
   "tip": "P S T N: خصوصية، أمان، شفافية، عدم تمييز",
   "wrong": {
    "2": "مو مبدأ أخلاقي.",
    "3": "مقياس أداء.",
    "4": "مو مبدأ أخلاقي."
   }
  }
 },
 {
  "id": "p54",
  "src": "predicted",
  "topic": "alignment",
  "group": "hitl",
  "q": "A medical LLM is unsure about an answer. What is the safest design?",
  "options": [
   "Escalate to a human expert and show sources",
   "Answer confidently anyway",
   "Raise the temperature",
   "Hide the uncertainty from the user"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "في المجالات الحساسة لازم إنسان يراجع (human-in-the-loop) مع مصادر واضحة.",
   "tip": "خطر عالي = human in the loop",
   "wrong": {
    "1": "أخطر سيناريو.",
    "2": "يزيد العشوائية.",
    "3": "يضلل المستخدم."
   }
  }
 },
 {
  "id": "p55",
  "src": "predicted",
  "topic": "deploy",
  "group": "ttft",
  "q": "Which metric best reflects how quickly a chatbot starts responding?",
  "options": [
   "Time to first token (TTFT)",
   "Perplexity",
   "Total parameters",
   "Tokens per second across all users"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ TTFT هو الوقت من إرسال السؤال لين يطلع أول token. مهم لإحساس المستخدم بالسرعة.",
   "tip": "يبدأ يرد = TTFT، كم طلب = throughput",
   "wrong": {
    "1": "مقياس جودة.",
    "2": "حجم النموذج.",
    "3": "هذا throughput."
   }
  }
 },
 {
  "id": "p56",
  "src": "predicted",
  "topic": "deploy",
  "group": "vram",
  "q": "Roughly how much memory do the weights of a 7B-parameter model need in FP16?",
  "options": [
   "About 14 GB",
   "About 7 GB",
   "About 28 GB",
   "About 1 GB"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ FP16 = 2 بايت لكل parameter. إذاً 7 مليار × 2 = 14 GB، غير الـ KV cache.",
   "tip": "FP32 ×4، FP16 ×2، INT8 ×1، INT4 ×0.5",
   "wrong": {
    "1": "هذا INT8 (بايت واحد لكل parameter).",
    "2": "هذا FP32 (4 بايت).",
    "3": "أقل بكثير من المطلوب."
   }
  }
 },
 {
  "id": "p57",
  "src": "predicted",
  "topic": "python",
  "group": "numpy",
  "q": "Which library provides the core n-dimensional array used across the Python ML ecosystem?",
  "options": [
   "NumPy",
   "spaCy",
   "Keras",
   "LangChain"
  ],
  "correct": [
   0
  ],
  "e": {
   "ar": "الـ NumPy أساس الحسابات الرقمية في Python، وأغلب المكتبات مبنية عليه أو تشبهه.",
   "tip": "array = NumPy",
   "wrong": {
    "1": "لـ NLP.",
    "2": "لبناء الشبكات.",
    "3": "لربط خطوات الـ LLM."
   }
  }
 }
];
