"use client";

import { useState } from "react";
import { api } from "@/lib/api";

const ACTIVITY_FACTORS: Record<string, number> = {
  low: 0,
  moderate: 350,
  high: 700,
};

export default function WaterCalculatorPage() {
  const [weightKg, setWeightKg] = useState("");
  const [activity, setActivity] = useState("moderate");
  const [result, setResult] = useState<number | null>(null);

  function calculate(e: React.FormEvent) {
    e.preventDefault();
    const w = Number(weightKg);
    if (!w) return;
    // Simple, widely-used estimate: ~33ml per kg of body weight, plus an activity adjustment.
    const baseMl = w * 33 + ACTIVITY_FACTORS[activity];
    setResult(baseMl);
    api.post("/api/tools/log-usage", { toolName: "WATER_CALCULATOR", resultSummary: `${Math.round(baseMl)} ml/day target` }).catch(() => {});
  }

  return (
    <div className="container-hfi py-16 max-w-lg">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Interactive Tool</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Water Intake Calculator</h1>
      <p className="text-gray-600 mb-8 text-sm">
        A general daily hydration target based on your body weight and activity level.
      </p>

      <form onSubmit={calculate} className="card-hfi p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-hfi-green-700 block mb-1">Weight (kg)</label>
          <input required type="number" min="10" max="400" value={weightKg} onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
        </div>
        <div>
          <label className="text-sm font-medium text-hfi-green-700 block mb-1">Activity level</label>
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
            <option value="low">Low (mostly sedentary)</option>
            <option value="moderate">Moderate (some daily activity)</option>
            <option value="high">High (frequent exercise / manual labor)</option>
          </select>
        </div>
        <button type="submit" className="btn-primary w-full">Calculate</button>
      </form>

      {result !== null && (
        <div className="card-hfi p-6 mt-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Your daily target</p>
          <p className="font-display text-4xl font-semibold text-hfi-green-700">{(result / 1000).toFixed(1)} L</p>
          <p className="text-sm text-gray-600 mt-2">≈ {Math.round(result / 250)} glasses (250ml) per day</p>
        </div>
      )}
    </div>
  );
}
