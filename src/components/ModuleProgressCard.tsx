"use client";

import {
  competencyLabels,
  practiceLabels,
  type Competency,
  type PracticeType,
} from "@/lib/course-schema";
import { useLearningProgress } from "@/lib/learning-progress";

interface ModuleProgressCardProps {
  slug: string;
  title: string;
  competencies: Competency[];
  practice: PracticeType[];
}

export default function ModuleProgressCard({
  slug,
  title,
  competencies,
  practice,
}: ModuleProgressCardProps) {
  const { completedModuleSet, setModuleCompleted } = useLearningProgress();
  const isCompleted = completedModuleSet.has(slug);

  return (
    <aside className="not-prose rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Module status
          </p>
          <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            isCompleted
              ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300"
              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          {isCompleted ? "Completed" : "In progress"}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setModuleCompleted(slug, !isCompleted)}
        className={`mt-5 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
          isCompleted
            ? "border border-zinc-300 bg-zinc-50 text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:bg-black dark:text-zinc-200"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {isCompleted ? "Mark as incomplete" : "Mark module complete"}
      </button>

      <div className="mt-5 space-y-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Competencies
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {competencies.map((item) => (
              <span
                key={item}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-black dark:text-zinc-300"
              >
                {competencyLabels[item]}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Practice
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {practice.map((item) => (
              <span
                key={item}
                className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs text-blue-700 dark:bg-blue-950/30 dark:text-blue-300"
              >
                {practiceLabels[item]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
