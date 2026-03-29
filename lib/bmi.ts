export type BmiCategory =
  | "niedowaga"
  | "prawidłowa"
  | "nadwaga"
  | "otyłość I stopnia"
  | "otyłość II stopnia"
  | "otyłość III stopnia";

export interface BmiResult {
  value: number;
  category: BmiCategory;
  description: string;
  colorClass: string;
}

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;

  if (bmi < 18.5) {
    return {
      value: rounded,
      category: "niedowaga",
      description: "BMI poniżej 18,5 — warto porozmawiać z dietetykiem.",
      colorClass: "bmi-underweight",
    };
  } else if (bmi < 25) {
    return {
      value: rounded,
      category: "prawidłowa",
      description: "BMI 18,5–24,9 — Twoja masa ciała jest w normie.",
      colorClass: "bmi-normal",
    };
  } else if (bmi < 30) {
    return {
      value: rounded,
      category: "nadwaga",
      description: "BMI 25–29,9 — niewielka nadwaga, warto zadbać o nawyki.",
      colorClass: "bmi-overweight",
    };
  } else if (bmi < 35) {
    return {
      value: rounded,
      category: "otyłość I stopnia",
      description: "BMI 30–34,9 — otyłość I stopnia, zalecana konsultacja.",
      colorClass: "bmi-obese1",
    };
  } else if (bmi < 40) {
    return {
      value: rounded,
      category: "otyłość II stopnia",
      description: "BMI 35–39,9 — otyłość II stopnia, wsparcie specjalisty jest ważne.",
      colorClass: "bmi-obese2",
    };
  } else {
    return {
      value: rounded,
      category: "otyłość III stopnia",
      description: "BMI ≥ 40 — otyłość III stopnia, skonsultuj się ze specjalistą.",
      colorClass: "bmi-obese3",
    };
  }
}

export function validateInputs(
  height: string,
  weight: string
): { heightError: string; weightError: string } {
  const h = parseFloat(height);
  const w = parseFloat(weight);

  const heightError =
    !height
      ? "Podaj wzrost."
      : isNaN(h) || h < 50 || h > 250
      ? "Wzrost musi być między 50 a 250 cm."
      : "";

  const weightError =
    !weight
      ? "Podaj wagę."
      : isNaN(w) || w < 10 || w > 500
      ? "Waga musi być między 10 a 500 kg."
      : "";

  return { heightError, weightError };
}
