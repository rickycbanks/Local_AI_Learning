"use client";

import Link from "next/link";
import {
  competencyLabels,
  practiceLabels,
  type Module,
} from "@/lib/course-schema";
import { useLearningProgress } from "@/lib/learning-progress";

interface ModuleCatalogGridProps {
  modules: Module[];
}

export default function ModuleCatalogGrid({ modules }: ModuleCatalogGridProps) {
  const { completedModuleSet, setModuleCompleted } = useLearningProgress();

  return (
    <section className="grid gap-6 lg:grid-cols-2" aria-label="Course modules">
      {modules.map((mod) => {
        const isCompleted = completedModuleSet.has(mod.slug);

        return (
          <article
            key={mod.slug}
            className={`group relative rounded-3xl border p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
              isCompleted
                ? "border-green-300/90 bg-green-50/40 hover:border-green-500 dark:border-green-900/70 dark:bg-green-950/15 dark:hover:border-green-500"
                : "border-zinc-200 bg-white hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.3em] ${
                      isCompleted
                        ? "text-green-700 dark:text-green-400"
                        : "text-blue-600 dark:text-blue-400"
                    }`}
                  >
                    Module {String(mod.order).padStart(2, "0")}
                  </p>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                  <Link
                    href={`/modules/${mod.slug}`}
                    className="after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-blue-500"
                  >
                    {mod.meta.title}
                  </Link>
                </h2>
              </div>

              <div className="relative z-10 flex shrink-0 flex-col items-end gap-2">
                <button
                  type="button"
                  aria-pressed={isCompleted}
                  aria-label={
                    isCompleted
                      ? `Mark ${mod.meta.title} as incomplete`
                      : `Mark ${mod.meta.title} as complete`
                  }
                  onClick={() => setModuleCompleted(mod.slug, !isCompleted)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    isCompleted
                      ? "bg-green-600 text-white hover:bg-green-700 dark:bg-green-500 dark:text-zinc-950 dark:hover:bg-green-400"
                      : "border border-zinc-300 bg-white text-zinc-600 hover:border-green-500 hover:text-green-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-green-500 dark:hover:text-green-400"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border border-current opacity-70"
                    />
                  )}
                  <span>{isCompleted ? "Completed" : "Mark complete"}</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {mod.meta.level}
                  </span>
                  <span className="text-xs text-zinc-500">
                    ~{mod.meta.estimatedMinutes} min
                  </span>
                </div>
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
          </article>
        );
      })}
    </section>
  );
}
