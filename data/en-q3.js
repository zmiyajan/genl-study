window.EN_QT=(window.EN_QT||'')+String.raw`
@b141
n-gram metrics look for matching runs of consecutive words. They can miss an excellent rewording, or give a high match to a sentence with "not" added that now means the opposite.
>Similar words do not guarantee similar meaning.
1 They are easy and quick to compute, which is why they are popular.
2 If they always matched human opinion, we would not need human evaluation.
3 They need a reference text, and that is one of their drawbacks.
@b142
The NeMo Framework gives you tools to train generative models and customize them with your data. If you want to teach a model your company's style by fine-tuning, this is its job.
>NeMo to train and customize, Triton to serve.
1 A GPU driver is separate software that you install on its own.
2 NeMo is a development framework, not a browser.
3 "Only" is wrong: NeMo covers language, speech and more.
@b143
Triton Inference Server receives requests from apps and routes them to trained models, which may come from different frameworks. It schedules the work and returns the results.
>Triton manages requests, TensorRT-LLM speeds up the math.
1 Training is for NeMo or PyTorch. Triton is for finished models.
2 Splitting text is the tokenizer's job.
3 Labeling by hand comes before training.
@b144
TensorRT-LLM improves how a language model's operations run on NVIDIA GPUs. The aim is faster inference, meaning generating replies with trained weights.
>TensorRT-LLM speeds up generation, NeMo trains.
1 It is for inference, not training, and for GPUs, not CPUs. Two mistakes in one option.
2 Preparing data is the job of NeMo Curator.
3 Managing clusters is what Kubernetes itself does.
@b145
TensorRT-LLM uses optimized GPU operations and supports quantization to store numbers at lower precision. Moving less data and computing less can shorten the wait and raise tokens per second.
>Better GPU math points to TensorRT-LLM, request scheduling to Triton.
1 Labeling comes before training, TensorRT-LLM after it.
2 A tokenizer is always needed.
3 It makes better use of a GPU. It does not give you a free one.
@b146
NeMo Guardrails lets you program limits on a conversation, such as blocking private data or keeping replies within support topics. Inputs or outputs are checked while the app runs.
>Guardrails controls the chat, Curator cleans training data.
1 Cooling is hardware. Guardrails is software.
2 Annotation is for training. Guardrails works during the chat.
3 Compression is done by quantization.
@b147
NIM microservices are ready containers with what is needed to run a model efficiently behind an API. You can deploy the service without assembling the parts yourself.
>NIM is a ready service, TensorRT-LLM is an acceleration library.
1 Training a tokenizer is a step before the model is built.
2 NIM deploys models. It does not collect data.
3 Monitoring has other tools. NIM runs the model.
@b148
With dynamic batching, Triton gathers compatible requests from the queue and runs them together. The GPU handles several examples in one batch, so throughput rises.
>Triton groups requests before running. In-flight changes the batch during generation.
1 Dropping requests is load shedding, and it hurts users.
2 Spreading a model over GPUs is parallelism.
3 Batching does not change accuracy.
@b149
CUDA provides tools and interfaces to spread computation over a large number of threads on a GPU. That suits the matrix math of deep learning.
>CUDA is the general base, cuDNN specializes in neural networks.
1 A tokenizer is a text library. CUDA is a computing platform.
2 Cloud storage is something like S3.
3 Data labeling has its own platforms.
@b150
cuDNN provides ready, optimized operations such as convolution and normalization. Deep learning frameworks call it to use the GPU without writing each operation from scratch.
>cuDNN is ready network operations on top of CUDA.
1 Tokenization has libraries such as Hugging Face Tokenizers.
2 A vector database is something like Milvus.
3 For evaluation dashboards there is Weights & Biases.
@b151
An ensemble in Triton connects each stage's output to the next stage's input. One request can go through text preparation, then the model, then formatting the result.
>A Triton ensemble links stages, dynamic batching groups requests.
1 Triton does not train, it only runs models.
2 The vocabulary is fixed once the tokenizer is built.
3 A model needs a device to run on, so it can't be zero.
@b152
NeMo Curator prepares huge datasets before training by filtering poor text and removing duplicates. The model gets cleaner, more varied examples.
>Curator for data before training, Guardrails for the chat while it runs.
1 Running in production is for Triton or NIM.
2 Temperature is watched with nvidia-smi.
3 Compressing a model is done by quantization.
@b153
Megatron-LM helps train huge Transformer models by spreading their computation and data over several GPUs. This makes it possible to train models too big for one GPU.
>Megatron-LM spreads huge training, Triton serves models.
1 Small devices need compressed models. Megatron is for huge ones.
2 Tokenization is a preparation step, not distributed training.
3 Drawing attention weights is an analysis tool.
@b154
In tensor parallelism the GPUs share the computation of a single layer. For example, each computes part of a weight matrix multiplication, then the results are combined.
>Inside a layer is tensor, between layers is pipeline.
1 Full copies are closer to data parallelism, and even that needs communication.
2 The file format has nothing to do with sharing computation.
3 Tensor parallelism has one model and a lot of coordination.
@b155
Pipeline parallelism spreads the model's layers over a sequence of devices. While the second works on the first one's output, the first can start on a new small batch.
>Pipeline spreads consecutive layers, tensor splits one layer.
1 Pipeline here means stages of one model, not separate projects.
2 Loading data is a different step before the model.
3 The reverse: it spreads the model over more than one GPU.
@b156
In classic data parallelism each device has a copy of the model and processes different examples. Gradients are synchronized so the copies learn from all the examples and stay the same.
>Same model, different data. Tensor splits the layer instead.
1 Splitting one layer is tensor parallelism.
2 Gradients must be synchronized, or the copies drift apart.
3 The question is about training, which is more than inference.
@b157
NVIDIA AI Enterprise brings together business tools for different stages of AI development. A team can customize a model with NeMo and deploy it with NIM on the same platform.
>If NeMo and NIM appear together, the umbrella is AI Enterprise.
1 GeForce Experience is for games and driver updates.
2 Shield is a TV and gaming device.
3 RTX Voice removes noise from a microphone.
@b158
Triton reads model files, versions and run settings from the model repository. The folder layout tells the server what to load.
>The repository is where Triton loads from, NIM is a ready service container.
1 The server does not need training data.
2 GPU drivers come from NVIDIA's website.
3 Code has Git. The repository here is for models.
@b159
Nemotron is a family of models developed by NVIDIA that can be used or customized for tasks such as answering and reasoning. The name refers to the model that does the task.
>Nemotron is a model, NeMo a framework, NIM a service.
1 GPU cooling is hardware. Nemotron is models.
2 A tokenizer is part of a model, not the whole family.
3 Data labeling is a different service.
@b160
MIG splits a supported GPU into isolated parts, each with its own memory and compute. Triton can also run several models or copies at once on one GPU without MIG.
>MIG divides the hardware, Triton schedules work at the same time.
1 Single-tenant is the opposite of sharing.
2 No such protocol exists, and a tokenizer does not split a GPU.
3 Deduplication removes repeated text.
@b161
Quantization stores values with fewer bits, such as going from FP32 to INT8. Less memory is needed and computation may be faster, but rounding values can lower answer accuracy.
>Fewer bits, with a possible loss of accuracy.
1 There is a trade-off, and accuracy can drop a little.
2 The reverse: memory falls and speed usually rises.
3 Its biggest benefit is in inference.
@b162
Model serving means running a trained model behind an interface that takes input from apps and returns predictions. For example, a chat app sends a question and gets the reply from the service.
>A finished model that takes requests.
1 Training on a cluster is distributed training.
2 Labeling data comes before training.
3 Splitting text is a preparation step.
@b163
Autoscaling watches signs of load such as queue length. It adds copies of the service at peak time and removes them when demand is low to save resources.
>The number of copies goes up and down with demand.
1 The vocabulary does not change with load. And "manually" is the opposite of auto.
2 Compressing weights is quantization.
3 Adding data is for training, not for servers.
@b164
In speculative decoding a small model proposes several upcoming tokens and the larger one checks them in parallel. When several are accepted together, the large model needs fewer runs.
>The small one proposes, the large one checks.
1 The large model does check, and that is what keeps the quality.
2 The vocabulary stays the same.
3 It is for inference, not for training data.
@b165
In-flight batching lets a finished request leave and another enter between two generation steps. A new request does not wait for the longest reply in the batch.
>A reply finished? A new request takes its place.
1 The reverse: it adds requests all the time.
2 Training and inference are separate.
3 The number of tokens is the same, but the GPU is busier.
@b166
In distillation a small model learns to imitate a larger one. If its quality is good enough for the task, deploying it lowers response time and the cost of each request.
>Choose the smaller student if it has mastered the task.
1 A larger model is usually better at hard tasks. And "always" is a warning sign.
2 The small model must be evaluated, because it may have lost something.
3 It needs fewer resources, not zero.
@b167
In edge deployment the model runs near the source of the data, such as a phone or a computer in a car. The device can produce replies locally even with a weak cloud connection.
>Where does inference happen? On the user's device.
1 Edge means close to the user, not the edge of a building.
2 It is a way to deploy, not to train.
3 The vocabulary does not change with where the model runs.
@b168
A model's weights may be bigger than a home device's memory. Quantization lowers the bits per weight so the same weights fit, though quality should be checked.
>Limited memory? Use fewer bits per weight.
1 The number of parameters is the same, but each one is smaller.
2 The tokenizer is still needed.
3 Accuracy stays the same or drops a little. It does not always rise.
@b169
A cold start appears when a request arrives before the model is ready. The first request waits for the weights to load and the runtime to start, and later ones benefit from the loaded model.
>The delay of the first request after the service starts.
1 Training takes days or weeks. A cold start takes seconds or minutes.
2 Tokenization is a preparation step.
3 Cold means not ready, not temperature.
@b170
A model registry keeps trained model versions, their details and approval status in one place. It tells you which version was tested and which is fit to deploy.
>The registry follows a model's journey and versions.
1 Raw data is kept in a data lake.
2 Splitting requests is the tokenizer's job.
3 Watching temperature is done by hardware tools.
@b171
In a canary deployment we send a small share of requests to the new version and watch for errors. If there is a problem we can go back before the other users are affected.
>Start with a small share to limit the damage of failures.
1 The idea is the number of users, not the time of day.
2 Compressing weights is quantization.
3 It is deployment, not training.
@b172
After release, users' questions may change, or harmful replies may appear that tests did not cover. Monitoring samples of replies and quality measures reveals a decline early.
>After launch, watch how the quality of replies changes.
1 Monitoring finds problems and does not change the vocabulary.
2 Evaluation before release is still required, and monitoring completes it.
3 Monitoring does not change how many GPUs are needed.
@b173
Model drift appears when prediction quality changes over time. For example, an old classifier may misread new terms even though its weights have not changed.
>A changing world can change the performance of a fixed model.
1 Drift is a change in data and performance, not devices moving.
2 A setup error happens suddenly. Drift is gradual.
3 Quantization is a decision you make yourself.
@b174
Containerization packs an app, its libraries and settings into an isolated container with a tool such as Docker. The app behaves more alike in compatible development and production environments.
>Move the app together with its environment.
1 A container fixes the environment and does not speed up training by itself.
2 Compressing data has other tools.
3 The vocabulary comes from the tokenizer.
@b175
Caching keeps earlier results that can be reused. When a question repeats with the same context and permissions, a valid reply can be returned at once, saving the cost and time of generating it.
>A saved reply avoids repeated computation.
1 The model's size is fixed.
2 A tokenizer's coverage does not change by saving answers.
3 New questions still need a GPU.
@b176
Algorithmic bias appears when a system's errors harm a certain group repeatedly and unfairly. It may come from the training examples or from the system's design.
>Look for a systematic gap that harms one group.
1 A sudden crash is a software bug.
2 A GPU fault is a hardware problem.
3 Data compression does not treat people differently.
@b177
Explainability is how well a person can understand the factors behind a model's decision. For example, which features made the classifier call a message spam?
>The basic question is why this decision was made.
1 Generation speed is latency or throughput.
2 Vocabulary size belongs to the tokenizer.
3 The memory required is an operating measure.
@b178
A model may memorize personal details from its training examples and repeat them to another user. Privacy still matters even when users have no direct access to the training data.
>A private fact can travel from a training example into a reply.
1 "Never" is wrong: a model can memorize numbers and names.
2 Privacy covers text, audio and images.
3 You have to anonymize data yourself. It is not automatic.
@b179
Differential privacy puts a mathematical limit on how much one person's data can affect the result. One way is to add calculated noise, which makes it hard to tell who took part while general patterns stay useful.
>One person's effect is limited, with calculated noise.
1 The reverse: you may lose a little accuracy in exchange for privacy.
2 A tokenizer splits text.
3 Compressing weights is quantization.
@b180
Text on the internet may still belong to its owners even if it is free to read. Risks include using material without the permission needed, or a model reproducing protected passages without a licence.
>Free to read does not mean free to reuse.
1 Being on the internet does not make content free to use.
2 Copyright covers text, books and code.
3 What a model was trained on shows up in its output.
@b181
Transparency means the people concerned know how the model was trained and tested, what it does well and where it fails. That helps them judge when to rely on it.
>Explain the abilities, the limits and how it was evaluated.
1 Transparency is about explaining. It does not force you to publish the weights.
2 Hiding weaknesses is the opposite of transparency.
3 Documentation is the basis of transparency.
@b182
A model card documents the intended use, test results, limits and risks. A team reads it to decide whether the model suits their app before adopting it.
>An identity card that says when a model fits and where it is weak.
1 The word card misleads: it is a document, not a graphics card.
2 Tokenizer settings are a separate technical file.
3 A bill does not explain a model's limits.
@b183
A high average accuracy can hide many errors for a group with little representation. Comparing results between groups shows the gaps so they can be fixed.
>Check each group's results behind the average.
1 Bias exists in text too, not only images.
2 It has a direct effect, such as being refused a job or a loan.
3 Size is no exemption. Large and small models must both be evaluated.
@b184
Dataset provenance tracks where examples came from and how they were collected and changed. It helps when reviewing usage permissions, data quality and sources of bias.
>Where did the data come from, and what happened to it?
1 The type of GPU does not tell you where data came from.
2 A tokenizer processes data and does not record its source.
3 The number of parameters is the model's size.
@b185
Fine-tuning on safe examples and RLHF teach the model to choose less harmful replies. Guardrails then check the interaction to catch what slips through after training.
>Train for safety and check the reply at run time.
1 A high temperature raises randomness and risk.
2 With no evaluation you will not discover the harm.
3 Unfiltered data teaches the model bad things.
@b186
Accountability means deciding who reviews the system's decisions and who steps in when harm occurs. A clear path to report, investigate and correct makes responsibility real.
>Who owns the error, and how do they fix it?
1 Human oversight is part of responsibility.
2 A model can't be held legally responsible. People and companies can.
3 Documentation helps us know who is responsible.
@b187
Synthetic data can inherit the errors and biases of the model that made it. If those patterns repeat often in training they may grow, with fewer varied examples to learn from.
>A generator can pass its mistakes to the next model.
1 Quality depends on the model that generated it. And "always" is wrong.
2 It may repeat bias instead of removing it.
3 You can evaluate it, and you must.
@b188
PyTorch has tools to build network layers, compute gradients automatically and update weights on a GPU. These are the operations that repeat while training a deep model.
>Layers, gradients and training point to PyTorch.
1 Matplotlib is for plots.
2 NumPy is for arrays and has no built-in network training.
3 Pandas is for tables.
@b189
The Hugging Face Transformers library loads a pretrained model with its matching tokenizer. You can use it for predictions right away or fine-tune it on your data without building the architecture.
>Load a ready model, then use or customize it.
1 GPU drivers come from NVIDIA.
2 For vector databases there are Milvus and Chroma.
3 Web pages are displayed by a browser.
@b190
A virtual environment gives each project its own separate set of packages. Two projects can use different versions of the same library without conflict.
>Each project has its own versions.
1 GPU speed is not affected by isolating libraries.
2 Tokenization needs its own library.
3 Training gets faster through hardware and computing techniques.
@b191
An API endpoint is a specific address for an operation the service offers. The app sends the question there in the agreed format and gets the reply, without dealing with the model's internals.
>Which address does the app send its request to?
1 Training data is kept in separate storage.
2 The vocabulary is not compressed through an API.
3 Drawing attention is an analysis tool.
@b192
Version control such as Git records code changes with their dates and authors. If the app breaks after an edit, you can compare versions and restore the good one.
>Who changed what, and how do we go back?
1 Git keeps changes and does not directly improve accuracy.
2 Splitting code is the job of a compiler or tokenizer.
3 GPU memory has nothing to do with Git.
@b193
A unit test checks a small piece of code apart from the rest of the app. For example, we test that the function preparing a request gives the expected fields without calling the model.
>One function, a known input and an expected output.
1 Unit means a piece of code, not a kind of data.
2 Testing does not change the vocabulary.
3 Parallelism comes from the GPU and parallel code.
@b194
CI/CD automates checking changes, merging them and deploying what passes the tests. In model projects the checks may include a minimum quality before release.
>Test the change, merge it, then deploy it automatically.
1 Network architectures are things like Transformer and CNN.
2 A tokenization algorithm is something like BPE.
3 Cooling is hardware.
@b195
asyncio lets a program serve other requests while it waits for a network reply. It helps when an app spends most of its time waiting for outside services.
>Waiting on one request is a chance to serve another.
1 Async improves responsiveness, not the model's intelligence.
2 The tokenizer is still needed.
3 The number of parameters in the model is fixed.
@b196
REST and gRPC define agreed ways to send requests and receive results over a network. An app can use the model service even if it is written in a different language from the server.
>Different languages talk through an agreed interface.
1 Training does not go through the users' API.
2 The vocabulary is fixed.
3 GPU memory speed is a hardware specification.
@b197
A YAML or JSON file keeps settings such as learning rate and batch size outside the training code. Saved with the results, it shows which values were used and makes the experiment easy to repeat.
>Change the settings in the file, not the code.
1 It organizes experiments and does not raise accuracy automatically.
2 You keep it in Git, so the two work together.
3 Compression is quantization.
@b198
Logging keeps details such as when a request came, how long it took and error messages. When the service fails, logs help trace what happened before and review usage.
>To rebuild the sequence of events, check the logs.
1 Logs record and do not change the model.
2 The reward model is trained on people's preferences.
3 Compressing embeddings is about storage.
@b199
Kubernetes coordinates containers across a group of machines: it spreads copies, replaces failed ones and can add more as load grows. There is less need to manage each machine by hand.
>Docker packs the app, Kubernetes manages containers across machines.
1 Training speed comes from GPUs. Kubernetes manages containers.
2 Tokenization is done by text libraries.
3 Reducing parameters is done by pruning or distillation.
@b200
An SDK (software development kit) brings together libraries, tools and guides for using a platform's services. For example, you call a ready function to send a question instead of writing the network request yourself.
>The API is the service's interface, the SDK is the developer's tools for it.
1 An SDK is tools that you use. It does not train by itself.
2 It helps you reach the model and does not replace it.
3 Cooling is hardware.
@v1
Self-attention sees all the words at once and does not know which came first. Positional encoding adds each token's place, so it can tell "the dog bit the man" from "the man bit the dog".
>positional = order
1 Preventing overfitting is the job of dropout and regularization.
2 The encoding adds a token's position and can keep the same dimensions.
3 Processing words in parallel raises throughput. Positional encoding keeps their order.
@v2
RAG has two parts: a retriever that finds information in your documents, and a generator (the LLM) that writes the answer from it. The model is not retrained.
>RAG = retrieval + generator, so any option with retraining or fine-tuning is wrong
0 RAG does not retrain the model. It only adds the information at question time.
2 Generating text describes any LLM and leaves out retrieval, which is what makes it RAG.
3 Fine-tuning changes the weights. RAG does not touch them.
@v3
We measure a fine-tuned model on data it was not trained on (a validation set). This shows whether it really learned or just memorized.
>Performance = numbers on a validation set, not size or time
0 Model size matters for memory but does not show how many answers are right.
2 Training duration measures time spent, even if the model only memorized.
3 The number of layers describes the structure. The question is about performance after training.
@v4
Quantization lowers the precision of numbers, for example from FP32 to INT8. The result is less memory, better use of the cache, and less power and heat.
>quantization = smaller numbers = less memory and power
1 Removing weights is pruning.
2 The accuracy loss is usually small, not substantial.
4 "Only" spoils it: activations can be included too, not just parameters.
@v5
Flipping, rotating and zooming images is data augmentation. You get more varied examples from the same data, so the model generalizes better.
>flipping / rotation = data augmentation = generalize
0 Rotating an image changes the example that goes in and leaves the architecture alone.
2 Rotation varies the angles on purpose, so how could it ensure perfect alignment?
3 Extra copies may add training work, even if they save the cost of collecting images.
@v6
The system message sets the model's role, style and limits before the user starts. It is the only option that is prompt engineering. The others change the model itself.
>The question says prompt, so rule out training and architecture
0 More training data changes the weights. The question is about wording a prompt.
1 Another architecture replaces the model's structure before you write any instruction.
2 More parameters make the model bigger and do not set the context of a reply.
@v7
Moving data between CPU and GPU over PCIe is slow. Memory pooling reuses reserved memory instead of reserving each time, and a newer GPU usually has a faster link (newer PCIe or NVLink).
>The problem is the link between them, not the CPU's speed
0 A faster CPU clock does not widen the transfer channel.
3 More cores do not widen the transfer channel.
@v8
Chunking splits a long document into meaningful sections before we make embeddings. The search can then return the right passage instead of a whole book.
>chunk = a piece, split into segments
0 The goal is to split, not to rewrite.
1 Generating random text adds content. Chunks are parts of the original text.
2 Preparing chunks helps search the documents, even when the model needs no training.
@v9
A/B testing gives one group version A and another version B, then compares the results statistically. It confirms the effect of a change and helps you pick the best setting.
>A/B = statistical comparison. Rule out guarantees and irrelevant
2 You could test the effect of data selection, but you need to compare two real versions.
3 Nothing guarantees an immediate improvement.
4 Results from complex networks can be compared statistically too, so watch for "only".
@v10
Transfer learning takes a model trained on a big task and adapts it to yours. It suits you when you have little labeled data.
>pre-trained + limited data = transfer learning
0 Dropout reduces overfitting and does not transfer knowledge.
1 Starting from random weights loses the knowledge you want to transfer.
3 Early stopping ends training early and does not transfer knowledge.
@v11
LangChain is a framework that connects an LLM with prompts, tools, memory and a retriever in one chain of steps.
>chain = connect and arrange = orchestrate
0 LangChain code is written in a language such as Python, so how could it replace one?
1 Shrinking weights is the job of quantization. A chain connects components.
3 Coordinating model calls is different from managing GPU memory directly.
@v12
Sentiment classification needs to understand the whole sentence from both directions, which is what an encoder such as BERT does. A decoder such as GPT is for generation.
>classification = encoder, generation = decoder
0 An auto-encoder compresses data and rebuilds it.
1 A siamese network compares two things.
3 An SVM can classify sentiment from ready features. An encoder learns the context itself.
@v13
Zero-shot classifies into categories not seen in training. A pretrained model understands a category's name through its embedding and compares it with the meaning of the text.
>unseen categories = pre-trained + semantic embeddings
0 Manual rules can work with no examples, but you define each category instead of the model.
1 Labeled data for every category is the opposite of zero-shot.
2 Training a model per category removes the benefit of handling a new one directly.
@v14
Triton Inference Server is NVIDIA's server for running models in production and taking requests.
>production / deploy = Triton
0 Git keeps versions of code. Running a model for requests needs an inference server.
1 Pandas prepares data beforehand and offers no inference service.
2 Falcon is the name of an LLM, not a deployment tool.
@v15
The Hugging Face Transformers library has ready models and the tools to load, train and run them.
>LLM library = Transformers
0 NumPy supports array math for many apps. "Specifically" asks for specialized tools.
1 Pandas arranges text data in tables and has no ready language models.
3 Scikit-learn is for traditional machine learning.
@v16
Attention links any two words directly, however far apart they are. That is why a transformer is stronger than an RNN on long sequences.
>transformer = long sequences / long-range
1 Embeddings represent words in RNNs too, so they do not set the Transformer apart.
2 A class token summarizes the input for classification. The question is about linking words.
3 Translation is an application, not the reason for the design.
@v17
Tokenization splits text into small units (words or parts of words) before it enters the model.
>token = splitting text
1 Turning text into numbers comes after splitting (token IDs, then embeddings).
2 That is stop word removal.
3 Augmentation creates extra examples. Splitting gives you parts of one example.
@v18
Cosine similarity measures the angle between two vectors. The closer to 1, the closer the meaning, and vector length has no effect.
>semantic closeness = cosine
0 Hamming counts differing positions in two strings of equal length.
1 Jaccard measures the overlap of word sets, not meaning.
3 Euclidean distance is affected by vector length, so it is used less for comparing text.
@v19
RAPIDS speeds up data work in two ways: parallel processing on a GPU, and scaling to more than one GPU.
>RAPIDS = GPU parallel + multi-GPU
0 A faster CPU clock does not explain RAPIDS, which moves the computation to the GPU.
1 It does not take a sample. It processes all the data.
4 The speed comes from parallel work, not more memory.
@v20
In backpropagation, gradients are multiplied together layer after layer. If they are small they approach zero, and the first layers stop learning.
>vanishing = too small
0 Doing better in training than in testing is overfitting and says nothing about gradient size.
1 That is exploding gradients, the opposite.
2 Poor learning can lead to underfitting, but vanishing describes the small gradients themselves.
@v21
BLEU focuses on precision: how much of the model's text is in the reference (translation). ROUGE focuses on recall: how much of the reference was covered (summarization).
>BLEU = precision = translation, ROUGE = recall = summarization
0 Matching phrases can partly reflect fluency, but ROUGE does not measure how unique text is.
1 Matching n-grams needs no grammar analysis and does not guarantee correct meaning.
3 Both compare text with a reference, whatever it costs to run the model.
@v22
Accountability means someone is responsible for the system's effect on society, including misuse and unintended results.
>misuse + consequences = accountability
0 Certification proves that standards are met.
1 Data privacy is only about protecting people's data.
3 Obeying the law is narrower than ethical responsibility.
@v23
The sure part: one general model does many tasks from instructions alone. "Cheaper inference" is not accurate, because a large model needs more computation than one under 300M.
>The safe choice: one model, many tasks
0 Zero-shot needs no examples of the new task, but instruction tuning itself usually uses examples with answers.
1 Lower latency is possible with tuning, but it is not a guaranteed benefit of the larger model.
2 Following instructions makes a model easier to use, not easier to explain.
*The file marks D and E as correct, and the answer is left as it is there. D is scientifically doubtful, and A ("no labeled data needed" for each task) makes more sense. In the exam choose E for sure, then decide between A and D.
@v24
ReLU is a simple operation, max(0, x), so it is fast. Sigmoid gives a number between 0 and 1, which suits probabilities in the last layer.
>ReLU = speed, sigmoid = probability
0 ReLU is non-linear too.
1 A max is simpler than sigmoid's exponential, and accuracy depends on the task.
2 ReLU ranges from 0 to infinity. Only sigmoid is from 0 to 1.
@v25
If a system can explain why it decided something, we can review it, hold it to account and check that it follows society's values.
>ethical + values = explicable
0 Even a model that is accurate overall can be unfair to one group.
1 A more complex algorithm may be more capable, but it does not show that decisions fit society's values.
2 Taking people out of decisions is the opposite of what is wanted.
@v26
Attention lets the model focus on the important parts of the sentence for each word, instead of treating everything as equally important.
>attention = focus on relevant parts
1 Weighting important words can leave the sequence length unchanged.
2 Added noise may help generalization. Attention computes word importance from context.
3 That is the job of the embedding.
@v27
A regular expression (regex) is a search pattern that matches certain words, so you can filter texts that contain a given word.
>keywords = regex
0 You could program a search in ActionScript, but the question asks for a ready pattern filter.
1 Tableau displays and filters data, but matching a pattern inside text is what regex does.
2 A JSON parser only reads the JSON format and does not look for words.
@v28
Triton is made to run models in production with high performance. NeMo is for building and training, DeepStream for video.
>inference + production = Triton
0 DeepStream is for video analysis.
1 Hugging Face has deployment services, but it is a general platform and the question asks for an inference framework.
2 NeMo is for building and customizing models, not a serving platform.
@v29
Docker puts the code and its libraries in a container, so it runs the same way on any machine.
>Docker = consistent environment
0 Docker runs feature extraction code if you write it. It does not create features.
2 Using the same libraries does not reduce the computation training needs.
3 A stable environment helps you repeat results but does not directly raise accuracy.
@v30
A/B testing is a controlled comparison between two versions on real users, to find out which is better.
>rationale for A/B = controlled comparison
1 Designers' opinions help choose the experiment. The measured results decide between versions.
2 Comparing two versions on a sample of users does not ensure robustness to every input.
3 You can measure latency, but it is not the main reason.
@v31
Cross-validation splits the training data into k parts, and each time trains on some and tests on the rest. You get an evaluation even with no test set.
>no test data = cross-validation
1 A randomized trial compares treatments. Here we need to reuse the training data to evaluate.
2 Entropy estimates uncertainty, and even a confident model can be wrong.
3 Greedy decoding is a way to generate, not to evaluate.
@v32
A tokenizer is a tool that splits text into units called tokens so the model can process it.
>tokenizer = tool that splits
0 A tokenizer may keep punctuation as separate tokens.
1 That describes a language model.
3 A tokenizer usually returns numbers, but those are token IDs. The tokens are the units themselves.
@v33
Forward diffusion adds noise to an image bit by bit until it is all noise. The reverse process learns to remove the noise and produce a new image.
>forward = spoils with noise, reverse = generates
0 Generating from noise is the reverse direction, and this option gives it to forward.
1 Removing noise repeatedly does not need a recurrent network.
2 The direction of diffusion is about adding or removing noise, not the order of extracting features.
@v34
RAD relies on quick prototypes that are repeated and changed with users' feedback.
>Rapid = iterative prototyping + users
1 Long planning at the start is the Waterfall approach.
2 Linear phases are the Waterfall approach.
3 RAD's speed depends on user feedback on every version, so "minimal" reverses the idea.
@v35
The well-known metric for machine translation is BLEU: it compares n-grams in the model's translation with a human reference.
>translation = BLEU, summarization = ROUGE
0 F1 is common for classification. The question wants the usual metric for comparing a translation with a reference.
2 ROUGE is for summarization.
3 Perplexity measures how likely text is to the model, and a fluent translation can still change the meaning.
*The 95-question file marks ROUGE, which is wrong. It is corrected here to BLEU, as confirmed by question 48 in the first file and question 21 in this same file.
@v36
Chain-of-thought asks the model to write its reasoning steps before the answer, which improves multi-step problems.
>multi-step reasoning = chain-of-thought
0 RAG's benefit comes from the retrieved context, and "without context" cancels it.
1 Unrelated examples do harm.
2 A detailed task description makes the request clear but does not necessarily show the steps.
@v37
Few-shot means putting a few examples in the prompt. The model follows the pattern without any training.
>few-shot = few examples
1 A few examples go into a request to a finished model, so no training from scratch begins.
2 Changing the prompt's examples guides the answer and leaves training settings alone.
3 "Massive" suggests broad training. Few-shot is a few examples inside the prompt.
@v38
EDA helps you understand the data before training: patterns, outliers, errors and class balance.
>EDA = patterns and anomalies
1 Choosing a learning rate needs training experiments. Exploring data does not decide it.
2 Data size helps estimate resources, but EDA mainly looks at what the data contains.
3 The number of layers is a design choice that does not come directly from the data.
@v39
The Query is "what am I looking for?", the Key is "what do I have?", and the Value is the information itself. Comparing Q with K gives the weights, and we combine V using them.
>Q = question, K = title, V = content
0 The projection weights are what is trained. Q, K and V are computed from them.
1 The scores come from Q and K together, not from K alone.
3 V carries the content we combine using the weights. Position has a separate representation.
@v40
Layer normalization keeps each layer's inputs in a steady range, so training stays stable even with many layers.
>normalization = stabilizes
0 A common scale helps stability without reducing the dimensions of the computation.
2 It has scale and shift parameters, but its benefit is controlling values, not more capacity.
3 It does not replace attention. It works alongside it.
@v41
Multi-step math problems need chain-of-thought with examples that show the solution step by step.
>math / multi-step = chain-of-thought
0 A general description explains the problem but gives no example of how the steps link.
1 Random examples may show only the answer and leave the method unclear.
3 RAG brings information. It does not teach step-by-step reasoning.
@v42
In red teaming, people deliberately try to break the model so that we find bias and risks before users do.
>red team = attack to find risks
0 Response speed is a performance test. The question is about behaviour risks during alignment.
2 A larger model does not reveal the cases that lead to harmful replies.
3 The cases may be used for training later, but the first goal is to find risks.
@v43
cuDF stores tables by column in GPU memory and processes them in parallel. Zero-copy reduces copying between libraries.
>cuDF = GPU + columnar
0 Parallel work on CPU cores is not what RAPIDS does.
2 Cloud storage makes access easier. The question is about the speed of the table operations.
3 cuDF processes columns directly on the GPU without turning tables into SQL.
@v44
Stratified k-fold keeps the same share of each class in every part. If a class is rare, it will be in every test.
>imbalanced = stratified
0 A single split may contain very few examples of the rare class.
2 Random sampling with replacement can change the rare class's share between samples.
3 Grid search is for choosing hyperparameters.
@v45
BPE splits an unfamiliar word into known parts, such as un + believ + able, so the model can handle words it has never seen.
>rare / OOV = subword
0 Even word parts need embeddings before the model can process them.
1 The vocabulary size is indeed fixed, but preventing overflow is not the goal.
3 Removing punctuation does not solve a new word made of ordinary letters.
@v46
We test both models on the same questions, so the results are paired, and the distribution is normal. That is exactly what a paired t-test is for.
>two models + normal + same data = paired t-test
0 The usual test of independence ignores that both models answered the same questions.
2 Mann-Whitney U compares two independent samples, and these measurements are paired.
3 Ordinary ANOVA for independent groups ignores the pairing here.
@v47
NVIDIA's NGC containers hold all the libraries and settings at fixed versions, so the same experiment gets the same environment on any machine.
>container = encapsulate dependencies
0 Fixing an experiment's settings helps repeat it but does not choose the best hyperparameters.
2 Packaging libraries makes moving easier and leaves the size of the weights the same.
3 The driver has to be installed on the machine itself.
@v48
The Transformers library works directly with PyTorch for GPU training, and it integrates with TensorRT for faster inference.
>NVIDIA GPUs = PyTorch + TensorRT
0 Preparing data on a CPU is useful, but the question is about training on a GPU.
2 Converting to ONNX is possible, but it is not automatic or the reason it suits fine-tuning.
3 SVM is a traditional classifier and does not explain how an LLM's weights are updated.
@v49
Dynamic batching in Triton groups requests that arrive close together and processes them at once, making better use of the GPU.
>Triton + throughput = dynamic batching
0 More parameters may improve replies but usually add computation to each request.
2 Shorter input may be faster, but it loses information and is not a server optimization.
3 Moving to a CPU does not guarantee better scaling and may slow a large model.
@v50
The same letter can be written with more than one encoding. Unicode normalization makes them the same, so the tokenizer does not treat them as different letters.
>diverse scripts = Unicode
0 Transliteration loses information from the original language.
2 Removing non-Latin letters removes whole languages.
3 A phonetic form is about sound. What we need is to unify a letter's forms and keep the writing.
@v51
Each head focuses on a different relation, for example one on grammar and one on meaning, then the results are combined.
>multi-head = multiple aspects simultaneously
0 Each head usually has its own projections, so the benefit is not from sharing weights.
2 Positional encoding is still needed.
3 Splitting the same dimension over more heads can leave the parameter count the same.
@v52
Word2vec is a simple neural network that turns each word into a vector of numbers. Similar words get vectors that are close together.
>word → vec = embeddings
0 Word2vec is an algorithm you run inside a program to learn word vectors.
1 Counting word frequency is closer to TF-IDF.
3 You can store the vectors in a database after Word2vec learns them from text.
@v53
An autoregressive model predicts the next token only from the ones before it, adds it, and repeats. This is how GPT works.
>autoregressive = next given previous
1 The next token may be sampled from the distribution, but computing it does not require sampling the past.
2 It does not require an RNN or LSTM.
3 The one that looks before and after is BERT (bidirectional).
@v54
Attention gives each input word a weight according to how important it is to the current word.
>attention = assign weights to input
0 A decoder attends to earlier outputs as input to the current step. It does not rate the words of the final answer.
1 Decoding decides the order in which words are generated. Attention decides what helps each step.
2 Order is the job of positional encoding.
@v55
Positional encoding adds each token's place, because attention alone does not know the order.
>position = order
0 Even if a word repeats, the encoding marks its positions and keeps every copy.
1 Meaning is the job of embeddings.
3 Importance is the job of attention.
@v56
Backpropagation takes the error between the prediction and the truth and works backwards to find how much each weight contributed. The weights are then adjusted.
>error + weights = backpropagation
0 Despite the word gradient, boosting adds learners such as decision trees one after another.
1 PCA is for reducing dimensions.
2 K-means is for clustering.
@v57
A foundation model is trained on a huge amount of data, and you use it as a base to adapt to many tasks.
>foundation = a base for many downstream tasks
0 Leading on GLUE is an evaluation result, not what lets a model adapt to many tasks.
2 Foundation describes its role as a base. It needs no certificate from anyone.
3 The Attention paper dropped RNNs and convolution in the first place.
@v58
Layer norm adjusts values across the features of each example, so learning becomes stable.
>layer norm = stabilize across features
0 Generalization may improve indirectly, but the direct effect is stable activations during training.
1 Adjusting feature values while running does not compress the stored weights.
3 That is positional encoding.
@v59
Generative AI produces new content: text, images, audio, code.
>generative = generate new data
1 Creating a classifier automatically is closer to AutoML. Here we mean generating content.
2 Better efficiency speeds up an existing model and needs no new data to be created.
3 Analysing existing data may be part of a task, but the definition needs new content.
@v60
Sigmoid is an activation function that gives a value between 0 and 1. Activation functions add non-linearity to the network.
>activation = sigmoid / ReLU / GELU / tanh
1 K-means is a clustering algorithm.
2 MSE is a loss function.
3 Diffusion is a gradual noising process in generative models. The question wants a neuron's activation function.
@v61
A GAN has two networks: a generator makes fake data and a discriminator tries to catch it. The competition makes the output realistic.
>creating new data = GAN
0 A decision tree follows branches to predict a value or class for an existing sample.
1 An SVM learns a boundary between classes, not how to generate examples of them.
3 K-means computes centres that summarize groups and does not learn to generate samples.
@v62
Diffusion models add noise gradually, then learn to reverse the process to generate new samples.
>diffusion = noise, then reverse
1 They are generative, not discriminative.
2 Clustering produces groups. Diffusion learns to produce a sample by removing noise.
3 The key description is the noise, and a transformer is not required.
@v63
Scaling laws say that error falls predictably as data grows, within the power-law region.
>scaling law = more data → better (power-law)
0 Nobody gets past the irreducible error, even with more data.
1 The ranking of models can change as data grows, so a small sample does not settle which is best.
2 Similar results at different sizes are not guaranteed. The law describes the trend of error as data grows.
@v64
Word2vec and BERT both produce embeddings. Word2vec gives a word one fixed vector, and BERT gives a vector that changes with context.
>embeddings = Word2vec + BERT
1 WordNet is a dictionary of word relations, not a deep learning model.
2 Kubernetes manages the containers that host a model and does not learn word representations.
3 TensorRT is for faster inference.
@v65
NeMo began as a tool for building speech recognition and language models, and grew to cover LLMs and generative AI.
>NeMo = speech + language models
0 Analysing word structure is one specific language task. NeMo supports speech and language models in general.
1 A smaller model may be a goal when customizing, but it does not describe NeMo's main purpose.
3 Computer vision is not NeMo's focus in this question.
@v66
LoRA freezes the model's weights and trains only small matrices, so it needs far less memory.
>memory-efficient fine-tuning = LoRA
0 TensorRT improves how a model runs at inference. The question is about training fewer weights.
1 NeMo is a framework that supports LoRA, not the method itself.
2 Chinchilla is a model known for scaling laws.
@v67
cuDF is pandas on the GPU, for preparing and cleaning tables.
>DF = DataFrame = data preparation
0 cuML has preprocessing tools, but preparing tables on the GPU is cuDF's specialty.
1 XGBoost trains boosting models on data that is already prepared.
3 cuGraph is for networks and relations (graphs).
@v68
Stemming and lemmatization turn running and runs into run. There are fewer different words, and TF-IDF becomes cleaner.
>stemming = fewer unique tokens
1 Stemming may leave a word part that is hard to read, because the aim is consistent counting.
2 Merging word forms lowers the number of different tokens instead of raising it.
3 Merging forms sometimes loses an important difference in meaning, so better results are not guaranteed.
@v69
RAPIDS does the heavy computation on the GPU and keeps the data there, so it does not go back and forth to the CPU much.
>RAPIDS = stays on the GPU, fewer transfers
1 Fewer transfers save time without changing the speed of the PCIe link itself.
2 Keeping data on the GPU reduces the need to move it, even without compression.
@v70
t-SNE and UMAP bring data from many dimensions down to 2D or 3D, so you can plot it and see the groups.
>t-SNE / UMAP = reduce dimensions + visualize
0 Filling missing values needs imputation. Reducing dimensions does not fill them.
1 The resulting coordinates are numbers for plotting, not a prediction of a target value.
3 You can extract new dimensions, but the plot does not rank the original variables by importance.
@v71
XGBoost and cuML run traditional machine learning algorithms on the GPU.
>ML = machine learning
0 Some transformations are possible in cuML, but training is the use it shares with XGBoost.
2 GPU acceleration covers decision trees too and does not mean training deep networks.
3 Showing results is a useful step after learning, not what the two libraries share.
@v72
n-grams look at neighbouring words such as New York, so they give you context. Counting single words does not show how they relate.
>relationship between words = n-gram
0 Counting a word alone does not show which words come before or after it.
1 Sentiment analysis finds the tone of the text without showing which words appear together.
2 A word cloud is only frequency drawn as a picture.
@v73
spaCy is a ready and fast NLP library: tokenization, name extraction and grammar analysis.
>text analysis = spaCy
0 NumPy is for arrays.
2 Pandas is for tables.
3 Matplotlib is for plotting.
@v74
You collect the data, clean it, train the model, then evaluate it.
>collect → preprocess → train → evaluate
0 It puts data collection last, although preparation and training depend on it.
1 Collection and preparation are in the right order, but a new model must be trained before it is evaluated.
2 You can't clean the project's data before you collect it.
@v75
The prompt has a request with no solved example, so it is zero-shot. With one solved example before it, it would be one-shot.
>Count the solved examples: zero = zero-shot
0 The prompt has a word to translate with no set of translated examples to follow.
1 Writing translation instructions does not update the model's weights.
2 One-shot needs one solved example such as sea otter => loutre de mer.
@v76
Perplexity measures how surprised the model is by the text. The lower it is, the better the model predicts the next word.
>language model = perplexity (lower = better)
1 Precision is the share of chosen items that are right. It does not measure how likely a text is.
2 Recall needs reference items to count how many were covered. The question is about language models in general.
3 Accuracy checks whether the first choice is right and ignores the other tokens' probabilities.
@v77
GLUE is a set of language understanding (NLU) tests such as sentiment, similarity and inference.
>GLUE: the L and U stand for Language Understanding
0 Speech recognition turns audio into text. GLUE starts from written text.
1 Classifying images needs visual input. GLUE tests measure text understanding.
3 Reinforcement learning measures an agent with rewards. GLUE is language tasks.
@v78
A longer context lets the model see more information, but attention computation grows with length, so it is slower.
>larger context = better + slower
0 The token limit differs between models, and the question says clearly that it increased.
1 Using a longer context usually adds computation, so the same response time can't be guaranteed.
2 "Same context" contradicts larger sequences, and a higher limit does not force longer answers.
@v79
We compare the model's translation with human translations on a standard dataset, which is what BLEU does.
>translation = compare to human reference
0 Vocabulary variety can rise even if the translation changed the original meaning.
2 Consistent style is useful in review but does not reveal lost information.
3 Sentences as complex as professional text do not prove that this sentence is translated correctly.
@v80
Validity: does the metric measure the right thing? Reliability: does it give the same result if you repeat it?
>validity = the right thing, reliability = consistent
0 Predicting trends and combining sources are system abilities, not tests of validity or reliability.
2 Cost and platform compatibility are operating matters, even if the metric measures the wrong thing.
3 Speed and handling large data measure efficiency, not consistent results.
@v81
The question is about answer accuracy, so we need response relevancy (does the answer fit the question?) and context precision (are the retrieved passages useful?).
>accuracy = relevancy + precision, the rest is speed
0 Generator latency shows how long you waited, even if the reply is off topic.
1 Retrieval speed does not show whether the passages are useful.
2 Tokens per second measures output rate, even if the answer is wrong.
@v82
ONNX is a standard format for representing models, so you can move a model from PyTorch, for example, to another tool.
>ONNX = exchange = represent and move
1 It has nothing to do with training time.
2 It does not compress the model.
3 Exchange is about moving a model between tools, not sharing research.
@v83
NeMo supports all the customization methods: prompt engineering, prompt learning and PEFT such as LoRA.
>customize LLM = NeMo
0 TensorRT is for faster inference.
1 DALI speeds up loading and processing images, video and audio.
2 Triton is for running a model in production.
@v84
Dynamic batching is a core feature of Triton: it groups requests automatically.
>Triton = dynamic batching
0 Quantization is closer to TensorRT.
2 Gradient clipping is for training, and Triton does not train.
3 Pruning shrinks a model. It is not a server's job.
@v85
You export the model as ONNX (interchange), then TensorRT optimizes it to run on a GPU (deployment).
>ONNX = interchange, TensorRT = deployment
1 TensorRT's role is right, but ONNX describes a model for exchange between tools once it is built.
2 ONNX's role is right, but TensorRT optimizes a finished model for running.
3 ONNX can be part of deployment, but the format needs an engine, and TensorRT optimizes execution.
@v86
TensorRT merges layers (layer fusion) so there are fewer operations, and supports multi-stream execution to process several inputs in parallel.
>TensorRT = fusion + multi-stream + precision
0 Varied examples help in training. TensorRT optimizes running a trained model.
1 The learning rate is only for training.
4 Residual connections are part of the model's architecture.
@v87
The NGC catalog has ready containers, models and SDKs that are optimized for GPUs.
>NGC = GPU-optimized catalog
0 You can test an app inside an NGC container, but the catalog itself provides the resources.
1 Containers can be shared, but managing code projects between developers is closer to GitHub.
2 It is not a marketplace for buying and selling.
@v88
A memory-mapped file lets a program read the part it needs from disk without loading the whole file into RAM.
>dataset bigger than RAM = memory-mapped
0 GPU memory is usually smaller than RAM anyway.
2 Deleting examples may shrink the file, but training data size does not directly set inference time.
3 Removing similar sentences does not guarantee the file fits in memory or prevent hallucination.
@v89
In data parallel training each GPU has a copy and computes gradients. Ring all-reduce spreads the summing around a ring, so no single device becomes a bottleneck.
>data parallel sync = ring all-reduce
0 In normal synchronous training gradients are combined at every update step, so watch for "only".
1 The master becomes a bottleneck, so it does not scale well.
3 If the copies stay independent for long, their weights drift away from the shared model.
@v90
A hallucination sounds right and confident but is wrong or invented.
>sounds correct but wrong
0 Similarity to the input may be wanted in a summary and does not mean a fact was invented.
1 Making an image from a description is an intended task. Hallucination is an unsupported claim.
3 The sentence is usually correct grammar. The problem is the information.
@v91
NeMo Guardrails sets rules that watch an LLM's inputs and outputs: it blocks topics, stops jailbreaks and filters content.
>Guardrails = rules + safety
0 Performance and scaling are the job of NeMo itself and TensorRT-LLM.
1 Combining text and images is a multimodal model's ability. Guardrails controls the app's behaviour.
3 Preparing data is the job of NeMo Curator.
@v92
Certification checks that a model is fit for its purpose according to the standards of a region or industry.
>certification = standards + fit for purpose
0 Transparency explains how a decision was made. Certification checks against a set standard.
1 This is closer to accountability.
3 Obeying the law is required even without a certificate. Certification checks fitness against a standard.
@v93
Confidential computing protects data while it is being processed (data in use), inside an isolated hardware environment. Option A is the closest.
>confidential = secure hardware
1 That is trustworthy AI.
2 That is alignment.
3 Combining data types describes multimodal AI and does not say how data is protected during processing.
@v94
NVIDIA's trustworthy AI principles are privacy, safety and security, transparency, and nondiscrimination.
>privacy + nondiscrimination + transparency + safety
0 Conversation is a way to interact and does not ensure fairness or privacy.
1 Latency is performance.
3 Scalability is performance.
@v95
RAG ties an answer to a source you can go back to and check. That is transparency and verifiability.
>trust = cite + verify
0 Encryption is a different subject.
1 Searching more sources uses resources too, so saving energy is not guaranteed.
2 Retrieval returns documents that support the reply and does not compare several models' answers.
@p1
NeMo is NVIDIA's framework for a model's life cycle: data preparation, training, customization (PEFT / LoRA) and alignment.
>customize / fine-tune / align = NeMo
1 Triton runs a model once it is ready and does not train it.
2 TensorRT only speeds up inference.
3 DeepStream is for video analysis.
@p2
NeMo Curator prepares training data at large scale: quality filtering, removing duplicates and cleaning text on the GPU.
>Curator = a museum keeper who selects = data curation
1 Guardrails protects the chat at run time.
2 NIM is for deploying models.
3 For faster inference.
@p3
NeMo Guardrails puts programmable rules between the user and the LLM. It blocks certain topics and filters inputs and outputs.
>runtime + topics + safety = Guardrails
1 It cleans training data, not the chat.
2 For loading and processing images, video and audio.
3 For analysing networks and relations.
@p4
Colang is a simple language in NeMo Guardrails for writing the flow of a chat: if the user asks this, the bot replies that.
>Colang = Conversation language
1 CUDA kernels are written in C++ or Python.
2 That is the tokenizer's job.
3 That is the vector database's job.
@p5
There are five kinds of rails: input for the question, dialog for the flow, retrieval for retrieved chunks, execution for tools, output for the reply.
>The name says the place: retrieval = retrieved chunks
1 They check the user's message.
2 They check the model's reply after it is generated.
3 They check tool calls.
@p6
TensorRT makes the model itself faster. Triton is the server that takes requests and passes them to the model. Many people use them together.
>TensorRT = the engine, Triton = the restaurant that serves customers
1 Neither is for training or labeling.
2 It is reversed.
3 They are different products that work together.
@p7
Triton is open source and runs models from several frameworks on the same server, on GPU or CPU.
>Triton = multi-framework serving
1 It supports more than one framework.
2 It needs a device to run on.
3 It has nothing to do with training.
@p8
Triton supports concurrent model execution: several models or copies on the same GPU at once.
>Half the GPU idle? Run more than one model
1 The learning rate is for training.
2 It is not related.
3 Batching is what raises utilization.
@p9
NIM is a ready microservice: the model and its engine in a container that you call through a standard API.
>prebuilt container + API = NIM
1 For tables on the GPU.
2 For preparing data.
3 For communication between GPUs.
@p10
TensorRT-LLM is made to run LLMs fast: in-flight batching, a paged KV cache and quantization.
>LLM + inference = TensorRT-LLM, LLM + training = Megatron
1 For traditional machine learning.
2 For data.
3 For training huge models, not running them.
@p11
In an LLM every reply has a different length. In-flight batching removes a finished reply and puts a new request in its place at once, so the GPU never sits idle.
>in-flight = continuous batching
1 They do not have to be similar.
2 It is only for inference.
3 That is static batching.
@p12
Megatron-LM splits the model itself over several GPUs because it is bigger than one GPU's memory.
>Megatron = huge = distributed training
1 For running models, not training.
2 For tables.
3 For safety.
@p13
cuML has machine learning algorithms with an interface like scikit-learn.
>cuDF = pandas, cuML = scikit-learn, cuGraph = NetworkX
1 The pandas alternative, for tables.
2 The NetworkX alternative, for networks.
3 Basic operations for neural networks.
@p14
cuGraph analyses relations between items, such as social networks. It is the counterpart of NetworkX.
>graph = cuGraph
1 For machine learning.
2 For tables.
3 For spreading work over several devices.
@p15
Dask spreads the work over several GPUs and machines, using cuDF and cuML underneath.
>multi-GPU / multi-node RAPIDS = Dask
1 For plotting.
2 For NLP.
3 A format for moving models.
@p16
CUDA is NVIDIA's platform for parallel computing on the GPU, and the other libraries are built on it.
>CUDA = the base under everything
1 For containers.
2 The Guardrails language.
3 For managing containers.
@p17
DALI (Data Loading Library) moves the preparation of images, video and audio to the GPU, so training does not wait for data.
>DALI = DAta loading LIbrary
1 For running in production.
2 For safety.
3 For networks.
@p18
Riva is for ready speech apps: speech to text and back. NeMo is where you build the speech models themselves.
>live speech = Riva, video = DeepStream
1 For video.
2 For tables.
3 For speeding up models in general.
@p19
TensorRT merges layers so there are fewer operations, and lowers precision to FP16 or INT8 for faster computation.
>TensorRT = fusion + lower precision
2 It slows the model down.
3 For training, while TensorRT is for inference.
4 For preparing data.
@p20
You prepare data (Curator), train and customize (NeMo), speed up (TensorRT-LLM), then deploy (Triton).
>data → training → speed-up → deployment
1 Completely reversed.
2 You can't optimize a model before you train it.
3 The data has to be prepared first.
@p21
NCCL handles data exchange between GPUs in distributed training, such as combining gradients.
>CCL = Collective Communications Library
1 For tables.
2 For running models.
3 The Guardrails language.
@p22
MIG splits one GPU into isolated parts, each with its own memory and compute. It is useful with several users or small models.
>Multi-Instance = one GPU becomes several parts
1 The opposite idea.
2 That is quantization.
3 It is not related.
@p23
The embedding model quickly finds nearby passages, and the reranker puts them in a more accurate order before they go to the LLM.
>embed = finds, rerank = orders
1 RAG does not train the model.
2 It is not related.
3 Documents are the basis of RAG.
@p24
Prompt learning (such as prompt tuning and p-tuning) trains "virtual words" placed before the question, and the model itself does not change. NeMo supports it.
>soft prompt = trained, ordinary prompt = written by you
1 It changes all the weights.
2 You write the text by hand, with no training.
3 It lowers number precision.
@p25
From cheapest to most expensive: prompt engineering, then RAG or prompt learning, then LoRA, then full fine-tuning, then pretraining.
>Always start with the cheapest
1 It needs a little training.
2 It means training all the weights.
3 The most expensive of all.
@p26
Changing information that needs a source = RAG, because you only update the documents. Fine-tuning suits style and skill.
>changing information = RAG, style = fine-tuning
1 Expensive, and it gives you no source.
2 It adds randomness.
3 It only shrinks the model.
@p27
Jumps and NaN are signs the step is too big. We lower the learning rate, and may add gradient clipping or warmup.
>jumping loss = high learning rate
1 It makes the problem worse.
2 It does not change training.
3 It is not related.
@p28
Gradient accumulation adds up gradients from 8 small batches (4×8=32) before updating the weights once.
>accumulate = add up = a larger virtual batch
1 It stops training early.
2 It adds data.
3 It is a way to generate.
@p29
Recall = how many of the real cases we caught. It matters when missing a case is dangerous. Precision = how many of those we caught were right.
>Miss nothing = recall
1 It matters when false alarms are the problem.
2 For translation.
3 For language models.
@p30
With imbalanced classes a model can always say "no" and score 99%. Use F1, or precision and recall.
>imbalanced = F1, not accuracy
1 It can be computed, but it misleads.
2 The reverse, it is for classification.
3 That is not true.
@p31
The LM Evaluation Harness runs tests such as MMLU and HellaSwag in the same way on any model, so the comparison is fair.
>evaluation harness = runs benchmarks
1 A vector database.
2 For plotting.
3 For containers.
@p32
Weights & Biases records every experiment: settings, loss and results, so you can compare them.
>track experiments = W&B
1 For NLP.
2 For searching vectors.
3 A model format.
@p33
R² close to 1 means the model explains most of the variation in the values. Close to 0 means it explains almost none.
>explained variance = R²
1 It does not count features.
2 It is not a probability.
3 It is not related.
@p34
Each point in a scatter plot shows two values, so you can see whether they rise together.
>relation = scatter, distribution = histogram, categories = bar
1 For shares of a whole.
2 For the distribution of one variable.
3 For comparing categories.
@p35
A histogram shows how many documents fall in each length range, so you know how many go over the context limit.
>distribution = histogram
1 For change over time.
2 For the relation between two variables.
3 For shares.
@p36
Both rise in summer. A third factor (the heat) is the cause, and it is called a confounder.
>correlation ≠ causation
1 This confuses correlation with cause.
2 The data may be correct.
3 There really is a correlation.
@p37
Information from the test set leaked into training, so the result looks better than reality. The right way: split first, then compute from the training data only.
>split first, then preprocess
1 Adding examples.
2 The model is simpler than the data needs.
3 A training problem.
@p38
The median is not affected by outliers the way the mean is.
>outliers = median
1 It distorts the data.
2 Many models will give an error.
3 The column is numeric.
@p39
TF is high because the word repeats here, and IDF is high because it is rare elsewhere, so the score is high.
>important here + rare there = high
1 Zero is usually for a word found in every document.
2 In the usual formula it is not negative.
3 The word "the" is everywhere, so its weight is low.
@p40
Milvus stores embeddings and quickly searches for the nearest, with GPU acceleration. Similar tools: FAISS (a library), Pinecone and Chroma.
>vector DB = Milvus
1 For building neural networks.
2 For running models.
3 For plotting.
@p41
Every model has its own "map". A vector from one map can't be compared with a question from another, so if you change the model you must index the documents again.
>The same map for the question and the document
1 There is no training here.
2 That is not true.
3 Tokenization happens in every case.
@p42
If the wrong passages reach the model, the answer will be wrong however strong the model is. Start with the search.
>garbage in, garbage out
1 It adds randomness.
2 The passages will still be wrong.
3 It cancels the whole idea of RAG.
@p43
Count the solved examples: zero = zero-shot, one = one-shot, more = few-shot.
>Count the examples
1 No examples.
2 More than one example.
3 It changes the weights.
@p44
A low temperature makes the model choose the most likely word, so the answer is almost constant.
>extracting data = 0, creativity = higher
1 Very random.
2 It increases variety.
3 It increases differences.
@p45
ReAct = Reasoning + Acting: it thinks, uses a tool, looks at the result and thinks again. It is the basis of agents.
>ReAct = Reason + Act
1 No examples and no tools.
2 A way to choose tokens.
3 It generates several answers and takes the most frequent.
@p46
BERT hides words and predicts them from what comes before and after (Masked Language Modeling).
>BERT = Masked, GPT = Next
1 That is GPT.
2 That is diffusion.
3 That is K-means.
@p47
The encoder understands the original sentence and the decoder writes the new one.
>BERT = encoder, GPT = decoder, T5 = both
1 For understanding and classification, like BERT.
2 For generation, like GPT. It can translate, but it is not the original design.
3 Mostly for images.
@p48
Softmax is the last step in an LLM: it gives every token in the vocabulary a probability, and they add up to 1.
>sum to 1 = softmax
1 It only turns negatives into zero.
2 A loss function.
3 It normalizes values, it does not give probabilities.
@p49
Predicting the next word is classification over thousands of words, and cross-entropy is the loss for classification. Perplexity is its exp.
>classification = cross-entropy, numbers = MSE
1 For numbers (regression).
2 For SVMs.
3 A similarity measure.
@p50
If even the training result is poor, the model is too simple for the problem. The fix: a bigger model, longer training or better features.
>both poor = under, only training excellent = over
1 There, training error is low.
2 It gives results better than reality.
3 The error is high on both.
@p51
Consent is tied to a specific purpose. A new use needs new consent. This is an official exam topic: data privacy and consent.
>new purpose = new consent
1 Consent is limited to a purpose.
2 Size does not matter.
3 Where data is stored does not matter.
@p52
Bias usually comes from the data. Vary it, measure performance for each group separately, and keep watching after release.
>bias = varied data + measuring each group
1 The opposite of transparency.
2 It may reinforce the bias.
3 People help discover bias.
@p53
NVIDIA's four principles: privacy, safety and security, transparency, nondiscrimination.
>P S T N: privacy, safety, transparency, nondiscrimination
2 Not an ethical principle.
3 A performance measure.
4 Not an ethical principle.
@p54
In sensitive fields a person must review (human-in-the-loop), with clear sources.
>high risk = human in the loop
1 The most dangerous scenario.
2 It adds randomness.
3 It misleads the user.
@p55
TTFT is the time from sending the question until the first token appears. It matters for how fast the app feels.
>starts replying = TTFT, how many requests = throughput
1 A quality metric.
2 The model's size.
3 That is throughput.
@p56
FP16 = 2 bytes per parameter. So 7 billion × 2 = 14 GB, not counting the KV cache.
>FP32 ×4, FP16 ×2, INT8 ×1, INT4 ×0.5
1 That is INT8 (one byte per parameter).
2 That is FP32 (4 bytes).
3 Far less than needed.
@p57
NumPy is the base of numerical computing in Python, and most libraries are built on it or resemble it.
>array = NumPy
1 For NLP.
2 For building networks.
3 For linking an LLM's steps.
`;
