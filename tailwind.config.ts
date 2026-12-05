import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep plum — the Broadway palette. The clinic's name invites a
        // theatre-marquee cue: plum ink + brass gold, elegant and
        // professorial, deliberately NOT the previous clinics' forest
        // green, navy, plum-pink, terracotta, petrol, slate-teal or indigo.
        // (Token keeps the shared `navy` name so the shared components
        // work unchanged; the values are plum, not navy.)
        navy: {
          50: "#f6f0f7",
          100: "#eaddef",
          200: "#d5bfe0",
          300: "#b493c4",
          400: "#8f68a6",
          500: "#6f4a86",
          600: "#573670",
          700: "#452a5a",
          800: "#38224a",
          900: "#2c1b3b",
          950: "#1d1128",
        },
        // Deep rose-plum — the CTA colour (buttons, highlights).
        accent: {
          DEFAULT: "#8c2f5e",
          dark: "#6f2347",
          light: "#f9e8f0",
        },
        // Brass gold — stars, the marquee-arch motif, small highlights.
        gold: "#c9a227",
        ice: "#faf7f2",
        mist: "#f1e9f2",
        ink: "#241a2e",
        muted: "#5d5468",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
