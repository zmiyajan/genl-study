window.EN_QT=(window.EN_QT||'')+String.raw`
@b1
In supervised learning each example comes with the answer we want, so the model can measure its error. In unsupervised learning it looks for patterns with no ready answers.
>Look for whether there are labels.
1 Speed depends on the algorithm and the amount of data, not on labels alone.
2 Both run on a CPU. A GPU only speeds up parallel computation.
3 You can train a supervised classifier on text messages that have labels.
@b2
GELU passes large positive values and smoothly reduces negative ones, which adds non-linearity to the hidden layers in models such as BERT. It is the best option here, though many recent models use SwiGLU.
>Remember GELU with BERT.
0 Sigmoid squeezes the output between 0 and 1, so it suits a binary classification output.
2 The derivative of a step function is zero almost everywhere, so the weights cannot learn.
3 A stack of linear layers alone equals one linear transformation.
@b3
Overfitting happens when the model picks up details that belong only to the training examples, even the noise. It does well on them and stumbles on new ones.
>Excellent in training, weak in testing.
1 A model too weak to learn the pattern at all points to underfitting.
2 Training speed tells you nothing about results on new examples.
3 More varied training examples usually help a model generalize instead of memorize.
@b4
Dropout temporarily switches off a random share of units during training. The network relies less on particular units and generalizes better.
>Random dropping during training.
0 Raising the learning rate too far can make training unstable.
2 Removing all regularization makes it easier to memorize the training data.
3 With no examples there is nothing for the model to learn from.
@b5
Backpropagation starts from the error and uses the chain rule to work out how much each weight affects it. The optimizer then uses these gradients to change the weights.
>Backpropagation computes, the optimizer updates.
0 Generating a reply from a prompt happens at inference.
2 The tokenizer splits the text before it enters the network.
3 Lowering the precision of weights to shrink them is quantization.
@b6
The gradient gives the direction of the change and the learning rate sets the size of the step. A big step can jump past the minimum, and a tiny one makes learning slow.
>The learning rate answers "how far do we move?"
0 The number of parameters depends on the model's design and the width of its layers.
2 Network depth is chosen at design time, not when weights are updated.
3 Vocabulary size is usually set by the tokenizer before training.
@b7
A loss function turns the gap between prediction and target into a number that training tries to reduce. For example, classification loss grows when the model gives the right answer a tiny probability.
>Loss measures error.
1 The GPU runs the calculations. The loss is a value calculated on it.
2 The tokenizer prepares the input before we measure prediction error.
3 A layer transforms the input. The loss judges the prediction that comes out.
@b8
In transfer learning we reuse what a model has already learned. For example, we adapt a model that understands language to classify complaints with fewer examples.
>Carry knowledge to a related task.
0 Moving a model between devices changes where it runs, not what it does.
2 Starting from scratch throws away the benefit of earlier weights.
3 Moving records between databases is data migration.
@b9
Clustering groups customers by how similar their purchases are, without deciding each customer's group in advance. The groups themselves are what we want to discover.
>Groups with no labels.
0 A spam filter is usually trained on messages labeled spam or not spam.
2 The known sale price is the target in a regression problem.
3 Sentiment classification usually learns from text labeled positive or negative.
@b10
As a gradient passes through many layers or long time steps, it can shrink again and again. The early weights then barely change. This is the vanishing gradient.
>The longer the way back, the weaker the signal can get.
1 GPU memory allocation is about storing data. What weakens here is the learning signal.
2 Tokenization speed depends on the tokenizer, before any gradients are computed.
3 Labeling prepares reference answers before gradients are computed.
@b11
During training, BatchNorm uses each feature's mean and variance across the examples in the batch to control the range of values. This can make training faster and more stable.
>Batch means the statistics run across examples.
1 BatchNorm itself usually has learned scale and shift parameters.
2 Splitting words into subwords is the tokenizer's job.
3 Using batch statistics can help generalization as a side effect.
@b12
The layers of a deep network learn representations of the data step by step. In images, for example, one layer may learn edges and later layers combine them into shapes.
>Stacked layers that learn features.
0 We can pick features by hand, but the network can learn them itself.
2 Language models such as BERT use deep learning to understand text.
3 Large networks usually need many examples to generalize.
@b13
An epoch is complete when the model has gone through all the training data once. If a thousand examples are split into batches of a hundred, one epoch has ten batches.
>An epoch covers every example.
1 Weights are usually updated after one batch, so one epoch can have many updates.
2 A model saved during or after training is a checkpoint, and may follow many epochs.
3 Loss measures error. An epoch measures progress through the data.
@b14
AdamW keeps moving estimates of the gradients and their squares to adapt the step for each weight. It also separates weight decay from that adjustment.
>Adam for adapting, W for weight decay.
0 Basic SGD uses one shared rate without adapting it per weight.
2 Random search tries different settings. It does not update weights with gradients.
3 Newton's method relies on second derivatives, which are too expensive for large models.
@b15
Matrix multiplication means computing many independent elements. GPU cores can do many of these at the same time, which speeds up training.
>Big matrices mean room for parallel work.
0 Power use depends on the device and the load, even if training ends sooner.
2 Memory size decides what fits. Parallelism is what speeds up matrix multiplication.
3 Prices vary with the hardware. The GPU's advantage is many operations at once.
@b16
We set a hyperparameter to decide how training runs, such as the number of examples in a batch. The network's weights change as a result of learning.
>You choose the batch size, the model learns the weights.
0 A value the model learns directly, such as a weight, is a parameter.
2 The loss is calculated from predictions and changes during training.
3 A layer is part of the network, though the number of layers is a hyperparameter.
@b17
In inference we pass an input through a trained model to get a prediction, such as the probability of the next token. Answering needs no weight update.
>Using the model after training.
0 Changing the weights with new data is more training.
2 Adding labels prepares data that may be used for training.
3 Tokenization prepares the text before the model makes a prediction.
@b18
Regularization puts a cost on large weights so the model does not fit the training examples too closely. L1 uses the sum of absolute values and L2 the sum of squares.
>Large weights have a price.
0 Penalizing large weights limits how complex the learned patterns can be.
2 The tokenizer splits the text before any weight penalty is applied.
3 Adding vocabulary needs changes to the tokenizer and embedding table.
@b19
In self-attention each token compares its query with the keys of the tokens available in the same text. The match scores decide how much information it takes from each one.
>Each token weighs its link to the others.
0 Convolution usually applies a filter to a local window.
2 Recurrence passes a state from one time step to the next.
3 Pooling summarizes several representations. Attention computes weights for each query.
@b20
Vaswani and colleagues introduced the Transformer in 2017 in the paper Attention Is All You Need. The main idea is to link tokens with attention, without a recurrent network.
>The paper's title says Attention.
1 The paper by Krizhevsky and colleagues introduced AlexNet, a CNN for classifying images.
2 He and colleagues introduced ResNet and residual connections in deep networks.
3 Word2Vec learns word representations and came before the Transformer.
@b21
With no position signal, full self-attention depends on the tokens' content alone. Positional encoding adds information that separates "the cat chased the mouse" from "the mouse chased the cat".
>The same words in a different order.
1 Vocabulary size belongs to the tokenizer. A word's position changes between sentences.
2 LayerNorm adjusts the values without telling the model the word order.
3 Quantization compresses weights. Positional encoding adds information about order.
@b22
Each head in multi-head attention learns its own projections, so it can follow a different relation between tokens. The model combines the heads into a richer representation.
>Many heads, many points of view.
1 Splitting a fixed dimension among heads does not necessarily reduce the weights.
2 The FFN processes each token after the heads have mixed the information.
3 The heads need numeric representations of tokens to compute attention.
@b23
The spread of the dot product grows with the key dimension. Dividing by √dₖ controls the scores before softmax, so the probability does not pile up on one token and weaken the gradients.
>The square root keeps softmax from saturating.
1 The division changes the attention scores and leaves the list of tokens as it is.
2 The dot product is computed after the tokenizer has finished.
3 The embedding table's size depends on vocabulary size and embedding dimension.
@b24
GPT generates text one token at a time with a stack of decoder layers. Each new token joins the context used in the next step.
>GPT generates in sequence.
0 BERT uses an encoder to understand context from both sides.
2 Full T5 has an encoder and a decoder. The encoder alone does not generate text.
3 ResNet is known for classifying images with residual connections.
@b25
BERT can understand a word from the words before and after it. GPT uses a causal mask that hides later tokens, so it learns to predict without seeing the answer.
>BERT sees both sides, GPT sees what came before.
1 BERT is pretrained by predicting hidden words in text.
2 GPT uses causal attention to look at the earlier context.
3 BERT combines embeddings for tokens, positions and segment type.
@b26
After attention gathers information from other tokens, the FFN processes each token on its own. It applies the same non-linear transformation at every position to extract new features.
>Attention links tokens, the FFN processes each one.
1 Attention scores come from queries and keys inside the attention layer.
2 Text reaches the FFN as numbers, after the tokenizer has finished.
3 The tokenizer's vocabulary maps each token to a number. The FFN processes its representation.
@b27
During training the whole sentence is available, so the causal mask hides later positions from each position. The model learns to predict the next token from the context it will have when generating.
>The mask stops it from seeing the future.
1 The number of heads is a design choice. The mask sets which positions each head may see.
2 Gradient clipping is what limits large gradients in training.
3 The mask blocks links between positions and leaves the vector length the same.
@b28
LayerNorm controls the range of values inside a token's representation, and the residual connection adds the input to the layer's output. This direct path helps gradients pass through many layers.
>Normalization controls values, the connection carries the signal.
1 Dropout helps generalization but gives gradients no direct path.
2 The tokenizer sets the text units before they reach the deep layers.
3 Vocabulary size sets the number of rows in the embedding table.
@b29
When training a Transformer, attention for all positions in a sentence can be computed together. In an RNN each step waits for the state before it. Generating tokens in GPT is still sequential.
>Parallel across the positions of the available text.
1 A full attention matrix can use a lot of memory with long text.
2 Full attention links two distant words directly, even with a long sentence between them.
3 An RNN waits for the previous state, which limits parallel training.
@b30
The context window is the budget of tokens the model can handle together. When input and output share the limit, a long prompt leaves less room for the reply.
>Count the prompt and reply tokens together.
1 The number of devices is a training resource. Context length is measured in tokens.
2 Vocabulary size counts the kinds of tokens available, not how many appear in the text.
3 The number of heads sets how many attention patterns are computed in parallel.
@b31
RoPE represents positions as rotation angles. Their scale can be changed, or long positions interpolated into the range the model knows, so it can handle longer sequences.
>Extending context starts with how positions are represented.
1 Removing every head removes the way words are linked instead of extending its reach.
2 A smaller vocabulary may make the same text need more tokens.
3 Turning off LayerNorm may upset training and does not extend the position range.
@b32
A KV cache keeps the keys and values of earlier tokens in every layer. When a new token is generated the model reuses them, saving computation in exchange for extra memory.
>Keep K and V from the past.
1 The tokenizer's vocabulary is usually fixed. The cache is updated with every new token.
2 Gradients are needed to update weights, and normal generation does not use them.
3 Loss measures prediction error and gives no keys from the earlier context.
@b33
In a mixture of experts (MoE), a router picks a few specialized networks to process each token. The total number of weights can grow while the computation per token stays limited.
>Many experts, few at work for each token.
1 Experts usually replace the FFN, and the attention layers stay.
2 The router picks experts for each token from the same vocabulary.
3 Choosing an expert tells the model nothing about word order.
@b34
The Query is what a token is looking for, and the Key is what it can be matched with. The match scores become weights used to mix the content of the Values.
>Match Q with K, then gather V.
1 Hyperparameters are settings we choose. Q, K and V change with the input.
2 The vocabulary maps tokens to numbers. These vectors are computed from token representations.
3 The final logits are scores over the vocabulary from the output head, after the attention layers.
@b35
In GQA a group of query heads shares one key and value head. This shrinks the KV cache and the data read for each generated token.
>Several Qs share K and V.
1 Labeling concerns training examples. Sharing heads happens inside the model.
2 The tokenizer finishes splitting the text before the attention heads start.
3 Sharing K and V shrinks the cache without changing the model's embedding dimension.
@b36
The sliding window moves with each token and limits comparisons to a fixed number of neighbours. There is less to compute because a token is not compared with the whole text.
>A fixed window that moves with the position.
1 The window sets which positions a token sees, using the same vocabulary.
2 Augmentation creates extra training examples. The window limits attention inside one example.
3 The loss measures error after predictions are computed.
@b37
In full attention each of the n positions compares itself with about n positions. The work is therefore quadratic, and so is storing the full score matrix in the standard version.
>Double the length, about four times the comparisons.
1 Linear growth is possible with a fixed local window, for example.
2 Each token is compared with the rest of the sequence, so the cost grows with length.
3 Doubling the length makes about four times as many comparisons.
@b38
FlashAttention splits the computation into blocks that fit in the fast memory on the chip. It avoids moving the full attention matrix to and from the GPU's main memory, and the result is still exact.
>The speed comes from moving less data.
1 FlashAttention runs after the text has become tokens.
2 Better data movement between memory levels does not change the model's weights.
3 Preparing labels comes before training and is not part of computing attention.
@b39
RMSNorm divides values by the square root of the mean of their squares, plus a small number for stability. It skips the mean subtraction that LayerNorm does, and the LLaMA family uses it.
>RMS sets the scale without subtracting the mean.
1 BatchNorm relies on statistics across the batch during training.
2 GroupNorm splits channels into groups and normalizes each group.
3 InstanceNorm normalizes each channel within a sample and is common in image processing.
@b40
In few-shot prompting you show a few input and answer examples in the prompt, then give a new case. The model works out the pattern without changing its weights.
>The examples are in the prompt.
1 Training on a small sample means updating the weights.
2 Changing a small number of parameters is parameter-efficient fine-tuning (PEFT).
3 Examples use up part of the context window without changing its size.
@b41
In zero-shot prompting you describe the task directly with no solved example. You could just ask for a review to be classified as positive or negative, then give the review.
>Zero examples, but there are instructions.
1 Zero is the number of examples. The instructions themselves use tokens.
2 The model still uses its earlier training, even with no examples from you.
3 Fine-tuning updates weights. Zero-shot only needs instructions at the time of use.
@b42
Chain-of-thought encourages the model to break a problem into linked steps before the result. It helps when the last calculation depends on an earlier one.
>A chain of steps for a compound problem.
1 Showing the steps can increase the tokens used.
2 Weights can be compressed with quantization. Asking for steps changes the shape of the reply.
3 Asking for the steps usually makes the model generate longer text.
@b43
The raw token scores (logits) are divided by the temperature before they become probabilities. Raising it brings the probabilities closer, so less common choices get a better chance.
>Higher temperature means more variety.
1 A device's real temperature depends on load and cooling. Here we adjust choice probabilities.
2 The number of layers is fixed by the design during normal generation.
3 The probabilities over the vocabulary change, but the vocabulary stays the same.
@b44
As the temperature approaches zero, differences between the scores are magnified and the probability gathers on the top token. The choice becomes close to greedy.
>Low temperature, steadier choices.
1 Randomness usually grows when you raise the temperature and the probabilities get closer.
2 Generation stops at an end token or at the length limit.
3 Context size depends on the model and its settings, not on random choice.
@b45
Top-k ranks the next tokens by probability and samples only from the first k. With k = 5, five tokens compete whatever their total probability is.
>k is a fixed number of candidates.
1 The choice is among candidate tokens for the next step of the same reply.
2 Candidates are ranked by probability, even if a token is a single letter.
3 Prompts are inputs. What is ranked here is the probabilities for the next step's output.
@b46
Top-p adds up token probabilities from highest to lowest until the total reaches or passes p. With p = 0.9, two tokens at 0.6 and 0.3 are enough. Another distribution may need more.
>p is a total probability, and the number of tokens varies.
1 Always taking the top one is greedy. Top-p can allow several options.
2 A uniform choice ignores that some tokens are more likely than others.
3 Removing punctuation cleans text before generation. Top-p applies during it.
@b47
A system prompt gives general instructions for the whole conversation, such as the assistant's role and limits. The user's message then sets the current task.
>The system message sets the role and rules.
1 Keeping replies in the chat history is the application's job.
2 The tokenizer sets the vocabulary, even if you ask for a certain style.
3 GPU memory is managed by the system and the inference engine.
@b48
Prompt injection happens when untrusted text tries to steer the model away from its task. The danger is that the model treats content it should analyze as orders to follow.
>Watch for foreign instructions inside data.
1 A KV cache speeds up generation by reusing earlier computation.
2 Fine-tuning changes weights. Injection tries to change behaviour through the input.
3 Changing the vocabulary means changing the tokenizer. Injection exploits instruction text.
@b49
In RAG the system finds passages related to the question and adds them to the model's context before it answers. You can use private or updated documents without retraining.
>Retrieve the evidence at question time, then generate.
1 Retrieving documents at answer time does not decide how many devices training needs.
2 Adding documents to the context adds tokens and leaves the weights the same.
3 Even retrieved passages go through the tokenizer before the model.
@b50
In in-context learning the model works out a temporary rule from the examples in front of it and applies it to a new case. The effect goes away when the examples leave the context, unless they are saved some other way.
>The pattern is in the context, the weights are fixed.
1 Updating weights during use is adaptation by training.
2 Full fine-tuning changes the model's own parameters.
3 Hardware acceleration is different from working out a pattern from examples.
@b51
When you state the task, the shape of the answer and the limits, the model has less to guess. "Summarize the article in three points for school students" is clearer than "write about it".
>What do you want? In what form? With what limits?
0 Vague instructions make the model guess the task and the format.
2 One example can show a format that is hard to describe in words.
3 Details unrelated to the task use up context and distract the model.
@b52
In role prompting you give the model a role that guides its style and choice of details. Asking it to explain as a teacher of beginners encourages simpler terms.
>"Act as" points to a role.
1 The role is given to the whole model, such as "act as a teacher", not to each token.
2 Spreading computation over several devices is parallel computing.
3 The tokenizer splits the role sentence itself before the model processes it.
@b53
Structured output sets a format such as JSON with known field names. A program can then parse those fields instead of searching free text for values.
>If a program reads it, define the fields.
1 Asking for JSON limits the reply's shape without removing words from the vocabulary.
2 You can set the reply's structure in the request with no extra training.
3 Even a structured JSON reply is made of tokens.
@b54
More input tokens mean more processing time and possibly a higher cost. The model may also miss an important fact in the middle of long text, known as lost in the middle.
>A fact buried in the middle can get lost.
1 Important facts can get lost among the details even though they are there.
2 Long text raises how often tokens are used, not how many kinds there are.
3 Processing more tokens usually raises the wait for the first word.
@b55
In self-consistency we generate several varied attempts at the same problem and pick the most frequent result. Different routes can reach the same answer even if one goes wrong.
>Vary the attempts and vote on the result.
1 Fixing the random seed can repeat the same attempt and reduce variety.
2 Prompt compression shortens the input. Here we generate and compare several solutions.
3 Generating several answers for a vote usually uses more tokens.
@b56
Delimiters such as XML tags show where the material to analyze begins and ends. They help separate it from the instructions, but they do not guarantee protection against prompt injection.
>Delimiters mark boundaries, they are not a security guarantee.
1 Reply length is limited by max_new_tokens. Delimiters mark where sections start and end.
2 Temperature is a generation setting that adding tags does not change.
3 GPU parallelism depends on how operations run. Delimiters organize text.
@b57
In prompt chaining the output of one prompt becomes the input of the next. For example, we ask for the facts in a report, then use them to write a summary.
>The first step's output feeds the second.
1 A chain needs an earlier result that the next prompt can use.
2 The tokenizer splits sentences into units. A chain links whole tasks.
3 Each prompt in the chain may contain a large number of tokens.
@b58
The model may pick up a coincidence in a few examples and treat it as a rule. If every answer shown is "yes", it may repeat that even when the question calls for "no".
>It may copy the form of the examples and miss their meaning.
1 Similar examples can make the model repeat one answer even when the question changes.
2 Copying the form of an example shows it was influenced too much, not too little.
3 Sampling settings are still available when there are examples.
@b59
max_new_tokens sets a ceiling on the new tokens a model generates, and max_tokens does much the same in many APIs. The answer may end before the ceiling.
>An upper limit for the reply, not a required length.
1 The amount of training data is decided when it is prepared, before any generation.
2 The number of attention heads is set by the model's design before it runs.
3 The limit counts generated tokens, even if the same token repeats.
@b60
A repetition penalty lowers the chance of choosing tokens that have already appeared. With a positive frequency penalty the deduction grows with each repeat, so loops on one phrase are less likely.
>Each extra repeat raises the frequency penalty.
1 A positive penalty makes repeated tokens less likely to be chosen again.
2 The penalty changes candidate scores without removing earlier context.
3 Memory use depends on context length and the size of the KV cache.
@b61
Fine-tuning starts from a pretrained model's weights and continues training on specialized examples. A general language model can be adapted this way to answer customer questions.
>A ready model, then specialized training.
1 Random weights are the starting point for training from scratch.
2 Preparing data with a tokenizer comes before weights are updated.
3 Deployment makes the model available to users after training.
@b62
PEFT stands for Parameter-Efficient Fine-Tuning. We train a small part of the parameters and keep most of the model fixed to reduce the memory needed.
>The efficiency is in how many parameters are trained.
1 PEFT is a training approach that also works with decoder-only models.
2 Evaluation measures performance. PEFT trains a small part of the parameters.
3 Prompt engineering changes the wording. PEFT methods learn parameters.
@b63
LoRA assumes the change to a large weight matrix can be approximated by the product of two small low-rank matrices. We learn those two and add their effect to the frozen original.
>Freeze the weight and learn the difference with two matrices.
1 Removing less important layers is an example of pruning. LoRA adds matrices.
2 LoRA starts from trained weights and freezes them while it learns the change.
3 A larger vocabulary needs a changed tokenizer. LoRA works with the current one.
@b64
With LoRA we do not store gradients and optimizer states for all of the model's weights. The clearest saving is training memory. How much faster it runs depends on the implementation.
>Fewer parameters to update means less training memory.
1 Accuracy depends on the task and data. The clearest benefit is saving training memory.
2 LoRA's matrices need examples to learn the change from.
3 The small changes build on what the base model already knows.
@b65
QLoRA adds quantization to LoRA: the frozen base model is stored at low precision, such as 4-bit. The adapter matrices stay trainable at higher precision.
>The Q is about quantizing the base model.
1 Q stands for quantization. The learning rate is a separate setting.
2 The adapters are still trainable on top of the quantized weights.
3 Quantization lowers the bits per weight and leaves the vocabulary size alone.
@b66
Instruction tuning shows an instruction with a model answer, over and over across varied tasks. The model learns to do what the user asks instead of only continuing the sentence.
>An instruction paired with a correct response.
1 Reference answers teach the model to carry out a specific request, not produce random text.
2 Pruning can reduce the number of weights. Following instructions is a goal for behaviour.
3 Splitting instructions into tokens does not teach the model what a good reply is.
@b67
Examples for a new specialty can change weights that mattered for earlier skills, and performance on those drops sharply. This is catastrophic forgetting.
>Better at the new, worse at the old.
1 Running out of memory is OOM. Forgetting shows up as worse results on old tasks.
2 Rare words may be split into subwords even if the model keeps its skills.
3 NaN in the loss can point to numerical instability.
@b68
In prompt tuning we learn vectors that are added to the input, called soft prompts. Training changes the numbers in these vectors while the model's weights stay fixed.
>The prefix is made of learnable vectors.
1 Rewording by hand is prompt engineering.
2 Updating every weight is full fine-tuning.
3 A soft prompt exists as learned vectors even though you can't read it as text.
@b69
We add small modules called adapters inside or between Transformer blocks. They learn the change the task needs while the original layers stay frozen.
>Add a small module and train it.
1 A new tokenizer changes how text is split and adds no trainable modules to the network.
2 Training only the embedding layer changes an existing layer and adds no adapter.
3 Pruning removes parts of the network.
@b70
In SFT we provide a request and a response that shows the behaviour we want. Training compares the model's predictions with the reference response so it learns to produce something similar.
>Each request has an answer to follow.
1 Raw text alone suits pretraining and does not show what a good reply looks like.
2 Random tokens give the model no example of the right reply.
3 Compressed weights represent the model itself. SFT needs examples of behaviour.
`;
