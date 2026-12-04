import type { Competency } from "@/lib/course-schema";

export type RubricBand = "weak" | "acceptable" | "strong";

export interface RubricDefinition {
  title: string;
  description: string;
}

export interface DecisionOption {
  label: string;
  score: 0 | 1 | 2;
  feedback: string;
}

export interface DecisionStep {
  prompt: string;
  context?: string;
  evidence?: string[];
  options: DecisionOption[];
}

export interface DecisionDrillConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  competencies: Competency[];
  steps: DecisionStep[];
  rubric: Record<RubricBand, RubricDefinition>;
}

export interface CommandOption {
  command: string;
  score: 0 | 1 | 2;
  feedback: string;
}

export interface CommandDrillConfig {
  id: string;
  eyebrow: string;
  title: string;
  scenario: string;
  goal: string;
  competencies: Competency[];
  options: CommandOption[];
  rubric: Record<RubricBand, RubricDefinition>;
}

export interface PracticePrompt {
  category: "Architecture & Sizing" | "Debugging & Performance" | "Deployment & Safety";
  title: string;
  prompt: string;
  hints: string[];
  strongAnswer: string[];
}

export const decisionDrills: Record<string, DecisionDrillConfig> = {
  "cloud-vs-local-decision": {
    id: "cloud-vs-local-decision",
    eyebrow: "Decision drill",
    title: "Decide between closed-weight cloud APIs and local open-weight models",
    description:
      "You are advising a small engineering team that currently relies on Claude, Gemini, and OpenAI APIs and wants to introduce local open-weight models without hurting productivity.",
    competencies: ["open-weights"],
    steps: [
      {
        prompt: "Step 1: Which workload is the strongest first candidate to move from a cloud API to a local open-weight model?",
        context:
          "Your team has two 24GB GPU developer workstations and handles both sensitive customer log triage and occasional deep architecture design reviews.",
        evidence: [
          "Workload A: Daily automated triage and summarization of internal customer logs containing PII and API keys.",
          "Workload B: Once-a-week 150K-token cross-system architecture review requiring peak frontier reasoning.",
          "Budget: Existing developer workstations only; no cluster purchase approved yet.",
        ],
        options: [
          {
            label:
              "Move Workload A (private log triage & high-volume daily tasks) to a local open-weight model, while keeping Workload B on a frontier cloud API.",
            score: 2,
            feedback:
              "Strong. This hybrid split puts sensitive, high-frequency work on zero-marginal-cost local hardware while reserving frontier cloud APIs for rare, hardest-problem spikes.",
          },
          {
            label:
              "Move both workloads immediately to a local 8B model so you can cancel every cloud subscription today.",
            score: 0,
            feedback:
              "Weak. Forcing a small local model to replace a frontier cloud model on rare 150K-token architecture reviews will frustrate the team and erode trust in local AI.",
          },
          {
            label:
              "Keep both workloads on cloud APIs until the team can buy an 8xH100 server.",
            score: 1,
            feedback:
              "Acceptable if compliance permits, but you miss an easy win: a modern 14B–32B local model already handles private log triage well on a 24GB workstation.",
          },
        ],
      },
      {
        prompt: "Step 2: A teammate asks, 'Once we switch to an open-weight model, do we still get automatic safety filters, prompt routing, and silent model upgrades like ChatGPT or Claude?'",
        evidence: [
          "Teammates are used to web chat apps and hosted cloud endpoints.",
          "You need to set realistic operational expectations before rolling out local models.",
        ],
        options: [
          {
            label:
              "Explain that open-weight models give you frozen, downloadable weights—meaning no surprise silent regressions, but your team now owns the system prompt, runtime, updates, and guardrails.",
            score: 2,
            feedback:
              "Strong. Clear-eyed ownership is the defining trade-off of open-weight models: you gain reproducibility and control, and you take on runtime responsibility.",
          },
          {
            label:
              "Tell them Ollama automatically mirrors Claude's hidden system prompts and cloud routing behind the scenes.",
            score: 0,
            feedback:
              "Weak. Local runtimes load only the model weights, tokenizer, and chat template—there is no hidden cloud orchestration layer.",
          },
          {
            label:
              "Tell them open-weight models work identically to cloud apps as long as you stay connected to the internet.",
            score: 1,
            feedback:
              "Partial. Local open-weight models can run completely offline once downloaded, and they differ fundamentally in who controls the weights, runtime, and surrounding product layer.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Cloud-only mental model",
        description:
          "You either expected local open-weight models to behave like managed SaaS apps or tried to replace frontier cloud tasks without matching hardware.",
      },
      acceptable: {
        title: "Cautious transition instincts",
        description:
          "You avoided major breakage, though you can draw a sharper line between workloads that thrive locally and those that still justify cloud APIs.",
      },
      strong: {
        title: "Clear hybrid open-weight judgment",
        description:
          "You matched privacy-sensitive, repeatable workloads to local weights, kept frontier spikes in the cloud, and set honest operational expectations.",
      },
    },
  },

  "sourcing-and-concepts": {
    id: "sourcing-and-concepts",
    eyebrow: "Decision drill",
    title: "Decode model names & source weights safely",
    description:
      "You want to run your first local coding assistant on a laptop or desktop with 16GB VRAM and are browsing Hugging Face and Ollama.",
    competencies: ["open-weights", "hardware", "inference-engines"],
    steps: [
      {
        prompt: "Step 1: On Hugging Face, you see four repos for a 14B model. Which one should you choose for local chat/coding in llama.cpp or LM Studio?",
        context:
          "You want a ready-to-chat coding assistant that fits comfortably in 16GB VRAM with room for a 16K context window.",
        evidence: [
          "Repo A: Official org `Qwen/Qwen3-14B-Base` (BF16 Safetensors, ~28GB).",
          "Repo B: Trusted quantizer `bartowski/Qwen3-14B-Instruct-GGUF` — file `Q4_K_M.gguf` (~9GB), verified against the official model card.",
          "Repo C: Random newly created account `free-ai-models99/qwen-14b-uncensored-pickle.bin` (~10GB).",
        ],
        options: [
          {
            label:
              "Repo B (`Instruct`, `Q4_K_M.gguf`, ~9GB) from a known maintainer, cross-checking the official org's model card for license and chat template.",
            score: 2,
            feedback:
              "Strong. You picked an Instruct variant (not Base), a safe 4-bit GGUF that fits 16GB VRAM with generous KV-cache headroom, and verified provenance via the official model card.",
          },
          {
            label:
              "Repo A (`Base`, BF16 Safetensors, ~28GB) because official unquantized repos always give the best chat experience.",
            score: 0,
            feedback:
              "Weak. Two traps at once: a Base model is not post-trained for chat/instruction following, and 28GB in BF16 will overflow 16GB VRAM onto slow CPU RAM.",
          },
          {
            label:
              "Repo C (`pickle.bin`, ~10GB) because it is small and already fits in 16GB VRAM.",
            score: 0,
            feedback:
              "Weak. Unverified accounts distributing legacy `.bin` pickle files are a major supply-chain hazard and should be avoided.",
          },
        ],
      },
      {
        prompt: "Step 2: You run `ollama run qwen3:14b` and notice that pasting a 20K-token file makes the model forget the top of the file. What basic concept explains this?",
        evidence: [
          "The official model card advertises a 32K–128K context window.",
          "Ollama pulled the model cleanly and generates quickly at 55 tok/s.",
        ],
        options: [
          {
            label:
              "Ollama defaults to a smaller runtime context window (often 4K–8K tokens) to conserve KV-cache VRAM unless you explicitly raise `num_ctx`.",
            score: 2,
            feedback:
              "Strong. Convenience registries like Ollama cap default context sizes to avoid surprise out-of-memory crashes; always check the runtime context setting alongside the model card.",
          },
          {
            label:
              "4-bit quantization deletes the model's tokenizer so it can only read 2,000 words.",
            score: 0,
            feedback:
              "Weak. Quantization compresses weight precision, not the tokenizer vocabulary or architecture context design.",
          },
          {
            label:
              "The model weights are corrupted and must be re-downloaded from Hugging Face in BF16.",
            score: 1,
            feedback:
              "Not quite—if the model runs smoothly at 55 tok/s, the weights are fine. Check the configured context window (`num_ctx`) before suspecting corrupted files.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Watch for beginner sourcing traps",
        description:
          "Review the difference between Base vs. Instruct models, 16-bit vs. 4-bit memory footprints, and safe tensor formats before downloading.",
      },
      acceptable: {
        title: "On the right track",
        description:
          "You avoided major pitfalls, though checking runtime defaults like context length will save you hours of debugging.",
      },
      strong: {
        title: "Confident model sourcing & fundamentals",
        description:
          "You decoded model names accurately, verified provenance, matched quant size to VRAM headroom, and understood how runtimes manage context.",
      },
    },
  },

  "model-family-selection": {
    id: "model-family-selection",
    eyebrow: "Decision drill",
    title: "Choose an open-weight model family & license",
    description:
      "You are selecting a local open-weight model for a commercial internal engineering assistant running on a single 24GB GPU workstation.",
    competencies: ["open-weights", "hardware"],
    steps: [
      {
        prompt: "Step 1: Which licensing and distribution check comes first before downloading weights?",
        context:
          "Your legal team requires clean commercial usage for internal software development, and security wants zero arbitrary code execution when loading weights.",
        evidence: [
          "Hardware: 1x 24GB NVIDIA RTX 4090.",
          "Primary tasks: TypeScript/Python refactoring, unit test generation, and bash troubleshooting.",
          "Requirement: Permissive commercial license and safe weight serialization.",
        ],
        options: [
          {
            label:
              "Verify the exact model license (e.g., Apache 2.0 or MIT), check Safetensors/GGUF availability, and confirm no custom remote-code trust flags are needed.",
            score: 2,
            feedback:
              "Strong. Checking license terms and sticking to Safetensors/GGUF prevents legal surprises and avoids pickle execution risks.",
          },
          {
            label:
              "Pick whichever model currently tops the public Chatbot Arena leaderboard and accept the default Hugging Face repo.",
            score: 1,
            feedback:
              "Acceptable for quick experiments, but leaderboard rank alone ignores license terms, VRAM fit, and code-execution flags.",
          },
          {
            label:
              "Download any model labeled 'open source' and pass trust_remote_code=True so custom layers always load.",
            score: 0,
            feedback:
              "Weak. 'Open-weight' covers varied licenses (some non-commercial or user-capped), and blindly trusting remote code is a supply-chain risk.",
          },
        ],
      },
      {
        prompt: "Step 2: Which model class fits a 24GB VRAM workstation best for fast coding & chat?",
        evidence: [
          "Target context: 16K–32K tokens for repo snippets.",
          "User expectation: snappy interactive streaming (40+ tok/s).",
        ],
        options: [
          {
            label:
              "A modern 24B–32B dense coder/instruct model at 4-bit (e.g., Qwen3-27B/32B or Gemma 27B in Q4_K_M) or a ~30B-A3B MoE model.",
            score: 2,
            feedback:
              "Strong. A 27B–32B 4-bit quant (~16–19GB) or a 30B-A3B MoE leaves comfortable headroom for a 16K–32K KV cache inside 24GB VRAM.",
          },
          {
            label:
              "A 70B dense model at Q2_K so it barely squeezes into 24GB VRAM.",
            score: 0,
            feedback:
              "Weak. Extreme 2-bit quantization severely degrades coding syntax and leaves almost no room for KV cache.",
          },
          {
            label:
              "A 7B–8B model in FP16 taking ~16GB VRAM.",
            score: 1,
            feedback:
              "Acceptable and fast, but 4-bit quantization of a stronger 24B–32B model usually delivers dramatically better coding quality in the same VRAM.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Needs stronger ecosystem judgment",
        description:
          "You leaned on raw leaderboard hype or extreme compression without checking licensing, weight safety, or VRAM headroom.",
      },
      acceptable: {
        title: "Solid baseline instincts",
        description:
          "You picked a workable path, though you left either coding capability or compliance checks on the table.",
      },
      strong: {
        title: "Production-ready model selection",
        description:
          "You balanced permissive licensing, safe tensor formats, and realistic 24GB VRAM + KV-cache sizing.",
      },
    },
  },

  "dense-vs-moe": {
    id: "dense-vs-moe",
    eyebrow: "Architecture drill",
    title: "Dense vs. Mixture-of-Experts (MoE) sizing",
    description:
      "Compare how dense and MoE architectures behave across discrete GPUs and unified-memory workstations.",
    competencies: ["architectures", "hardware"],
    steps: [
      {
        prompt: "Step 1: You have a 64GB MacBook Pro (M4 Max, ~546 GB/s) and want fast local coding.",
        context:
          "You are choosing between a 32B dense model (Q4_K_M ~20GB) and a 30B-A3B MoE model (Q4_K_M ~19GB, 3B active parameters per token).",
        options: [
          {
            label:
              "Choose the 30B-A3B MoE when you need much faster decode speed, and benchmark both on your real coding prompts because active params govern tok/s.",
            score: 2,
            feedback:
              "Strong. Reading only ~3B active parameters per token gives MoE models massive decode speedups on memory-bandwidth-limited hardware.",
          },
          {
            label:
              "Assume the 30B-A3B MoE only needs 3B worth of RAM (~2GB) since only 3B parameters are active.",
            score: 0,
            feedback:
              "Weak. All 30B expert weights must still stay resident in RAM/VRAM because the router can select any expert on the next token.",
          },
          {
            label:
              "Pick the 32B dense model blindly because MoE models are always worse at coding.",
            score: 1,
            feedback:
              "Acceptable to prefer dense for certain deep-reasoning tasks, but modern sparse MoE models (like Qwen3-30B-A3B or Coder-Next) are highly competitive.",
          },
        ],
      },
      {
        prompt: "Step 2: Now your team moves to a multi-user server with 1x 24GB GPU and 128GB system RAM.",
        evidence: [
          "You want to serve gpt-oss-120b (MoE, ~120B total / ~5–12B active) or DeepSeek-V3/R1-class MoE.",
        ],
        options: [
          {
            label:
              "Keep hot attention/KV layers on GPU and offload routed MoE experts to system RAM only if single-user latency is acceptable—otherwise use a model that fits fully in VRAM.",
            score: 2,
            feedback:
              "Strong. CPU-offloaded MoE experts are dramatically faster than CPU-offloaded dense models, yet multi-user serving still demands full-VRAM fit.",
          },
          {
            label:
              "Run 10 concurrent users against a CPU-offloaded 120B MoE over PCIe.",
            score: 0,
            feedback:
              "Weak. System RAM bandwidth and PCIe transfers will bottleneck concurrent requests to single-digit tokens per second.",
          },
          {
            label:
              "Enable 4-way tensor parallelism on your single 24GB GPU.",
            score: 0,
            feedback:
              "Weak. Tensor parallelism requires multiple GPUs; it cannot create VRAM out of thin air on one card.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Revisit active vs. total parameters",
        description:
          "Remember: total parameters dictate memory capacity, while active parameters dictate bandwidth read per token.",
      },
      acceptable: {
        title: "Good architectural intuition",
        description:
          "You understand the basic tradeoff, though benchmarking MoE routing speed vs dense depth is key.",
      },
      strong: {
        title: "Sharp architecture judgment",
        description:
          "You correctly separated memory capacity from per-token bandwidth and matched MoE strengths to the hardware.",
      },
    },
  },

  "quantization-tradeoffs": {
    id: "quantization-tradeoffs",
    eyebrow: "Quantization drill",
    title: "Picking the right quantization format and bit-width",
    description:
      "Balance accuracy, VRAM budget, and inference engine compatibility without falling into common quant traps.",
    competencies: ["quantization", "hardware"],
    steps: [
      {
        prompt: "Step 1: You are deploying a 27B coding model on a 24GB GPU with llama.cpp for solo use.",
        options: [
          {
            label:
              "Use an imatrix-calibrated Q4_K_M or Q5_K_M GGUF, leaving ~4–6GB free for KV cache and CUDA buffers.",
            score: 2,
            feedback:
              "Strong. Q4_K_M / Q5_K_M with an importance matrix hits the sweet spot of near-FP16 coding accuracy and generous context headroom.",
          },
          {
            label:
              "Use Q8_0 (~29GB) and spill 6 layers onto CPU RAM.",
            score: 1,
            feedback:
              "Acceptable if maximum precision is required, but spilling layers across PCIe cuts decode speed by 2x–4x.",
          },
          {
            label:
              "Use Q2_K so you can allocate a 128K context window.",
            score: 0,
            feedback:
              "Weak. Below 4 bits on a mid-size 27B model, syntax errors, hallucinated APIs, and broken tool calls spike sharply.",
          },
        ],
      },
      {
        prompt: "Step 2: You migrate the service to a 2x L40S (96GB VRAM) Linux server running vLLM for 20 developers.",
        options: [
          {
            label:
              "Switch to native Safetensors FP8 (or AWQ for 4-bit) instead of GGUF so vLLM uses optimized tensor-core kernels and PagedAttention.",
            score: 2,
            feedback:
              "Strong. vLLM and SGLang are built for Safetensors/FP8/AWQ, unlocking Hopper/Ada FP8 tensor cores and high-concurrency batching.",
          },
          {
            label:
              "Keep using the GGUF file inside vLLM because GGUF is always fastest.",
            score: 0,
            feedback:
              "Weak. GGUF support in vLLM is secondary/experimental and lacks the peak throughput of native FP8/AWQ kernels.",
          },
          {
            label:
              "Convert the model to EXL2 for vLLM.",
            score: 0,
            feedback:
              "Weak. EXL2 is for ExLlamaV2/TabbyAPI, not vLLM.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Watch format-to-engine alignment",
        description:
          "Avoid 2-bit quants on mid-size coding models and match weight formats (GGUF vs FP8/AWQ) to the target engine.",
      },
      acceptable: {
        title: "Workable but suboptimal",
        description:
          "You avoided catastrophic failure, though full-VRAM 4-bit/5-bit or native FP8 serving would perform much better.",
      },
      strong: {
        title: "Optimal quantization strategy",
        description:
          "You matched bit-width, imatrix calibration, and weight format cleanly to both single-user and multi-user hardware.",
      },
    },
  },

  "kv-cache-oom-triage": {
    id: "kv-cache-oom-triage",
    eyebrow: "Performance triage",
    title: "Diagnose a context-length OOM & latency spike",
    description:
      "Your local server runs fine at 4K context, but crashes with CUDA OOM or stalls when users paste 32K–64K logs.",
    competencies: ["context-kv", "inference-engines"],
    steps: [
      {
        prompt: "Step 1: What is the most likely root cause when weights fit (17GB on 24GB GPU) yet 64K requests OOM?",
        evidence: [
          "Model: 27B Q4_K_M (~17GB weights).",
          "KV cache precision: default FP16.",
          "Parallel slots: 4 concurrent slots configured in llama-server.",
        ],
        options: [
          {
            label:
              "Unquantized FP16 KV cache multiplied across 4 parallel slots (each reserving context) exceeded the remaining 7GB VRAM.",
            score: 2,
            feedback:
              "Strong. In llama-server, `-c` is split or multiplied by `--parallel` depending on flags, and FP16 KV cache across 64K tokens easily consumes 8–16GB+.",
          },
          {
            label:
              "The model weights dynamically expanded during inference.",
            score: 0,
            feedback:
              "Weak. Static quantized weights stay fixed in size; activations and KV cache grow with sequence length and concurrency.",
          },
          {
            label:
              "The tokenizer ran out of vocabulary entries at 64K tokens.",
            score: 0,
            feedback:
              "Weak. Vocabulary size is fixed; memory pressure comes from KV cache and attention scratch buffers.",
          },
        ],
      },
      {
        prompt: "Step 2: Which combination safely stabilizes 32K–64K context on that 24GB GPU?",
        options: [
          {
            label:
              "Enable FlashAttention (`-fa on`), quantize KV cache to `q8_0` (`-ctk q8_0 -ctv q8_0`), and size `-c` / `--parallel` to match actual concurrency.",
            score: 2,
            feedback:
              "Strong. FlashAttention + Q8_0 KV cache roughly halves KV memory with negligible quality loss while bounding parallel slot allocation.",
          },
          {
            label:
              "Raise context to 256K (`-c 262144`) without RoPE scaling or FlashAttention.",
            score: 0,
            feedback:
              "Weak. That worsens both OOM crashes and attention collapse.",
          },
          {
            label:
              "Disable GPU offloading (`-ngl 0`) so everything runs in 64GB system RAM.",
            score: 1,
            feedback:
              "Acceptable as an emergency fallback, but it sacrifices 10x+ speed when FlashAttention + KV quantization would keep it on GPU.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Review KV-cache memory math",
        description:
          "KV cache scales with context length, layers/heads, precision (FP16 vs Q8_0), and parallel slots.",
      },
      acceptable: {
        title: "Safe fallback, missed optimization",
        description:
          "You avoided crashing, but GPU-resident FlashAttention + Q8_0 KV cache solves the root problem without killing speed.",
      },
      strong: {
        title: "Exact KV-cache diagnosis",
        description:
          "You identified slot-multiplied FP16 KV growth and applied FlashAttention + Q8_0 KV quantization cleanly.",
      },
    },
  },

  "reasoning-vs-instruct": {
    id: "reasoning-vs-instruct",
    eyebrow: "Workload routing",
    title: "Reasoning models vs. fast instruct models",
    description:
      "Decide when to deploy thinking models (DeepSeek-R1 / Qwen3 thinking / gpt-oss) versus standard instruct models.",
    competencies: ["reasoning-multimodal", "prompting-structured"],
    steps: [
      {
        prompt: "Step 1: You are building an IDE autocomplete + quick commit-message generator (target latency < 1.5s).",
        options: [
          {
            label:
              "Route to a fast non-thinking instruct/coder model (or disable thinking mode) so the model emits the answer immediately without burning 1,000+ `<think>` tokens.",
            score: 2,
            feedback:
              "Strong. Reasoning traces add seconds of latency and token cost that hurt interactive autocomplete and simple formatting.",
          },
          {
            label:
              "Use a deep reasoning model with high reasoning effort for every keystroke.",
            score: 0,
            feedback:
              "Weak. Generating hidden/visible chain-of-thought for boilerplate tasks destroys perceived responsiveness.",
          },
          {
            label:
              "Use a reasoning model and set `max_tokens: 40` to force it to stop thinking.",
            score: 0,
            feedback:
              "Weak. Truncating `max_tokens` mid-`<think>` cuts off the model before it ever reaches the final answer.",
          },
        ],
      },
      {
        prompt: "Step 2: Now the user asks for a multi-file race-condition analysis and architectural refactor plan.",
        options: [
          {
            label:
              "Route to the reasoning model with an adequate `max_tokens` budget (e.g., 4096–8192) and strip `<think>` blocks before storing conversation history.",
            score: 2,
            feedback:
              "Strong. Complex debugging benefits hugely from test-time compute, and stripping prior `<think>` blocks keeps multi-turn context clean.",
          },
          {
            label:
              "Feed all prior `<think>` traces back into every follow-up turn so the model remembers its internal monologue.",
            score: 1,
            feedback:
              "Acceptable for single-turn debugging, but keeping verbose internal traces rapidly fills context and degrades later turns.",
          },
          {
            label:
              "Force temperature = 0 and greedy decoding with a strict JSON schema over the reasoning trace itself.",
            score: 0,
            feedback:
              "Weak. Over-constraining the thinking phase or forcing greedy sampling on R1-style models often causes repetition loops.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Separate thinking from fast-path tasks",
        description:
          "Never truncate reasoning models with tiny max_tokens or pay thinking-token latency on trivial tasks.",
      },
      acceptable: {
        title: "Good routing, watch context hygiene",
        description:
          "You picked the right model class, though pruning old thinking traces keeps multi-turn sessions sharper.",
      },
      strong: {
        title: "Effective hybrid model routing",
        description:
          "You matched fast instruct models to low-latency UX and reserved reasoning budgets for genuinely hard problems.",
      },
    },
  },

  "structured-output-design": {
    id: "structured-output-design",
    eyebrow: "Agent reliability",
    title: "Constrained decoding & tool-calling design",
    description:
      "Design reliable JSON extraction and MCP tool calls without breaking model reasoning.",
    competencies: ["prompting-structured", "reasoning-multimodal"],
    steps: [
      {
        prompt: "Step 1: You need a local model to classify support tickets and extract `{severity, component, summary}`.",
        options: [
          {
            label:
              "Use `response_format` with JSON Schema (or GBNF grammar) and include a brief `reasoning` field before the `severity` enum so the model can think before committing.",
            score: 2,
            feedback:
              "Strong. Schema-constrained decoding guarantees valid JSON, and placing a short reasoning field first prevents premature classification.",
          },
          {
            label:
              "Prompt 'Please output ONLY valid JSON, no markdown' and hope regex parsing works 100% of the time.",
            score: 1,
            feedback:
              "Acceptable for prototypes, but unconstrained models still occasionally wrap output in ```json fences or emit trailing commas.",
          },
          {
            label:
              "Force a rigid 1-field JSON schema `{severity}` with no room for context on complex multi-symptom tickets.",
            score: 0,
            feedback:
              "Weak. Forcing an immediate classification token without prior reasoning lowers accuracy on ambiguous inputs.",
          },
        ],
      },
      {
        prompt: "Step 2: Your local agent has 35 MCP tools attached and keeps picking the wrong tool or hallucinating arguments.",
        options: [
          {
            label:
              "Verify the exact model chat/tool template is active, trim unused tools per task (5–10 focused tools), and write crisp parameter descriptions with enums.",
            score: 2,
            feedback:
              "Strong. Tool-schema bloat confuses attention and wastes context; clean templates + scoped toolsets dramatically raise tool accuracy.",
          },
          {
            label:
              "Increase temperature to 1.2 so the model explores more tool combinations.",
            score: 0,
            feedback:
              "Weak. High temperature increases malformed arguments and erratic tool choices.",
          },
          {
            label:
              "Keep all 35 tools in every prompt and add 'BE VERY CAREFUL' in all caps to the system prompt.",
            score: 0,
            feedback:
              "Weak. All-caps warnings do not fix schema crowding or broken chat templates.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Tighten schema & tool hygiene",
        description:
          "Relying on prompt begging or dumping dozens of tools into context leads to brittle local agents.",
      },
      acceptable: {
        title: "Functional but fragile",
        description:
          "Adding grammar/schema constraints and scoping active tools will make your pipeline far more dependable.",
      },
      strong: {
        title: "Reliable structured & agent design",
        description:
          "You combined schema constraints, reasoning-first field ordering, and clean MCP tool scoping.",
      },
    },
  },

  "rag-vs-long-context": {
    id: "rag-vs-long-context",
    eyebrow: "Retrieval architecture",
    title: "Local RAG vs. stuffing a 128K context window",
    description:
      "Architect a private document Q&A system over 15,000 internal Markdown & PDF engineering docs.",
    competencies: ["rag-retrieval", "context-kv"],
    steps: [
      {
        prompt: "Step 1: Why shouldn't you simply concatenate the top 50 docs (~90K tokens) into every prompt?",
        options: [
          {
            label:
              "Every query would pay huge prefill TTFT, risk context rot ('lost in the middle'), and still miss docs beyond 90K tokens.",
            score: 2,
            feedback:
              "Strong. Even with prefix caching, dynamic per-query doc sets defeat cache reuse and degrade recall in noisy middle spans.",
          },
          {
            label:
              "Because open-weight models cannot accept more than 4,096 tokens.",
            score: 0,
            feedback:
              "Weak. Modern open-weight models support 32K–128K+ contexts; the issue is latency, VRAM, and retrieval precision.",
          },
          {
            label:
              "It works fine if you only have one user and a fast GPU.",
            score: 1,
            feedback:
              "Acceptable for a single small repo, but 15,000 docs won't fit in 128K anyway, so retrieval is mandatory.",
          },
        ],
      },
      {
        prompt: "Step 2: Users complain vector search misses exact error codes like `ERR_NVLINK_CRC_04`.",
        options: [
          {
            label:
              "Add hybrid search (BM25 lexical + dense embeddings) followed by a local cross-encoder reranker over the top 20–30 candidates.",
            score: 2,
            feedback:
              "Strong. BM25 nails exact identifiers while embeddings capture semantics, and a cross-encoder reranker sharpens the final top-5 chunks.",
          },
          {
            label:
              "Increase `top_k` from 5 to 60 dense vector chunks without reranking.",
            score: 1,
            feedback:
              "Acceptable as a quick test, but flooding the prompt with 60 noisy chunks hurts answer focus and doesn't fix exact-match misses.",
          },
          {
            label:
              "Switch from 4-bit to FP16 on the generator LLM.",
            score: 0,
            feedback:
              "Weak. Changing generator precision does not fix upstream retrieval misses.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Focus on retrieval quality first",
        description:
          "Generator upgrades cannot recover facts that upstream chunking and vector-only search never retrieved.",
      },
      acceptable: {
        title: "Reasonable start, needs hybrid precision",
        description:
          "Pairing BM25 with a compact reranker will solve exact-match misses cleanly.",
      },
      strong: {
        title: "Production local RAG architecture",
        description:
          "You balanced prefill latency, context hygiene, hybrid search, and cross-encoder reranking.",
      },
    },
  },

  "finetune-vs-rag": {
    id: "finetune-vs-rag",
    eyebrow: "Adaptation strategy",
    title: "Prompting vs. RAG vs. QLoRA fine-tuning",
    description:
      "Decide when fine-tuning actually helps—and when it is the wrong tool for the job.",
    competencies: ["fine-tuning", "rag-retrieval"],
    steps: [
      {
        prompt: "Step 1: A team wants the local LLM to answer questions about daily-changing internal Jira tickets.",
        options: [
          {
            label:
              "Use RAG + tool calling against the live Jira index; do not fine-tune for rapidly changing factual knowledge.",
            score: 2,
            feedback:
              "Strong. Fine-tuning bakes static patterns into weights and goes stale immediately on live operational data.",
          },
          {
            label:
              "Run a nightly QLoRA fine-tune on all Jira tickets so the model memorizes them.",
            score: 0,
            feedback:
              "Weak. Models hallucinate memorized facts easily, and nightly retraining is expensive, brittle, and lacks access control.",
          },
          {
            label:
              "Fine-tune the embedding model on Jira tickets and skip retrieval.",
            score: 0,
            feedback:
              "Weak. An embedding model generates vectors, not answers; you still need retrieval + generation.",
          },
        ],
      },
      {
        prompt: "Step 2: Now the team wants a 7B/8B local model to emit a proprietary DSL format with 99% consistency at low latency.",
        options: [
          {
            label:
              "Curate 500–2,000 clean input/output pairs, run QLoRA SFT (optionally followed by DPO/GRPO on edge cases), and pair with grammar constraints.",
            score: 2,
            feedback:
              "Strong. Teaching a compact model a specialized style, DSL, or behavior pattern is exactly where QLoRA shines.",
          },
          {
            label:
              "Stuff 40 pages of few-shot DSL examples into every prompt forever.",
            score: 1,
            feedback:
              "Acceptable early on while validating the task, but fine-tuning cuts prompt tokens, TTFT, and format drift.",
          },
          {
            label:
              "Train from scratch on 500 examples.",
            score: 0,
            feedback:
              "Weak. Pretraining from scratch requires massive corpora and compute; adapt an existing open-weight base/instruct model.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Separate knowledge from behavior",
        description:
          "Use RAG for fresh/private facts and fine-tuning (LoRA/QLoRA) for style, format, and domain behavior.",
      },
      acceptable: {
        title: "Good intuition, watch token overhead",
        description:
          "Few-shot prompting is a great prototype, while QLoRA locks in compact, low-latency behavior.",
      },
      strong: {
        title: "Clear adaptation judgment",
        description:
          "You chose RAG for dynamic facts and QLoRA + post-training for compact behavioral specialization.",
      },
    },
  },

  "eval-quant-regression": {
    id: "eval-quant-regression",
    eyebrow: "Evaluation drill",
    title: "Catching silent quantization & template regressions",
    description:
      "A newly quantized 4-bit model has nearly identical WikiText perplexity, yet users report broken tool calls.",
    competencies: ["evaluation", "quantization"],
    steps: [
      {
        prompt: "Step 1: Why did perplexity look fine while JSON tool calling broke?",
        options: [
          {
            label:
              "Perplexity measures average next-token likelihood on prose; it misses rare structural tokens, chat-template bugs, and multi-step tool-calling accuracy.",
            score: 2,
            feedback:
              "Strong. Quantization or template mismatches often damage rare special tokens, stop tokens, and strict schema adherence first.",
          },
          {
            label:
              "Perplexity only works on Python code, not English.",
            score: 0,
            feedback:
              "Weak. Perplexity works on any text corpus, it just doesn't measure task-level instruction or tool execution.",
          },
          {
            label:
              "The GPU is overheating and flipping bits in JSON keys.",
            score: 0,
            feedback:
              "Weak. Hardware bit-flips are far rarer than missing imatrix calibration or a broken Jinja chat template.",
          },
        ],
      },
      {
        prompt: "Step 2: What should your local evaluation gate check before promoting a quant or engine upgrade?",
        options: [
          {
            label:
              "Run a golden task suite covering JSON/tool-call schema validity, coding unit-test pass rate, needle-in-haystack at target context, and `llama-bench` PP/TG speed.",
            score: 2,
            feedback:
              "Strong. Task-specific evals + long-context recall + throughput/latency benchmarks catch real regressions before users do.",
          },
          {
            label:
              "Ask the model 'Write a haiku about GPUs' and check if it sounds coherent.",
            score: 0,
            feedback:
              "Weak. Vibe checks miss subtle regressions in tool arguments, refusal rates, and 32K+ context recall.",
          },
          {
            label:
              "Only run MMLU multiple-choice trivia.",
            score: 1,
            feedback:
              "Acceptable as one signal, but multiple-choice trivia poorly predicts coding, tool calling, or long-context reliability.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Move beyond vibe checks & raw perplexity",
        description:
          "Evaluate the exact behaviors your users rely on: tool schemas, code execution, and long-context recall.",
      },
      acceptable: {
        title: "Partial coverage",
        description:
          "Add task-level tool/code checks and throughput benchmarks to catch production regressions reliably.",
      },
      strong: {
        title: "Rigorous local eval discipline",
        description:
          "You paired golden task suites with context-recall and speed benchmarks.",
      },
    },
  },

  "capstone-local-deployment": {
    id: "capstone-local-deployment",
    eyebrow: "Capstone simulation",
    title: "Ship a private team-shared local AI gateway",
    description:
      "Design and harden an internal local LLM service for 15 engineers handling proprietary source code.",
    competencies: ["security-ops", "inference-engines", "hardware"],
    steps: [
      {
        prompt: "Step 1: Which serving architecture fits 15 concurrent engineers on a 2x 48GB GPU Linux box?",
        options: [
          {
            label:
              "Run vLLM or SGLang with FP8/AWQ weights, prefix caching enabled, tensor parallelism across both GPUs, and an authenticated reverse proxy (TLS + API keys).",
            score: 2,
            feedback:
              "Strong. Continuous batching, prefix caching, and authenticated TLS proxy give 15 engineers fast, safe, multi-tenant access.",
          },
          {
            label:
              "Bind `llama-server --host 0.0.0.0` directly on port 8080 with no auth so everyone can hit it.",
            score: 0,
            feedback:
              "Weak. Unauthenticated `0.0.0.0` binding exposes internal inference, metrics, and potentially model-load endpoints on the network.",
          },
          {
            label:
              "Ask all 15 engineers to SSH in and launch separate Ollama processes on the same GPUs.",
            score: 0,
            feedback:
              "Weak. Duplicate model copies will immediately OOM the GPUs and create operational chaos.",
          },
        ],
      },
      {
        prompt: "Step 2: Security asks how you prevent prompt-injection or accidental data exfiltration from local agents.",
        options: [
          {
            label:
              "Run MCP/tool sandboxes with least-privilege read scopes, require user confirmation for destructive/network actions, log request metadata (not raw secrets), and block outbound egress from the inference container.",
            score: 2,
            feedback:
              "Strong. Network-isolating the inference engine and sandboxing tool execution contains both supply-chain and prompt-injection blast radius.",
          },
          {
            label:
              "Tell engineers not to paste sensitive code into the internal private LLM.",
            score: 1,
            feedback:
              "Acceptable policy reminder, but technical controls (egress blocking, auth, tool sandboxing) are what actually enforce security.",
          },
          {
            label:
              "Disable HTTPS because the server is on the corporate LAN.",
            score: 0,
            feedback:
              "Weak. Internal LAN traffic carrying proprietary code and API keys should still use TLS.",
          },
        ],
      },
      {
        prompt: "Step 3: Two weeks after launch, users report afternoon slowdowns. What metrics do you inspect first?",
        options: [
          {
            label:
              "Check Prometheus `/metrics`: KV-cache utilization %, request queue depth, TTFT vs ITL/TPOT percentiles, and GPU VRAM/temperature.",
            score: 2,
            feedback:
              "Strong. Watching KV-cache saturation and queue depth immediately reveals whether you are prefill-bound, memory-bound, or thermally throttled.",
          },
          {
            label:
              "Reboot the server every afternoon on a cron job.",
            score: 0,
            feedback:
              "Weak. Blind reboots drop active streams and hide capacity or KV-cache sizing issues.",
          },
          {
            label:
              "Look only at CPU utilization in `top`.",
            score: 0,
            feedback:
              "Weak. GPU inference bottlenecks rarely show up as high host CPU utilization.",
          },
        ],
      },
    ],
    rubric: {
      weak: {
        title: "Harden serving, auth, and telemetry",
        description:
          "Team-shared local AI needs multi-user batching, TLS + auth, egress isolation, and KV/latency metrics.",
      },
      acceptable: {
        title: "Good core choices, add defense-in-depth",
        description:
          "Pair your serving setup with strict network egress controls and Prometheus KV-cache observability.",
      },
      strong: {
        title: "Production-grade local AI platform",
        description:
          "You combined continuous-batching serving, least-privilege agent sandboxing, TLS/auth, and actionable telemetry.",
      },
    },
  },
};

export const commandDrills: Record<string, CommandDrillConfig> = {
  "cmd-gpu-diagnostics": {
    id: "cmd-gpu-diagnostics",
    eyebrow: "Command drill",
    title: "Inspect GPU VRAM, compute capability & topology",
    scenario:
      "Before downloading a 32B model or enabling FP8, you need to verify exact free VRAM, GPU architecture/compute capability, and multi-GPU interconnect on a Linux host.",
    goal: "Pick the command that surfaces GPU name, compute capability, free/total VRAM, and interconnect topology cleanly.",
    competencies: ["hardware"],
    options: [
      {
        command:
          "nvidia-smi --query-gpu=name,compute_cap,memory.total,memory.free --format=csv && nvidia-smi topo -m",
        score: 2,
        feedback:
          "Strong. Querying `compute_cap` confirms FP8/BF16 support (e.g., 8.9/9.0), `memory.free` shows real headroom, and `topo -m` reveals NVLink vs PCIe.",
      },
      {
        command: "lscpu | grep -i avx && free -h",
        score: 1,
        feedback:
          "Acceptable for CPU-only offload planning, but it tells you nothing about GPU VRAM or CUDA compute capability.",
      },
      {
        command: "nvidia-smi -L",
        score: 0,
        feedback:
          "Weak. `-L` only lists GPU names and UUIDs without free memory, compute capability, or PCIe/NVLink topology.",
      },
    ],
    rubric: {
      weak: {
        title: "Need deeper hardware visibility",
        description: "Check free VRAM, compute capability, and topology before sizing models.",
      },
      acceptable: {
        title: "Useful for CPU, incomplete for GPU",
        description: "Include `nvidia-smi --query-gpu` and `topo -m` when planning GPU inference.",
      },
      strong: {
        title: "Complete pre-flight hardware check",
        description: "You gathered exact VRAM headroom, architecture capability, and interconnect layout.",
      },
    },
  },

  "cmd-gguf-quant": {
    id: "cmd-gguf-quant",
    eyebrow: "Command drill",
    title: "Quantize a GGUF model with an importance matrix",
    scenario:
      "You converted a 27B Safetensors model to `model-bf16.gguf` and generated `calibration.imatrix`. You want the best 4-bit GGUF balance for coding.",
    goal: "Select the command that produces an imatrix-guided Q4_K_M GGUF.",
    competencies: ["quantization"],
    options: [
      {
        command:
          "llama-quantize --imatrix calibration.imatrix model-bf16.gguf model-Q4_K_M.gguf Q4_K_M",
        score: 2,
        feedback:
          "Strong. Passing `--imatrix` guides `llama-quantize` to protect sensitive weights while producing a fast, widely compatible `Q4_K_M` file.",
      },
      {
        command: "llama-quantize model-bf16.gguf model-Q4_K_M.gguf Q4_K_M",
        score: 1,
        feedback:
          "Acceptable and functional, though skipping `--imatrix` leaves free accuracy on the table.",
      },
      {
        command: "llama-quantize model-bf16.gguf model-Q2_K.gguf Q2_K",
        score: 0,
        feedback:
          "Weak. Dropping to `Q2_K` without imatrix heavily degrades coding and reasoning accuracy.",
      },
    ],
    rubric: {
      weak: {
        title: "Avoid aggressive uncalibrated 2-bit quants",
        description: "For coding and reasoning, target 4-bit+ with imatrix calibration.",
      },
      acceptable: {
        title: "Works, but missed imatrix quality boost",
        description: "Always pass `--imatrix` when you already have a calibration matrix.",
      },
      strong: {
        title: "Clean imatrix quantization",
        description: "You generated an accuracy-preserving Q4_K_M GGUF with importance weighting.",
      },
    },
  },

  "cmd-engine-launch": {
    id: "cmd-engine-launch",
    eyebrow: "Command drill",
    title: "Launch a multi-user vLLM server safely",
    scenario:
      "You are serving `Qwen/Qwen3-32B-FP8` on 2x 48GB GPUs for a developer team using vLLM's OpenAI-compatible server.",
    goal: "Choose the launch command configured for tensor parallelism, prefix caching, and bounded context memory.",
    competencies: ["inference-engines", "security-ops"],
    options: [
      {
        command:
          "vllm serve Qwen/Qwen3-32B-FP8 --tensor-parallel-size 2 --enable-prefix-caching --max-model-len 32768 --gpu-memory-utilization 0.90",
        score: 2,
        feedback:
          "Strong. Tensor parallelism splits weights across 2 GPUs, `--enable-prefix-caching` speeds up shared system prompts, and `--max-model-len` + `0.90` keep KV allocation safe.",
      },
      {
        command: "vllm serve Qwen/Qwen3-32B-FP8 --gpu-memory-utilization 1.0",
        score: 0,
        feedback:
          "Weak. `1.0` leaves zero headroom for CUDA/NCCL buffers (risking OOM), and omits TP across your 2 GPUs.",
      },
      {
        command: "ollama run qwen3:32b",
        score: 1,
        feedback:
          "Acceptable for quick solo CLI testing, but it doesn't use vLLM's multi-user PagedAttention/FP8 serving stack.",
      },
    ],
    rubric: {
      weak: {
        title: "Watch GPU memory headroom and parallelism",
        description: "Never set `--gpu-memory-utilization 1.0` in production, and match TP to GPU count.",
      },
      acceptable: {
        title: "Solo-friendly, not multi-tenant",
        description: "Use vLLM or SGLang with prefix caching and TP for team-wide serving.",
      },
      strong: {
        title: "Production vLLM configuration",
        description: "You enabled TP=2, prefix caching, bounded context, and safe VRAM headroom.",
      },
    },
  },

  "cmd-llama-server-tuning": {
    id: "cmd-llama-server-tuning",
    eyebrow: "Command drill",
    title: "Tune llama-server for long-context GPU efficiency",
    scenario:
      "You are running a 27B Q4_K_M GGUF on a 24GB GPU and want full GPU offload, 32K context, FlashAttention, and quantized KV cache.",
    goal: "Select the `llama-server` command with the right flags.",
    competencies: ["context-kv", "inference-engines"],
    options: [
      {
        command:
          "llama-server -m model-Q4_K_M.gguf -ngl 99 -c 32768 -fa on -ctk q8_0 -ctv q8_0 --host 127.0.0.1 --port 8080",
        score: 2,
        feedback:
          "Strong. `-ngl 99` offloads all layers, `-fa on` enables FlashAttention, `-ctk q8_0 -ctv q8_0` halves KV cache VRAM, and `127.0.0.1` keeps it local.",
      },
      {
        command: "llama-server -m model-Q4_K_M.gguf -c 32768 --host 0.0.0.0",
        score: 0,
        feedback:
          "Weak. Omitting `-ngl` defaults to CPU or partial offload depending on build, omits FlashAttention/KV quant, and exposes port 8080 on `0.0.0.0`.",
      },
      {
        command: "llama-server -m model-Q4_K_M.gguf -ngl 99 -c 32768",
        score: 1,
        feedback:
          "Acceptable for basic GPU inference, though adding `-fa on -ctk q8_0 -ctv q8_0` saves significant KV VRAM at 32K context.",
      },
    ],
    rubric: {
      weak: {
        title: "Missing GPU offload and network binding hygiene",
        description: "Explicitly set `-ngl 99`, FlashAttention, KV quantization, and loopback binding.",
      },
      acceptable: {
        title: "Functional, could save much more VRAM",
        description: "Enable FlashAttention and `q8_0` KV cache for 32K+ contexts on 24GB cards.",
      },
      strong: {
        title: "Tuned local llama-server launch",
        description: "You combined full GPU offload, FlashAttention, quantized KV cache, and safe local binding.",
      },
    },
  },

  "cmd-openai-api-tools": {
    id: "cmd-openai-api-tools",
    eyebrow: "Command drill",
    title: "Test an OpenAI-compatible local endpoint with structured JSON",
    scenario:
      "You want to verify that your local server on `localhost:8080` enforces JSON Schema output rather than free-form markdown.",
    goal: "Pick the `curl` request that tests `/v1/chat/completions` with `response_format`.",
    competencies: ["prompting-structured"],
    options: [
      {
        command:
          'curl -s http://127.0.0.1:8080/v1/chat/completions -H "Content-Type: application/json" -d \'{"model":"local","messages":[{"role":"user","content":"Classify: disk full"}],"response_format":{"type":"json_schema","json_schema":{"name":"triage","strict":true,"schema":{"type":"object","properties":{"severity":{"type":"string","enum":["low","high"]}},"required":["severity"],"additionalProperties":false}}}}\'',
        score: 2,
        feedback:
          "Strong. Using `response_format` with `type: json_schema` and `strict: true` exercises grammar-constrained decoding end-to-end.",
      },
      {
        command:
          'curl -s http://127.0.0.1:8080/v1/chat/completions -H "Content-Type: application/json" -d \'{"model":"local","messages":[{"role":"user","content":"Return JSON: disk full"}]}\'',
        score: 1,
        feedback:
          "Acceptable to test basic chat completions, but it doesn't verify schema-constrained decoding.",
      },
      {
        command:
          'curl -s http://127.0.0.1:8080/v1/embeddings -d \'{"input":"disk full"}\'',
        score: 0,
        feedback:
          "Weak. `/v1/embeddings` returns vector floats, not structured chat completions.",
      },
    ],
    rubric: {
      weak: {
        title: "Check endpoint path and payload",
        description: "Use `/v1/chat/completions` with `response_format` to test structured JSON generation.",
      },
      acceptable: {
        title: "Connectivity tested, schema unverified",
        description: "Pass an explicit `json_schema` in `response_format` to validate constrained decoding.",
      },
      strong: {
        title: "Complete structured-output smoke test",
        description: "You tested OpenAI-compatible schema enforcement directly against the local API.",
      },
    },
  },

  "cmd-lora-workflow": {
    id: "cmd-lora-workflow",
    eyebrow: "Command drill",
    title: "Serve a LoRA adapter without duplicating base weights",
    scenario:
      "You trained a lightweight LoRA adapter (`sql-helper-lora.gguf`) for your base `qwen3-14b-Q4_K_M.gguf` model and want to test it in `llama-server`.",
    goal: "Choose the command that attaches the LoRA adapter cleanly on top of the base model.",
    competencies: ["fine-tuning", "inference-engines"],
    options: [
      {
        command:
          "llama-server -m qwen3-14b-Q4_K_M.gguf --lora sql-helper-lora.gguf -ngl 99 -c 16384",
        score: 2,
        feedback:
          "Strong. Passing `--lora` applies your trained adapter dynamically at runtime without duplicating the full base weights on disk.",
      },
      {
        command: "llama-server -m sql-helper-lora.gguf -ngl 99",
        score: 0,
        feedback:
          "Weak. A LoRA file only contains small low-rank delta matrices, not the full base model weights.",
      },
      {
        command:
          "llama-server -m qwen3-14b-Q4_K_M.gguf --mmproj sql-helper-lora.gguf -ngl 99",
        score: 0,
        feedback:
          "Weak. `--mmproj` is for multimodal vision/audio projectors, not LoRA adapters.",
      },
    ],
    rubric: {
      weak: {
        title: "Remember LoRA is a delta, not a standalone model",
        description: "Always load the base model with `-m` and attach the adapter via `--lora` (or merge first).",
      },
      acceptable: {
        title: "Close",
        description: "Verify the exact adapter flag for your serving engine.",
      },
      strong: {
        title: "Clean LoRA serving",
        description: "You attached the LoRA adapter on top of the quantized base model cleanly.",
      },
    },
  },

  "cmd-benchmark-throughput": {
    id: "cmd-benchmark-throughput",
    eyebrow: "Command drill",
    title: "Benchmark prefill vs. decode speed cleanly",
    scenario:
      "You want an apples-to-apples measurement of prompt processing (`pp512`) and token generation (`tg128`) comparing FlashAttention off vs. on.",
    goal: "Select the command that benchmarks both prefill and decode across `-fa 0` and `-fa 1`.",
    competencies: ["evaluation", "hardware"],
    options: [
      {
        command: "llama-bench -m model-Q4_K_M.gguf -p 512 -n 128 -fa 0,1 -r 5",
        score: 2,
        feedback:
          "Strong. `llama-bench` isolates prefill (`-p 512`) and decode (`-n 128`), sweeps `-fa 0,1`, and averages over 5 runs (`-r 5`).",
      },
      {
        command: 'time llama-cli -m model-Q4_K_M.gguf -p "Hello" -n 128',
        score: 1,
        feedback:
          "Acceptable as a rough sanity check, but `time` includes model load/mmap overhead and only tests a tiny 1-token prompt.",
      },
      {
        command: "nvidia-smi dmon -s u",
        score: 0,
        feedback:
          "Weak. `dmon` monitors utilization percentages, not tokens per second for prefill vs decode.",
      },
    ],
    rubric: {
      weak: {
        title: "Measure tokens/sec directly",
        description: "GPU utilization % alone does not tell you TTFT or tok/s.",
      },
      acceptable: {
        title: "Noisy measurement",
        description: "Use `llama-bench` to exclude model load time and sweep flags systematically.",
      },
      strong: {
        title: "Reproducible local benchmarking",
        description: "You isolated prefill and decode throughput across repeated runs.",
      },
    },
  },
};

export const practicePrompts: PracticePrompt[] = [
  {
    category: "Architecture & Sizing",
    title: "Size a 24GB workstation vs. a 64GB unified-memory laptop",
    prompt:
      "You have $2,500 to pick hardware for a solo developer running local coding agents (32K context). Compare a desktop with a 24GB discrete GPU against a 64GB unified-memory laptop.",
    hints: [
      "Compare memory bandwidth (GB/s) vs total addressable capacity (GB).",
      "Consider which model sizes fit in 24GB with a 32K KV cache vs 64GB unified memory.",
      "Factor in MoE active-parameter behavior on unified memory.",
    ],
    strongAnswer: [
      "The 24GB discrete GPU (~1,000 GB/s) delivers roughly 2x faster decode on 14B–32B 4-bit models and much faster long-prompt prefill.",
      "The 64GB unified-memory laptop (~400–550 GB/s) cannot match discrete prefill compute, but can host 70B+ dense or 120B-class MoE models that won't fit in 24GB.",
      "On unified memory, sparse MoE models (like 30B-A3B or 120B-A12B) shine because low active parameters reduce bandwidth pressure.",
    ],
  },
  {
    category: "Architecture & Sizing",
    title: "Design a dual-model local routing stack",
    prompt:
      "Your local coding assistant feels sluggish when using a 32B reasoning model for everything, yet a 7B model makes too many logic mistakes. Design a two-tier local setup.",
    hints: [
      "Separate high-frequency/low-latency tasks from deep architectural reasoning.",
      "Think about how VRAM or multi-model residency works.",
    ],
    strongAnswer: [
      "Route autocomplete, commit summaries, and simple classification to a fast 7B–14B instruct model or 30B-A3B MoE.",
      "Route multi-file debugging, test generation, and planning to a 27B–32B reasoning/coder model with an explicit thinking token budget.",
      "Use an OpenAI-compatible router or model-alias config so client tools select `fast` vs `deep` seamlessly.",
    ],
  },
  {
    category: "Architecture & Sizing",
    title: "Choose between 128K long context and Hybrid Local RAG",
    prompt:
      "A team wants to query 4,000 internal Markdown runbooks locally. Should you stuff docs into a 128K context window or build a local RAG pipeline?",
    hints: [
      "Estimate total tokens across 4,000 runbooks.",
      "Consider TTFT, context rot, and exact keyword matches (error codes, hostnames).",
    ],
    strongAnswer: [
      "4,000 runbooks easily exceed 128K tokens, so retrieval is mandatory.",
      "Combine BM25 lexical search + local dense embeddings (hybrid search) and a small cross-encoder reranker to pass only the top 5–8 clean chunks.",
      "Optionally cache the shared system prompt prefix while keeping retrieved chunks concise to protect TTFT.",
    ],
  },
  {
    category: "Debugging & Performance",
    title: "Triage a 4 tok/s local model that should run at 45 tok/s",
    prompt:
      "A colleague downloaded a 27B GGUF model on a 24GB RTX 4090 and is getting 4 tok/s. Walk through how you diagnose and fix it.",
    hints: [
      "Check how many layers actually landed on GPU vs CPU.",
      "Check quant size (e.g., Q8_0 vs Q4_K_M) and KV-cache size.",
    ],
    strongAnswer: [
      "Inspect startup logs for `offloaded X/Y layers to GPU`—partial CPU offload over PCIe is the #1 cause of single-digit tok/s.",
      "Verify they didn't pull Q8_0 (~29GB) or set a huge FP16 KV cache (`-c 65536`) that forced layers back to system RAM.",
      "Switch to `Q4_K_M`, enable `-fa on -ctk q8_0 -ctv q8_0`, and confirm `nvidia-smi` shows the process resident in VRAM.",
    ],
  },
  {
    category: "Debugging & Performance",
    title: "Fix broken JSON & repeated tool calls after quantization",
    prompt:
      "After switching from BF16 to a 4-bit quant, your local agent occasionally loops on tool calls or emits malformed JSON.",
    hints: [
      "Check both the quantization method (naive vs imatrix/AWQ) and chat-template / sampling settings.",
    ],
    strongAnswer: [
      "Verify the exact Jinja chat template and stop tokens are preserved in the GGUF/tokenizer config.",
      "Prefer imatrix-calibrated Q4_K_M/Q5_K_M or AWQ/FP8 over uncalibrated low-bit quants.",
      "Enable `response_format` / GBNF grammar for JSON extraction and tune `repeat_penalty` / `min_p` conservatively.",
    ],
  },
  {
    category: "Debugging & Performance",
    title: "Eliminate multi-turn prefill stalls in an agent loop",
    prompt:
      "Your local coding agent sends a 12K-token system prompt + tool schema on every turn, causing a 6-second pause before each response.",
    hints: [
      "Think about KV-cache reuse across turns.",
      "Think about chunked prefill and prompt stability.",
    ],
    strongAnswer: [
      "Enable prefix caching (vLLM `--enable-prefix-caching`, SGLang RadixAttention, or llama.cpp prompt slot caching).",
      "Keep the system prompt and tool definitions byte-for-byte identical at the top of the prompt so the prefix hash hits every turn.",
      "Prune old `<think>` blocks and giant stale tool outputs from intermediate turns.",
    ],
  },
  {
    category: "Deployment & Safety",
    title: "Harden a shared local inference server for a 20-person team",
    prompt:
      "Your team wants to replace external cloud API calls with an internal GPU server running vLLM. What security and ops guardrails do you put in place?",
    hints: [
      "Think about network binding, auth, TLS, model provenance, and observability.",
    ],
    strongAnswer: [
      "Bind the inference engine to loopback/private network behind a TLS reverse proxy with per-user API keys and rate limits.",
      "Block outbound internet egress from the inference container and verify model SHA256 hashes / Safetensors format before loading.",
      "Expose Prometheus `/metrics` to alert on KV-cache saturation, queue depth, TTFT/ITL regressions, and GPU thermals.",
    ],
  },
  {
    category: "Deployment & Safety",
    title: "Sandbox a local MCP coding agent",
    prompt:
      "You are connecting a local LLM to filesystem, git, and shell MCP servers. How do you limit prompt-injection blast radius?",
    hints: [
      "Assume untrusted repo READMEs or web pages could contain adversarial instructions.",
    ],
    strongAnswer: [
      "Scope filesystem/git MCP servers to the specific workspace directory with read-only defaults where possible.",
      "Require explicit human approval before running destructive shell commands, pushing git branches, or accessing credentials.",
      "Strip sensitive `.env` / SSH key paths from agent read access entirely.",
    ],
  },
  {
    category: "Deployment & Safety",
    title: "Decide when to QLoRA fine-tune vs. stay with RAG + prompting",
    prompt:
      "Leadership asks to 'fine-tune a local model on all company Confluence docs.' How do you respond with a practical engineering plan?",
    hints: [
      "Distinguish knowledge injection/freshness/ACLs from format/tone adaptation.",
    ],
    strongAnswer: [
      "Explain that fine-tuning does not reliably store mutable facts or enforce document-level permissions; build a permission-aware hybrid RAG pipeline first.",
      "Reserve QLoRA fine-tuning for teaching a compact model consistent internal DSL syntax, routing formats, or domain tone once evals show prompting + RAG hit a ceiling.",
    ],
  },
];
