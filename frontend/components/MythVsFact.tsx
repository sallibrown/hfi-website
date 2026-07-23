"use client";

import { useState } from "react";
import type { MythFact } from "@/lib/types";
import { api } from "@/lib/api";

export default function MythVsFact({ items }: { items: MythFact[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, "myth" | "fact" | null>>({});
  const [score, setScore] = useState(0);

  if (items.length === 0) return null;
  const current = items[index];

  function answer(guessIsMyth: boolean) {
    const correct = guessIsMyth === current.isMyth;
    setRevealed((r) => ({ ...r, [current.id]: guessIsMyth ? "myth" : "fact" }));
    if (correct) setScore((s) => s + 1);
    api.post("/api/tools/log-usage", { toolName: "MYTH_OR_FACT", resultSummary: correct ? "correct" : "incorrect" }).catch(() => {});
  }

  const answered = revealed[current.id] != null;

  return (
    <div className="card-hfi p-6 max-w-xl">
      <div className="flex justify-between text-xs text-gray-500 mb-3">
        <span>Question {index + 1} of {items.length}</span>
        <span>Score: {score}</span>
      </div>
      <p className="font-display text-lg font-medium text-hfi-green-700 mb-5">{current.statement}</p>

      {!answered ? (
        <div className="flex gap-3">
          <button onClick={() => answer(true)} className="btn-outline flex-1">Myth</button>
          <button onClick={() => answer(false)} className="btn-primary flex-1">Fact</button>
        </div>
      ) : (
        <div>
          <p className={`font-semibold mb-2 ${revealed[current.id] === (current.isMyth ? "myth" : "fact") ? "text-hfi-green-600" : "text-hfi-orange-500"}`}>
            {revealed[current.id] === (current.isMyth ? "myth" : "fact") ? "Correct!" : "Not quite."} This is a{" "}
            {current.isMyth ? "myth" : "fact"}.
          </p>
          <p className="text-sm text-gray-600 mb-5">{current.explanation}</p>
          {index < items.length - 1 ? (
            <button onClick={() => setIndex((i) => i + 1)} className="btn-primary">Next question</button>
          ) : (
            <p className="text-sm text-gray-500">You&apos;ve completed this set — final score {score}/{items.length}.</p>
          )}
        </div>
      )}
    </div>
  );
}
