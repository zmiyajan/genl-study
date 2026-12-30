// English notes. Same blocks as more-*.js: @concept, how, +use, !trap, =figure that held Arabic ("=#text" swaps only its caption).
window.EN_MORE=(window.EN_MORE||'')+String.raw`
@1
In supervised learning every example has a label, so the model predicts, compares its prediction with the answer and corrects itself. In unsupervised learning there is no answer, so the algorithm measures how similar the points are and groups the close ones. A third kind is self-supervised: the data makes its own answer, such as predicting the next word. This is how an LLM is trained.
+Supervised: classification (spam or not) and regression (house price). Unsupervised: customer clustering, and PCA to reduce dimensions.
!Classification and clustering sound alike. The first has known classes, the second discovers the groups itself. The word "labeled" in a question = supervised.
=#Left: the colours are known and we draw a line between them. Right: no colours, and the algorithm finds the groups.
@2
Each layer takes the output of the one before and builds a more complex feature. In images the first layer sees edges, then shapes, then a whole face. This is feature learning, and it is the difference from classic ML, where a person prepares the features (feature engineering).
+Images, audio and text with a lot of data. For a small table, XGBoost is often faster and better.
!Deep learning is a kind of ML, not something separate. "Deep" means the number of layers, not depth of understanding.
=#Each layer builds on the one before
@3
The model learns the distribution of the data (what it usually looks like), then draws a new sample from it. The opposite is discriminative: it learns the boundary between classes and gives you only a label.
+Text: LLMs such as GPT. Images: diffusion and GANs. Audio: text-to-speech.
!Classify or predict a label in the question means discriminative. Create or generate new means generative.
=vs|Discriminative: image in; class name out; learns the line between classes|*Generative: request in; new image out; learns what the data looks like
@4
It is trained once on huge unlabeled data (self-supervised). Then you adapt it to your task with a prompt, RAG or fine-tuning instead of starting from zero. The first training is very expensive, and adapting is much cheaper.
+Want a legal chatbot? Take a ready foundation model and customize it. You don't need to train a new one.
!The key to the definition: huge data + useful for many tasks. It does not have to be the best on a benchmark, or text only.
@5
The large model learned many tasks during pretraining and instruction tuning, so you change the task by changing the prompt. A small model is trained for one task, and a second task needs a second model.
+Varied tasks or no labels: an LLM. One fixed task with millions of requests: a small model is cheaper and faster.
!An LLM is flexible, but not faster or cheaper per request. Its decisions are also harder to explain than a small model's.
=vs|*One LLM: translate, summarize, classify; change the prompt; slower, costs more per request|Small model: one task; needs labels; fast and cheap
@6
After each prediction we compute one number: how far from the truth. The optimizer uses it to update the weights. MSE, for example, subtracts the prediction from the true value, squares the difference and takes the mean. Squaring makes large errors hurt more.
+Regression (a number) uses MSE. Classification and word prediction use cross-entropy.
!Loss measures error during training. A metric such as accuracy measures quality for people. An activation function is a third thing, inside the network.
=#The loss tells training which way to go
=#ŷ is the prediction, y the truth, n the number of examples. Square each gap, then take the mean
@7
Look at the probability the model gave to the right answer and take the negative logarithm. At 0.9 the loss is about 0.1. At 0.01 it is about 4.6. Being confident and wrong is punished hard.
+Classification, and training an LLM to predict the next token.
!Three linked ideas: softmax gives the probabilities, cross-entropy measures their error, and perplexity is e raised to the cross-entropy.
=#As the probability of the right answer drops, the loss climbs fast
=#p is the probability given to the right answer. The higher it is, the lower the loss
@8
There are two phases. Forward pass: the data moves forward and gives a prediction and a loss. Backward pass: we go back with the chain rule and compute the gradient for each weight, meaning how much changing it affects the error.
+Training every neural network. There is no backpropagation during inference.
!Backpropagation only computes the gradients. The optimizer (gradient descent or AdamW) changes the weights.
=#Forward: left to right
=#Backward: from the error back to the first layer
@9
The gradient points uphill, so we go the other way and repeat until we reach the lowest point. The learning rate is the step size: too large jumps over the bottom and the loss may explode, too small takes a long time.
+If the loss jumps around or becomes NaN, lower the learning rate. If it falls very slowly, raise it a little. Many people start with a warmup, then lower it gradually.
!The learning rate is a hyperparameter you choose. SGD computes from a small batch, not from all the data.
=#Balanced steps reach the bottom, large steps jump from side to side
=#η is the learning rate (step size), and the fraction is the gradient (direction)
@10
For each weight it keeps two things: the average of past gradients (momentum) and the average of their squares. A weight with large gradients takes a smaller step, and the other way round. The W stands for weight decay: it shrinks the weights a little each step, separately from the gradient.
+The usual choice for training transformers and LLMs.
!SGD has one learning rate for all weights. Adam mixes weight decay with the gradient, and AdamW separates them, which generalizes better.
=vs|SGD: one step size for all weights; simple|Adam: own step size per weight; momentum|*AdamW: like Adam; separate weight decay
@11
You choose hyperparameters before training and try several values on the validation set. The model learns the parameters itself. Search methods: grid search tries every combination, random search tries at random, and Bayesian search learns from earlier trials.
+Examples: learning rate, batch size, number of epochs, dropout, the rank in LoRA.
!Don't choose hyperparameters on the test set, because the result becomes too optimistic. And "7B" is the number of parameters.
=vs|*Hyperparameters: you choose them; learning rate; batch size; layers|Parameters: the model learns them; weights; biases
@12
With 1000 examples and a batch size of 100, each epoch has 10 iterations. Three epochs make 30 weight updates. A large batch uses the GPU better but needs more memory.
+If you run out of memory, use a smaller batch or gradient accumulation.
!More epochs are not always better, they can cause overfitting. Early stopping ends training when the validation loss starts to rise.
=#Each box is a batch of 100 examples. Ten boxes = one epoch = 10 updates
=#Batches in one epoch × number of epochs
@13
Without activation, a hundred linear layers equal one layer. ReLU: negatives become zero and positives stay. Sigmoid: squeezes any number between 0 and 1. GELU: like ReLU but smooth around zero, and small negatives do not vanish completely.
+Hidden layers: ReLU in ordinary networks, GELU in BERT and GPT. Last layer: sigmoid for yes/no, softmax for many classes.
!Sigmoid causes vanishing gradients because both its ends are flat. ReLU's range is 0 to infinity, not 0 to 1. And ReLU is non-linear despite its look.
=#ReLU: negatives become 0, positives stay. Sigmoid: any number lands between 0 and 1
@14
It takes the raw scores (logits), raises e to each score and divides by the sum. For example 2.0, 1.0 and 0.1 become about 0.66, 0.24 and 0.10. The total is always 1.
+The last layer in multi-class classification, inside attention, and when choosing the next token.
!Sigmoid treats each class alone, softmax makes the classes compete. Temperature divides the logits before softmax.
=#Scores in brackets, probabilities after softmax as bars
=#Top: this word's score. Bottom: the total of all scores, so everything adds up to 1
@15
The model memorized details and noise in the training data instead of the general rule. The sign: training loss falls while validation loss rises. It happens more when the model is large and the data is small.
+Fixes: more data, data augmentation, dropout, L1/L2, early stopping, or a smaller model.
!More epochs or a larger model make it worse. Its other name is high variance.
=#The same points: a line that is too simple, a good curve, and a curve that memorizes every point
@16
The model never caught the pattern, so the loss is high in both training and validation. Causes: a simple model, short training, weak features, or too much regularization.
+Fixes: a larger model, longer training, better features, or less regularization.
!More data usually does not fix underfitting. Its other name is high bias, which is not the ethical kind of bias.
=vs|*Underfitting: train: bad; validation: bad; high bias|Good fit: train: good; validation: good|Overfitting: train: excellent; validation: bad; high variance
@17
Dropout switches off a random share of neurons at each training step, so the model does not depend on any one neuron. L1 adds the sum of the absolute weights to the loss. L2 adds the sum of their squares.
+L1 when you want fewer features, because it drives weights to zero. L2 is the usual choice, it shrinks weights without zeroing them.
!Dropout works only during training and is switched off during inference.
=#Faded neurons are off in this step, and the next step switches off others
=vs|L1 (Lasso): some weights = 0; selects features|L2 (Ridge): all weights smaller; never reach zero
@18
The backward pass multiplies the derivatives of the layers. If each is 0.25 (the highest derivative of sigmoid), after 10 layers it is about 0.000001. The first layers get no signal, so they don't learn.
+Fixes: ReLU or GELU, residual connections, normalization and good initialization. RNNs used LSTM and GRU.
!The opposite is exploding gradients: the numbers grow and become NaN. The fix is gradient clipping.
=#The gradient shrinks as we go back to the start of the network
@19
For each feature we compute the mean and deviation over the batch, subtract and divide, so the values sit around zero. The model then learns two numbers (scale and shift). At inference we use averages saved from training.
+Image networks (CNNs) with a large batch.
!Transformers use LayerNorm, not BatchNorm, because sentence lengths differ and the batch may be small. BatchNorm works across examples, LayerNorm inside one example.
=#BatchNorm works on a column: the same feature across all examples
@20
The first layers learned general things that suit any task. You freeze them, replace the last layer for your task, and train it on your small data. Later you can unfreeze a few layers with a small learning rate.
+Only 500 X-ray images? Take a model trained on millions of images and continue from it.
!Transfer learning is the general idea, fine-tuning is a way to do it. If a question mentions limited labeled data, the answer is usually transfer learning.
=#We reuse what it learned before
@21
The generator takes random numbers and gives an image. The discriminator sees real and fake images and judges. Each improves because of the other. When the discriminator can't tell them apart (50%), we are there.
+Face images, sharper images, and synthetic data.
!Its well-known problem is mode collapse: it repeats nearly the same image. It is harder to train than diffusion, but generates faster because it takes one step.
@22
In training we add a known amount of noise to an image and teach the model to predict that noise. To generate, we start from pure noise and remove it bit by bit until an image appears. The text guides each step (conditioning).
+Images from text, as in Stable Diffusion.
!Forward adds noise and involves no learning. The model learns the reverse, and that is what generates. Slower than a GAN because it takes many steps.
=#Forward (right) adds noise, reverse (left) removes it and generates
@23
Plot the error against data size on a logarithmic scale and you get a straight falling line. You can predict the gain from doubling the data before you pay. The Chinchilla study said: grow the data together with the model, about 20 tokens per parameter.
+Planning a budget: more data or a larger model?
!There is a floor the error can't go below, called the irreducible error. And each increase brings a smaller gain (diminishing returns).
=#Each increase gives a smaller gain, and there is a floor
@24
A CPU has a few powerful cores for sequential tasks. A GPU has thousands of simple cores working together. Matrix multiplication is thousands of independent multiply-and-add operations, so it fits exactly. Tensor Cores are built for this.
+Training and inference for networks, and data analysis with RAPIDS.
!A GPU is not faster at everything: sequential code with many ifs is better on a CPU. Often the limit is GPU memory or data transfer, not compute.
=vs|CPU: few powerful cores; sequential tasks; complex logic|*GPU: thousands of simple cores; same operation together; matrix multiply
@25
Training: forward + backward + weight updates, repeated for days. Inference: forward only with fixed weights, but repeated for every user. So training cares about throughput, and inference cares about latency and cost.
+Training: NeMo and Megatron-LM. Inference: TensorRT, Triton and NIM.
!Any question about deploy, serve or production is about inference. Chatting with ChatGPT does not change its weights.
=vs|Training: forward + backward; weights change; a lot of memory|*Inference: forward only; weights fixed; response speed matters
@26
Define the problem, collect data, clean it, split it (train / validation / test), train, evaluate, deploy, then monitor. Monitoring can send you back to the first step if the data changes.
+Any ML project. Most of the time goes into the data, not the training.
!Split before you compute anything on the data (such as a mean), so there is no data leakage.
@27
Each block has two parts: attention lets the tokens exchange information, and the FFN processes each token alone. Around each part there is a residual and a layer norm. The block repeats dozens of times. Before it come the embedding and positional encoding, and after it a layer that gives probabilities.
+The base of every modern LLM, and also images (ViT) and audio.
!The main reasons it beat the RNN: parallel work and long-range relations. It has no recurrence and no convolution.
=#Read from bottom to top. The block in the middle repeats N times
@28
Each token compares itself with all the tokens and gives them scores. Softmax turns the scores into probabilities, then we take a weighted average. The result: each word's representation now carries its context.
+In "The cat sat because it was tired", attention links "it" to "cat".
!Self-attention: Q, K and V come from the same text. Cross-attention: Q comes from the decoder, K and V from the encoder.
=#The stronger the link, the more attention: "it" focuses on "cat"
@29
We multiply each token by three learned matrices to get Q, K and V. We multiply Q with every K (dot product) to get scores, divide them by √dk, apply softmax, multiply by V and sum.
+Think of a library: Q is your question, K the book title, V the book's content.
!The score comes from Q with K, not from V. What is trained is the matrices (W_Q, W_K, W_V), not Q, K and V themselves.
=#Compare Q with K, divide by the root of the dimension, turn into weights, then mix V
@30
With many dimensions the dot product grows, because it sums more numbers. Softmax on large numbers gives 1 to one item and 0 to the rest, and the gradient is almost zero. Dividing by √dk brings the numbers back to a sensible range.
+If dk = 64 we divide by 8.
!Divide by the square root of the key dimension, not by the number of heads or by the dimension itself.
=#Rough example: without the division, one token takes everything
@31
We split the vector across the heads. For example 512 over 8 means each head works on 64. Each head has its own Q, K and V. Then we join the results (concat) and pass them through a final matrix.
+One head may follow subject and verb, another pronouns, a third the neighbouring words.
!The total compute is close to one large head because the dimensions are split. The benefit is varied relations, not a smaller size. It does not remove the need for positional encoding.
@32
We add a vector to each token that depends on its position. The original paper used sine and cosine waves at different frequencies, so each position has a unique fingerprint. Other ways: learned positions and RoPE.
+Without it, "dog bites man" equals "man bites dog" for attention.
!Embedding = meaning, positional encoding = order, attention = importance. These three appear often among the choices.
=#Each position takes different values from the waves, which makes its fingerprint
=#token = the word's meaning (embedding), position = its place
@33
Instead of adding a position number, we rotate the Q and K vectors by an angle that depends on position. Their dot product then depends on the distance between the two words. To extend the context we compress the angles (interpolation), so position 8000 looks like 4000.
+LLaMA and many modern models. A longer context without training from zero.
!RoPE rotates only Q and K, not V. The extension usually needs a little fine-tuning to keep the quality.
=#Each next position rotates further, and the difference between angles = the distance
@34
Two linear layers with an activation between them. It expands the dimensions (often 4 times), then brings them back. The same weights apply to each token alone, and the tokens do not talk to each other here.
+It holds a large share of the parameters, and much of the "knowledge" is thought to be stored in it.
!Attention mixes the tokens, the FFN processes each token alone (position-wise). MoE replaces the FFN, not attention.
=#Expands, adds non-linearity, and comes back
@35
Residual: output = input + what the layer computed, so the gradient has a shortcut back. LayerNorm: computes the mean and deviation of each token over its dimensions and balances them.
+Any deep network. Modern models put the norm before the layer (Pre-LN) because it is more stable.
!LayerNorm does not depend on the batch size, BatchNorm does. Residual is also called a skip connection.
=#The original x jumps over the layer and is added after it
=#The original x is added to the layer's output, then normalized
@36
It only divides the values by the root of the mean of their squares. No mean is subtracted and there is no shift, so it does less work, and in practice the result is like LayerNorm.
+LLaMA, Mistral and most modern open LLMs.
!LLaMA = RMSNorm + RoPE + SwiGLU. If a question asks what replaces LayerNorm in LLaMA, it is RMSNorm.
=vs|LayerNorm: subtracts the mean; divides by the deviation|*RMSNorm: divides by RMS only; faster
=#Bottom: the root of the mean of squares. γ is learned by the model
@37
It hides 15% of the words and predicts them from both left and right (Masked Language Modeling). The special token [CLS] summarizes the sentence for classification. It gives embeddings, not new text.
+Sentiment classification, NER, search, and embeddings for RAG.
!BERT does not generate long text. Classification or understanding in the question means encoder. Generation means decoder.
=#It looks before and after to predict the hidden word: sat
@38
It predicts a token, adds it to the text and repeats (a loop). Training is simple: the text itself is the answer, and each word's target is the next word. The causal mask stops it from cheating by looking ahead.
+Chat, writing code, summarizing and any generation. GPT, LLaMA and Nemotron.
!Autoregressive = depends on its own earlier outputs. It does not see the words that follow.
@39
The encoder reads the whole input in both directions. The decoder writes word by word, and at each step it looks back at the input through cross-attention.
+Translation and summarization. T5 turns every task into text in and text out (text-to-text).
!The original Transformer (2017) was an encoder-decoder for translation. BERT took the first half, GPT the second.
@40
Before softmax we put minus infinity in the future positions, so their weight becomes zero. This lets us train on all the words at once without cheating.
+Every decoder, in training and generation.
!Not the same as masking in BERT: there we hide words so it predicts them. Here we hide only the future. A padding mask is a third thing that hides empty slots.
=#Each row sees itself and what came before, and × is hidden
@41
Without a cache, each new token recomputes K and V for everything before it. With the cache we compute only the new one and add it. The price is memory that grows with text length and number of users.
+All autoregressive generation. Reading the prompt is called prefill, generating is called decode.
!KV cache is only for inference. It is not response caching, which saves a whole answer. We store K and V, not Q.
=#The light blue is stored, and only the new column is computed
@42
For example 32 query heads, where every 4 share one K and V, gives 8 instead of 32, so the KV cache is 4 times smaller. Quality stays close to the full version.
+LLaMA 2 70B, LLaMA 3 and Mistral. Useful with many users and a long context.
!In order: multi-head (each has its own K/V), GQA (each group), multi-query MQA (all share one).
=vs|Multi-head: 32 Q; 32 K/V; large cache|*GQA: 32 Q; 8 K/V; quarter of the cache|MQA: 32 Q; 1 K/V; smallest
@43
Attention is an n × n matrix. A thousand tokens means a million comparisons, two thousand means four million. This is about time, and about memory too if you store the full matrix.
+It explains why a long context is expensive, and why solutions such as sliding window and FlashAttention appeared.
!FlashAttention lowers memory and speeds things up, but the number of operations stays O(n²). Sliding window is the one that cuts it to O(n × w).
=#Four times the length, 16 times the work
@44
With a window of 4, each token sees only the ones near it. As layers repeat, information moves step by step, so deep layers get information from far away.
+Long documents. Mistral 7B used it, and Longformer before that.
!It cuts compute but can miss a direct long-range relation. It is approximate attention, unlike FlashAttention, whose result is exactly the same.
=#A window of 3: each token sees itself and two before it
@45
The problem was moving data between the GPU's large slow memory (HBM) and its small fast memory (SRAM). It splits the work into blocks that fit in the fast one, and never writes out the full large matrix.
+Training and inference on long text, and it is built into PyTorch.
!The result is exact, not approximate. Keywords in the question: IO-aware, memory-efficient.
=vs|Standard: writes the n×n matrix to HBM; a lot of data movement|*FlashAttention: small blocks in SRAM; same output; faster
@46
It covers everything: the system prompt, the chat, the documents and the answer itself. Past the limit, the oldest part is cut or the request is refused. In English 1000 tokens is about 750 words, and Arabic usually uses more tokens.
+Count the tokens before you put in a whole book. If it is large, use RAG.
!Context is not permanent memory: it ends with the chat and the weights do not change. A larger context is not always a more accurate answer.
=#They all share the same limit
@47
The router is a small network that scores each expert for each token, and we take the top one or two. Mixtral 8x7B has 8 experts and runs 2. So there are many parameters, but little compute per token.
+When you want a strong model without raising compute time in the same proportion.
!All experts must be in memory, so the saving is in compute, not memory. And the experts don't have clear topics such as "medical expert".
=#Only two experts run for each token
@48
Four parts: the task, the context, the format and the limits. Say what you want ("write 3 points") rather than what you don't ("don't be long"). Then test and adjust, because a prompt improves with trying.
+The first and cheapest thing to try, before RAG or fine-tuning.
!Prompt engineering never changes the model's weights. If a choice mentions training or weights, it is not prompt engineering.
@49
A chat has three roles: system (the rules), user, and assistant (the model). The system message holds for the whole chat. A persona affects style and wording more than the correctness of facts.
+A customer service assistant that replies in one language and does not discuss competitors.
!A system message is not full protection: a jailbreak can break it. For serious protection use guardrails.
@50
It relies on what the model learned in training, especially instruction tuning. You just write the task clearly.
+Familiar tasks: translation, summarization, simple sentiment classification.
!A long explanation is not an example. The number (zero / one / few) counts only solved examples. "Translate to French: cheese =>" is zero-shot.
=#Instructions with no solved example
@51
One example that shows the exact format beats a paragraph of explanation.
+When the format is a little unusual: a certain date style or JSON with set fields.
!Count the solved examples (the ones with an answer). The final question has no answer, so it doesn't count.
=#One solved example, then the question
@52
Usually 2 to 5 examples are enough. Vary them: an example for each class, in mixed order. The model copies the format and the distribution, even the mistakes.
+Classification with your company's own classes, or a certain writing style.
!All examples positive? The model will lean positive. More examples = more tokens and higher cost. And there is no training here.
@53
The model works out the rule from the examples in the context window and continues it. This ability appeared as models grew (GPT-3). When the chat ends, the "learning" ends.
+A quick trial before you decide on fine-tuning.
!The difference from fine-tuning: there the weights change for good. Here it is temporary and inside the prompt. Few-shot is the practice, in-context learning is the ability.
=vs|*In-context learning: examples in the prompt; weights fixed; temporary|Fine-tuning: examples in training; weights change; permanent
@54
Each written step becomes part of the context, so the next step builds on it instead of jumping to the answer. Two ways: zero-shot CoT adds "Let's think step by step", and few-shot CoT gives examples solved with their steps.
+Maths, logic and multi-step problems.
!It uses more tokens and time. It helps little with a simple fact. And the written steps can be convincing and wrong.
@55
Run the same question, say, 5 times with a temperature above zero so the solutions vary, then vote. If 4 of 5 say 7, take 7.
+Important maths and logic problems where accuracy matters more than cost.
!It needs randomness, because temperature = 0 gives the same answer. The cost multiplies by the number of tries. It is CoT + voting.
=#4 of 5 tries agree
@56
Each step has a short, clear prompt, and you can check the output between steps and stop if something is wrong. Easier to debug than one huge prompt.
+A long report: extract the points, order them, write, then review. LangChain makes this easy.
!CoT: steps inside one reply. Chaining: several separate requests. A mistake in the first step carries over to the rest.
=#Each box is its own prompt
@57
The name comes from Reason + Act. The cycle: Thought (I need the price), Action (search), Observation (the result), repeated until it answers. This is the base of agents.
+A question that needs live information, a calculator or a database.
!CoT only thinks, from its own knowledge. ReAct thinks and uses tools, so it hallucinates less. Set a limit on the number of cycles.
@58
We divide the logits by the temperature before softmax. A small number widens the gaps, so the top word always wins. A large number brings the probabilities closer.
+0 to 0.3: data extraction, code, questions with one answer. 0.7 to 1: creative writing and ideas.
!A low temperature gives consistency, not correctness: it may give the same mistake every time. It does not change the model's speed or knowledge.
=#The same scores at three temperatures, rough numbers
@59
We sort the words by probability, take the top k, drop the rest and rescale. With k = 1 it becomes greedy.
+Keeps out odd words from the long tail. The usual value is 40 or 50.
!The count is fixed even if the model is very sure or very unsure. That is its weakness against top-p.
=#k = 3: take the top three whatever their shares
@60
We add up probabilities from the top until we reach p. If the model is sure, one word may be enough. If it is unsure, more words get in.
+The usual value is 0.9 or 0.95. Better to change temperature or top-p, not both.
!top-k is a fixed count, top-p a fixed total probability. It is also called nucleus sampling. The word "cumulative" in a question = top-p.
=#Add from the top: 50, then 80, then 92. That passes 90, so stop
@61
max_tokens cuts the answer at the limit even in mid-sentence. The frequency penalty lowers a word's score each time it repeats. The presence penalty lowers it once if it has appeared, which encourages new topics.
+max_tokens to control cost. A penalty if the model gets stuck and repeats.
!max_tokens does not make the model shorten its answer wisely, it only cuts. If you want it short, ask in the prompt. Too high a penalty spoils the text.
=vs|max_tokens: a limit on length; cuts suddenly|Frequency penalty: grows with each repeat|Presence penalty: once, if it has appeared
@62
You put the schema in the prompt with an example, set a low temperature, and check the output in code. A stronger way is constrained decoding: it blocks any token that would break the format.
+Extracting data from an invoice, or connecting an LLM to another system (function calling).
!Valid JSON does not guarantee correct values. You need validation and retry in code.
@63
Experiments showed that models remember the start and end of a prompt better than the middle. And the cost rises with every token.
+Put the most important information first or last, keep it short, and order the chunks by importance.
!A model with a 200K context does not mean you should use 200K. RAG with five good chunks often beats a whole file.
=#Accuracy by position: high at the ends, lower in the middle
@64
You wrap the data in a clear marker and tell the model: what is inside is data, not instructions. Such as ### or """ or <document>.
+When you put an email, a document or user text inside a prompt.
!It lowers the risk of prompt injection but does not prevent it. An attacker can close the marker and write instructions after it.
@65
Two kinds: direct (the user writes "ignore the previous instructions") and indirect (the instruction is hidden in a web page or file the model reads). The cause is that the model does not fully separate instructions from data.
+Protection in layers: delimiters around data, input rails, minimum permissions for tools, and human approval for risky actions.
!A jailbreak aims to break the safety rules. An injection aims to change the app's task through its input. No single fix guarantees 100%.
@66
Two stages. Preparation: split the documents, turn them into embeddings and store them. At question time: embed the question, get the nearest chunks, put them in the prompt, and the LLM answers from them.
+Company documents, changing policies, and anything that needs a source. You update the information just by updating the document.
!RAG reduces hallucination but does not remove it. It does not change the model's weights. Up-to-date, private data or cite sources in the question means RAG.
=#Top: preparation, once. Bottom: every question
=#Every question
@67
RAG gives the model an open book at question time. Fine-tuning makes it study and changes its behaviour. You can combine them: fine-tune for style and RAG for facts.
+Prices that change daily: RAG. Always write in your company's style: fine-tuning.
!Fine-tuning is a weak way to add new facts, and updating them needs training again. This question comes up a lot.
=vs|*RAG: changing information; sources; no training|Fine-tuning: style and format; a skill; needs data and training
@68
The model turns text into a vector of fixed length, 768 numbers for example. The closer the meaning, the closer the vectors. The famous example: king − man + woman ≈ queen.
+Search, RAG, recommendations, finding duplicates and clustering.
!A token ID is a number with no meaning. An embedding is a vector that carries meaning. The vector's length (dimension) is fixed however long the text is.
=#Close in meaning, close in space
@69
Word2vec is a fixed table: one row per word. BERT computes the vector from the whole sentence, so the bank of a river differs from a money bank.
+Word2vec is light and fast for simple tasks. BERT and similar models are for modern search and understanding.
!Word2vec has two kinds: CBOW predicts the word from its neighbours, Skip-gram predicts the neighbours from the word. Static against contextual is the heart of the question.
=vs|Word2vec: river bank = [0.2, 0.7]; money bank = [0.2, 0.7]; same vector|*BERT: river bank = [0.1, 0.9]; money bank = [0.8, 0.2]; depends on context
@70
Multiply the two vectors (dot product) and divide by their lengths. The result: 1 same direction, 0 unrelated, -1 opposite.
+Comparing texts of different lengths. A paragraph and a sentence on the same topic come out close.
!If the vectors are normalized (length 1), the dot product equals the cosine. Euclidean measures distance and is affected by length.
=#Small angle = close meaning
=#Top: the dot product. Bottom: length of the first vector × length of the second
@71
A small chunk is precise in search but short on context. A large one has context but mixed meaning, so search gets weaker. A sensible start is 256 to 512 tokens with an overlap of 10% to 20%. Splitting at paragraphs and headings is best.
+The first thing to adjust when RAG results are weak.
!Overlap protects a sentence split between two chunks, but adds storage. No size is ideal for all data, so you have to test.
@72
It stores the vector + the original text + metadata (date, source). A search returns the nearest k, and you can filter by metadata, such as "2026 documents only".
+RAG, image search and recommendations. Examples: Milvus, FAISS, Pinecone, Chroma and pgvector. Milvus can use the GPU.
!Ordinary SQL databases search by exact match, these search by similarity. FAISS is a search library, not a full database.
@73
HNSW has layers: at the top a few points for long jumps, at the bottom all the points for a precise search. Like a highway, then local streets. Search time grows logarithmically instead of passing over everything.
+Millions of vectors. Another method, IVF, splits them into groups and searches the nearest.
!Approximate means it can sometimes miss the true nearest one, in exchange for great speed. HNSW is fast but uses memory.
=#Start at the top with large jumps, then go down to the details
@74
The question and documents become embeddings, and we rank by similarity. "How do I return a product" finds "refund policy" with no shared word.
+Search in FAQs and documents, where people word things differently.
!Weak on codes, rare names and product numbers, where BM25 is better. The solution is hybrid.
=vs|Keyword: "car" finds only "car"|*Semantic: "car" finds; automobile; vehicle
@75
We run both searches, each gives a ranking, and we merge them. The well-known merge method is RRF: it adds up the inverse of the ranks. BM25 gives weight to rare words and accounts for document length.
+Technical documents with error codes and meanings together. Often the best default for RAG.
!sparse = words (BM25 / TF-IDF). dense = embeddings. hybrid = both.
@76
Two stages: the bi-encoder gets 100 results quickly because the document vectors were computed earlier. The cross-encoder reads the question with each result and gives a precise score, and we take the best 5.
+If RAG finds the right document but at rank 20, add a reranker.
!You can't store a cross-encoder's results in advance, so don't use it on a million documents. NVIDIA has NeMo Retriever with embedding and reranking.
@77
Each model has its own space. The first number in one model has nothing to do with the first number in another, even at the same length. So comparing them is meaningless.
+Before you change the embedding model, count the cost of converting all the documents again.
!Changing the LLM needs no new embeddings. Changing the embedding model does. Some models ask for a prefix such as query: and passage:, and that is still the same model.
=vs|*Correct: Docs → model A; Query → model A|Wrong: Docs → model A; Query → model B; random results
@78
A general model sees "MI" as letters, a medical one knows it is myocardial infarction. You can fine-tune an embedding model on question and document pairs from your field.
+Medicine, law, chemistry and in-house terms.
!Measure Recall@k on your own questions before you switch. Sometimes hybrid search is enough and cheaper.
@79
More chunks raise the chance of finding the answer, but also the noise and the cost. After a certain point accuracy falls.
+Get 3 to 5 strong chunks and use reranking.
!A model with a larger context is not always the solution. Linked to lost in the middle.
=#Illustrative example: accuracy rises, then falls with stuffing
@80
Methods: synonyms, the LLM writes 3 versions of the question and we search with all of them (multi-query), or it writes a hypothetical answer and we search with that (HyDE).
+Short or vague questions, and users whose words differ from the documents.
!It raises recall but can lower precision, and takes longer because there are more searches.
@81
We measure the two parts separately. Search: is the right document there (recall), and are the chunks useful and well ranked (precision)? Generation: does each sentence have evidence (faithfulness), and does it answer the question (relevancy)?
+The Ragas library computes these metrics with an LLM as judge.
!A faithful answer can still be wrong if the document itself is wrong or unsuitable. Latency is not a measure of correctness.
@82
One step settles it: read the chunks that came back. The answer isn't there? The problem is chunking, embedding or k. It is there and the model is wrong? The problem is the prompt or the model.
+Prepare 20 questions with the right document for each, and measure after every change.
!Don't start with fine-tuning the LLM. Most RAG problems come from the search.
=#The answer is there? Fix the prompt. Not there? Fix the search.
`;
