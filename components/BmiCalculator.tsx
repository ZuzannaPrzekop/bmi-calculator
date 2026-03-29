"use client";

import { useState } from "react";
import { calculateBmi, validateInputs, type BmiResult } from "@/lib/bmi";

export default function BmiCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<BmiResult | null>(null);
  const [errors, setErrors] = useState({ heightError: "", weightError: "" });
  const [touched, setTouched] = useState({ height: false, weight: false });

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateInputs(height, weight);
    setTouched({ height: true, weight: true });
    setErrors(validation);

    if (validation.heightError || validation.weightError) return;

    setResult(calculateBmi(parseFloat(weight), parseFloat(height)));
  }

  function handleReset() {
    setHeight("");
    setWeight("");
    setResult(null);
    setErrors({ heightError: "", weightError: "" });
    setTouched({ height: false, weight: false });
  }

  const categoryColors: Record<string, string> = {
    "bmi-underweight": "bg-blue-100 text-blue-800 border-blue-300",
    "bmi-normal": "bg-sage/20 text-navy border-sage",
    "bmi-overweight": "bg-lime/30 text-navy border-lime",
    "bmi-obese1": "bg-orange-100 text-orange-800 border-orange-300",
    "bmi-obese2": "bg-red-100 text-red-700 border-red-300",
    "bmi-obese3": "bg-red-200 text-red-800 border-red-400",
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleCalculate} noValidate className="space-y-5">
        {/* Wzrost */}
        <div>
          <label
            htmlFor="height"
            className="block text-sm font-medium text-navy mb-1"
          >
            Wzrost (cm)
          </label>
          <input
            id="height"
            type="number"
            inputMode="decimal"
            placeholder="np. 168"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            onBlur={() => {
              setTouched((t) => ({ ...t, height: true }));
              setErrors(validateInputs(height, weight));
            }}
            className={`w-full rounded-xl border px-4 py-3 text-navy placeholder-navy/40 outline-none transition focus:ring-2 focus:ring-sage focus:border-sage bg-cream ${
              touched.height && errors.heightError
                ? "border-red-400"
                : "border-navy/20"
            }`}
          />
          {touched.height && errors.heightError && (
            <p className="mt-1 text-xs text-red-500">{errors.heightError}</p>
          )}
        </div>

        {/* Waga */}
        <div>
          <label
            htmlFor="weight"
            className="block text-sm font-medium text-navy mb-1"
          >
            Waga (kg)
          </label>
          <input
            id="weight"
            type="number"
            inputMode="decimal"
            placeholder="np. 65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onBlur={() => {
              setTouched((t) => ({ ...t, weight: true }));
              setErrors(validateInputs(height, weight));
            }}
            className={`w-full rounded-xl border px-4 py-3 text-navy placeholder-navy/40 outline-none transition focus:ring-2 focus:ring-sage focus:border-sage bg-cream ${
              touched.weight && errors.weightError
                ? "border-red-400"
                : "border-navy/20"
            }`}
          />
          {touched.weight && errors.weightError && (
            <p className="mt-1 text-xs text-red-500">{errors.weightError}</p>
          )}
        </div>

        {/* Przyciski */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-navy text-cream font-semibold py-3 px-6 transition hover:bg-navy/90 active:scale-95"
          >
            Oblicz BMI
          </button>
          {result && (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-navy/30 text-navy font-medium py-3 px-4 transition hover:bg-navy/5 active:scale-95"
            >
              Resetuj
            </button>
          )}
        </div>
      </form>

      {/* Wynik */}
      {result && (
        <div
          className={`mt-8 rounded-2xl border-2 p-6 text-center transition-all ${
            categoryColors[result.colorClass]
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest opacity-70 mb-1">
            Twoje BMI
          </p>
          <p className="text-6xl font-bold mb-2">
            {result.value.toString().replace(".", ",")}
          </p>
          <p className="text-lg font-semibold capitalize mb-3">
            {result.category}
          </p>
          <p className="text-sm opacity-80">{result.description}</p>
        </div>
      )}

      {/* Tabela kategorii */}
      <div className="mt-8 rounded-2xl border border-navy/10 bg-cream overflow-hidden">
        <div className="px-4 py-3 bg-navy/5 border-b border-navy/10">
          <p className="text-xs font-semibold text-navy uppercase tracking-wider">
            Skala BMI
          </p>
        </div>
        <div className="divide-y divide-navy/10 text-sm">
          {[
            { label: "Niedowaga", range: "< 18,5", color: "bg-blue-50" },
            { label: "Waga prawidłowa", range: "18,5 – 24,9", color: "bg-sage/10" },
            { label: "Nadwaga", range: "25 – 29,9", color: "bg-lime/10" },
            { label: "Otyłość I°", range: "30 – 34,9", color: "bg-orange-50" },
            { label: "Otyłość II°", range: "35 – 39,9", color: "bg-red-50" },
            { label: "Otyłość III°", range: "≥ 40", color: "bg-red-100" },
          ].map(({ label, range, color }) => (
            <div
              key={label}
              className={`flex justify-between items-center px-4 py-2 ${color}`}
            >
              <span className="text-navy/80">{label}</span>
              <span className="font-medium text-navy">{range}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
