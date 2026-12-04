"use client";

import Link from "next/link";
import {
  competencyLabels,
  type Competency,
  type Module,
} from "@/lib/course-schema";
import { useLearningProgress } from "@/lib/learning-progress";

interface LearningPathDashboardProps {
  modules: Module[];
}

function getCompetencyCoverage(modules: Module[], completedModules: Set<string>) {
  return Object.entries(competencyLabels).map(([key, label]) => {
    const typedKey = key as Competency;
    const matchingModules = modules.filter((mod) =>
      mod.meta.competencies.includes(typedKey),
    );
    const completed = matchingModules.filter((mod) =>
      completedModules.has(mod.slug),
    ).length;
    const progress =
      matchingModules.length === 0
        ? 0
        : Math.round((completed / matchingModules.length) * 100);

    return {
      key: typedKey,
      label,
      progress,
    };
  });
}

export default function LearningPathDashboard({
  modules,
}: LearningPathDashboardProps) {
  const { state, completedModuleSet } = useLearningProgress();
  const completedModules = modules.filter((mod) =>
    completedModuleSet.has(mod.slug),
  ).length;
  const totalModules = modules.length;
  const progressByCompetency = getCompetencyCoverage(modules, completedModuleSet).sort(
    (left, right) => right.progress - left.progress,
  );
  const strongest = progressByCompetency
    .filter((item) => item.progress >= 50)
    .slice(0, 3);
  const needsWork = progressByCompetency
    .filter((item) => item.progress < 50)
    .slice(0, 3);
  const recommendedModule =
    modules.find((mod) => !completedModuleSet.has(mod.slug)) ?? modules[0];

  return (
    <section className="mb-12 not-prose">
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">
            Applied learning path
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Master modern open-weight LLMs from VRAM math to local production serving.
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Each module pairs clear mental models with hands-on drills in model selection,
            quantization, KV-cache tuning, reasoning &amp; MCP agents, local RAG, and benchmarking.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-black">
              <p className="text-sm text-zinc-500">Modules completed</p>
              <p className="mt-1 text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                {completedModules}
                <span className="text-base font-medium text-zinc-500">
                  {" "}
                  / {totalModules}
                </span>
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-black">
              <p className="text-sm text-zinc-500">Practice records</p>
              <p className="mt-1 text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                {Object.keys(state.drillResults).length}
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-black">
              <p className="text-sm text-zinc-500">Recommended next step</p>
              <p className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                {recommendedModule ? recommendedModule.meta.title : "All modules complete"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Current progress snapshot
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                Strongest coverage
              </p>
              <div className="flex flex-wrap gap-2">
                {(strongest.length > 0
                  ? strongest
                  : progressByCompetency.slice(0, 3)
                ).map((item) => (
                  <span
                    key={item.key}
                    className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-950/40 dark:text-green-300"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                Still to strengthen
              </p>
              <div className="flex flex-wrap gap-2">
                {needsWork.map((item) => (
                  <span
                    key={item.key}
                    className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {recommendedModule ? (
              <Link
                href={`/modules/${recommendedModule.slug}`}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {completedModules > 0 ? "Continue path" : "Start Module 01"}
              </Link>
            ) : null}
            <Link
              href="/progress"
              className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-blue-400"
            >
              View readiness
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
