import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      container: { center: true, padding: "1rem", screens: { lg: "860px" } },
      colors: {
        border: "#e5e7eb",
        muted: "#64748b",
        accent: "#4f46e5"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};
export default config;
