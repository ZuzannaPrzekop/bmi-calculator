# Kalkulator BMI

Prosta aplikacja webowa do obliczania wskaźnika masy ciała (BMI).
Zbudowana w **Next.js 15**, **TypeScript** i **Tailwind CSS**.

## Funkcje

- Obliczanie BMI na podstawie wzrostu i wagi
- Kategorie: niedowaga, waga prawidłowa, nadwaga, otyłość (I–III stopnia)
- Walidacja formularza
- Responsywny, estetyczny UI w kolorach marki

---

## Uruchomienie lokalne

### Wymagania

- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm (instalowany razem z Node.js)

### Kroki

```bash
# 1. Przejdź do folderu projektu
cd "OneDrive/Claude Code/bmi-calculator"

# 2. Zainstaluj zależności (tylko przy pierwszym uruchomieniu)
npm install

# 3. Uruchom serwer deweloperski
npm run dev
```

Otwórz przeglądarkę pod adresem: **http://localhost:3000**

---

## Push do GitHub

```bash
# 1. Utwórz nowe repozytorium na github.com (np. bmi-calculator)
#    Nie zaznaczaj opcji "Initialize with README"

# 2. Połącz lokalny projekt z GitHub (wklej URL swojego repo)
git remote add origin https://github.com/TWOJ-LOGIN/bmi-calculator.git

# 3. Wypchnij kod
git push -u origin main
```

---

## Deploy na Vercel

### Opcja A — przez stronę Vercel (najłatwiej)

1. Zaloguj się na [vercel.com](https://vercel.com)
2. Kliknij **Add New Project**
3. Wybierz repozytorium `bmi-calculator` z GitHub
4. Kliknij **Deploy** — gotowe!

Vercel automatycznie wykryje Next.js i skonfiguruje wszystko.

### Opcja B — przez terminal

```bash
npm install -g vercel
vercel
```

---

## Struktura projektu

```
bmi-calculator/
├── app/
│   ├── globals.css       # Style globalne + kolory marki
│   ├── layout.tsx        # Layout aplikacji (metadane, czcionka)
│   └── page.tsx          # Strona główna
├── components/
│   └── BmiCalculator.tsx # Główny komponent kalkulatora
├── lib/
│   └── bmi.ts            # Logika obliczania BMI i walidacji
├── public/               # Pliki statyczne
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Technologie

- [Next.js 15](https://nextjs.org) — framework React
- [TypeScript](https://typescriptlang.org) — typowanie
- [Tailwind CSS v4](https://tailwindcss.com) — stylowanie
- [Vercel](https://vercel.com) — hosting
