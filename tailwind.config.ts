import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { navy: "#172b36", gold: "#c5a46d", cream: "#f7f5f0" }, fontFamily: { sans: ["Arial", "sans-serif"], serif: ["Georgia", "serif"] } } }, plugins: [] };
export default config;
