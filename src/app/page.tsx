import Link from "next/link";
import LearningPathDashboard from "@/components/LearningPathDashboard";
import ModuleCatalogGrid from "@/components/ModuleCatalogGrid";
import { competencyLabels } from "@/lib/course-schema";
import { getAllModules } from "@/lib/modules";

export default function Home() {
  const modules = getAllModules();

  return (
    <div className="min-h-screen bg-zinc-50 text-black dark:bg-black dark:text-zinc-50">
      <main className="mx-auto max-w-6xl px-6 py-20">
        <header className="mb-12">
          <div className="mb-6 flex flex-wrap gap-3">
            <Link
              href="/progress"
              className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-blue-400"
            >
              Progress dashboard
            </Link>
            <Link
              href="/glossary"
              className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-blue-400"
            >
              Glossary
            </Link>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-400">
            Local open-weight AI learning path
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Build practical local LLM skills with a guided path that emphasizes engineering judgment.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Transition cleanly from cloud platforms like Claude, Gemini, and OpenAI to local
            open-weight models: foundational concepts and model sourcing, Dense vs. MoE
            architectures, VRAM and bandwidth math, GGUF/FP8 quantization, llama.cpp, vLLM,
            SGLang, MLX, reasoning models, MCP tool calling, local RAG, and secure serving.
          </p>
        </header>

        <LearningPathDashboard modules={modules} />

        <section className="mb-14 grid gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                Competency coverage
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                The curriculum builds the core hardware, inference, retrieval, and operational
                competencies modern local AI engineering depends on.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/glossary"
                className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-blue-400"
              >
                Open glossary
              </Link>
              <Link
                href="/progress"
                className="rounded-xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Open progress dashboard
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {Object.entries(competencyLabels).map(([key, label]) => (
              <span
                key={key}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-black dark:text-zinc-300"
              >
                {label}
              </span>
            ))}
          </div>
        </section>

        <ModuleCatalogGrid modules={modules} />
      </main>
    </div>
  );
}
