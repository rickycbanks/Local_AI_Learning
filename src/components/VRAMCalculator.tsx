"use client";

import { useMemo, useState } from "react";

interface ModelPreset {
  label: string;
  totalParamsB: number;
  activeParamsB: number;
}

interface HardwarePreset {
  label: string;
  vramGB: number;
  bandwidthGBs: number;
}

const modelPresets: ModelPreset[] = [
  { label: "Gemma 12B (Dense)", totalParamsB: 12, activeParamsB: 12 },
  { label: "Qwen3 27B (Dense)", totalParamsB: 27, activeParamsB: 27 },
  { label: "Qwen3 30B-A3B (MoE)", totalParamsB: 30, activeParamsB: 3.3 },
  { label: "Llama 70B (Dense)", totalParamsB: 70, activeParamsB: 70 },
  { label: "gpt-oss 120B (MoE)", totalParamsB: 120, activeParamsB: 5.1 },
];

const quantOptions = [
  { label: "FP16 / BF16 (16.0 bpw)", bpw: 16.0 },
  { label: "FP8 / Q8_0 (8.5 bpw)", bpw: 8.5 },
  { label: "Q6_K (6.6 bpw)", bpw: 6.6 },
  { label: "Q5_K_M (5.7 bpw)", bpw: 5.7 },
  { label: "Q4_K_M / AWQ (4.85 bpw)", bpw: 4.85 },
  { label: "IQ4_XS (4.25 bpw)", bpw: 4.25 },
  { label: "Q3_K_M (3.9 bpw)", bpw: 3.9 },
];

const contextOptions = [4096, 8192, 16384, 32768, 65536, 131072];

const kvPrecisionOptions = [
  { label: "FP16 (16-bit)", bytesFactor: 1.0 },
  { label: "Q8_0 (8-bit)", bytesFactor: 0.5 },
  { label: "Q4_0 (4-bit)", bytesFactor: 0.25 },
];

const hardwarePresets: HardwarePreset[] = [
  { label: "RTX 4060 Ti 16GB", vramGB: 16, bandwidthGBs: 288 },
  { label: "RTX 3090 / 4090 24GB", vramGB: 24, bandwidthGBs: 1008 },
  { label: "RTX 5090 32GB", vramGB: 32, bandwidthGBs: 1792 },
  { label: "MacBook M4 Max 64GB", vramGB: 64, bandwidthGBs: 546 },
  { label: "Mac Studio Ultra 192GB", vramGB: 192, bandwidthGBs: 800 },
  { label: "Dual 24GB GPUs (48GB)", vramGB: 48, bandwidthGBs: 1008 },
];

export default function VRAMCalculator() {
  const [totalParamsB, setTotalParamsB] = useState(27);
  const [activeParamsB, setActiveParamsB] = useState(27);
  const [bpw, setBpw] = useState(4.85);
  const [contextLength, setContextLength] = useState(32768);
  const [kvFactor, setKvFactor] = useState(0.5);
  const [availableVramGB, setAvailableVramGB] = useState(24);
  const [bandwidthGBs, setBandwidthGBs] = useState(1008);

  const stats = useMemo(() => {
    const safeTotal = Math.max(0.5, totalParamsB);
    const safeActive = Math.min(safeTotal, Math.max(0.5, activeParamsB));

    // Weight size in GB (1e9 * bpw / 8 / 1024^3)
    const weightsGB = (safeTotal * 1e9 * (bpw / 8)) / 1024 ** 3;

    // Approximate GQA KV cache per 1K tokens in FP16 scales roughly with sqrt(totalParamsB)
    // (~0.08 GB per 1K tokens for ~8B, ~0.16 GB per 1K tokens for ~27-32B, ~0.32 GB for ~70B)
    const fp16KvPer1kGB = 0.03 * Math.sqrt(safeTotal);
    const kvCacheGB = (contextLength / 1024) * fp16KvPer1kGB * kvFactor;
    const runtimeOverheadGB = 0.8 + safeTotal * 0.015;
    const totalRequiredGB = weightsGB + kvCacheGB + runtimeOverheadGB;

    const activeReadGB = (safeActive * 1e9 * (bpw / 8)) / 1024 ** 3;
    // Memory-bandwidth decode ceiling (~75% practical efficiency on full-VRAM fit)
    const fitsFully = totalRequiredGB <= availableVramGB;
    const tightFit =
      totalRequiredGB <= availableVramGB &&
      totalRequiredGB >= availableVramGB * 0.9;
    const effectiveEfficiency = fitsFully ? 0.75 : 0.12;
    const estimatedTokPerSec = Math.max(
      1,
      Math.round((bandwidthGBs * effectiveEfficiency) / Math.max(0.2, activeReadGB)),
    );

    return {
      weightsGB,
      kvAndOverheadGB: kvCacheGB + runtimeOverheadGB,
      totalRequiredGB,
      fitsFully,
      tightFit,
      estimatedTokPerSec,
    };
  }, [
    totalParamsB,
    activeParamsB,
    bpw,
    contextLength,
    kvFactor,
    availableVramGB,
    bandwidthGBs,
  ]);

  return (
    <div className="my-8 p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm not-prose">
      <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        Interactive Local LLM VRAM &amp; Speed Estimator
      </h3>
      <p className="mt-1 text-sm text-zinc-500">
        Pick a model preset or dial in your own parameters, quantization, KV-cache precision, and hardware.
      </p>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-2">
          Model presets
        </p>
        <div className="flex flex-wrap gap-2">
          {modelPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setTotalParamsB(preset.totalParamsB);
                setActiveParamsB(preset.activeParamsB);
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                totalParamsB === preset.totalParamsB &&
                activeParamsB === preset.activeParamsB
                  ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-blue-400 dark:border-zinc-700 dark:bg-black dark:text-zinc-300"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-2">
          Hardware presets
        </p>
        <div className="flex flex-wrap gap-2">
          {hardwarePresets.map((hw) => (
            <button
              key={hw.label}
              type="button"
              onClick={() => {
                setAvailableVramGB(hw.vramGB);
                setBandwidthGBs(hw.bandwidthGBs);
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                availableVramGB === hw.vramGB && bandwidthGBs === hw.bandwidthGBs
                  ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-blue-400 dark:border-zinc-700 dark:bg-black dark:text-zinc-300"
              }`}
            >
              {hw.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-6 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Total Params (B)
          </label>
          <input
            type="number"
            step="0.5"
            min="0.5"
            value={totalParamsB}
            onChange={(e) => {
              const next = Number(e.target.value);
              setTotalParamsB(next);
              if (activeParamsB > next) {
                setActiveParamsB(next);
              }
            }}
            className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Active Params (B)
          </label>
          <input
            type="number"
            step="0.5"
            min="0.5"
            max={totalParamsB}
            value={activeParamsB}
            onChange={(e) => setActiveParamsB(Number(e.target.value))}
            className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Weight Quantization
          </label>
          <select
            value={bpw}
            onChange={(e) => setBpw(Number(e.target.value))}
            className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
          >
            {quantOptions.map((opt) => (
              <option key={opt.label} value={opt.bpw}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Context Window
          </label>
          <select
            value={contextLength}
            onChange={(e) => setContextLength(Number(e.target.value))}
            className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
          >
            {contextOptions.map((ctx) => (
              <option key={ctx} value={ctx}>
                {(ctx / 1024).toFixed(0)}K ({ctx.toLocaleString()} tokens)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            KV Cache Precision
          </label>
          <select
            value={kvFactor}
            onChange={(e) => setKvFactor(Number(e.target.value))}
            className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
          >
            {kvPrecisionOptions.map((opt) => (
              <option key={opt.label} value={opt.bytesFactor}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              VRAM (GB)
            </label>
            <input
              type="number"
              min="4"
              value={availableVramGB}
              onChange={(e) => setAvailableVramGB(Number(e.target.value))}
              className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              BW (GB/s)
            </label>
            <input
              type="number"
              min="20"
              value={bandwidthGBs}
              onChange={(e) => setBandwidthGBs(Number(e.target.value))}
              className="w-full bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg p-2 text-sm text-zinc-900 dark:text-zinc-50"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl">
          <div className="text-xs text-zinc-500 mb-1 uppercase tracking-wider font-bold">
            Model Weights
          </div>
          <div className="text-2xl font-mono font-bold text-zinc-900 dark:text-zinc-50">
            {stats.weightsGB.toFixed(1)} GB
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl">
          <div className="text-xs text-zinc-500 mb-1 uppercase tracking-wider font-bold">
            KV + Overhead
          </div>
          <div className="text-2xl font-mono font-bold text-zinc-900 dark:text-zinc-50">
            {stats.kvAndOverheadGB.toFixed(1)} GB
          </div>
        </div>
        <div
          className={`p-4 border rounded-xl ${
            !stats.fitsFully
              ? "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900"
              : stats.tightFit
                ? "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900"
                : "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900"
          }`}
        >
          <div className="text-xs text-zinc-500 mb-1 uppercase tracking-wider font-bold">
            Total Est. Memory
          </div>
          <div
            className={`text-2xl font-mono font-bold ${
              !stats.fitsFully
                ? "text-red-600"
                : stats.tightFit
                  ? "text-amber-600"
                  : "text-green-600"
            }`}
          >
            {stats.totalRequiredGB.toFixed(1)} GB
          </div>
          <div className="text-xs mt-1 text-zinc-600 dark:text-zinc-400">
            {!stats.fitsFully
              ? "Exceeds VRAM — quantize or offload"
              : stats.tightFit
                ? "Tight fit — watch long context"
                : `Fits inside ${availableVramGB} GB`}
          </div>
        </div>
        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-xl">
          <div className="text-xs text-zinc-500 mb-1 uppercase tracking-wider font-bold">
            Decode Ceiling
          </div>
          <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400">
            ~{stats.estimatedTokPerSec} tok/s
          </div>
          <div className="text-xs mt-1 text-zinc-600 dark:text-zinc-400">
            {stats.fitsFully ? "Bandwidth-bound (batch=1)" : "Penalized by CPU/PCIe spill"}
          </div>
        </div>
      </div>
    </div>
  );
}
