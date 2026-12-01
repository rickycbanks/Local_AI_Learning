"use client";

import { useState } from "react";

interface EngineRow {
  dimension: string;
  "llama.cpp / Ollama": string;
  vLLM: string;
  SGLang: string;
  "MLX (Apple Silicon)": string;
}

const engineData: EngineRow[] = [
  {
    dimension: "Primary Weight Format",
    "llama.cpp / Ollama": "GGUF (Q4_K_M, IQ4_XS, Q8_0, BF16)",
    vLLM: "Safetensors (BF16, FP8, AWQ, GPTQ)",
    SGLang: "Safetensors (BF16, FP8, AWQ)",
    "MLX (Apple Silicon)": "MLX Safetensors (4-bit / 8-bit / BF16)",
  },
  {
    dimension: "Hardware Sweet Spot",
    "llama.cpp / Ollama": "CPUs, consumer NVIDIA/AMD GPUs, mixed CPU+GPU offload",
    vLLM: "Linux NVIDIA/AMD data-center & workstation GPUs",
    SGLang: "NVIDIA/AMD multi-GPU & high-throughput servers",
    "MLX (Apple Silicon)": "M1–M4 Macs with unified memory",
  },
  {
    dimension: "KV Cache & Memory Tech",
    "llama.cpp / Ollama": "FlashAttention + quantized KV (-ctk q8_0 / q4_0)",
    vLLM: "PagedAttention + FP8 KV cache + chunked prefill",
    SGLang: "RadixAttention tree-based prefix KV reuse",
    "MLX (Apple Silicon)": "Zero-copy unified memory + quantized KV",
  },
  {
    dimension: "Concurrency & Batching",
    "llama.cpp / Ollama": "Slot-based parallel requests (best for 1–4 users)",
    vLLM: "Continuous batching built for dozens of concurrent users",
    SGLang: "Continuous batching + fast multi-turn agent scheduling",
    "MLX (Apple Silicon)": "Optimized for solo local interactive workloads",
  },
  {
    dimension: "Structured Output & Tools",
    "llama.cpp / Ollama": "Native GBNF grammar + OpenAI json_schema & tools",
    vLLM: "Guided decoding (xgrammar / outlines) + tool parsers",
    SGLang: "Compressed FSM regex/JSON jumps (very low overhead)",
    "MLX (Apple Silicon)": "OpenAI-compatible server + Python/outlines integration",
  },
  {
    dimension: "Best Fit Workload",
    "llama.cpp / Ollama": "Desktop coding, edge devices, partial GPU offload",
    vLLM: "Team-shared API gateways & production multi-tenant serving",
    SGLang: "Multi-turn agents, RAG with shared prefixes, strict JSON",
    "MLX (Apple Silicon)": "Peak MacBook/Mac Studio local speed & LoRA tuning",
  },
];

const stacks = [
  "llama.cpp / Ollama",
  "vLLM",
  "SGLang",
  "MLX (Apple Silicon)",
] as const;

export default function InferenceStackReference() {
  const [activeStack, setActiveStack] =
    useState<(typeof stacks)[number]>("llama.cpp / Ollama");

  return (
    <div className="my-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm not-prose bg-white dark:bg-black">
      <div className="p-6 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Local Inference Stack Matrix
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            Compare runtime strengths across hardware targets and workloads.
          </p>
        </div>

        <div className="flex flex-wrap bg-zinc-200 dark:bg-zinc-800 p-1 rounded-xl gap-1">
          {stacks.map((stack) => (
            <button
              key={stack}
              type="button"
              onClick={() => setActiveStack(stack)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeStack === stack
                  ? "bg-white dark:bg-zinc-700 text-blue-600 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {stack}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {engineData.map((row) => (
          <div
            key={row.dimension}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 sm:w-56 shrink-0">
              {row.dimension}
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 sm:text-right">
              {row[activeStack]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
