export interface GlossaryTerm {
  slug: string;
  term: string;
  category: string;
  definition: string;
  whyItMatters: string;
  /** Case-insensitive prose phrases that should display this glossary tooltip. */
  aliases?: string[];
  /** Case-sensitive acronyms or stylized names (e.g. VRAM, MoE, FP8) to avoid false matches. */
  exactCaseAliases?: string[];
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "active-parameters",
    term: "Active parameters",
    category: "Architectures",
    definition:
      "The subset of a Mixture-of-Experts (MoE) model's weights actually computed for each generated token, as opposed to total stored parameters.",
    whyItMatters:
      "Total parameters determine how much VRAM/RAM you need to hold the model, while active parameters govern decode latency and FLOPs per token.",
    aliases: ["active parameters", "active parameter"],
  },
  {
    slug: "awq",
    term: "AWQ (Activation-aware Weight Quantization)",
    category: "Quantization",
    definition:
      "A 4-bit post-training quantization method that protects the ~1% of weight channels most critical to activation magnitude.",
    whyItMatters:
      "AWQ preserves accuracy better than naive 4-bit rounding and is widely supported in GPU-first serving engines like vLLM and SGLang.",
    aliases: ["Activation-aware Weight Quantization"],
    exactCaseAliases: ["AWQ"],
  },
  {
    slug: "base-vs-instruct",
    term: "Base vs. Instruct model",
    category: "Fundamentals",
    definition:
      "A Base model is trained only to predict the next token on raw text, while an Instruct (or Chat) model is post-trained to follow instructions and hold conversations.",
    whyItMatters:
      "Downloading a Base checkpoint by mistake when you want a chatbot makes the model ramble or autocomplete your prompt instead of answering it.",
    aliases: ["base model", "base models", "instruct model", "instruct models"],
  },
  {
    slug: "chat-template",
    term: "Chat template",
    category: "Inference & APIs",
    definition:
      "A Jinja template stored in a model's tokenizer config that formats system, user, assistant, and tool-call messages into exact control tokens.",
    whyItMatters:
      "Using the wrong chat template (e.g., ChatML vs Llama format) silently degrades instruction following, tool calling, and stop-token behavior.",
    aliases: ["chat template", "chat templates"],
  },
  {
    slug: "chunked-prefill",
    term: "Chunked prefill",
    category: "Performance",
    definition:
      "A scheduling technique that splits long prompt prefills into smaller chunks interleaved with ongoing decode steps.",
    whyItMatters:
      "Without chunked prefill, a single 32K-token prompt freezes decode latency for every other concurrent user on the server.",
    aliases: ["chunked prefill"],
  },
  {
    slug: "closed-weight-model",
    term: "Closed-weight model",
    category: "Fundamentals",
    definition:
      "A proprietary AI model (such as Claude, Gemini, or GPT) whose trained weight files are kept private and accessed only through a vendor's hosted app or API.",
    whyItMatters:
      "Closed-weight APIs remove hardware and ops overhead, but you trade away local data residency, permanent version pinning, and direct weight customization.",
    aliases: [
      "closed-weight models",
      "closed-weight model",
      "closed-weight",
      "closed weight",
    ],
  },
  {
    slug: "context-rot",
    term: "Context rot",
    category: "Context & Retrieval",
    definition:
      "Gradual degradation in recall, instruction adherence, or reasoning accuracy as a prompt grows very long or fills with noisy, irrelevant text.",
    whyItMatters:
      "Even if a model advertises a 128K context window, stuffing 100K tokens indiscriminately often performs worse than clean retrieval of the top 4K tokens.",
    aliases: ["context rot"],
  },
  {
    slug: "context-window",
    term: "Context window",
    category: "Fundamentals",
    definition:
      "The maximum total number of tokens (system prompt, conversation history, attached files, and generated reply) a model can attend to in a single request.",
    whyItMatters:
      "On local hardware, larger active context windows directly expand the KV cache and can exhaust VRAM even if the model weights fit easily.",
    aliases: ["context window", "context windows"],
  },
  {
    slug: "continuous-batching",
    term: "Continuous batching",
    category: "Performance",
    definition:
      "Iteration-level request scheduling where completed sequences leave a batch immediately and new requests join without waiting for the whole batch to finish.",
    whyItMatters:
      "It is the primary reason vLLM and SGLang achieve dramatically higher multi-user throughput than naive static batching.",
    aliases: ["continuous batching"],
  },
  {
    slug: "dpo",
    term: "DPO (Direct Preference Optimization)",
    category: "Fine-Tuning",
    definition:
      "An alignment method that trains a model directly on chosen vs. rejected response pairs without needing a separate reward model.",
    whyItMatters:
      "DPO is lightweight enough to run locally on a single workstation GPU after SFT to steer tone, refusal style, or formatting preferences.",
    aliases: ["Direct Preference Optimization"],
    exactCaseAliases: ["DPO"],
  },
  {
    slug: "exl2",
    term: "EXL2 (ExLlamaV2)",
    category: "Quantization",
    definition:
      "A GPU-only variable-bitrate quantization format supporting fractional averages like 3.75 or 4.25 bits per weight.",
    whyItMatters:
      "EXL2 lets enthusiast NVIDIA rigs pack the maximum possible precision into an exact 16GB or 24GB VRAM budget with very fast single-user decode.",
    exactCaseAliases: ["EXL2", "ExLlamaV2"],
  },
  {
    slug: "flash-attention",
    term: "FlashAttention",
    category: "Performance",
    definition:
      "An IO-aware exact attention algorithm that tiles attention computation in fast GPU SRAM instead of materializing huge attention matrices in HBM.",
    whyItMatters:
      "Enabling FlashAttention cuts memory usage at long context lengths, speeds up prefill, and unlocks KV-cache quantization in llama.cpp.",
    aliases: ["FlashAttention", "Flash Attention"],
  },
  {
    slug: "fp8",
    term: "FP8 (8-bit Floating Point)",
    category: "Quantization",
    definition:
      "An 8-bit floating-point format (E4M3/E5M2) natively accelerated by modern NVIDIA Ada, Hopper, and Blackwell tensor cores.",
    whyItMatters:
      "FP8 halves weight memory compared to BF16/FP16 with near-lossless quality and hardware-accelerated throughput in vLLM and SGLang.",
    exactCaseAliases: ["FP8"],
  },
  {
    slug: "gbnf-grammar",
    term: "GBNF grammar",
    category: "Structured Outputs",
    definition:
      "GGML Backus-Naur Form rules used by llama.cpp to mask out invalid next tokens so output strictly matches a schema or grammar.",
    whyItMatters:
      "Grammar-constrained decoding guarantees valid JSON, though over-constraining a reasoning model mid-thought can hurt answer quality.",
    aliases: ["GBNF grammar", "GBNF grammars"],
    exactCaseAliases: ["GBNF"],
  },
  {
    slug: "gguf",
    term: "GGUF",
    category: "Quantization",
    definition:
      "The self-contained binary file format created by GGML/llama.cpp storing quantized weights, tokenizer, and architecture metadata in one file.",
    whyItMatters:
      "GGUF is the universal portable format for CPU, Apple Silicon, and mixed CPU+GPU offloading across llama.cpp, Ollama, and LM Studio.",
    exactCaseAliases: ["GGUF"],
  },
  {
    slug: "gqa",
    term: "GQA (Grouped-Query Attention)",
    category: "Architectures",
    definition:
      "An attention design where multiple query heads share a smaller number of key and value heads.",
    whyItMatters:
      "GQA drastically shrinks KV-cache memory per token compared to standard Multi-Head Attention, enabling 32K–128K contexts on consumer GPUs.",
    aliases: ["Grouped-Query Attention"],
    exactCaseAliases: ["GQA"],
  },
  {
    slug: "grpo",
    term: "GRPO (Group Relative Policy Optimization)",
    category: "Fine-Tuning",
    definition:
      "A reinforcement learning algorithm that scores groups of sampled completions against verifiable rewards without a separate value critic network.",
    whyItMatters:
      "GRPO (popularized by DeepSeek-R1) made RL post-training for math, code, and verifiable tool use practical on much smaller compute budgets.",
    aliases: ["Group Relative Policy Optimization"],
    exactCaseAliases: ["GRPO"],
  },
  {
    slug: "hugging-face",
    term: "Hugging Face",
    category: "Fundamentals",
    definition:
      "The primary open repository hub (huggingface.co) where AI labs and community maintainers publish model weights, tokenizers, datasets, and model cards.",
    whyItMatters:
      "Almost every open-weight release lands on Hugging Face first, making it the authoritative place to verify licenses, official repos, and quantization builds.",
    aliases: ["Hugging Face"],
  },
  {
    slug: "hybrid-search",
    term: "Hybrid search",
    category: "Context & Retrieval",
    definition:
      "Combining dense vector similarity search with sparse lexical search (like BM25) and fusing the rankings (e.g., via Reciprocal Rank Fusion).",
    whyItMatters:
      "Pure vector search often misses exact error codes, SKUs, or symbol names that BM25 catches immediately.",
    aliases: ["hybrid search", "hybrid retrieval"],
  },
  {
    slug: "imatrix",
    term: "imatrix (Importance Matrix)",
    category: "Quantization",
    definition:
      "A calibration pass recording activation statistics on representative text so llama-quantize preserves the weights that matter most.",
    whyItMatters:
      "An imatrix dramatically improves quality for 3-bit and 4-bit quants (especially IQ4_XS and Q4_K_M) with zero extra runtime cost.",
    aliases: ["imatrix", "Importance Matrix"],
  },
  {
    slug: "inference-engine",
    term: "Inference engine",
    category: "Inference & APIs",
    definition:
      "The runtime software (such as llama.cpp, Ollama, vLLM, SGLang, or MLX) that loads model weights into memory and executes token generation on your hardware.",
    whyItMatters:
      "Model weights are inert data files on their own; your choice of inference engine determines hardware compatibility, speed, API format, and multi-user concurrency.",
    aliases: ["inference engine", "inference engines"],
  },
  {
    slug: "itl-tpot",
    term: "ITL / TPOT (Inter-Token Latency)",
    category: "Performance",
    definition:
      "The average time between consecutive generated tokens during the decode phase, directly determining tokens per second.",
    whyItMatters:
      "ITL is almost always memory-bandwidth bound on local hardware and determines how responsive streaming output feels to a user.",
    aliases: ["Inter-Token Latency"],
    exactCaseAliases: ["ITL", "TPOT"],
  },
  {
    slug: "kv-cache",
    term: "KV cache",
    category: "Context & Retrieval",
    definition:
      "The stored Key and Value tensors for all prior tokens in a sequence so the model does not recompute them on every decode step.",
    whyItMatters:
      "KV cache grows linearly with context length and concurrent users, often causing OOM errors long before model weights fill VRAM.",
    aliases: ["KV cache", "KV-cache", "KV caches"],
  },
  {
    slug: "lora-qlora",
    term: "LoRA & QLoRA",
    category: "Fine-Tuning",
    definition:
      "Parameter-efficient fine-tuning that trains small low-rank adapter matrices while keeping base weights frozen (in 4-bit NF4 for QLoRA).",
    whyItMatters:
      "QLoRA lets you fine-tune 14B–32B models on a single 24GB GPU and hot-swap lightweight adapter files at inference time.",
    exactCaseAliases: ["LoRA", "QLoRA"],
  },
  {
    slug: "matryoshka-embeddings",
    term: "Matryoshka Embeddings (MRL)",
    category: "Context & Retrieval",
    definition:
      "Embedding models trained so the earliest dimensions carry the coarsest semantic signal, allowing vectors to be truncated cleanly.",
    whyItMatters:
      "You can store 256-d or 512-d vectors instead of 1024-d+ to cut local vector index RAM and disk usage with minimal retrieval loss.",
    aliases: ["Matryoshka Embeddings", "Matryoshka Representation Learning"],
    exactCaseAliases: ["MRL"],
  },
  {
    slug: "mcp",
    term: "MCP (Model Context Protocol)",
    category: "Structured Outputs",
    definition:
      "An open standard protocol for connecting LLM hosts and agents to external tools, resources, and prompts over stdio or HTTP.",
    whyItMatters:
      "MCP lets a local model interact with filesystems, databases, git repos, and internal APIs without writing custom glue code for every client.",
    aliases: ["Model Context Protocol"],
    exactCaseAliases: ["MCP"],
  },
  {
    slug: "mla",
    term: "MLA (Multi-head Latent Attention)",
    category: "Architectures",
    definition:
      "An attention mechanism (used in DeepSeek V-series) that compresses Key and Value representations into a low-rank latent vector.",
    whyItMatters:
      "MLA cuts KV-cache footprint per token by an order of magnitude, making massive long-context serving far more memory efficient.",
    aliases: ["Multi-head Latent Attention"],
    exactCaseAliases: ["MLA"],
  },
  {
    slug: "mlx",
    term: "MLX (mlx-lm)",
    category: "Inference & APIs",
    definition:
      "Apple's array framework built natively for Apple Silicon unified memory, with mlx-lm providing fast local LLM inference and LoRA tuning.",
    whyItMatters:
      "On M-series Macs, MLX avoids Metal/GGUF translation overhead and delivers top-tier tokens/sec and unified-memory efficiency.",
    aliases: ["mlx-lm"],
    exactCaseAliases: ["MLX"],
  },
  {
    slug: "model-card",
    term: "Model card",
    category: "Fundamentals",
    definition:
      "The README documentation published alongside a model on Hugging Face detailing its architecture, license, context limit, chat format, and recommended sampling settings.",
    whyItMatters:
      "Reading the model card for two minutes prevents common pitfalls like using the wrong license, wrong temperature, or missing vision projector files.",
    aliases: ["model card", "model cards"],
  },
  {
    slug: "moe",
    term: "MoE (Mixture of Experts)",
    category: "Architectures",
    definition:
      "An architecture where a learned router sends each token to only a few specialized MLP expert sub-networks per layer.",
    whyItMatters:
      "MoE models like Qwen3-30B-A3B or gpt-oss-120b deliver fast decode speeds proportional to active parameters, though all experts still sit in memory.",
    aliases: ["Mixture of Experts", "Mixture-of-Experts"],
    exactCaseAliases: ["MoE"],
  },
  {
    slug: "mmproj",
    term: "mmproj",
    category: "Inference & APIs",
    definition:
      "A companion multimodal projector file used alongside a GGUF text model in llama.cpp to map vision or audio encoder embeddings into LLM space.",
    whyItMatters:
      "If you download a vision-language GGUF without its matching mmproj file, image inputs will fail or be ignored.",
    aliases: ["mmproj"],
  },
  {
    slug: "ollama",
    term: "Ollama",
    category: "Inference & APIs",
    definition:
      "A developer-friendly local model runner and model registry built around llama.cpp that lets you pull and run quantized open-weight models with a single command.",
    whyItMatters:
      "Ollama is the fastest way to get started locally, though you should still pay attention to its default quantization tags and context-length settings.",
    aliases: ["Ollama"],
  },
  {
    slug: "open-weight-model",
    term: "Open-weight model",
    category: "Fundamentals",
    definition:
      "An AI model whose trained parameter files are publicly downloadable so you can run, inspect, quantize, or fine-tune it on your own hardware under its license.",
    whyItMatters:
      "Open-weight gives you local control and privacy, even when the lab keeps its original training dataset and pretraining scripts private.",
    aliases: [
      "open-weight models",
      "open-weight model",
      "open-weight",
      "open weights",
    ],
  },
  {
    slug: "paged-attention",
    term: "PagedAttention",
    category: "Performance",
    definition:
      "A virtual-memory-inspired KV-cache allocator (pioneered by vLLM) that stores KV blocks in non-contiguous fixed-size pages.",
    whyItMatters:
      "It eliminates contiguous KV pre-allocation waste and enables copy-on-write prefix sharing across concurrent requests.",
    aliases: ["PagedAttention"],
  },
  {
    slug: "parameters",
    term: "Parameters (weights)",
    category: "Fundamentals",
    definition:
      "The billions of learned numerical weights (for example, 8B or 32B) inside a neural network that encode its language, reasoning, and coding knowledge.",
    whyItMatters:
      "Parameter count multiplied by bytes per weight gives the baseline memory footprint required to load a model onto your GPU or RAM.",
    aliases: ["parameters", "parameter count"],
  },
  {
    slug: "perplexity",
    term: "Perplexity",
    category: "Evaluation",
    definition:
      "A measure of how well a language model predicts a reference text distribution (lower indicates less surprise).",
    whyItMatters:
      "Perplexity is a fast sanity check for quantization damage, but passing perplexity does not guarantee tool calling or reasoning stayed intact.",
    aliases: ["perplexity"],
  },
  {
    slug: "prefix-caching",
    term: "Prefix caching / RadixAttention",
    category: "Performance",
    definition:
      "Reusing already-computed KV-cache states for shared prompt prefixes (system prompts, tool schemas, RAG docs) across turns or requests.",
    whyItMatters:
      "Prefix caching turns multi-turn agent loops and shared system prompts from slow full prefills into near-instant TTFT.",
    aliases: ["prefix caching", "RadixAttention"],
  },
  {
    slug: "quantization",
    term: "Quantization",
    category: "Quantization",
    definition:
      "Compressing model weights (and optionally KV cache) from 16-bit floats into lower bit-widths such as 8-bit, 4-bit, or 3-bit representations.",
    whyItMatters:
      "Quantization is the main lever that fits frontier-class open-weight models into consumer VRAM and speeds up memory-bound token generation.",
    aliases: ["quantization", "quantized", "quantize"],
  },
  {
    slug: "reranker",
    term: "Cross-encoder reranker",
    category: "Context & Retrieval",
    definition:
      "A small model that jointly scores a query and candidate document pair to re-order top-K retrieval hits before prompting the LLM.",
    whyItMatters:
      "Adding a fast local reranker (e.g., BGE/Qwen reranker) often boosts RAG accuracy more than upgrading the generator model size.",
    aliases: ["cross-encoder reranker", "reranker", "rerankers"],
  },
  {
    slug: "rope-yarn",
    term: "RoPE & YaRN",
    category: "Architectures",
    definition:
      "Rotary Position Embeddings encode token order; YaRN scales rotary frequencies to extend context lengths beyond a model's pretraining window.",
    whyItMatters:
      "Naive context-length overrides without proper RoPE scaling cause attention collapse past the trained window.",
    exactCaseAliases: ["RoPE", "YaRN"],
  },
  {
    slug: "safetensors",
    term: "Safetensors",
    category: "Inference & APIs",
    definition:
      "A safe, zero-copy tensor serialization format developed by Hugging Face that replaces arbitrary-code-executing Python pickle checkpoints.",
    whyItMatters:
      "Safetensors is the standard distribution format for unquantized weights, vLLM/SGLang serving, and fine-tuning.",
    aliases: ["Safetensors"],
  },
  {
    slug: "speculative-decoding",
    term: "Speculative decoding",
    category: "Performance",
    definition:
      "Using a tiny draft model (or MTP head) to propose several candidate tokens that the larger target model verifies in a single parallel forward pass.",
    whyItMatters:
      "In single-user local inference, speculative decoding can boost tok/s by 1.5x–2.5x on repetitive code or structured text without changing output distribution.",
    aliases: ["speculative decoding"],
  },
  {
    slug: "system-prompt",
    term: "System prompt",
    category: "Inference & APIs",
    definition:
      "The top-level instruction message prepended to a conversation to set the model's role, constraints, style, and tool-use rules.",
    whyItMatters:
      "Cloud apps like Claude or ChatGPT wrap your chat in hidden system prompts; locally, you control the system prompt directly.",
    aliases: ["system prompt", "system prompts"],
  },
  {
    slug: "tensor-parallelism",
    term: "Tensor parallelism (TP)",
    category: "Hardware",
    definition:
      "Splitting individual weight matrices across multiple GPUs so each GPU computes part of every layer in lockstep.",
    whyItMatters:
      "TP reduces per-token latency on multi-GPU servers (especially with NVLink), whereas pipeline/layer splitting only pools VRAM.",
    aliases: ["tensor parallelism"],
  },
  {
    slug: "token",
    term: "Token",
    category: "Fundamentals",
    definition:
      "The sub-word chunk of text (roughly 3–4 characters in English, or a piece of code/punctuation) that an LLM reads and generates one step at a time.",
    whyItMatters:
      "Both context-window limits and generation speed (tokens per second, tok/s) are measured in tokens rather than words.",
    aliases: ["tokens", "token"],
  },
  {
    slug: "tokenizer",
    term: "Tokenizer",
    category: "Fundamentals",
    definition:
      "The deterministic lookup algorithm bundled with each model that converts text into integer token IDs and decodes output IDs back into text.",
    whyItMatters:
      "Every model family uses its own tokenizer and special control tokens, so weights and tokenizer files must always match.",
    aliases: ["tokenizer", "tokenizers"],
  },
  {
    slug: "ttft",
    term: "TTFT (Time To First Token)",
    category: "Performance",
    definition:
      "The elapsed time from sending a request until the first output token arrives, dominated by prompt prefill compute.",
    whyItMatters:
      "Long system prompts or large RAG contexts spike TTFT unless mitigated by compute power, chunked prefill, or prefix caching.",
    aliases: ["Time To First Token"],
    exactCaseAliases: ["TTFT"],
  },
  {
    slug: "unified-memory",
    term: "Unified memory",
    category: "Hardware",
    definition:
      "A shared physical memory pool (such as Apple Silicon M-series or AMD Strix Halo) directly addressable by both CPU and GPU without PCIe copies.",
    whyItMatters:
      "Unified memory lets high-RAM laptops and workstations host 70B–120B+ models locally, trading peak discrete-GPU bandwidth for massive capacity.",
    aliases: ["unified memory", "unified-memory"],
  },
  {
    slug: "vram",
    term: "VRAM (Video RAM)",
    category: "Hardware",
    definition:
      "The high-bandwidth dedicated memory built onto a discrete GPU, typically 5x–20x faster than standard system DDR RAM.",
    whyItMatters:
      "Keeping model weights and KV cache completely inside VRAM is the single biggest factor in achieving fast local token generation.",
    exactCaseAliases: ["VRAM"],
  },
];

export const glossaryTermBySlug: Record<string, GlossaryTerm> = Object.fromEntries(
  glossaryTerms.map((entry) => [entry.slug, entry]),
);
