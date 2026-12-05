import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#0d212d", ink2: "#143447", ink3: "#194b64", mint: "#f7fdfc", mint2: "#edfbf8", lime: "#d8ff91", leaf: "#52b880", teal: "#37a0aa", ocean: "#23688b" },
    fontFamily: { head: ["var(--font-manrope)", "Arial", "sans-serif"], body: ["var(--font-poppins)", "Arial", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
