"use client";

import { useState } from "react";
import { api } from "@/lib/api";

function classify(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", color: "text-hfi-blue-500" };
  if (bmi < 25) return { label: "Healthy range", color: "text-hfi-green-600" };
  if (bmi < 30) return { label: "Overweight", color: "text-hfi-orange-500" };
  return { label: "Obese range", color: "text-hfi-orange-600" };
}

export default function BmiCalculatorPage() {
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [result, setResult] = useState<number | null>(null);

  function calculate(e: React.FormEvent) {
    e.preventDefault();
    const h = Number(heightCm) / 100;
    const w = Number(weightKg);
    if (!h || !w) return;
    const bmi = w / (h * h);
    setResult(bmi);
    const category = classify(bmi).label;
    api.post("/api/tools/log-usage", { toolName: "BMI_CALCULATOR", resultSummary: `BMI ${bmi.toFixed(1)} (${category})` }).catch(() => {});
  }

  return (
    <div className="container-hfi py-16 max-w-lg">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Interactive Tool</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">BMI Calculator</h1>
      <p className="text-gray-600 mb-8 text-sm">
        BMI is a general screening tool, not a diagnosis. Talk to a health professional for a full picture of your health.
      </p>

      <form onSubmit={calculate} className="card-hfi p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-hfi-green-700 block mb-1">Height (cm)</label>
          <input required type="number" min="50" max="250" value={heightCm} onChange={(e) => setHeightCm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
        </div>
        <div>
          <label className="text-sm font-medium text-hfi-green-700 block mb-1">Weight (kg)</label>
          <input required type="number" min="10" max="400" value={weightKg} onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
        </div>
        <button type="submit" className="btn-primary w-full">Calculate</button>
      </form>

      {result !== null && (
        <div className="card-hfi p-6 mt-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Your BMI</p>
          <p className="font-display text-4xl font-semibold text-hfi-green-700">{result.toFixed(1)}</p>
          <p className={`font-medium mt-2 ${classify(result).color}`}>{classify(result).label}</p>
        </div>
      )}
    </div>
  );
}
