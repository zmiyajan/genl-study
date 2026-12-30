// English versions of the lesson pages and key points. T(rows) builds a table; the first row is the header.
(()=>{
const T=text=>'<table>'+text.trim().split('\n').map((r,i)=>'<tr>'+r.split('|').map(c=>i?`<td>${c.trim()}</td>`:`<th>${c.trim()}</th>`).join('')+'</tr>').join('')+'</table>';
const U=text=>'<ul>'+text.trim().split('\n').map(l=>`<li>${l}</li>`).join('')+'</ul>';
const O=text=>U(text).replace('<ul>','<ol>').replace('</ul>','</ol>');
window.EN_KEYS={
nvidia:['NeMo = build, train and customize (fine-tune / LoRA / p-tuning)','NeMo Curator = data cleaning, NeMo Guardrails = chat safety (Colang)','TensorRT = speed: layer fusion + precision + multi-stream','TensorRT-LLM = LLM speed: in-flight batching + KV cache','Triton = production server: dynamic batching + multi-framework','NIM = ready container with an API','cuDF = pandas, cuML = scikit-learn, cuGraph = NetworkX','NGC = catalog, DeepStream = video, Riva = speech, DALI = image, video and audio loading'],
fundamentals:['Supervised = labels, unsupervised = clustering','Overfitting = great training, poor validation. Fix: dropout / L2','Backpropagation computes the gradients, the optimizer updates the weights','Learning rate = step size, epoch = one full pass over the data','Forward diffusion adds noise, reverse generates','Limited labeled data = transfer learning'],
transformer:['Q = what I look for, K = the title, V = the content','Dividing by √dk protects softmax from tiny gradients','Positional encoding = order, causal mask = no looking ahead','BERT = encoder (understanding), GPT = decoder (generation), T5 = both','Attention = O(n²), longer context = slower','KV cache speeds up generation, GQA shrinks its memory'],
prompt:['Zero = 0 examples, one = 1, few = more','Multi-step reasoning = chain-of-thought','Temperature 0 = stable, high = random and more hallucination','Top-k = fixed count, top-p = cumulative probability','Role and limits = system message'],
rag:['RAG = search + generation, weights unchanged','chunk → embed → store → retrieve → rerank → generate','Closeness in meaning = cosine similarity','Hybrid = BM25 + dense','Changing facts or needs a source = RAG, style = fine-tuning','Accuracy metrics: relevancy + context precision (not latency)'],
finetune:['LoRA = freeze + small matrices, QLoRA = LoRA + 4-bit','Prompt tuning trains a soft prompt, the model stays fixed','Validation loss up while training loss falls = overfitting','Distillation = student and teacher, pruning = removal, quantization = lower precision','Data / tensor / pipeline = data / one layer / groups of layers','Synchronization = ring all-reduce'],
data:['Subword (BPE) solves the rare word problem','EDA = find patterns and anomalies before training','Keywords = regex, many languages = Unicode normalization','Relationship = scatter, distribution = histogram','t-SNE / UMAP = reduce dimensions and plot','R² = explained variance','Larger than RAM = memory-mapped'],
eval:['BLEU = translation, ROUGE = summarization','Lower perplexity = better','No test set = cross-validation, imbalanced = stratified','A/B = compare two versions on real users','Two models + normal = paired t-test','Validity = the right thing, reliability = consistency'],
deploy:['Quantization = less memory, slightly less accuracy','Memory: FP16 = number of parameters × 2 bytes','ONNX = move the model, TensorRT = run it faster','Latency = response time, throughput = requests served','Data drift = the inputs, concept drift = the relationship','Canary = gradual release'],
ethics:['Privacy, Safety & Security, Transparency, Nondiscrimination','Misuse / effect on society = accountability','Certification = standards, not laws','Confidential computing = protects data while it is processed','New purpose = new consent','RAG increases trust because it cites the source'],
alignment:['RLHF: SFT → reward model → PPO','DPO = no reward model','Red-team = attack to find problems','Hallucination = confident and wrong','Reward hacking = gaming the score'],
python:['LLM library = Transformers, linking steps = LangChain','Text analysis = spaCy, arrays = NumPy','Experiment tracking = Weights & Biases','Docker = fixed environment, Kubernetes = management and scaling','RAD = repeated prototypes with the user']
};
window.EN_DEEP={
fundamentals:`<p>Start here even if you know nothing. Every other lesson builds on this one.</p>
<h3>1. What sits inside what?</h3>
<p><b>AI</b> is the big field: any system that does something needing intelligence. Inside it is <b>machine learning</b>: the system learns from data instead of us writing the rules. Inside that is <b>deep learning</b>: learning with neural networks that have many layers. Inside that is <b>generative AI</b>: models that make new content. An <b>LLM</b> is a generative model specialized in text.</p>
<div class="callout"><b>The difference they ask about:</b> classic ML needs a person to choose the features (word count, email length). Deep learning finds the features itself, but needs more data.</div>
<h3>2. Types of learning</h3>${T(`Type|Data|Example
Supervised|Comes with the answer (label)|Email: spam or not, predicting a house price
Unsupervised|No answer|Grouping similar customers (clustering)
Self-supervised|The answer comes from the data itself|Hide the next word and let the model predict it. This is how an LLM is trained
Reinforcement|Reward and penalty|RLHF`)}
<p>Supervised learning has two kinds: in <b>classification</b> the answer is a class, in <b>regression</b> it is a number.</p>
<h3>3. How does a model learn? Step by step</h3><p>Picture someone learning to throw darts:</p>${O(`<b>Forward pass</b>: throw. The model takes the input and gives a prediction.
<b>Loss function</b>: how far from the target? One number measures the error.
<b>Backpropagation</b>: go back from the error and work out how much each weight contributed. This is the gradient.
<b>Optimizer</b>: change the weights in the direction that lowers the error. The usual one for LLMs is <b>AdamW</b>.
Repeat thousands of times.`)}
<div class="compare"><b>Trap:</b> backpropagation <b>computes</b> the gradients, and the optimizer (gradient descent) <b>updates</b> the weights. If no optimizer is offered as a choice, pick backpropagation.</div>
<h3>4. Settings (hyperparameters)</h3><p>The model learns a <b>parameter</b>, such as a weight. You set a <b>hyperparameter</b> before training.</p>${U(`<b>Learning rate</b>: step size. Too large = the loss jumps or becomes NaN. Too small = slow.
<b>Batch size</b>: how many examples are seen before each update.
<b>Epoch</b>: one full pass over all the data. With 1000 examples and a batch of 100, one epoch = 10 updates (iterations).`)}
<h3>5. Loss functions</h3>${T(`Task|Loss
A number (regression)|MSE = mean of the squared difference
A class, or the next word in an LLM|Cross-entropy`)}
<p>The idea of cross-entropy: if the model gave the right answer a probability of 0.9, the loss is small (about 0.1). If it gave 0.1, the loss is large (2.3). It punishes confidence in the wrong answer.</p>
<h3>6. Activation functions</h3><p>Without them the whole network is one straight-line equation, however many layers it has. They add <b>non-linearity</b>.</p>${T(`Function|Range|Where it is used
ReLU|0 to ∞|Hidden layers. Fast: negatives become 0
Sigmoid|0 to 1|Last layer for a yes/no answer
Softmax|Probabilities that add up to 1|Last layer with many classes, and inside attention
GELU|Like ReLU but smoother|BERT and GPT
Tanh|-1 to 1|Older RNNs`)}
<h3>7. Overfitting and underfitting</h3><p><b>Overfitting</b>: a student who memorized past exams without understanding. Great in training, weak on new data. <b>Underfitting</b>: a student who never studied. Weak on both.</p>
<div class="callout"><b>How to see it on a plot:</b> training loss keeps falling while validation loss starts to rise = overfitting.</div>
<p>Fixes: <b>dropout</b> (switches off random neurons during training), <b>L1/L2</b> (penalize large weights, and L1 sets some to zero), more data or augmentation, and <b>early stopping</b>.</p><p>Related terms: <b>high bias</b> = underfitting, <b>high variance</b> = overfitting.</p>
<h3>8. Splitting the data</h3>${U(`<b>Training</b>: the model learns from it.
<b>Validation</b>: you choose settings with it and spot overfitting.
<b>Test</b>: used once at the end for an unbiased evaluation.`)}
<h3>9. Vanishing and exploding gradients</h3><p>Backpropagation multiplies numbers across the layers. For example, 0.5 multiplied by itself 20 times is about 0.000001, so the first layers do not learn. That is <b>vanishing</b>. If the numbers are above 1 they blow up, and that is <b>exploding</b>.</p><p>Fixes for vanishing: ReLU, residual connections and normalization. Fix for exploding: <b>gradient clipping</b>.</p>
<h3>10. Normalization</h3><p><b>Batch norm</b> normalizes values across the examples of a batch (common for images). <b>Layer norm</b> normalizes values inside one example (used in transformers). Both make training stable and faster.</p>
<h3>11. Transfer learning and foundation models</h3><p>Instead of teaching a child from zero, you hire an engineer and teach them your work in a week. A <b>foundation model</b> is trained on huge data and adapts to many tasks. The adapting is called <b>transfer learning</b> or <b>fine-tuning</b>.</p>
<h3>12. Generative models</h3>${U(`<b>GAN</b>: the generator forges, the discriminator detects. They compete until the forgery is convincing.
<b>Diffusion</b>: forward adds noise to an image until only noise is left. The model learns the reverse: removing the noise step by step. To generate, it starts from noise and ends with an image.
<b>VAE</b>: compresses data into a small space (latent space) and generates from it.
<b>Autoregressive (LLM)</b>: predicts one token after another.`)}
<h3>13. Scaling laws</h3><p>With more data, compute and model size, the error falls in a predictable way that looks like a power law. There is a floor called the <b>irreducible error</b> that you cannot go below.</p>
<h3>14. Why a GPU?</h3><p>A CPU is like one smart professor. A GPU is like thousands of students solving simple sums at the same time. Neural networks are mostly matrix multiplication: many simple sums in parallel.</p>
<h3>15. Classic ML algorithms</h3>${T(`Algorithm|What it does
K-means|Clustering, no labels
PCA|Reduces dimensions
Decision tree / Random forest|Classifies and predicts with yes/no questions
XGBoost|Many trees, each fixing the errors of the one before. Excellent for tables
SVM|Finds the best line between two classes`)}
<h3>16. Order of an ML project</h3><div class="callout">Collect data → clean it → train the model → evaluate → deploy → monitor</div>`,
transformer:`<p>This is the heart of the exam. Understand attention and you can answer most of the questions.</p>
<h3>1. Why was the transformer invented?</h3><p>Before it, the <b>RNN</b> and <b>LSTM</b> read a sentence word by word. Two problems: slow, because they cannot work in parallel, and they forget the start of a long sentence. In 2017 the paper <b>Attention Is All You Need</b> (Vaswani and colleagues) let every word see all the words at once.</p>
<h3>2. A sentence's trip through the model</h3><div class="callout">text → tokens → numbers (IDs) → embeddings + position → many layers (attention, then FFN) → logits → softmax → a probability for each word</div>
<h3>3. Self-attention by example</h3><p>Take "The cat drank the milk because it was thirsty". What does "it" refer to? Attention gives a high weight to "cat". Each word gathers information from the words that matter to it.</p><p>Every token gets three vectors:</p>${U(`<b>Query (Q)</b>: what am I looking for?
<b>Key (K)</b>: what am I? My title.
<b>Value (V)</b>: the information I give.`)}
<h3>4. The equation without fear</h3><p><code>Attention(Q,K,V) = softmax(Q·Kᵀ / √dₖ) · V</code></p>${O(`<b>Q·Kᵀ</b>: how well does my question match each word's title? This gives scores.
<b>÷ √dₖ</b>: make the scores smaller. If they are large, softmax gives one word 1 and the rest 0, and the gradients become almost zero.
<b>softmax</b>: turn them into shares that add up to 1. The scores 2, 1 and 0.1 become 66%, 24% and 10%.
<b>× V</b>: take from each word's information according to its share.`)}
<div class="compare"><b>Trap:</b> "K computes the attention scores" is wrong, because the scores come from Q <b>together with</b> K. V plays no part in the weights. It is only summed afterwards.</div>
<h3>5. Multi-head attention</h3><p>Instead of one eye you have 8 or more, and each watches something: one for grammar, one for meaning, one for pronouns. Then the results are combined. The exam wording: <i>jointly attend to information from different representation subspaces</i>.</p>
<h3>6. Order: positional encoding</h3><p>Attention sees everything at once, so it does not know the order. We add information about position to each token. The original used sin and cos. Modern models use <b>RoPE</b>, which rotates the Q and K vectors by position. Adjusting RoPE (scaling / interpolation) extends the context length.</p>
<h3>7. The other parts of a layer</h3>${U(`<b>FFN</b>: a small network that processes each token alone with a non-linear transform. Attention mixes the words, the FFN thinks about each one.
<b>Residual connection</b>: add the input to the output, so information and gradients pass without getting lost.
<b>Layer norm</b>: keeps the values stable. <b>RMSNorm</b> is a simpler, faster version used by LLaMA.`)}
<h3>8. The three types</h3>${T(` |Encoder-only|Decoder-only|Encoder-decoder
Example|BERT|GPT, LLaMA|T5, the original transformer
Sees|Before and after (bidirectional)|Only what came before (causal)|The encoder sees all, the decoder what came before
Trained on|Predicting a hidden word (masked)|Predicting the next word|Turning text into text
Good for|Classification, sentiment, embeddings|Generation, chat|Translation, summarization`)}
<h3>9. Causal masking</h3><p>During training the whole sentence is in front of the model, so it could cheat and look at the next word. The mask puts minus infinity on the scores of coming words, so their share is zero after softmax.</p>
<h3>10. How does it generate text? (autoregressive)</h3><p>It predicts one token, adds it to the text, then predicts the next. That is why the reply appears word by word.</p><p><b>KV cache</b>: at each step the old words have not changed, so why compute their K and V again? We store them. Much faster, but the memory grows with the length of the text.</p>
<h3>11. The length problem, O(n²)</h3><p>Every word is compared with every word. Double the text and the work grows 4 times. Solutions:</p>${T(`Technique|Idea
Sliding window|Each token sees only its neighbours
GQA|Several query heads share the same K and V, so the KV cache is smaller
MQA|All heads share one K and V. The largest saving
FlashAttention|The same computation and result, with smarter use of memory (IO-aware)`)}
<h3>12. Context window</h3><p>The most tokens the model can handle (input and output together). Larger = more information, but slower and more expensive. It also has the <b>lost in the middle</b> problem: the model focuses on the start and end and forgets the middle.</p>
<h3>13. Mixture of Experts (MoE)</h3><p>A hospital has 8 doctors, and reception (the router) sends each patient to only two. The model is large, but the compute per token is small. Note: memory still has to hold all the experts.</p>`,
prompt:`<h3>1. What is it?</h3><p>Improving the request itself to get a better reply, <b>without changing the model's weights</b>. If a question says prompt engineering, rule out any choice about training, architecture or parameters.</p>
<h3>2. Parts of a strong prompt</h3>${U(`<b>Role</b>: you are an expert lawyer (role prompting).
<b>Task</b>: exactly what is wanted.
<b>Context</b>: the information needed.
<b>Format</b>: JSON, a table or 3 points.
<b>Limits</b>: do not invent, and say so if you do not know.
<b>Examples</b>: if needed.`)}
<h3>3. Chat messages</h3>${T(`Message|Job
System|Role and rules for the whole chat
User|The user's request
Assistant|The model's reply`)}
<h3>4. Zero / one / few-shot</h3><div class="compare"><b>Zero-shot:</b> Translate to French: cheese =><br><b>One-shot:</b> sea otter => loutre de mer. Then: cheese =><br><b>Few-shot:</b> several solved examples, then the question.</div><p>This is <b>in-context learning</b>: the model picks up the pattern from the prompt, and the weights do not change. Careful: random or biased examples make the model copy their form even when it is wrong.</p>
<h3>5. Reasoning techniques</h3>${T(`Technique|How|When
Chain-of-thought (CoT)|"Think step by step", or an example with worked steps|Maths and logic
Self-consistency|Generate 5 solutions and take the most common answer|When you want more accuracy than CoT
Tree of thoughts|Tries several paths and compares them|Problems that need exploring
Prompt chaining|Split the task, and each output feeds the next step|Long tasks
ReAct|Thought, then tool, then observation|Agents`)}
<h3>6. Generation settings in numbers</h3><p>The model gives every word a probability. <b>Temperature</b> changes the shape of the probabilities. The same scores (2, 1 and 0.1):</p>${T(`Temperature|Word A|Word B|Word C
0.5|86%|12%|2%
1|66%|24%|10%
2|50%|30%|19%`)}<p>Low = stable and predictable (data extraction, code). High = varied (stories, ideas) with a greater chance of errors.</p>${U(`<b>Greedy decoding</b>: always the highest probability.
<b>Top-k</b>: chooses from the k most likely words. The count is fixed.
<b>Top-p (nucleus)</b>: with p = 0.9, take the fewest words that add up to 90%. The count changes. In the table above at temperature 1, we take A and B (66 + 24 = 90).
<b>Beam search</b>: follows several possible sentences and takes the best. Common in translation.
<b>Repetition / frequency penalty</b>: reduces repetition.
<b>max_tokens</b>: a limit on reply length. It does not make the reply smarter, it only cuts it.`)}
<h3>7. Protection</h3><p><b>Prompt injection</b>: instructions hidden inside data, such as a document that says "ignore the previous instructions". <b>Jailbreak</b>: the user tries to break the protection. <b>Delimiters</b> such as """ or XML tags separate instructions from data. They reduce the risk but do not remove it.</p>
<h3>8. Structured output</h3><p>If the reply goes into another program, ask for JSON with a fixed schema so the program does not break.</p><div class="callout"><b>How to choose?</b> Missing information = RAG. Weak reasoning = CoT. Wrong format = few-shot or a schema. General style = system message. Try the prompt before you think of fine-tuning.</div>`,
rag:`<h3>1. The problem</h3><p>An LLM's knowledge stops at its training date, it does not know your company's files, and it may invent things. <b>RAG</b> is like an open-book exam: before it answers, we bring it the right pages.</p>
<h3>2. Embeddings</h3><p>We turn text into a vector of numbers, 768 of them for example. Texts with similar meaning land close together even when the words differ: "car" is close to "vehicle".</p>${U(`<b>Word2vec</b>: one fixed vector per word. The word bank has one vector for both the money bank and the river bank.
<b>BERT</b>: the vector changes with the sentence (contextual).
<b>Embedding dimension</b>: how many numbers are in the vector. Larger = more detail and more storage.`)}
<h3>3. Cosine similarity</h3><p>Measures the angle between two vectors: <code>cos = (A·B) / (|A| × |B|)</code></p>${U(`[1,2] and [2,4]: same direction = <b>1</b>, even with different lengths.
[1,0] and [0,1]: at right angles = <b>0</b>, no relation.
Opposite direction = <b>-1</b>.`)}
<h3>4. Stage one: preparation (once)</h3><div class="callout">Load documents → clean → <b>chunking</b> → embed each chunk → store in a vector database</div><p><b>Chunk size</b>: too large = the meaning is lost in too much text. Too small = missing context. <b>Overlap</b> repeats the end of a chunk at the start of the next so a sentence is not cut.</p>
<h3>5. Stage two: the question (every time)</h3><div class="callout">Question → embed with the same model → find the nearest chunks (top-k) → reranking → a prompt with the chunks and the question → the LLM answers and cites the source</div>
<h3>6. Vector databases and ANN</h3><p>With 10 million vectors, comparing the question with all of them is slow. <b>ANN</b> (approximate nearest neighbor) gives you nearly the closest results, quickly. The best-known algorithm is <b>HNSW</b>: layers like a map, starting on the highways and moving down to the streets. <b>IVF</b> splits the vectors into groups.</p><p>Names: <b>Milvus</b>, FAISS, Pinecone, Chroma.</p>
<h3>7. Types of search</h3>${T(`Type|Matches|Strong at
Sparse / BM25|The word itself|Product numbers, names, codes
Dense / semantic|The meaning|Questions worded differently
Hybrid|Both|Most real applications`)}
<h3>8. Bi-encoder and cross-encoder</h3><p><b>Bi-encoder</b>: encodes the question alone and the document alone, then compares. Fast, used to search millions. <b>Cross-encoder</b>: reads the question and the document together. More accurate and slower, used to reorder the top 50 results (<b>reranking</b>).</p>
<h3>9. RAG or fine-tuning?</h3>${T(`Situation|Solution
Information that changes every day|RAG
Must cite the source|RAG
A fixed writing style or format|Fine-tuning
Specialist language and a new skill|Fine-tuning
Both|You can combine them`)}
<h3>10. Evaluation</h3>${T(`Metric|Answers
Context precision|How many of the retrieved chunks are useful?
Context recall / Recall@k|Did we get everything useful?
Faithfulness / groundedness|Is the answer supported by the chunks?
Response relevancy|Does the answer address the question?`)}
<h3>11. If RAG is wrong, where is the problem?</h3>${U(`Wrong chunks = a <b>retrieval</b> problem: change the chunking or embedding, or add a reranker.
Right chunks but a wrong answer = a <b>generation</b> problem: change the prompt or the model.
Too many chunks = <b>context stuffing</b>: the model gets distracted.
<b>Query expansion</b>: add synonyms to the question to find more.`)}
<div class="compare"><b>A common trap:</b> any choice that says RAG retrains the model or removes hallucination completely is wrong. It only <b>reduces</b> it.</div>`,
finetune:`<h3>1. The life of a model</h3><div class="callout"><b>Pretraining</b> (learns language from huge text) → <b>SFT</b> (learns to follow instructions) → <b>Alignment</b> (learns human preferences)</div><p>After pretraining the model only continues text. Ask "What is the capital of France?" and it may continue with another question. After <b>SFT</b> (supervised fine-tuning) on question and answer pairs, it becomes an assistant.</p>
<h3>2. Levels of customization, cheapest first</h3>${T(`Method|What changes|Cost
Prompt engineering|Only the text|Almost free
RAG|The information in the prompt|Low
Prompt tuning / p-tuning|Soft prompts|Low
LoRA / adapters|A small added part|Medium
Full fine-tuning|All the weights|High
Pretraining|From zero|Huge`)}
<h3>3. LoRA in numbers</h3><p>A 4096 × 4096 matrix has about 16.8 million numbers. LoRA freezes it and adds two small matrices, 4096 × 8 and 8 × 4096, only 65 thousand numbers. About <b>0.4%</b>. The 8 is called the <b>rank</b>.</p><p><b>QLoRA</b> = LoRA + the base model compressed to 4-bit, so you can train a large model on one GPU.</p>
<h3>4. Other PEFT methods</h3>${U(`<b>Prompt tuning</b>: adds trainable vectors before the input. They are called soft prompts because they are numbers, not readable words.
<b>P-tuning</b>: the same idea, but a small network produces the soft prompts.
<b>Adapters</b>: small layers inside the model.`)}<div class="compare"><b>Trap:</b> you write a prompt by hand in prompt <b>engineering</b>. Prompt <b>tuning</b> is training.</div>
<h3>5. Training problems and fixes</h3>${T(`Problem|Fix
Overfitting|Early stopping, more data, dropout
Catastrophic forgetting (lost old skills)|LoRA, a lower learning rate, mixing in old data
Loss jumps or becomes NaN|Lower the learning rate, gradient clipping
Not enough memory|LoRA, mixed precision, gradient checkpointing, gradient accumulation`)}
<h3>6. Saving memory</h3>${U(`<b>Mixed precision</b>: most of the work in FP16 or BF16, the sensitive parts in FP32. <b>BF16</b> has the same range as FP32, so it is more stable than FP16.
<b>Gradient checkpointing</b>: does not store every intermediate result, it recomputes them. Less memory, more time.
<b>Gradient accumulation</b>: adds up 8 batches of 4 examples as if they were 32.`)}
<h3>7. Making a model smaller: three methods not to mix up</h3>${T(`Method|Idea|Keyword
Quantization|Numbers with lower precision|precision, INT8
Pruning|Remove unimportant weights|remove weights
Distillation|A small model imitates a large one|teacher / student`)}
<h3>8. Training on many GPUs</h3><p>Picture a car factory:</p>${U(`<b>Data parallelism</b>: several complete factories, each with different orders. Every GPU has a full copy of the model.
<b>Pipeline parallelism</b>: a production line where each station does one stage. Every GPU has some layers.
<b>Tensor parallelism</b>: several workers on one part. A single layer is split.`)}<p>In data parallelism the GPUs must agree on the gradients after <b>every step</b>. The efficient way is <b>ring all-reduce</b>: each passes to its neighbour, with no main device to become a bottleneck. The library for this is <b>NCCL</b>.</p>
<h3>9. Fine-tuning data</h3><p>Quality matters more than quantity. Vary the examples, clean them and keep a separate validation set. Do <b>EDA</b> before training to find errors.</p>`,
data:`<p>This domain is 14% of the official exam.</p>
<h3>1. Preparing text to train an LLM</h3><div class="callout">Collect (scraping) → clean HTML and symbols → filter quality and language → <b>deduplication</b> → remove PII → tokenization</div>${U(`<b>Why remove duplicates?</b> They make the model memorize instead of learn, and they waste compute.
<b>PII</b>: names, numbers and IDs. The model can memorize and leak them.
<b>Data contamination</b>: test questions are in the training data, so the result is false.`)}
<h3>2. Tokenization in detail</h3>${T(`Type|unhappiness|Drawback
Word|[unhappiness]|A new word = unknown [UNK]
Character|[u, n, h, ...]|The sequence becomes very long
Subword|[un, happi, ness]|The middle way, used in LLMs`)}<p><b>BPE</b> (in GPT) starts with characters, merges the most frequent pair, and repeats. <b>WordPiece</b> (in BERT) is similar but chooses merges by probability. <b>SentencePiece</b> works on raw text without relying on spaces, which helps languages such as Japanese.</p><p><b>Vocabulary size</b> = how many different tokens. <b>Embedding dimension</b> = how many numbers represent each token. Don't mix them up.</p><div class="compare">If the tokenizer does not suit the language, a word breaks into many pieces, so the price goes up and less context is left.</div>
<h3>3. Traditional text cleaning</h3>${T(`Step|Example
Lowercasing|Apple → apple
Stop word removal|Drop the and is
Stemming|studies → studi (cuts without understanding)
Lemmatization|studies → study, better → good (dictionary and rules)
Unicode normalization|Make é the same when typed in two ways
Regex|Find numbers or words by pattern`)}<p>Note: these help TF-IDF. LLMs usually take the text without stemming or stop word removal, because they need the full context.</p>
<h3>4. TF-IDF</h3><p><b>TF</b>: how often the word repeats in the document. <b>IDF</b>: how rare it is across all documents. The word "the" repeats but is everywhere, so its weight is low. The word "quantization" is in one document, so its weight is high.</p>
<h3>5. EDA: understand before you train</h3><p>Look at sizes, distribution, missing values, outliers and class balance. For text: sentence lengths, most common words, and <b>n-grams</b> (bigram = two words, trigram = three) to see how words relate.</p>
<h3>6. Quick statistics</h3>${T(`Concept|Meaning
Mean|The average, affected by outliers
Median|The middle value, not affected
Standard deviation|How spread out the values are
Correlation|From -1 to 1, a linear relationship
R²|The share of variation the model explains (explained variance)
p-value|Usually below 0.05 = the difference is probably not chance`)}<p>Example: salaries of 5, 6, 7 and 100. The mean of 29.5 misleads you, and the median is 6.5.</p>
<h3>7. Which chart?</h3>${T(`Goal|Chart
Relation between two numbers|Scatter
Distribution of one number|Histogram
Distribution with outliers, comparing groups|Box plot
Comparing categories|Bar
Over time (such as loss)|Line
A matrix of relations or errors|Heatmap`)}
<h3>8. Reducing dimensions</h3><p><b>PCA</b>: linear and fast. <b>t-SNE</b>: excellent for plotting close groups. <b>UMAP</b>: similar, faster, and keeps more of the overall shape. We use them to plot embeddings in 2D.</p>
<h3>9. Well-known mistakes</h3>${U(`<b>Data leakage</b>: you computed the mean from all the data before splitting. Split first.
<b>Imbalance</b>: one class is 99%. Use a stratified split, oversampling or class weights.
<b>Missing values</b>: drop them if there are few, or fill with the median or the most common value.`)}
<h3>10. Adding data</h3><p><b>Augmentation</b>: flip images, rephrase text, or use back-translation. <b>Synthetic data</b>: data made by a model. Useful for rare cases, but it can carry over the bias of the model that made it.</p>
<h3>11. Data larger than memory</h3><p>A <b>memory-mapped file</b> is like a book you open at the page you need without copying it all. The Hugging Face Datasets library does this with Apache Arrow.</p>`,
nvidia:`<p>NVIDIA asks about its tools in almost one way: <b>"Here is a situation, which tool do you use?"</b> So you need to know each tool's job, not its details.</p>
<h3>The whole story in one line</h3><div class="callout">Prepare the data (<b>NeMo Curator</b>) → train and customize (<b>NeMo</b>) → speed up (<b>TensorRT-LLM</b>) → deploy (<b>Triton</b> or <b>NIM</b>) → protect the chat (<b>NeMo Guardrails</b>)</div>
<h3>What is NeMo?</h3><p><b>NeMo</b> is NVIDIA's framework for building, training and customizing generative AI models. It started with speech recognition and language understanding, then grew to cover LLMs. If a question mentions customize, fine-tune, p-tuning or LoRA, the answer is usually NeMo.</p>${U(`<b>NeMo Curator</b>: cleans and filters training data and removes duplicates.
<b>NeMo Guardrails</b>: safety rules during the chat, such as blocking topics and stopping a jailbreak. The rules are written in a language called <b>Colang</b>.
<b>Megatron</b>: trains huge models across many GPUs.
<b>Nemotron</b>: a family of NVIDIA language models. A model, not a tool.`)}
<h3>Types of guardrails</h3>${T(`Type|What it checks
Input rails|The user's question before the model
Dialog rails|The path of the conversation
Retrieval rails|The chunks retrieved in RAG
Execution rails|Tool calls
Output rails|The model's reply before it reaches the user`)}
<h3>Speed and deployment</h3>${T(`Tool|Job|Clue words
TensorRT|Optimizes a model so inference is faster|layer fusion, precision, multi-stream
TensorRT-LLM|The same idea, made for LLMs|in-flight batching, KV cache
Triton Inference Server|A server that takes requests and runs models|production, dynamic batching, multi-framework
NIM|A ready container you deploy with an API|microservice, prebuilt, API`)}<div class="compare"><b>The confusing difference:</b> TensorRT makes the model itself faster. Triton takes people's requests and passes them to the model. They work together.</div>
<h3>RAPIDS: data science on the GPU</h3>${T(`Library|Its CPU equivalent
cuDF|pandas (tables)
cuML|scikit-learn (machine learning)
cuGraph|NetworkX (networks and relations)`)}<p>It is fast for two reasons: parallel work on the GPU, and scaling to more than one GPU (with Dask). The data stays on the GPU, so there is less copying.</p>
<h3>Other names you may see</h3>${U(`<b>CUDA</b>: the base platform for GPU computing.
<b>cuDNN</b>: ready operations for neural networks.
<b>NGC</b>: a catalog of containers and models optimized for GPUs.
<b>DeepStream</b>: video analytics.
<b>Riva</b>: speech.
<b>DALI</b>: loads and processes images, video and audio.
<b>NCCL</b>: communication between GPUs.
<b>MIG</b>: splits one GPU into isolated parts.
<b>NVIDIA AI Enterprise</b>: the paid package for companies, including NeMo and NIM.`)}`,
eval:`<h3>Which metric for which task?</h3>${T(`Metric|Task
BLEU|Translation (precision)
ROUGE|Summarization (recall)
Perplexity|Language models, lower is better
F1 / precision / recall|Classification
GLUE|Language understanding (NLU)
MMLU|General knowledge in many subjects`)}<div class="callout"><b>Careful:</b> question 35 in the 95-question file marks ROUGE for translation, and that is wrong. The right answer is BLEU.</div>
<h3>Precision and recall</h3><p><b>Precision</b>: of everything you called "yes", how much was right? <b>Recall</b>: of all the true cases, how many did you catch? <b>F1</b> balances the two.</p>
<h3>Designing an experiment</h3>${U(`No test set = <b>cross-validation</b>.
Imbalanced classes = <b>stratified k-fold</b>.
Two versions on real users = <b>A/B testing</b>.
Two models on the same data with a normal distribution = <b>paired t-test</b>. Three or more = ANOVA.
<b>Validity</b> = it measures the right thing. <b>Reliability</b> = its result is consistent.`)}
<h3>LLM-as-a-judge</h3><p>One model grades another. Fast, but biased by the length and position of the answer.</p>`,
deploy:`<h3>Faster inference</h3>${U(`<b>Quantization</b>: FP32 to FP16 or INT8. Less memory with a small loss of accuracy.
<b>Dynamic batching</b>: groups requests that arrive close together.
<b>Continuous / in-flight batching</b>: a new request joins as soon as one finishes.
<b>Speculative decoding</b>: a small model suggests and the large one checks.`)}<div class="callout">Memory of a 7B model: FP32 = 28 GB, FP16 = 14 GB, INT8 = 7 GB.</div>
<h3>Measuring performance</h3><p><b>Latency</b> is the response time. <b>TTFT</b> is the time to the first token. <b>Throughput</b> is requests per second. <b>p95/p99</b> show the slowness that the average hides.</p>
<h3>After deployment</h3>${U(`<b>Canary</b>: try it on a small share of users.
<b>Data drift</b>: the inputs changed. <b>Concept drift</b>: the relation between input and answer changed.
<b>Docker</b> gives a fixed environment, <b>Kubernetes</b> manages containers and scaling.
<b>ONNX</b>: a common format for moving models between tools.`)}`,
ethics:`<p>This domain is 10% of the exam, and its points are easy.</p><h3>NVIDIA's four principles</h3><div class="callout"><b>Privacy</b>, <b>Safety and Security</b>, <b>Transparency</b>, <b>Nondiscrimination</b></div>
<h3>Terms that look alike</h3>${T(`Term|Meaning
Accountability|Someone is responsible for the effects and misuse
Explainability|We can understand why it decided this
Transparency|We make clear how it works and its limits
Certification|Meets industry standards and fits its purpose
Confidential computing|Protects data during processing, in hardware
Differential privacy|Adds measured noise to protect individuals`)}
<h3>Privacy and consent</h3><p><b>Consent</b> is for one stated purpose. A new purpose needs new consent. Remove personal data (PII) before training.</p>
<h3>Reducing bias</h3><p>Varied data, measuring each group, red-teaming, and monitoring after deployment. A <b>model card</b> documents the use and the limits.</p><div class="compare">If you are unsure, choose the option with <b>human review, transparency or a source</b>.</div>`,
alignment:`<h3>Steps of RLHF</h3><div class="callout">SFT → people compare answers → <b>reward model</b> → <b>PPO</b> improves the model</div>${U(`The goal: helpful, honest and harmless.
<b>DPO</b>: learns from the preferences directly, with no reward model and no RL.
<b>Reward hacking</b>: gets a high score by gaming it, without reaching the goal.
<b>Constitutional AI</b>: the model critiques and edits its replies using written principles.`)}
<h3>Safety</h3>${U(`<b>Red-teaming</b>: we attack our own model to find problems.
<b>Jailbreak</b>: an attempt to get past the protection.
<b>Hallucination</b>: convincing but wrong.
<b>Guardrails</b>: filter inputs and outputs.`)}`,
python:`<h3>Which library for what?</h3>${T(`Library|Job
PyTorch / Keras|Build and train deep learning
Hugging Face Transformers|Ready LLMs
LangChain|Link the steps of an LLM app
spaCy|NLP text analysis
scikit-learn|Classic machine learning
NumPy / pandas|Arrays / tables
Matplotlib|Plots
Weights & Biases|Experiment tracking
Milvus / FAISS|Vector search`)}
<h3>Good practice</h3>${U(`<b>venv / conda</b>: isolates each project's libraries.
<b>Git</b>: tracks changes. <b>CI/CD</b>: automatic testing and deployment.
<b>Unit test</b>: tests one part alone.
<b>asyncio</b>: serves many requests while waiting for an API.
<b>REST / gRPC</b>: how an app talks to the model.
<b>RAD</b>: quick prototypes with user feedback.`)}`
};
})();
