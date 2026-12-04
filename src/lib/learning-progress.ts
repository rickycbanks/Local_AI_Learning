"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Competency } from "@/lib/course-schema";

const storageKey = "local-ai-learning-progress";
const updateEvent = "local-ai-learning-progress-updated";

const legacySlugMap: Record<string, string> = {
  "01-open-weight-landscape": "03-open-weight-landscape",
  "02-modern-architectures": "04-modern-architectures",
  "03-hardware-vram-bandwidth": "05-hardware-vram-bandwidth",
  "04-quantization-formats": "06-quantization-formats",
  "05-local-inference-engines": "07-local-inference-engines",
  "06-context-kv-cache-performance": "08-context-kv-cache-performance",
  "07-reasoning-and-multimodal": "09-reasoning-and-multimodal",
  "08-structured-outputs-tools-mcp": "10-structured-outputs-tools-mcp",
  "09-local-rag-and-embeddings": "11-local-rag-and-embeddings",
  "10-fine-tuning-lora-post-training": "12-fine-tuning-lora-post-training",
  "11-evaluation-benchmarking": "13-evaluation-benchmarking",
  "12-production-serving-security-capstone": "14-production-serving-security-capstone",
};

function normalizeCompletedSlugs(slugs: unknown): string[] {
  if (!Array.isArray(slugs)) {
    return [];
  }

  return Array.from(
    new Set(
      slugs
        .filter((value): value is string => typeof value === "string")
        .map((slug) => legacySlugMap[slug] ?? slug),
    ),
  );
}

export interface DrillAttemptRecord {
  title: string;
  score: number;
  maxScore: number;
  attempts: number;
  competencies: Competency[];
  updatedAt: string;
}

export interface LearningProgressState {
  completedModules: string[];
  drillResults: Record<string, DrillAttemptRecord>;
}

const emptyState: LearningProgressState = {
  completedModules: [],
  drillResults: {},
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function readLearningProgress(): LearningProgressState {
  if (!isBrowser()) {
    return emptyState;
  }

  const rawValue = window.localStorage.getItem(storageKey);
  if (!rawValue) {
    return emptyState;
  }

  try {
    const parsed = JSON.parse(rawValue) as Partial<LearningProgressState>;
    return {
      completedModules: normalizeCompletedSlugs(parsed.completedModules),
      drillResults:
        parsed.drillResults && typeof parsed.drillResults === "object"
          ? parsed.drillResults
          : {},
    };
  } catch {
    return emptyState;
  }
}

function writeLearningProgress(nextState: LearningProgressState) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(storageKey, JSON.stringify(nextState));
  window.dispatchEvent(new Event(updateEvent));
}

export function useLearningProgress() {
  // Initialize with emptyState to keep SSR and initial client hydration identical.
  const [state, setState] = useState<LearningProgressState>(emptyState);

  useEffect(() => {
    const handleUpdate = () => {
      setState(readLearningProgress());
    };

    handleUpdate();
    window.addEventListener(updateEvent, handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener(updateEvent, handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const setModuleCompleted = useCallback((slug: string, completed: boolean) => {
    const currentState = readLearningProgress();
    const completedModules = completed
      ? Array.from(new Set([...currentState.completedModules, slug]))
      : currentState.completedModules.filter((value) => value !== slug);

    writeLearningProgress({
      ...currentState,
      completedModules,
    });
  }, []);

  const recordDrillResult = useCallback(
    (id: string, payload: Omit<DrillAttemptRecord, "attempts" | "updatedAt">) => {
      const currentState = readLearningProgress();
      const previous = currentState.drillResults[id];

      const nextRecord: DrillAttemptRecord = {
        ...payload,
        score: previous ? Math.max(previous.score, payload.score) : payload.score,
        maxScore: payload.maxScore,
        attempts: previous ? previous.attempts + 1 : 1,
        competencies: payload.competencies,
        updatedAt: new Date().toISOString(),
      };

      writeLearningProgress({
        ...currentState,
        drillResults: {
          ...currentState.drillResults,
          [id]: nextRecord,
        },
      });
    },
    [],
  );

  const resetProgress = useCallback(() => {
    if (!isBrowser()) {
      return;
    }

    window.localStorage.removeItem(storageKey);
    window.dispatchEvent(new Event(updateEvent));
  }, []);

  const completedModuleSet = useMemo(
    () => new Set(state.completedModules),
    [state.completedModules],
  );

  return {
    state,
    completedModuleSet,
    setModuleCompleted,
    recordDrillResult,
    resetProgress,
  };
}
