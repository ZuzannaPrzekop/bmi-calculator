import BmiCalculator from "@/components/BmiCalculator";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-start px-4 py-12 sm:py-16">
      {/* Header */}
      <div className="text-center mb-10 max-w-md">
        <span className="inline-block bg-lime text-navy text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Bezpłatne narzędzie
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-navy mb-3 leading-tight">
          Kalkulator BMI
        </h1>
        <p className="text-navy/60 text-base">
          Wpisz swój wzrost i wagę, aby obliczyć wskaźnik masy ciała.
        </p>
      </div>

      {/* Karta kalkulatora */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg shadow-navy/10 p-6 sm:p-8">
        <BmiCalculator />
      </div>

      {/* Przypis */}
      <p className="mt-8 text-xs text-navy/40 text-center max-w-sm">
        BMI to wskaźnik orientacyjny i nie zastępuje oceny lekarza ani
        dietetyka. Jeśli masz pytania dotyczące swojej masy ciała, skonsultuj
        się ze specjalistą.
      </p>
    </main>
  );
}
