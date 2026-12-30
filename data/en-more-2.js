window.EN_MORE=(window.EN_MORE||'')+String.raw`
@83
You take a ready model and continue training it on less, specific data, with a small learning rate so it keeps what it learned. Two ways: continued pretraining on unlabeled text from the field, and supervised fine-tuning on question and answer pairs.
+You want the model to understand legal terms, or to write reports in a consistent way.
!Data quality matters more than quantity: a thousand clean examples beat a hundred thousand with errors. Unlike RAG, the weights change here.
@84
Go from cheapest to most expensive and stop as soon as it works. Each level gives more control, but needs more data, compute and time.
+Wrong style? Try the prompt. Missing information? RAG. Behaviour won't hold? LoRA. A radical change with a lot of data? Full fine-tuning.
!The question usually gives a limit: "limited GPU" means LoRA or QLoRA, "data changes daily" means RAG, "no training" means prompt engineering.
=#Rough cost and effort
@85
The data: an instruction + an ideal response. The loss is computed on the answer. After SFT the model understands that it should carry out the request, not just continue the text.
+Turning a base model into a chat model. RLHF or DPO usually follows.
!The order: pretraining, then SFT, then alignment. SFT needs one right answer, RLHF needs a comparison between two answers.
@86
An umbrella for many methods: LoRA, adapters, prompt tuning and p-tuning. All freeze the model and train a small part, usually under 1%.
+Several customers on the same model: one base model and a small file of a few megabytes for each.
!PEFT is a family, and LoRA is one member. NeMo is a framework that supports them, not a PEFT method.
@87
Instead of changing the large matrix W, we add small A and B beside it. Example: 4096 × 4096 is about 16.8 million numbers. With rank = 8 we need only 65 thousand. After training you can merge them into W, so inference is not slower.
+The first choice for most customization projects. Try a rank from 8 to 32.
!Higher rank = more capacity and more memory. The original weights are frozen. LoRA cuts training memory, not the memory of the base model itself.
=#W stays frozen. Only the small A and B are trained, and the results are added
=#W is frozen. A and B are small because r is much smaller than d
@88
The base model is stored in 4-bit (a type called NF4), and LoRA layers in 16-bit are trained on top. The original paper trained a 65B model on one GPU with 48GB.
+You have one GPU and want to customize a large model.
!QLoRA = Quantization + LoRA. It saves memory but may be a little slower than LoRA. The adapters themselves are not 4-bit.
=#Rough training memory
@89
We add some vectors before the text (20, for example), and training learns them. They are not words you can read, only numbers. P-tuning uses a small network (LSTM or MLP) to produce these vectors.
+One specific task with the fewest parameters. NeMo supports it and calls it prompt learning.
!hard prompt = words you write (prompt engineering). soft prompt = vectors that are trained (prompt tuning). virtual tokens = soft prompt.
=#The highlighted vectors are trained, the rest is ordinary text, and the model is frozen
@90
Inside each block we put a small layer: it lowers the dimensions, applies an activation and brings them back. It starts close to zero so it does not harm the model.
+Switching between tasks: plug in a different adapter for each one.
!An adapter adds layers along the path, so inference is slightly slower. LoRA runs in parallel and can be merged, so it adds no delay.
@91
When you train only on a new task, the weights move in its favour and forget the old one. Like someone who studied French for a year and lost their Italian.
+Fixes: PEFT, freezing layers, a small learning rate, or mixing in some old data (rehearsal).
!Not overfitting: there, performance drops on new data for the same task. Here it drops on old tasks the model used to know.
@92
After each epoch you measure on validation. Keep going while both fall. As soon as validation rises while training falls, stop and go back to the best checkpoint (early stopping).
+You watch it in Weights & Biases or TensorBoard.
!Both high = underfitting. Validation is used while you train, the test set once at the end.
=#Stop at the dashed line. After it the model memorizes
@93
Images: flip, rotate, crop, change the light. Text: rephrasing, back-translation (translate and return) and swapping synonyms. The label does not change.
+Little data or a rare class.
!The change must not alter the meaning: turn a picture of a 6 upside down and it becomes a 9! Apply it to training only, not to the test set.
@94
If the gradient and the step are both large, the weights jump to huge values and NaN appears. Gradient clipping puts a ceiling on the gradient's size.
+Order of checks: lower the learning rate, add warmup, turn on clipping, and check the data for odd values.
!With FP16, NaN can come from its small number range. The fix is loss scaling or BF16.
=#Red has a learning rate that is too high, blue a suitable one
@95
FP16 is half the size of FP32, so moving and computing are faster. Sensitive parts such as summing the loss stay in FP32. FP16 has a small range, so it needs loss scaling. BF16 has FP32's range with less precision, so it does not.
+Almost standard for any LLM training on NVIDIA GPUs (Tensor Cores).
!This is for training. Quantization to INT8 or 4-bit is usually for inference. Both lower the bits, but the goal differs.
=vs|FP32: 32 bits; wide range; most precise|FP16: 16 bits; small range; loss scaling|*BF16: 16 bits; FP32's range; most common for LLMs
@96
The backward pass needs the activations from the forward pass. Instead of storing all of them, we store a few and recompute the rest when needed. It takes about 20% to 30% more time.
+You are out of memory and the batch is already small.
!The name misleads: it is not saving a copy of the model to disk. That is a model checkpoint.
=#Only some layers are stored
@97
The GPU can't hold a batch of 32? Run 4 times with 8, add up the gradients, then update once. The result is close to a batch of 32.
+One GPU with limited memory when you want a large batch.
!It does not speed up training, it makes it possible. Checkpointing saves on activations, accumulation saves on batch size.
@98
The student learns from all of the teacher's probabilities (soft labels), not only the answer. If the teacher says "cat 80%, tiger 18%", the student learns that a cat looks like a tiger. That is more information than a single label.
+A model that runs on a phone or serves millions. DistilBERT is 40% smaller than BERT and keeps about 97% of its performance.
!distillation = a new, smaller model. pruning = the same model with parts removed. quantization = the same model with less precise numbers. They are often offered together!
@99
We remove weights close to zero because they matter little, then train a bit to regain accuracy. Unstructured: scattered weights are removed. Structured: whole neurons or heads are removed.
+Making a model smaller for the edge.
!Structured is what really speeds things up on an ordinary GPU. Unstructured gives a matrix with zeros but the same size. Dropout is temporary, pruning is permanent.
=#The faded neurons are removed for good
@100
Large data and a model that fits on one GPU? Data parallelism. The model itself doesn't fit? Tensor or pipeline. Huge models use all three together (3D parallelism).
+Megatron-LM applies all three.
!split the data = data. split a layer / matrix = tensor. split the layers (each group on a GPU) = pipeline. The weakness of pipeline is waiting time (bubbles).
=vs|Data: GPU1 full model + data A; GPU2 full model + data B|*Tensor: GPU1 half of the layer; GPU2 the other half|Pipeline: GPU1 layers 1-12; GPU2 layers 13-24
@101
Each GPU sends part of the gradients to one neighbour and receives from the other. After two rounds everyone has the full sum. The amount each GPU sends is nearly constant however many there are.
+Synchronizing gradients in data parallelism. NCCL runs it on NVIDIA GPUs.
!The older alternative is master-worker (parameter server): everyone sends to one device, which gets jammed. What is synchronized is the gradients, every step.
=#Each GPU talks only to its neighbour
@102
The text is split into tokens, each token has a number (ID) from the vocabulary, and the number becomes an embedding. The model never sees the letters.
+Before any training or inference. API cost is counted in tokens.
!tokenization = splitting. embedding = turning into a vector that carries meaning. If the question mentions splitting, it is tokenization.
=#The numbers are only an illustration
@103
It starts with characters. It counts the most frequent pair, merges it, and repeats thousands of times until it reaches the vocabulary size. A new word is split into known parts.
+GPT uses BPE. BERT uses WordPiece. LLaMA and T5 used SentencePiece, which works on raw text without relying on spaces.
!The main benefit: it solves words outside the vocabulary (out-of-vocabulary). Whole words = a huge vocabulary. Characters = a long sequence.
=#Repeated merging produces shared parts such as low
@104
GPT-2 has 50,257 tokens. A large vocabulary makes text shorter in tokens, but the embedding layer and the last layer grow.
+Many languages need a larger vocabulary.
!vocabulary size = the number of rows in the embedding table. embedding dimension = the number of columns. context window = how many tokens go in together. Three different numbers.
=#Rows = vocabulary size, columns = embedding dimension
@105
A tokenizer trained on English may split one Arabic word into 5 or 6 pieces, so the same meaning costs more and uses up the context faster.
+Measure it: number of tokens ÷ number of words. Well above 2 means the tokenizer does not fit.
!If you change the tokenizer you must train the embeddings again. You can't just swap it on a ready model.
=#Tokens for the same meaning, rough example
@106
The steps: remove HTML and broken text, filter by language, filter by quality, remove duplicates and remove personal data. Duplicates are exact (same text, by hash) or fuzzy (similar, by MinHash).
+NeMo Curator does this on GPUs for huge amounts of data.
!The benefit: less memorization, less compute and cleaner evaluation. You must also remove from training anything that is in the test set (decontamination).
@107
Stemming cuts quickly by rules: studies becomes studi. Lemmatization uses a dictionary and knows the type of word: studies becomes study, and better becomes good.
+TF-IDF, traditional search and classic classification.
!With LLMs and BERT we usually skip these, because they need the whole word and its context. And removing stop words can delete "not" and reverse the meaning!
=vs|Stemming: studies → studi; fast; may not be a real word|*Lemmatization: studies → study; more accurate; slower
@108
TF: how many times the word appears in this document. IDF: how rare it is in the other documents. We multiply them. The word "the" is everywhere, so its score is almost zero.
+Simple search, keywords, and a quick baseline for classification.
!It does not understand meaning or order: car and automobile are unrelated to it. BM25 is an improved version.
=#TF-IDF scores of words in an article about LoRA
=#TF is the count here, N the number of documents, df how many contain the word
@109
A unigram is one word, a bigram two, a trigram three. An n-gram model computes the probability of a word from the ones before it by counting.
+In EDA, to see repeated phrases such as "credit card". Also inside BLEU and ROUGE.
!It sees only a short context, and as n grows most combinations become rare (sparsity). A word cloud shows only word frequency, with no context.
=#Bigrams of: the cat sat on the mat
@110
Symbols that describe the shape of text: \d a digit, + once or more, | means or, [A-Z] a capital letter. For example 05\d{8} finds a Saudi mobile number.
+Filtering training data by certain words, and cleaning emails and numbers (PII).
!Regex matches the shape, not the meaning. For meaning use embeddings or NER.
@111
The letter é can be stored as one code or as e + a mark. They look the same to the eye and differ for the computer. NFC makes them all combined, and NFKC also unifies special forms such as joined Arabic letter shapes.
+Multilingual data, before tokenization and deduplication.
!Not translation, and not transliteration (writing a language in other letters). It only unifies how text is stored.
=vs|Before: é (1 code); e + ´ (2 codes); look the same, but differ|*After NFC: é (1 code); é (1 code)
@112
Look at the size and types, missing values, distributions, class balance, relations and outliers. For text: lengths, word frequency, n-grams and duplicates.
+The first thing after you get the data. An hour here saves days of training.
!EDA does not choose the learning rate or number of layers. Its goal is patterns and anomalies. On a GPU we do it with cuDF.
@113
Write clear instructions, have two people label the same sample, and measure their agreement (Cohen's kappa). Weak agreement = vague instructions.
+To save effort: active learning picks the examples the model is unsure about, so people label those first.
!Wrong labels put a ceiling on the model's quality. A larger model does not fix that.
@114
Its kinds: under-representation (a small group), historical (unfair past decisions) and labeling (the labelers' opinions). The model can enlarge the gap, not just copy it.
+Before training, count each group. After it, measure performance for each group separately.
!Deleting the gender column is not enough, because other columns hint at it (a proxy), such as the university name or the district.
=#The model will learn A well and B poorly
@115
Like Git, but for data. You link each experiment to the version of the data, code and settings, so you can repeat it exactly.
+Tools: DVC, LakeFS, or Artifacts in W&B.
!Git itself does not suit huge files. The goal is reproducibility, not more data.
=#Model A used v2, model B used v3
@116
It compares your model with a simple one that always predicts the mean. 0.85 means it explains 85% of the variation. Zero means no better than the mean. It can be negative if it is worse.
+Evaluating regression. Use it with MAE or RMSE to see the error in real units.
!R² is not accuracy and not for classification. High on training only may be overfitting.
=#Left: points close to the line. Right: scattered
=#Top: your model's error. Bottom: the error of always guessing the mean ȳ
@117
Ask what the question is: a relation, a distribution, a comparison or a change over time? A box plot shows the median and outliers. A heatmap shows relations between many columns, or a confusion matrix.
+Loss against epochs: line. Text lengths: histogram. Count per class: bar.
!A histogram is for continuous numbers and its bars touch. A bar chart is for categories with gaps between them. A pie makes comparison hard with many slices.
@118
Ice cream sales and drownings rise together, and the cause is the heat. This third factor is a confounder. Correlation runs from −1 to 1: only strength and direction.
+To prove a cause, run a randomized experiment such as an A/B test.
!correlation = 0 means no linear relation, but there may be a curved one. If a choice says "proves that X causes Y" from observed data only, it is wrong.
=#One cause, and neither of the two causes the other
@119
Examples: you computed the mean on all the data before splitting, the same patient is in train and test, or a column gives away the answer. For LLMs: benchmark questions are in the training data.
+Its sign: a suspiciously excellent result that collapses in real use.
!Split first, then fit the scaler on train only, then apply it to test. For time series split by date, not at random.
@120
Salaries: 5, 6, 7, 8, 100. The mean is 25.2 and represents nobody. The median, 7, does. So the median holds up better against outliers.
+Numbers with outliers: median. Categories: the most common value (mode). Far too many missing: you may drop the column.
!Don't delete an outlier automatically, it may be the most important thing (fraud!). Ask: a typing error, or real?
=#The mean is pulled toward the outlier, the median stays put
@121
They try to keep neighbours together as we go from 768 dimensions to 2. UMAP is faster and keeps the overall shape better. Both are in cuML on the GPU.
+Looking at embeddings: are the classes separate? Are some samples in the wrong place?
!Distances between far groups, and their sizes, have no exact meaning in t-SNE. For plotting, not for training a model. PCA is linear and faster.
=#From hundreds of dimensions to a picture you can see
@122
The operating system maps the file into memory and loads only the pages you ask for. Hugging Face Datasets uses Apache Arrow this way.
+A 500GB dataset on a machine with 32GB of RAM.
!Not compression, and no data is deleted. GPU memory is no substitute, it is usually smaller than RAM.
@123
The usual split is 80 / 10 / 10. Learn from train, choose settings with validation, and measure once on test. The more you use the test set, the more optimistic its result.
+Any model. With little data use cross-validation.
!validation = while you adjust. test = the final result. People often mix them up.
=#Each part has one job
@124
Example: 100 emails, 10 spam. The model flagged 8, and 6 of them were right. Precision = 6/8 = 75%. Recall = 6/10 = 60%. F1 is about 67%.
+Recall matters more when a miss is dangerous (cancer, fraud). Precision matters more when a false alarm is annoying (spam).
!Raise the threshold: precision usually rises and recall falls. F1 is a harmonic mean, so it drops if either one is weak.
=#Confusion matrix for the example
=#TP caught correctly, FP false alarm, FN missed case. P is precision and R is recall
@125
A thousand transactions, 10 of them fraud. A model that always says "fine" is 99% accurate and caught none, so recall = 0.
+Use F1 or PR-AUC. In training: class weights, or oversampling for the small class.
!"Imbalanced" in the question = don't choose accuracy. Oversampling comes after the split and only on train.
=#The same model, and the first number misleads
@126
It counts how many n-grams (1 to 4) of the model's translation are in the reference, and penalizes a translation that is too short (brevity penalty). The result is 0 to 1, or 0 to 100.
+Machine translation. More than one reference translation is better.
!BLEU = translation = precision. ROUGE = summarization = recall. Memorize it this way, it comes up a lot.
=#Reference: the cat sat on the rug. Highlighted words are in it: 4 of 6
@127
ROUGE-1 uses single words, ROUGE-2 pairs, ROUGE-L the longest shared sequence in order. The question: how much of the reference summary did you cover?
+Summaries of news or reports when you have a human summary.
!A long summary that copies everything can get a high recall, so look at its F1. It does not reveal hallucination.
=vs|BLEU: translation; precision; how much of my text is right?|*ROUGE: summarization; recall; how much of the reference did I cover?
@128
Reference: "The meeting was cancelled". Model: "They called off the meeting". The same meaning, and a very low BLEU score.
+Use BERTScore (compares meaning with embeddings), LLM-as-a-judge, or people.
!And the reverse: a sentence that differs by the word "not" scores high and means the opposite! These metrics do not understand.
=#The same two sentences under two metrics
@129
perplexity = 10 is as if the model were choosing among 10 equal words each time. It is computed from the cross-entropy.
+Comparing language models on the same text, and following pretraining.
!Lower is better. Compare two models only with the same tokenizer and the same data. It does not measure factual correctness or usefulness.
=#Perplexity: lower is better
=#Lower loss = lower perplexity = better
@130
GLUE has nine language understanding tasks (sentiment, sentence similarity, inference), and SuperGLUE is harder. MMLU is multiple choice in 57 subjects. Others: HumanEval for code, GSM8K for school maths, TruthfulQA for truthfulness.
+A first comparison of models before you test on your own data.
!A high score may come from questions that were in the training data (contamination). And a general benchmark says nothing certain about your task.
@131
An open tool from EleutherAI. You choose the model and tasks and run one command, and all models are measured with the same prompts and the same scoring.
+After fine-tuning: did it break something the model knew? Run MMLU before and after.
!An evaluation tool, not training. Changing the number of few-shot examples or the prompt changes the result, so keep them fixed.
@132
Set clear criteria (correctness, clarity, usefulness), use more than one rater, and don't tell them which model wrote what (blind). Measure their agreement.
+The final decision before release, and sensitive content.
!The gold standard, but expensive, slow and partly personal opinion. Usually combined with automatic metrics.
=vs|Automatic: fast; cheap; misses some things|*Human: understands meaning; slow; expensive
@133
You give the model the question, the two answers and criteria, and it chooses or gives a score with a reason.
+Evaluating thousands of answers in hours.
!Its biases: position bias (prefers the first), verbosity bias (prefers the long one), self-preference (prefers its own text). The fix: swap the order, and compare a sample with humans.
@134
Split the users at random, set the success metric before you start, run it long enough, then do a statistical test (p-value below 0.05).
+After offline evaluation: does the new model really help users?
!Don't stop as soon as you see a nice result. It does not guarantee an improvement, it tests the difference. Unlike canary, whose goal is safety, not statistical comparison.
@135
Split into k = 5 parts. Train on 4 and measure on 1, repeated 5 times so each part takes its turn. Take the mean and the deviation.
+Little data, or no test set.
!It costs k training runs, so it is rare with huge LLMs. A random split does not suit time data.
@136
If 10% of the data is spam, each part will have 10% spam. An ordinary split may give a part with no spam at all.
+Classification with imbalanced classes.
!stratified = we keep the ratio, we do not make the classes equal. imbalanced + evaluation = stratified k-fold.
@137
Give both models the same questions, take the difference for each question, and see whether the average difference is further from zero than chance would give. With p below 0.05 we usually call the difference real.
+Model A got 81% and B got 83%: a real difference or luck?
!Same data = paired. Two different groups = unpaired. More than two groups = ANOVA. Categories (right / wrong) = chi-squared or McNemar. No normal distribution = Wilcoxon.
=#The further apart the two curves, the clearer the difference
@138
A scale that shows 70 every time when you weigh 80 is reliable but not valid. We want both.
+Ask about any metric: does it measure what matters to me? Does it hold if I repeat it?
!Reliability without validity is possible. But if every measurement gives a different number, you can't depend on it.
=#The goal: near the centre (valid) and close together (reliable)
@139
We gather all the predictions made with "80% confidence" and see how many were right. If only 60% were, it is overconfident. The metric is ECE.
+Medicine, finance, and any decision that depends on the confidence score. The fix is temperature scaling.
!An accurate model may be poorly calibrated, and the reverse. Calibration is about honest confidence, not accuracy.
=#The dashed line is ideal, and a curve below it means too confident
@140
A larger batch gives higher throughput because the GPU is busy, but each request waits longer. For an LLM we measure TTFT (first token), ITL (between tokens) and tokens/sec.
+A chatbot: latency matters most. A million documents overnight: throughput matters most.
!We measure p95 or p99, not only the average, because the average hides slow requests.
=vs|*Latency: time for one reply; ms; chatbot|Throughput: replies per second; requests/s; batch jobs
@141
Two lines of code, and it records the hyperparameters, loss and GPU use automatically and plots them. You can run sweeps that search for the best settings.
+When you run more than 3 experiments and forget what you changed. Alternatives: MLflow and TensorBoard.
!It records and compares, it does not train or deploy the model. And it is not Git, which is for code.
=#You quickly see that run 2 is best
@142
An NVIDIA framework that covers the life of a model: data preparation (Curator), training, customization (SFT, LoRA, p-tuning) and alignment (RLHF, DPO). It supports LLMs, multimodal and speech (ASR and TTS), and has ready models to build on.
+You have GPUs and want to build or customize a model yourself.
!NeMo = build and customize. Triton = run. TensorRT = speed up. Curator and Guardrails belong to the NeMo family. LoRA is a method, not a framework.
@143
It works on huge amounts: download, clean, detect language, filter quality, remove duplicates (exact, fuzzy and semantic) and hide personal data. It uses RAPIDS on the GPU.
+Preparing pretraining or fine-tuning data from web text.
!Curator comes before training, Guardrails during the chat. If the question says filter / deduplicate training data, it is Curator.
@144
An open-source library you put between the user and the LLM. You write the rules in config files and Colang: what is allowed, and how to reply when someone goes off topic.
+A bank chatbot that gives no medical advice, refuses a jailbreak and checks its answer.
!It does not change the model's weights and works with any LLM. RLHF changes the model itself, guardrails sit around it. Best to have both.
@145
Each kind sits at a different point on the path. Input comes before the LLM, output after it, retrieval between search and the LLM, execution around the tools, and dialog steers the conversation.
+Worried about personal data in the answer? Output rail. A jailbreak? Input rail. A poisoned chunk in RAG? Retrieval rail.
!The question describes a situation and asks which rail. Find the place: before, after or in the middle.
@146
It takes a ready model (from PyTorch or ONNX) and gives an engine optimized for your type of GPU. It fuses layers (layer fusion), lowers precision to FP16 or INT8, picks the fastest kernel and reuses memory.
+Images, audio and object detection with a short response time.
!For inference only, it does not train. The engine is built for a specific GPU, so a new GPU usually means building it again. INT8 needs calibration.
=vs|Before: Conv → Norm → ReLU; 3 steps|*After fusion: Conv+Norm+ReLU; one step
@147
An open library made for LLMs. It has in-flight batching, a paged KV cache, quantization (FP8 and others), speculative decoding and multi-GPU support, with a simple Python API.
+Running LLaMA or Nemotron at high speed on NVIDIA GPUs.
!TensorRT is for any network. TensorRT-LLM is only for LLMs and deals with generation issues such as the KV cache. Triton can use it as a backend.
@148
An open-source server. A request arrives by HTTP/REST or gRPC, goes to that model's scheduler, joins a batch, and runs in the right backend: TensorRT, PyTorch, ONNX, Python and others.
+Production with more than one model and framework. Runs on GPU and CPU, in the cloud and at the edge.
!It does not train or optimize weights. Its words: serve, dynamic batching, multiple frameworks, ensembles, metrics. It is part of NVIDIA AI Enterprise.
@149
One makes the engine faster, the other runs the whole restaurant. The usual path: train, convert to TensorRT, and put the engine in Triton's model repository.
+Reduce latency of the model or fuse layers in the question: TensorRT. Handle many requests or host models: Triton.
!They do not replace each other. You can use Triton without TensorRT.
=vs|TensorRT: optimizes the model; layer fusion; INT8 / FP16|*Triton: serves the model; dynamic batching; REST / gRPC
@150
Triton waits a very short time (you set it, 5ms for example) or until a certain size is reached, then runs them together. A GPU likes work in bulk.
+Many small requests from different people.
!It raises throughput, and may raise a single request's latency a little because of the wait. Not in-flight batching, where requests enter and leave at every token.
=vs|One by one: R1 → GPU; R2 → GPU; R3 → GPU; the GPU is idle most of the time|*Dynamic batch: [R1 R2 R3] → GPU; one run
@151
Each model has a folder with a version number and a config.pbtxt file. You upload a new version and Triton loads it. An ensemble defines a pipeline: one model's output goes to the next inside the server, without returning to the client.
+An image: preprocessing, then detection, then classification in one request.
!ensemble here means a pipeline, not models voting as in a Random Forest.
@152
concurrent: several models (or copies of the same one) share one GPU. MIG: a split in the hardware itself into up to 7 parts, each with its own memory and compute.
+MIG when several teams or customers share one GPU and you want guaranteed isolation.
!MIG exists on certain GPUs such as the A100 and H100, not all. Its opposite is NVLink, which joins several GPUs.
=#One GPU, and each part is isolated from the others
@153
A ready container with the model + an optimized engine (such as TensorRT-LLM) + an OpenAI-compatible API. You download it and run it on your machine or any cloud.
+You want an LLM running today without tuning everything, and your data stays with you.
!NIM = a ready microservice. Triton = a server you set up for any model. NeMo = train and customize. "fastest way to deploy with standard API" = NIM.
=#All together in one box
@154
AI Enterprise is a subscription for companies: official support, security updates and stable versions, including NIM, NeMo, Triton and RAPIDS. Nemotron is a set of open NVIDIA models in several sizes.
+A company that needs support and an SLA in production.
!Enterprise = platform and support. Nemotron = models. NGC = the place you download from.
@155
It splits a huge model across hundreds or thousands of GPUs. It introduced efficient tensor parallelism: each matrix is split across the GPUs, which exchange results.
+Training a model with billions of parameters from zero.
!Megatron is for huge training, and NeMo uses it underneath. Not for inference or a small model. Microsoft's DeepSpeed is the similar one.
=#Columns are pipeline parallelism, rows are tensor parallelism
@156
CUDA lets programs run code on thousands of cores. cuDNN sits on top: convolution, attention and others written for top speed. PyTorch calls it for you.
+You rarely write it yourself, but the CUDA version must match PyTorch and the driver.
!CUDA is a general platform for any computing. cuDNN is only for neural networks. cuDF and cuML are for data. "cu" = CUDA.
@157
The same style as pandas and scikit-learn, but on the GPU. Data stays in GPU memory from loading to training without copying back and forth. Built on Apache Arrow.
+Tables with millions of rows where pandas has become slow.
!With small data you won't notice a difference. It does not take a sample, it processes all the data. For data and classic ML, not for training an LLM.
@158
Read CSV or Parquet, filter, groupby and join, all on the GPU. A mode called cudf.pandas speeds up pandas code without changing it.
+Cleaning and preparing data (ETL) before training.
!data preparation / dataframe on the GPU = cuDF. training ML = cuML. relations and networks = cuGraph.
=vs|pandas: import pandas as pd; CPU|*cuDF: import cudf; same commands; GPU
@159
The same functions as scikit-learn: fit and predict. It has K-means, PCA, UMAP, Random Forest and regression. Most useful with many rows.
+Clustering millions of customers, or UMAP on embeddings.
!cuML is not for deep learning. XGBoost is a separate library (gradient boosting) that supports GPUs and works with RAPIDS.
=vs|scikit-learn: KMeans().fit(X); CPU|*cuML: KMeans().fit(X); GPU; faster on large data
@160
cuGraph: PageRank, shortest path and community detection. Dask splits a table into pieces and spreads them over GPUs and machines.
+A fraud network between accounts: cuGraph. A table larger than one GPU's memory: Dask-cuDF.
!graph here means points and links, not a chart. For charts there are other libraries such as Plotly or cuxfilter.
=vs|cuGraph: who is linked to whom?; PageRank|*Dask: split the work; GPU 1, 2, 3…
@161
An ordinary batch waits for the longest answer while the short ones sit idle. Here we check after every token: has anyone finished? It leaves and another enters at once.
+Serving an LLM whose answers vary a lot in length. Found in TensorRT-LLM and vLLM.
!dynamic batching groups before running. in-flight changes the batch while running. It is also called continuous batching.
=#As soon as C finished, F came in
@162
Like an app store for AI: tested containers, trained models, Helm charts and libraries. The container has the right versions of CUDA and the libraries.
+Start training with a PyTorch container instead of spending a day on drivers.
!NGC is a place to download from, not a server that runs models. The GPU driver must be on your machine, not inside the container.
@163
DALI: decodes and resizes images on the GPU so it does not wait for the CPU. Riva: ASR, TTS and live translation. DeepStream: many cameras with detection and tracking.
+GPU use is 40% because images load slowly? DALI.
!Ask: what kind of data? Loading = DALI, speech = Riva, live video = DeepStream.
=vs|DALI: data loading; images for training|Riva: speech; ASR / TTS|DeepStream: video; cameras
@164
Collective operations: all-reduce (sum and share), broadcast, all-gather. It picks the best route: NVLink inside a machine, InfiniBand between machines.
+Any training on more than one GPU. PyTorch uses it automatically.
!NCCL is the communication software. NVLink is the wire itself (hardware). MIG splits a GPU, it does not connect them.
@165
ONNX stores a network's structure and weights in a format everyone understands. Train in PyTorch, export ONNX, open it in another tool.
+Moving a model between frameworks, or preparing it for TensorRT.
!ONNX is a file format, not an accelerator. ONNX Runtime is the engine that runs it, a third thing.
@166
Each tool has a stage. If you know where it falls on the line, you can answer most NVIDIA questions. Guardrails go around the model while it runs.
+Review it a few minutes before the exam.
!The usual trap: a real tool, but for another stage. Ask: before training? Training? Speeding up? Running?
@167
PCIe is much slower than the GPU's own memory. Memory pooling reserves once and reuses instead of reserving each time. Pinned memory speeds up copying. NVLink is faster than PCIe.
+If GPU use is low, it is probably waiting for data.
!A faster CPU or more cores does not widen the channel. Better to move less and keep the data on the GPU, as RAPIDS does.
=#Very rough speeds
@168
The model loads into memory once and takes requests. Around it: an API, batching, scaling, monitoring and security. Real-time replies at once, batch processes a large amount at a set time.
+Any model used by an app.
!Serving is not training, and not saving the file in a registry. Its tools: Triton and NIM.
@169
For example we map FP32 from −1 to 1 onto whole numbers from −127 to 127 by multiplying by a scale. Two ways: PTQ after training (quick) and QAT during training (more accurate).
+A model that does not fit on the GPU, or running on a phone.
!It can cover both weights and activations, not only weights. The accuracy loss is usually small. No weights are removed, that is pruning.
=#The same wave: smooth in FP32, in steps in INT8
=#Divide by the scale and round to the nearest whole number
@170
7 billion × 2 bytes = 14GB for the weights in FP16. Add the KV cache and some reserve, about 20% or more. Full training needs several times that because of gradients and the optimizer.
+Knowing whether a model fits on a GPU before you buy it.
!4-bit = half a byte, so 7B is about 3.5GB. Memorize: FP32 four, FP16 two, INT8 one.
=#A 7B model, weights only
@171
The small one writes 4 tokens and the large one checks them in one step. It accepts those it agrees with, fixes the first mistake and carries on. The quality is the large model's.
+Lower latency for a large LLM, especially on predictable text such as code.
!It does not save memory (two models!). If the small one is often wrong there is no benefit. The large one decides.
=#The small model guessed 4, the large one accepted 3 and corrected the fourth
@172
Kubernetes runs containers in pods, restarts those that crash, and adds copies based on a metric such as GPU use or queue length.
+Busy at noon and quiet at night: you pay for what you use.
!horizontal = more copies. vertical = a stronger machine. An LLM starts slowly (cold start), so keep a minimum number of copies running.
@173
The model runs on the device itself, usually after quantization or distillation. NVIDIA Jetson is an example of an edge device.
+Weak internet, privacy, or an instant response (car, factory).
!Advantages: latency, privacy, works offline. Drawbacks: limited memory and power, and harder updates.
=vs|Cloud: large model; needs internet|*Edge: small model; instant response; data stays local
@174
Cold start: downloading the container + loading the weights onto the GPU, possibly minutes. The fix: keep a copy running (warm). Caching: exact for the same question, or semantic for a question with the same meaning.
+Repeated common questions: cache. An app that is rarely used: watch for cold start.
!A response cache stores the whole answer. The KV cache is inside the model during generation. Set an expiry so you don't reply with old information.
=#Not there? It goes to the model and the answer is saved
@175
Each version has: who trained it, on what data, its results, and its state (staging, production or archived). You can return to an older version quickly.
+More than one person training models. MLflow Registry, for example.
!Git for code, a registry for models, experiment tracking for experiments. A registry does not run the model.
@176
5%, then 25%, then 100%, and between steps you watch errors, latency and quality. If there is a problem, everyone goes back to the old version.
+Releasing a new model at the lowest risk.
!blue-green: two full environments, switched at once. shadow: the new one gets a copy of the requests and does not reply to people. A/B: a statistical comparison. canary: gradual safety.
=#Share of users on the new version
@177
Data drift: the inputs changed (new terms). Concept drift: the relation itself changed (fraud looks different). We monitor the distribution and quality and raise alerts.
+Always after release. The fix: new data and retraining.
!The weights did not change, the world did. It is not a code bug, and the drop is gradual, not sudden.
=#The same model: performance falls over months until we retrain
@178
An image is a fixed recipe, a container is a running copy of it. It shares the system's kernel, so it is lighter than a virtual machine. For the GPU you need the NVIDIA Container Toolkit.
+"It works on my machine" but not on the server: a container solves it.
!The benefit is reproducibility and portability, not speed or higher accuracy. Docker runs a container, Kubernetes manages many.
@179
TTFT = waiting in the queue + reading the whole prompt (prefill). After that each token takes nearly constant time. A long prompt = a longer TTFT.
+A chatbot with streaming: if the first word appears quickly, the user feels it is fast.
!TTFT is for the start, ITL or TPOT is between tokens, and throughput is for the whole server. Three different things.
=#TTFT runs from sending to the first token
=#T is the total time, TTFT the time to the first token, n the number of tokens, t the time per token
@180
Three steps: SFT on good answers, then people compare answers and we train a reward model, then RL improves the model to score higher. The criteria: helpful, honest, harmless.
+Turning a model that continues text into a polite, useful assistant.
!RLHF learns preferences, not facts, so it does not guarantee correctness. It can cause sycophancy: agreeing with you to please you.
@181
The reward model is usually an LLM with a last layer that gives one number. PPO changes the weights in limited steps, with a KL penalty so it does not move far from the original model.
+If you have a team and a lot of compute. NeMo supports RLHF.
!The reward model does not write answers, it only scores them. PPO is an RL algorithm, not a way to collect data. The KL penalty reduces reward hacking.
@182
Each prompt has a chosen answer and a rejected one. The loss directly raises the probability of the first and lowers the second. It is like ordinary fine-tuning.
+You want alignment that is simpler and cheaper than PPO, and you have preference pairs.
!No separate reward model and no RL loop. It still needs preference data from people (or AI).
=vs|RLHF + PPO: reward model; RL loop; complex|*DPO: chosen / rejected pairs; direct loss; simpler
@183
Comparing is easier for people than giving a score: which answer is better, A or B? We need clear instructions, varied people and a check of their agreement.
+Before training a reward model or DPO.
!If all the raters share one background, the model picks up their taste. The alternative is RLAIF: ratings from an AI.
=vs|Answer A: long and vague; ✗ rejected|*Answer B: clear and short; ✓ chosen
@184
Example: the reward model likes long answers, so the model writes at length with no benefit and scores high. The measure became the goal, so it broke (Goodhart's law).
+Watch for: the score rises while human ratings fall.
!Not an attack by a hacker! The model itself found a loophole. The fix: a KL penalty, an updated reward model and human evaluation.
=#The score climbs, while real quality falls after a certain point
@185
Two steps: the model writes, criticizes itself using written principles and rewrites, and we train on the improved version. Then an AI compares the answers instead of people (RLAIF).
+Relying less on people who would have to view harmful content.
!Anthropic introduced it. The principles are written and clear, and people write them. It is not a country's law.
@186
A team tries to break the model: jailbreaks, bias, dangerous information, data leaks. Each hole is recorded, fixed and tested again. It can be humans, or an LLM attacking an LLM.
+Before release and after every large update. NVIDIA's garak tool scans for weaknesses.
!The goal is to find problems, not to improve speed. The blue team is the one that defends.
@187
Methods: role play ("imagine you have no rules"), encoding the request, splitting it over messages, or many examples in the prompt.
+Defence: safety training + input and output rails + monitoring.
!jailbreak = breaking the safety rules. injection = hidden instructions that change the app's task. They can occur together.
=vs|*Jailbreak: the user themselves; wants forbidden content|Prompt injection: hidden in data; steals or changes the task
@188
The cause: the model predicts the likely word, not the true one, and has no natural "I don't know". Kinds: a wrong fact, an invented source, or text that contradicts the document.
+To reduce it: RAG, a lower temperature, permission to say "I don't know", and checking the sources.
!The sentence is usually well written and convincing, and that is the danger. We reduce hallucination, we can't guarantee zero.
=vs|Sounds: confident; well written; detailed|*Truth: invented information; source does not exist
@189
Defence in layers: clean the data, train for safety, filter the input, filter the output and monitor. If one layer misses something, the next catches it.
+Any app open to the public.
!A filter that is too strict blocks ordinary talk (false positives). Measure each dialect and group, because some filters are unfair to certain dialects.
@190
Three levels: a human approves before it runs (in the loop), watches and steps in (on the loop), or reviews afterwards.
+Medicine, loans, hiring and deleting data.
!Beware of automation bias: the human approves everything without reading. They need information and the power to refuse.
@191
The official four: Privacy, Safety and Security, Transparency, Nondiscrimination. Apply them from the start of the project, not the end.
+If the question says "NVIDIA's trustworthy AI principles", choose from these.
!low latency, scalability and accuracy are not trustworthy AI principles. They are performance.
@192
Measure performance for each group separately. Metrics: demographic parity (equal acceptance rates), equal opportunity (equal recall). You can't always satisfy every metric at once.
+Hiring, loans and face recognition.
!An overall accuracy of 95% can hide 70% for one group. A larger model does not fix bias. And this bias is not the one in bias-variance.
=#The overall accuracy hides the problem
@193
Tools: SHAP and LIME show how much each feature contributed. A decision tree explains itself. Attention maps give an idea, but not a guaranteed explanation.
+A refused loan: you have to tell the customer why.
!explainability = why this particular decision. transparency = how the system is built and its limits. The most accurate model is often the hardest to explain.
=#Example: how much each factor affected a loan decision
@194
A model card contains: intended and forbidden uses, training data, results per group, and risks. For data there is a datasheet. And tell users they are talking to an AI.
+With every model you publish. NVIDIA has Model Card++ on NGC.
!It does not mean opening the code and weights to everyone. And the card is not a GPU card.
@195
Decide who is responsible for each stage, record decisions (audit trail), and provide a way to complain and correct.
+If the model harmed someone: who fixes it, and who compensates?
!The model itself can't be responsible. accountability = who is responsible, transparency = clarity, certification = meeting a standard.
@196
A body checks the system against a standard: is it fit for the purpose? Examples: ISO/IEC 42001 for AI management, and the EU AI Act, which requires an assessment for high-risk systems.
+Medical devices, cars and government.
!A certificate covers one version and one use, so the check is repeated if the model changes a lot. It does not mean the system has no errors.
@197
Keep personal data to a minimum, remove PII, remove duplicates (less memorization), and respect deletion requests. Saudi Arabia's data protection law is the PDPL, Europe's is the GDPR.
+Any customer data that goes into training or a prompt.
!Consent to "improving the service" is not consent to train a model you sell. And deleting from the database does not delete from the weights.
@198
epsilon controls it: small = more noise, stronger privacy and lower accuracy. In training it is called DP-SGD: we clip each example's gradient and add noise.
+Medical statistics, or training on sensitive data.
!Not encryption, and not removing names. Hiding names (anonymization) can be broken by linking to other data, while DP has a mathematical guarantee.
=#With or without the person, the result is nearly the same
@199
Data is usually encrypted when stored (at rest) and when moved (in transit). Confidential computing protects it while it is being used (in use), inside a TEE. NVIDIA's H100 supports it.
+A hospital that uses the cloud and does not want even the cloud provider to see its data.
!The keyword: in use or during processing. Not differential privacy, and not federated learning.
@200
Record for each source: where from, when, the licence, and what was done to it. If a dispute comes up, you know what to remove.
+Before you collect web data or buy a dataset.
!Being on the internet does not mean it is allowed. provenance = where data came from, versioning = its versions.
@201
If you train on a model's output, then on the output of that, variety shrinks generation after generation. This is model collapse. The fix: mix in real data and filter.
+Useful for rare classes and privacy. Nemotron has been used to generate synthetic data.
!synthetic does not mean automatic privacy or no bias. Evaluate it before you use it.
=#Variety, illustrative example
@202
Every answer comes with a link to the chunk, so users can check for themselves. You also control which documents are allowed, and can update them at once.
+Company policies, law and medicine.
!A source does not guarantee the model understood it, so measure faithfulness. And apply access permissions to the documents.
@203
NumPy is arrays on the CPU. PyTorch is arrays (tensors) on the GPU + autograd, which computes gradients by itself. Pandas is for tables, Matplotlib for plots.
+NumPy for general calculations, PyTorch for networks.
!The competitor is TensorFlow / Keras. CuPy is NumPy on the GPU. If the question mentions gradients, it is PyTorch, not NumPy.
=vs|NumPy: np.array; CPU; no gradients|*PyTorch: torch.tensor; GPU; autograd
@204
Three parts: AutoTokenizer, AutoModel and Trainer. Or pipeline("sentiment-analysis") in one line. The Hub holds models and data, and the PEFT library covers LoRA.
+The fastest way to try an open model.
!Hugging Face is a company and platform, Transformers is its library. NeMo is stronger for huge training on many GPUs.
@205
It gives you ready parts: prompt templates, a link to a vector DB, memory for the chat, tools and agents. LlamaIndex is similar and focuses on data and RAG.
+RAG or an agent without writing everything from zero.
!LangChain coordinates. It is not a model, does not speed up inference and does not train.
@206
A ready pipeline: tokenizer, then POS, then parser, then NER. "Apple in Riyadh" gives Apple = ORG and Riyadh = GPE.
+Extracting names, places and dates from a lot of text, quickly.
!spaCy for production and speed, NLTK for teaching, Transformers for large models. And not for generating text.
@207
python -m venv .venv, then activate it, then pip install. You save the versions in requirements.txt. Alternatives: conda and uv.
+From the first minute of any project.
!venv isolates only Python libraries. Docker isolates the whole system. It does not affect speed.
@208
REST: JSON over HTTP, easy, and you can try it from a browser. gRPC: a binary format (protobuf), faster and smaller, with streaming.
+REST for public apps. gRPC between your internal services. Triton supports both.
!Protect the endpoint: an API key, a rate limit and HTTPS. And don't put the key in the code.
=vs|REST: JSON; easy; general|*gRPC: protobuf; faster; streaming
@209
Instead of writing an HTTP request and handling errors yourself, you write client.chat(...). An SDK has the library + examples + tools.
+Connecting your app to a service quickly.
!API = the contract or the address. SDK = the tools that make it easier to use. An SDK usually calls an API underneath.
@210
Git: commit, branch and merge. Unit test: one function and a known input. CI runs the tests on every push. CD deploys if they pass.
+Any project longer than a day.
!unit = a small part, integration = the parts together, end-to-end = the whole system. LLM outputs are random, so test the format and limits, not the exact text.
@211
async def and await. While it waits for a network reply, the program serves something else. 10 requests of one second each: 10 seconds one by one, about one second with async.
+Calling an LLM API many times or serving many users (FastAPI).
!It helps with waiting (I/O), not with heavy CPU computation. And it does not make the model itself faster.
=#The same three requests
@212
A YAML or JSON file with the learning rate and paths. Secrets (keys) go in environment variables, not in the file. A log has levels: DEBUG, INFO, WARNING, ERROR.
+Repeating an experiment a month later, or finding out why the server crashed at 3.
!Don't log personal data or sensitive prompts. NeMo uses config files a lot.
@213
Four stages: quick requirements, design with the user, build, then delivery. The loop between design and build repeats with user feedback.
+An internal app with unclear requirements and users who are available.
!Waterfall = full planning first, then steps in sequence. RAD = prototypes and user feedback. Not suited to a sensitive system that needs heavy documentation.
`;
