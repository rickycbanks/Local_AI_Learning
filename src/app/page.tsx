import Link from "next/link";
import LearningPathDashboard from "@/components/LearningPathDashboard";
import { competencyLabels, practiceLabels } from "@/lib/course-schema";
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
            Update your mental model for modern open-weight models: Dense vs. MoE architectures,
            VRAM and bandwidth math, GGUF/FP8 quantization, llama.cpp, vLLM, SGLang, MLX,
            reasoning models, MCP tool calling, local RAG, and secure serving.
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

        <section className="grid gap-6 lg:grid-cols-2">
          {modules.map((mod) => (
            <Link
              key={mod.slug}
              href={`/modules/${mod.slug}`}
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">
                    Module {String(mod.order).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                    {mod.meta.title}
                  </h2>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {mod.meta.level}
                  </span>
                  <span className="text-xs text-zinc-500">
                    ~{mod.meta.estimatedMinutes} min
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {mod.meta.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {mod.meta.competencies.map((competency) => (
                  <span
                    key={competency}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-black dark:text-zinc-300"
                  >
                    {competencyLabels[competency]}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {mod.meta.practice.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/30 dark:text-blue-300"
                  >
                    {practiceLabels[item]}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
