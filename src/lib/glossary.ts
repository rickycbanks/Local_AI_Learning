export interface GlossaryTerm {
  slug: string;
  term: string;
  category: string;
  definition: string;
  whyItMatters: string;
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
  },
  {
    slug: "awq",
    term: "AWQ (Activation-aware Weight Quantization)",
    category: "Quantization",
    definition:
      "A 4-bit post-training quantization method that protects the ~1% of weight channels most critical to activation magnitude.",
    whyItMatters:
      "AWQ preserves accuracy better than naive 4-bit rounding and is widely supported in GPU-first serving engines like vLLM and SGLang.",
  },
  {
    slug: "chat-template",
    term: "Chat template",
    category: "Inference & APIs",
    definition:
      "A Jinja template stored in a model's tokenizer config that formats system, user, assistant, and tool-call messages into exact control tokens.",
    whyItMatters:
      "Using the wrong chat template (e.g., ChatML vs Llama format) silently degrades instruction following, tool calling, and stop-token behavior.",
  },
  {
    slug: "chunked-prefill",
    term: "Chunked prefill",
    category: "Performance",
    definition:
      "A scheduling technique that splits long prompt prefills into smaller chunks interleaved with ongoing decode steps.",
    whyItMatters:
      "Without chunked prefill, a single 32K-token prompt freezes decode latency for every other concurrent user on the server.",
  },
  {
    slug: "context-rot",
    term: "Context rot",
    category: "Context & Retrieval",
    definition:
      "Gradual degradation in recall, instruction adherence, or reasoning accuracy as a prompt grows very long or fills with noisy, irrelevant text.",
    whyItMatters:
      "Even if a model advertises a 128K context window, stuffing 100K tokens indiscriminately often performs worse than clean retrieval of the top 4K tokens.",
  },
  {
    slug: "continuous-batching",
    term: "Continuous batching",
    category: "Performance",
    definition:
      "Iteration-level request scheduling where completed sequences leave a batch immediately and new requests join without waiting for the whole batch to finish.",
    whyItMatters:
      "It is the primary reason vLLM and SGLang achieve dramatically higher multi-user throughput than naive static batching.",
  },
  {
    slug: "dpo",
    term: "DPO (Direct Preference Optimization)",
    category: "Fine-Tuning",
    definition:
      "An alignment method that trains a model directly on chosen vs. rejected response pairs without needing a separate reward model.",
    whyItMatters:
      "DPO is lightweight enough to run locally on a single workstation GPU after SFT to steer tone, refusal style, or formatting preferences.",
  },
  {
    slug: "exl2",
    term: "EXL2 (ExLlamaV2)",
    category: "Quantization",
    definition:
      "A GPU-only variable-bitrate quantization format supporting fractional averages like 3.75 or 4.25 bits per weight.",
    whyItMatters:
      "EXL2 lets enthusiast NVIDIA rigs pack the maximum possible precision into an exact 16GB or 24GB VRAM budget with very fast single-user decode.",
  },
  {
    slug: "flash-attention",
    term: "FlashAttention",
    category: "Performance",
    definition:
      "An IO-aware exact attention algorithm that tiles attention computation in fast GPU SRAM instead of materializing huge attention matrices in HBM.",
    whyItMatters:
      "Enabling FlashAttention cuts memory usage at long context lengths, speeds up prefill, and unlocks KV-cache quantization in llama.cpp.",
  },
  {
    slug: "fp8",
    term: "FP8 (8-bit Floating Point)",
    category: "Quantization",
    definition:
      "An 8-bit floating-point format (E4M3/E5M2) natively accelerated by modern NVIDIA Ada, Hopper, and Blackwell tensor cores.",
    whyItMatters:
      "FP8 halves weight memory compared to BF16/FP16 with near-lossless quality and hardware-accelerated throughput in vLLM and SGLang.",
  },
  {
    slug: "gbnf-grammar",
    term: "GBNF grammar",
    category: "Structured Outputs",
    definition:
      "GGML Backus-Naur Form rules used by llama.cpp to mask out invalid next tokens so output strictly matches a schema or grammar.",
    whyItMatters:
      "Grammar-constrained decoding guarantees valid JSON, though over-constraining a reasoning model mid-thought can hurt answer quality.",
  },
  {
    slug: "gguf",
    term: "GGUF",
    category: "Quantization",
    definition:
      "The self-contained binary file format created by GGML/llama.cpp storing quantized weights, tokenizer, and architecture metadata in one file.",
    whyItMatters:
      "GGUF is the universal portable format for CPU, Apple Silicon, and mixed CPU+GPU offloading across llama.cpp, Ollama, and LM Studio.",
  },
  {
    slug: "gqa",
    term: "GQA (Grouped-Query Attention)",
    category: "Architectures",
    definition:
      "An attention design where multiple query heads share a smaller number of key and value heads.",
    whyItMatters:
      "GQA drastically shrinks KV-cache memory per token compared to standard Multi-Head Attention, enabling 32K–128K contexts on consumer GPUs.",
  },
  {
    slug: "grpo",
    term: "GRPO (Group Relative Policy Optimization)",
    category: "Fine-Tuning",
    definition:
      "A reinforcement learning algorithm that scores groups of sampled completions against verifiable rewards without a separate value critic network.",
    whyItMatters:
      "GRPO (popularized by DeepSeek-R1) made RL post-training for math, code, and verifiable tool use practical on much smaller compute budgets.",
  },
  {
    slug: "hybrid-search",
    term: "Hybrid search",
    category: "Context & Retrieval",
    definition:
      "Combining dense vector similarity search with sparse lexical search (like BM25) and fusing the rankings (e.g., via Reciprocal Rank Fusion).",
    whyItMatters:
      "Pure vector search often misses exact error codes, SKUs, or symbol names that BM25 catches immediately.",
  },
  {
    slug: "imatrix",
    term: "imatrix (Importance Matrix)",
    category: "Quantization",
    definition:
      "A calibration pass recording activation statistics on representative text so llama-quantize preserves the weights that matter most.",
    whyItMatters:
      "An imatrix dramatically improves quality for 3-bit and 4-bit quants (especially IQ4_XS and Q4_K_M) with zero extra runtime cost.",
  },
  {
    slug: "itl-tpot",
    term: "ITL / TPOT (Inter-Token Latency)",
    category: "Performance",
    definition:
      "The average time between consecutive generated tokens during the decode phase, directly determining tokens per second.",
    whyItMatters:
      "ITL is almost always memory-bandwidth bound on local hardware and determines how responsive streaming output feels to a user.",
  },
  {
    slug: "kv-cache",
    term: "KV cache",
    category: "Context & Retrieval",
    definition:
      "The stored Key and Value tensors for all prior tokens in a sequence so the model does not recompute them on every decode step.",
    whyItMatters:
      "KV cache grows linearly with context length and concurrent users, often causing OOM errors long before model weights fill VRAM.",
  },
  {
    slug: "lora-qlora",
    term: "LoRA & QLoRA",
    category: "Fine-Tuning",
    definition:
      "Parameter-efficient fine-tuning that trains small low-rank adapter matrices while keeping base weights frozen (in 4-bit NF4 for QLoRA).",
    whyItMatters:
      "QLoRA lets you fine-tune 14B–32B models on a single 24GB GPU and hot-swap lightweight adapter files at inference time.",
  },
  {
    slug: "matryoshka-embeddings",
    term: "Matryoshka Embeddings (MRL)",
    category: "Context & Retrieval",
    definition:
      "Embedding models trained so the earliest dimensions carry the coarsest semantic signal, allowing vectors to be truncated cleanly.",
    whyItMatters:
      "You can store 256-d or 512-d vectors instead of 1024-d+ to cut local vector index RAM and disk usage with minimal retrieval loss.",
  },
  {
    slug: "mcp",
    term: "MCP (Model Context Protocol)",
    category: "Structured Outputs",
    definition:
      "An open standard protocol for connecting LLM hosts and agents to external tools, resources, and prompts over stdio or HTTP.",
    whyItMatters:
      "MCP lets a local model interact with filesystems, databases, git repos, and internal APIs without writing custom glue code for every client.",
  },
  {
    slug: "mla",
    term: "MLA (Multi-head Latent Attention)",
    category: "Architectures",
    definition:
      "An attention mechanism (used in DeepSeek V-series) that compresses Key and Value representations into a low-rank latent vector.",
    whyItMatters:
      "MLA cuts KV-cache footprint per token by an order of magnitude, making massive long-context serving far more memory efficient.",
  },
  {
    slug: "mlx",
    term: "MLX (mlx-lm)",
    category: "Inference & APIs",
    definition:
      "Apple's array framework built natively for Apple Silicon unified memory, with mlx-lm providing fast local LLM inference and LoRA tuning.",
    whyItMatters:
      "On M-series Macs, MLX avoids Metal/GGUF translation overhead and delivers top-tier tokens/sec and unified-memory efficiency.",
  },
  {
    slug: "moe",
    term: "MoE (Mixture of Experts)",
    category: "Architectures",
    definition:
      "An architecture where a learned router sends each token to only a few specialized MLP expert sub-networks per layer.",
    whyItMatters:
      "MoE models like Qwen3-30B-A3B or gpt-oss-120b deliver fast decode speeds proportional to active parameters, though all experts still sit in memory.",
  },
  {
    slug: "mmproj",
    term: "mmproj",
    category: "Inference & APIs",
    definition:
      "A companion multimodal projector file used alongside a GGUF text model in llama.cpp to map vision or audio encoder embeddings into LLM space.",
    whyItMatters:
      "If you download a vision-language GGUF without its matching mmproj file, image inputs will fail or be ignored.",
  },
  {
    slug: "paged-attention",
    term: "PagedAttention",
    category: "Performance",
    definition:
      "A virtual-memory-inspired KV-cache allocator (pioneered by vLLM) that stores KV blocks in non-contiguous fixed-size pages.",
    whyItMatters:
      "It eliminates contiguous KV pre-allocation waste and enables copy-on-write prefix sharing across concurrent requests.",
  },
  {
    slug: "perplexity",
    term: "Perplexity",
    category: "Evaluation",
    definition:
      "A measure of how well a language model predicts a reference text distribution (lower indicates less surprise).",
    whyItMatters:
      "Perplexity is a fast sanity check for quantization damage, but passing perplexity does not guarantee tool calling or reasoning stayed intact.",
  },
  {
    slug: "prefix-caching",
    term: "Prefix caching / RadixAttention",
    category: "Performance",
    definition:
      "Reusing already-computed KV-cache states for shared prompt prefixes (system prompts, tool schemas, RAG docs) across turns or requests.",
    whyItMatters:
      "Prefix caching turns multi-turn agent loops and shared system prompts from slow full prefills into near-instant TTFT.",
  },
  {
    slug: "quantization",
    term: "Quantization",
    category: "Quantization",
    definition:
      "Compressing model weights (and optionally KV cache) from 16-bit floats into lower bit-widths such as 8-bit, 4-bit, or 3-bit representations.",
    whyItMatters:
      "Quantization is the main lever that fits frontier-class open-weight models into consumer VRAM and speeds up memory-bound token generation.",
  },
  {
    slug: "reranker",
    term: "Cross-encoder reranker",
    category: "Context & Retrieval",
    definition:
      "A small model that jointly scores a query and candidate document pair to re-order top-K retrieval hits before prompting the LLM.",
    whyItMatters:
      "Adding a fast local reranker (e.g., BGE/Qwen reranker) often boosts RAG accuracy more than upgrading the generator model size.",
  },
  {
    slug: "rope-yarn",
    term: "RoPE & YaRN",
    category: "Architectures",
    definition:
      "Rotary Position Embeddings encode token order; YaRN scales rotary frequencies to extend context lengths beyond a model's pretraining window.",
    whyItMatters:
      "Naive context-length overrides without proper RoPE scaling cause attention collapse past the trained window.",
  },
  {
    slug: "safetensors",
    term: "Safetensors",
    category: "Inference & APIs",
    definition:
      "A safe, zero-copy tensor serialization format developed by Hugging Face that replaces arbitrary-code-executing Python pickle checkpoints.",
    whyItMatters:
      "Safetensors is the standard distribution format for unquantized weights, vLLM/SGLang serving, and fine-tuning.",
  },
  {
    slug: "speculative-decoding",
    term: "Speculative decoding",
    category: "Performance",
    definition:
      "Using a tiny draft model (or MTP head) to propose several candidate tokens that the larger target model verifies in a single parallel forward pass.",
    whyItMatters:
      "In single-user local inference, speculative decoding can boost tok/s by 1.5x–2.5x on repetitive code or structured text without changing output distribution.",
  },
  {
    slug: "tensor-parallelism",
    term: "Tensor parallelism (TP)",
    category: "Hardware",
    definition:
      "Splitting individual weight matrices across multiple GPUs so each GPU computes part of every layer in lockstep.",
    whyItMatters:
      "TP reduces per-token latency on multi-GPU servers (especially with NVLink), whereas pipeline/layer splitting only pools VRAM.",
  },
  {
    slug: "ttft",
    term: "TTFT (Time To First Token)",
    category: "Performance",
    definition:
      "The elapsed time from sending a request until the first output token arrives, dominated by prompt prefill compute.",
    whyItMatters:
      "Long system prompts or large RAG contexts spike TTFT unless mitigated by compute power, chunked prefill, or prefix caching.",
  },
  {
    slug: "unified-memory",
    term: "Unified memory",
    category: "Hardware",
    definition:
      "A shared physical memory pool (such as Apple Silicon M-series or AMD Strix Halo) directly addressable by both CPU and GPU without PCIe copies.",
    whyItMatters:
      "Unified memory lets high-RAM laptops and workstations host 70B–120B+ models locally, trading peak discrete-GPU bandwidth for massive capacity.",
  },
];
