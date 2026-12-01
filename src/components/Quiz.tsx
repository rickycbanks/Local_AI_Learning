"use client";

import { useState } from "react";
import type { Competency } from "@/lib/course-schema";
import { useLearningProgress } from "@/lib/learning-progress";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizProps {
  quizId: string;
  title?: string;
  competencies?: Competency[];
  questions: QuizQuestion[];
}

export default function Quiz({
  quizId,
  title = "Knowledge Check",
  competencies = ["open-weights"],
  questions,
}: QuizProps) {
  const { recordDrillResult } = useLearningProgress();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleSubmit = () => {
    if (selectedOption === null) {
      return;
    }

    setShowResult(true);
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
      recordDrillResult(quizId, {
        title,
        score,
        maxScore: questions.length,
        competencies,
      });
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (!questions || questions.length === 0) {
    return null;
  }

  if (quizCompleted) {
    return (
      <div className="my-10 p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl not-prose shadow-sm text-center">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          ✓
        </div>
        <h3 className="text-2xl font-bold mb-2 text-zinc-950 dark:text-zinc-50">
          Quiz Completed!
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          You scored <span className="font-bold text-blue-600">{score}</span> out of{" "}
          <span className="font-bold">{questions.length}</span> on {title}.
        </p>
        <button
          type="button"
          onClick={resetQuiz}
          className="px-6 py-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          Retry Quiz
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="my-10 p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl not-prose shadow-sm">
      <div className="flex justify-between items-center mb-6 gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
            Knowledge check
          </p>
          <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
            {title}
          </span>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400">
          Question {currentQuestion + 1} / {questions.length}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-6 text-zinc-900 dark:text-zinc-50 leading-snug">
        {question.question}
      </h3>

      <div className="space-y-3 mb-8">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = index === question.correctAnswer;

          let buttonClass =
            "w-full p-4 text-left rounded-xl border transition-all flex items-center justify-between ";
          if (showResult) {
            if (isCorrect) {
              buttonClass +=
                "bg-green-50 dark:bg-green-950/30 border-green-500 text-green-900 dark:text-green-200 font-medium";
            } else if (isSelected) {
              buttonClass +=
                "bg-red-50 dark:bg-red-950/30 border-red-500 text-red-900 dark:text-red-200";
            } else {
              buttonClass +=
                "bg-white dark:bg-black border-zinc-200 dark:border-zinc-800 opacity-50";
            }
          } else {
            buttonClass += isSelected
              ? "bg-blue-50 dark:bg-blue-950/20 border-blue-500 ring-2 ring-blue-500/20 text-zinc-900 dark:text-zinc-50"
              : "bg-white dark:bg-black border-zinc-200 dark:border-zinc-800 hover:border-blue-400 text-zinc-800 dark:text-zinc-200";
          }

          return (
            <button
              key={option}
              type="button"
              disabled={showResult}
              onClick={() => setSelectedOption(index)}
              className={buttonClass}
            >
              <span>{option}</span>
              {showResult && isCorrect && (
                <span className="text-green-600 font-bold ml-3">✓</span>
              )}
              {showResult && isSelected && !isCorrect && (
                <span className="text-red-600 font-bold ml-3">✕</span>
              )}
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="mb-6 p-4 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <strong className="text-zinc-900 dark:text-zinc-50">Explanation:</strong>{" "}
          {question.explanation}
        </div>
      )}

      <div className="flex justify-end">
        {!showResult ? (
          <button
            type="button"
            disabled={selectedOption === null}
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            Submit Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}
