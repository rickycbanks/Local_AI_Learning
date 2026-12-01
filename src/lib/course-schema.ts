export const competencyLabels = {
  "open-weights": "Open-Weight Ecosystem",
  architectures: "Model Architectures",
  hardware: "Hardware & VRAM",
  quantization: "Quantization",
  "inference-engines": "Inference Engines",
  "context-kv": "Context & KV Cache",
  "reasoning-multimodal": "Reasoning & Multimodal",
  "prompting-structured": "Structured Outputs & Tools",
  "rag-retrieval": "Local RAG & Embeddings",
  "fine-tuning": "Fine-Tuning & Adaptation",
  evaluation: "Evaluation & Benchmarking",
  "security-ops": "Serving, Security & Ops",
} as const;

export const practiceLabels = {
  quiz: "Knowledge check",
  calculator: "Interactive calculator",
  "decision-drill": "Decision drill",
  "command-drill": "Command drill",
  reference: "Reference matrix",
  sandbox: "Practice sandbox",
  capstone: "Capstone",
} as const;

export type Competency = keyof typeof competencyLabels;
export type PracticeType = keyof typeof practiceLabels;
export type ModuleLevel = "Core" | "Applied" | "Advanced";

export interface ModuleMeta {
  title: string;
  description: string;
  level: ModuleLevel;
  estimatedMinutes: number;
  competencies: Competency[];
  practice: PracticeType[];
  practiceFocus: string[];
  outcomes: string[];
}

export interface Module {
  slug: string;
  order: number;
  meta: ModuleMeta;
  content: string;
  wordCount: number;
}
