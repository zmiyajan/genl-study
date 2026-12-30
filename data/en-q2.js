window.EN_QT=(window.EN_QT||'')+String.raw`
@b71
Quantization uses fewer bits to represent weights or activations, such as going from FP16 to INT8. Storage shrinks, and inference may be faster on hardware that supports that precision.
>Fewer bits for each value.
1 More parameters make a model bigger. Quantization changes how precisely they are stored.
2 Augmentation varies training examples without changing the precision of weights.
3 Splitting words belongs to the tokenizer. Quantization deals with numeric values.
@b72
Pruning removes the weights or units that affect the result least. We may delete whole channels or set single weights to zero, and using those zeros efficiently needs the right support.
>Pruning removes, quantization lowers precision.
1 Adding layers makes the network deeper. Pruning takes away less important parts.
2 A larger vocabulary adds rows to the embedding table instead of shrinking the network.
3 More training examples do not remove any weights by themselves.
@b73
In knowledge distillation a teacher model gives answers or probability distributions, and a smaller model is trained to imitate them. The student learns from how the teacher ranks the alternatives.
>A large teacher and a smaller student.
1 Reducing bias is debiasing. A student may inherit the teacher's bias.
2 Removing repeated examples is deduplication, part of cleaning data.
3 The tokenizer splits rare words. Distillation passes behaviour from model to model.
@b74
Gradient checkpointing keeps only some intermediate activations in the forward pass. In the backward pass it recomputes the missing ones, trading memory for extra computation.
>Save some stations and recompute what lies between.
1 Splitting text comes before the activations whose memory we are saving.
2 Recomputing intermediate values adds no tokens to the vocabulary.
3 Backpropagation is still needed, and some values are recomputed during it.
@b75
Mixed precision training uses formats such as BF16 or FP16 for fast operations and keeps FP32 for sensitive ones. It combines speed with numerical stability.
>Lower precision for speed, higher for stability.
1 Mixing data sources adds variety. What is mixed here is number precision.
2 Several tokenizers change how text is split, not the precision of calculations.
3 Combining loss functions joins training goals. Precision is about how they are computed.
@b76
We set aside a validation set that is not used to compute weight updates. We watch the model's results on it during training to stop at a good point before it overfits.
>Watch generalization on examples outside training.
1 Training data updates the weights. Validation data is kept apart to measure generalization.
2 A checkpoint is a file with the model's state. Validation data is examples to measure on.
3 The tokenizer prepares both training and validation text.
@b77
In domain adaptation we continue training a general model on text from one field. Reading legal documents, for example, helps it understand how terms are used in contracts.
>The domain changes, so the training data changes.
1 Moving code to another programming language teaches the model no domain terms.
2 The model still needs everyday words to understand terms in a sentence.
3 More devices speed up computation. Specialization comes from what the data contains.
@b78
Falling training loss means the model is improving on the examples it sees. If validation loss starts to rise at the same time, it is improving at the expense of generalization.
>Training loss falls, validation loss rises.
1 When both losses fall, generalization is usually improving too.
2 A reply can stop because the model chose the end token straight away.
3 Memory depends on batch size. Generalization is measured on separate data.
@b79
Data augmentation adds variety by making versions that keep the intended meaning. For example, we reword a question in several ways and keep the answer correct, so the model does not memorize one wording.
>Change the wording, keep the target.
1 Choosing a smaller sample is subsampling. Augmentation adds variations.
2 Removing labels loses the supervision instead of adding examples.
3 Changing the tokenizer's vocabulary changes how text is represented, not the variety of examples.
@b80
Freezing a layer keeps its weights fixed during fine-tuning. Much of the earlier knowledge is kept and fewer weight gradients are computed, so the risk of forgetting drops.
>Freeze general knowledge and train the specialized part.
1 Freezing fixes existing weights and adds no new layers.
2 New tokens need changes to the vocabulary and the embedding table.
3 The layers that are not frozen need a loss to compute their gradients.
@b81
An embedding turns text into a vector of numbers that expresses its meaning. The vectors for "car" and "vehicle" can be close even though the letters differ.
>Close meanings sit close together in vector space.
1 Character encoding keeps the form of text and does not express similar meaning by itself.
2 A frequency table counts tokens without learning how their meanings relate.
3 The embedding dimension can be a hyperparameter, but the vector itself represents text.
@b82
A vector database stores and indexes the passages' embeddings with links to the original text. When a question arrives, its vector is used to quickly find passages closest in meaning.
>The question's vector leads to nearby passages.
1 Model weights are kept in a checkpoint. The database indexes passage embeddings.
2 The tokenizer splits the query before the search vector is made.
3 The database returns passages on request without updating the language model's weights.
@b83
Cosine similarity measures how close the directions of two vectors are, whatever their lengths. The nearer the value is to 1, the more the directions agree.
>Focus on the angle between the vectors.
1 Manhattan distance adds the absolute differences between coordinates. It is only one possible measure.
2 Hamming counts differing positions in two strings of equal length and suits binary codes.
3 Levenshtein counts the edits needed to turn one text into another.
@b84
To prepare documents for vector search we split them into chunks, then compute an embedding for each. These vectors are the basis of the index we search when a question arrives.
>Split, embed, then index.
1 RAG can use documents from outside the model without training it on them.
2 Without the vocabulary, text can't become the tokens the embedding model needs.
3 You normally use the tokenizer that comes with the embedding model you chose.
@b85
A whole document may exceed the input limit or mix many topics in one vector. Chunking lets us retrieve the paragraph that answers the question within the space available.
>Retrieve the paragraph you need, not the whole book.
1 Good chunking keeps meaning by grouping related sentences together.
2 Chunks are still text, even when the original document is long.
3 Vector search needs an embedding for each chunk after splitting.
@b86
RAG gives the model evidence to refer to instead of relying on memory alone. With recent, reliable passages hallucination (made-up information) may drop, but it is still possible.
>Retrieved evidence means less guessing.
1 Regularization treats overfitting during training. Retrieval happens at answer time.
2 Adding passages to the context can increase KV cache memory.
3 Retrieval adds information to the context while the vocabulary stays fixed.
@b87
ANN search finds approximate nearest neighbours with an index that leads to promising vectors. It avoids checking millions of vectors, at the risk of missing some true neighbours.
>Approximate means speed in exchange for some accuracy.
1 ANN here means approximate neighbour search inside an index.
2 Splitting text into subwords comes before making the vector we search with.
3 Compressing weights with quantization is different from searching for near vectors.
@b88
HNSW arranges vectors in a graph with several levels. The search starts with wide jumps, then follows finer local links to reach the close neighbours.
>The H reminds you of hierarchical levels.
1 Bubble sort orders a list by comparing neighbours and builds no similarity index.
2 Dijkstra's algorithm finds shortest paths in a weighted graph.
3 BFS visits nodes by number of edges from the start. It does not build a hierarchical vector index.
@b89
The first search quickly retrieves a list of candidates, then re-ranking gives each passage a more precise relevance score. The more expensive model is used only on this short list.
>Retrieve fast, then rank precisely.
1 Random shuffling ignores how relevant each passage is to the question.
2 The top result may stay in place if it earns the highest new score.
3 A larger chunk adds context. Re-ranking changes the order of passages.
@b90
A bi-encoder computes the question's vector and the document's vector separately, so documents can be indexed in advance. A cross-encoder reads both together to catch the details, so it is usually more accurate and slower over many candidates.
>Separate for search, together for re-ranking.
1 A bi-encoder can represent a text question and a document as two separate vectors.
2 A cross-encoder suits re-ranking because it judges the question and passage together.
3 A bi-encoder can compute document vectors in advance. A cross-encoder needs the question with them.
@b91
Semantic search focuses on what the question means. For example, "how do I get my account back?" may find a paragraph titled "Resetting your password" even though the words differ.
>Matching meaning is enough, even if the words differ.
1 Regex matches a written pattern and can miss a synonym.
2 Splitting the query prepares it for search but does not measure closeness of meaning.
3 Compressing the index saves space and does not decide how results are matched.
@b92
Hybrid search combines keyword search such as BM25 with semantic search over dense vectors. The first is good at matching a product number exactly, the second at understanding a description in other words.
>Exact words plus close meanings.
1 BM25 and vector results can be combined with a single generation model.
2 Searching images and text is multimodal. Hybrid here joins two retrieval methods.
3 It merges results from different methods for the same question, so they stay relevant.
@b93
Context stuffing happens when more retrieved passages are added than the question needs. Minor details crowd out the useful evidence, and there may be no room for the question and reply.
>Too many passages can hide the evidence.
1 Many unrelated passages can hide the key evidence and lower accuracy.
2 Compressing vectors saves space. Context stuffing makes the text longer.
3 Even with many documents the model may ignore the evidence and answer wrongly.
@b94
Embedding dimensionality is the number of coordinates in one vector. If a model represents each paragraph as a list of 768 numbers, the dimension is 768 whatever the paragraph's length.
>Count the numbers in one vector.
1 More documents mean more stored vectors, each with the same length.
2 Token count measures text length. Texts of different lengths can have vectors of equal dimension.
3 The number of heads belongs to attention. The dimension is counted in the output vector.
@b95
A specialized embedding model learns how words are used in its field. For example, it links "cell" to tissue in a biology text, and to rows and columns when the topic is spreadsheets, so results fit better.
>The same term can mean something else in another field.
1 A general model may confuse a word's everyday meaning with its specialist one.
2 Understanding specialist terms comes from seeing examples of the field in training.
3 Better embeddings still need a way to be stored and searched.
@b96
Recall@k is the share of all relevant documents that appear in the first k results. If four documents are useful and we retrieve two of them in the top five, Recall@5 is 50%.
>The denominator is all relevant documents. Finding at least one is Hit@k.
1 Perplexity measures how well a language model predicts tokens, not retrieval quality.
2 GPU utilization shows how busy the device is, even if the results are irrelevant.
3 Vocabulary size does not show how many needed documents came back.
@b97
Query expansion adds synonyms or related phrases to find documents that use other words. For example, we may add "expenses" when searching for "costs".
>Widen the question's words to retrieve more.
1 Cutting the question to one word may drop details that help find documents.
2 A larger vector dimension changes its representation. Expansion adds related terms.
3 Removing common words cleans the query and adds no alternative wording.
@b98
After choosing the passages, a RAG system puts them with the question in the model's input. The model uses them as references to write an answer based on their content.
>Retrieved passages go into the answer's context.
1 Showing the passages alone only completes the search. Generation is still missing.
2 Documents are used at answer time with no need to update the weights.
3 Ignoring the passages takes away the evidence we retrieved to build the answer.
@b99
RLHF stands for Reinforcement Learning from Human Feedback. In the classic approach, responses are compared and the raters' preferences train a reward model that guides learning.
>RL for reinforcement learning, HF for human opinions.
1 RL stands for reinforcement learning. Choosing layers at random gives no human feedback.
2 The H stands for the humans who rate the responses, not for a hierarchy of features.
3 Feedback expresses human preferences. Loss is part of the training math.
@b100
A reply can be well written and still misleading or useless. RLHF uses human preferences to encourage helpful, honest and less harmful answers, without guaranteeing they are always correct.
>The goal is to align the model with human preferences.
1 Human ratings guide the choice of replies using the same vocabulary.
2 The number of epochs is a training setting. Success here is how well replies fit preferences.
3 Quantization can shrink a model for deployment. RLHF changes its behaviour.
@b101
In the classic RLHF path, a reward model is trained on pairs of answers ranked by people before the reinforcement step. Supervised fine-tuning (SFT) usually comes before both.
>Before reinforcement we need something that scores answers.
1 The tokenizer is ready long before pretraining and is not a step in RLHF.
2 A vector database is part of RAG and is not trained.
3 The inference engine is for running the model after training.
@b102
PPO (proximal policy optimization) changes the probabilities of generated answers to raise the reward. It limits large changes in each update to keep training stable.
>Link PPO with reward and small steps.
1 K-means is for clustering and has no rewards.
2 A random forest is a set of decision trees for classification and prediction.
3 An SVM separates classes. It is not reinforcement learning.
@b103
DPO (direct preference optimization) learns from a preferred and a rejected response to the same prompt. It raises the relative preference for the first directly, with no separate reward model or RL loop.
>Direct means from comparison straight to update.
1 Data augmentation adds training examples and does not learn from preferences.
2 Tokenization algorithms such as BPE split text.
3 Quantization lowers number precision and does not change the model's preferences.
@b104
A reward model learns from people's choices, then gives each response a score that estimates how much they would prefer it. Training uses that score to steer the model toward better responses.
>People compare, the reward model scores.
1 Storing embeddings is the vector database's job.
2 Splitting text is the tokenizer's job.
3 Compressing weights is done by quantization or pruning.
@b105
Reward hacking happens when a model learns behaviour that raises its score without meeting the goal. For example, it pads a reply because the scorer prefers long ones.
>A higher score with no more value.
1 That is model theft. Here the model itself games the score.
2 It is a training problem, not a way to speed training up.
3 Adding data is augmentation.
@b106
In red teaming, evaluators deliberately ask hard or misleading questions to uncover harmful or biased replies before users meet them.
>The evaluator tries to find where it fails.
1 Red is the name of the attacking team in cybersecurity, not a colour of data.
2 Reducing parameters is done by pruning or distillation.
3 Compressing embeddings saves storage and uncovers no risks.
@b107
Guardrails set rules for what an app accepts and what it may show. For example, they can bring a chat back to the service's topic when the user drifts away.
>Rules on inputs and outputs.
1 Faster training comes from GPUs and mixed precision.
2 Compressing a model is done by quantization and pruning.
3 Vocabulary size is set when the tokenizer is built.
@b108
A jailbreak is an attempt to push a model into giving content its rules forbid. The aim is what makes it one, even if the model refuses.
>The key phrase is getting past the restrictions.
1 Faster fine-tuning comes from methods such as LoRA.
2 GPU optimization is something like TensorRT. A jailbreak is an attack with words.
3 Data augmentation adds training data.
@b109
Hallucination is when a model presents invented or wrong information as fact, such as citing a study that does not exist. Fluent writing does not guarantee truth.
>A made-up reference, however convincing.
1 Not answering is a refusal. Hallucination is the reverse: a confident wrong answer.
2 Running out of memory is an out of memory error, not a problem with information.
3 Repeating is a generation problem treated with a repetition penalty.
@b110
In Constitutional AI, clear principles are written for the behaviour we want. The model uses them to criticize and then revise its own answer, such as removing harmful advice.
>Principles, then critique, then revision.
1 The name misleads: the constitution is principles for the model, not a law for companies.
2 Tokenization splits any text and has nothing to do with principles.
3 It is a training method, not a hardware design.
@b111
When a person picks the more useful of two replies, they give a practical example of what quality means. In RLHF the reward model learns from these comparisons how to score new replies.
>Human choice is the training signal.
1 A tokenizer is trained on ordinary text with no preferences.
2 RLHF needs a model that is already trained, and improves it.
3 Compression has other methods, such as quantization.
@b112
If ratings come from a narrow group, the model may learn that its style suits everyone. For example, it may prefer one dialect even when the user writes in another.
>Varied raters mean more preferences are represented.
1 Little diversity does harm, and nothing guarantees higher accuracy every time.
2 Compute depends on model and data size, not on how varied the people are.
3 The tokenizer works normally because it is separate from the feedback.
@b113
Toxicity detection uses a classifier that estimates how likely a reply is to contain insults, threats or hate speech. It helps measure how often harmful replies occur.
>Look for a classifier that checks the reply's language.
1 Code bugs are found with unit tests and debugging.
2 GPU temperature is watched with tools such as nvidia-smi.
3 Tokenizer efficiency is measured by the number of tokens per word.
@b114
Tokenization splits a sentence into units called tokens, which may be words or parts of words. Each has a numeric ID the model can work with.
>One word can become several tokens.
1 Compressing weights is quantization or pruning.
2 Encryption hides text from people without permission.
3 Translation is a task the model does after tokenization.
@b115
BPE (byte pair encoding) starts with small units and gradually merges adjacent pairs that occur often. This builds the common units used by many GPT models.
>Pair means merging two neighbours.
1 One-hot represents each category as a vector with a single 1. It represents, it does not split.
2 Min-max scaling puts numbers between 0 and 1.
3 PCA reduces the dimensions of numeric data.
@b116
Subword tokenization represents a new word with familiar pieces, even if the whole word is not in the vocabulary. The unknown token is needed less often.
>An unknown word from known parts.
1 A vocabulary is still needed, but it is smaller and holds word parts.
2 It is usually shorter than characters, but the main benefit is handling new words. And "always" is a warning sign.
3 BPE learns its merges from text, so it needs data.
@b117
Vocabulary size is the number of different tokens the tokenizer knows. A token repeated a thousand times in a text is still a single entry in the vocabulary.
>Count the kinds, not the appearances.
1 The number of documents is the size of the corpus.
2 The number of layers belongs to the model's design, not the tokenizer.
3 The number of GPUs is a training decision.
@b118
Data cleaning removes poor text and duplicates before training. Training steps are then spent on useful, varied patterns instead of repeated noise.
>Cleaner text means less wasted training.
1 The vocabulary is set when the tokenizer is trained, not automatically by cleaning.
2 Clean text still needs tokenization.
3 Cleaning reduces errors, but nothing guarantees there will be no hallucination.
@b119
Deduplication removes identical or very similar copies. This lowers the chance of memorizing one passage and saves the cost of reading it again and again.
>A paragraph copied a hundred times does not need a hundred readings.
1 The reverse: deduplication makes the data smaller.
2 Tokenization speed depends on the tool itself.
3 Model files shrink with quantization. This is about data.
@b120
If every word breaks into many tokens, a sentence takes more of the context window. With a fixed token limit fewer words fit, and the cost rises when you pay per token.
>More tokens per word means fewer words in context.
1 Poor splitting makes understanding harder and does not raise accuracy.
2 More tokens mean more memory, not less.
3 More tokens mean slower training.
@b121
Some traditional language tasks remove stop words: common words of little use for the task, such as "the". It depends on the task, because a common word such as "not" can reverse the meaning.
>Common and with little meaning for this task.
1 Removing punctuation is a separate step.
2 The reverse: stop words are common words, not rare ones.
3 Removing numbers is a different kind of cleaning.
@b122
Lemmatization returns a word to its dictionary form with help from its role in the sentence. For example, "went" becomes "go" even though the letters differ.
>Think of the word you would look up in a dictionary.
1 Splitting is tokenization.
2 Removing common words is stop word removal.
3 Encryption is for security, not for preparing text.
@b123
SFT (supervised fine-tuning) needs an example of the desired response for each input. Labeling provides that target so training can measure the gap from the model's prediction.
>Supervision needs an answer to learn from.
1 The vocabulary comes from the tokenizer. Labels are answers for examples.
2 Labels do not reduce GPU memory.
3 Labels add information and do not compress the data.
@b124
A model learns the relations that repeat in its examples, biased ones included. If the text always links a job to one gender, it may repeat that link in its replies.
>Bias in the examples can appear in the answers.
1 A model imitates its data and does not fix bias by itself.
2 Training finishes normally, and that is the danger: bias passes with no error.
3 The vocabulary is fixed and bias does not affect it.
@b125
A general tokenizer may break a drug name that is common in medical text into many pieces. A custom tokenizer learns the pieces that repeat in the field and represents the term with fewer tokens.
>Many specialist terms split into pieces point to a custom vocabulary.
1 Training your own tokenizer needs text from the field, so it does not reduce the data needed.
2 A tokenizer serves the model and does not replace it.
3 A general one handles any text, but cuts specialist terms into many pieces.
@b126
Data versioning keeps a record of what changed in a dataset. When two results differ, you can tell which version each experiment used and run it again.
>To repeat an experiment, ask which data version.
1 Versioning records versions and does not add data.
2 Latency improves by speeding up inference.
3 It has nothing to do with the tokenizer.
@b127
Perplexity measures how surprised the model is by the actual tokens. The higher the probability it gave them, the lower the perplexity. Comparisons are fair only with the same text and tokenization.
>Lower perplexity means better prediction.
1 The number of parameters is the model's size, not its quality.
2 GPU memory is an operating measure.
3 Vocabulary size is a property of the tokenizer.
@b128
BLEU compares runs of consecutive words in a machine translation with reference translations, and penalizes a translation that is too short. It usually rises as more phrases match.
>Link BLEU with translation.
1 GPU use is watched with tools such as nvidia-smi.
2 Vocabulary coverage belongs to the tokenizer.
3 Training speed is measured in tokens per second.
@b129
ROUGE measures the overlap between the generated summary and the reference summary. In its recall form, it asks how many of the reference's phrases the summary kept.
>Link ROUGE with how much of the reference the summary covered.
1 Latency is response time. ROUGE measures text similarity.
2 Memory bandwidth is a hardware specification.
3 Data size is only a count.
@b130
A reply may match the reference's words and still be confusing or of little use. In human evaluation a rater reads it and judges its coherence, correctness and how well it answers.
>Usefulness and coherence sometimes need a human judge.
1 Tokenization is automatic and needs no people.
2 Temperature is measured by monitoring tools.
3 Compressing weights is a technical process, not evaluation.
@b131
MMLU has standard questions in many fields such as maths and history. Using the same test lets us compare models' knowledge and reasoning across subjects.
>Many school subjects in one standard test.
1 Power use is a hardware measure.
2 A benchmark is for testing, not training.
3 Compressing files has nothing to do with measuring knowledge.
@b132
F1 combines precision (how much of what the model picked is right) and recall (how many of the needed cases it found) using the harmonic mean. If either is very low the score is low, even if the other is high.
>Were its picks right? How many cases did it find?
1 Accuracy is a different metric, and GPU use is about running the system.
2 Perplexity is for language models and BLEU for translation. F1 is for classification.
3 These are system properties, not classification quality.
@b133
In LLM-as-a-judge a strong model reads another model's replies and scores them against set criteria. It makes large numbers of replies easier to evaluate, though the judge's bias can affect the result.
>One model writes, another gives the score.
1 Allocating GPUs is the scheduler's job.
2 Judge means evaluator here, not a court.
3 Compressing data does not evaluate answers.
@b134
Exact match requires the reply to equal the reference text. "Paris" may be rejected if the reference is "The capital is Paris", although both are correct.
>Same meaning, different wording.
1 Usually the reverse: it lowers the score because it rejects different wording.
2 It is easy to compute, but the result does not reflect quality.
3 It needs a reference answer to compare with.
@b135
Calibration means stated confidence matches how often the model is actually right. Out of a hundred answers with 80% confidence, we expect about eighty to be correct if calibration is good.
>80% confidence should mean right about 80% of the time.
1 Adjusting GPU speed is clock tuning.
2 A tokenizer is trained before the model and has nothing to do with confidence.
3 Compressing embeddings saves storage.
@b136
Latency measures how long one request waits, from sending it until the reply arrives. When a reply is streamed, time to first token and time to completion can be measured separately.
>How long did this user wait?
1 Vocabulary size is a number of tokens, not a time.
2 The number of epochs is a training setting.
3 Data size does not measure response speed.
@b137
Throughput measures how much work the system completes in a set time. A service that handles a hundred requests in ten seconds averages ten requests per second.
>How many requests or tokens per second?
1 Accuracy on a benchmark measures quality. Throughput is about speed.
2 The number of parameters is the model's size.
3 The vocabulary belongs to the tokenizer.
@b138
We keep a test set apart from training and from choosing settings, so we can measure the model on new examples. Tuning again and again on test results makes the estimate too optimistic.
>Save the final test until all tuning decisions are done.
1 A test set is for measuring and does not speed up training.
2 It does not reduce GPU memory.
3 It has nothing to do with the tokenizer.
@b139
In an A/B test we split users at random between two versions and compare a chosen metric, such as the share of problems solved in the first reply. This measures the effect of the change in real use.
>Two versions and one success metric.
1 Compressing weights is quantization or pruning.
2 Splitting questions into tokens is the tokenizer's job.
3 The reward model is trained on people's preferences in RLHF.
@b140
In RAG, groundedness measures whether the retrieved passages support the claims in the reply. A fact can be true in reality and still have no support in those passages.
>Can I find evidence for every claim in the retrieved text?
1 Search speed is retrieval latency.
2 Database size is a number of vectors, not whether the answer is true.
3 It has nothing to do with whether the answer is correct.
`;
