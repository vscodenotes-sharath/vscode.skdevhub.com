import type { Config } from "tailwindcss";
export default { darkMode: "class", content: ["./src/**/*.{ts,tsx}"], theme: { extend: { colors: { primary: { DEFAULT: "#0078d4", foreground: "#ffffff" }, background: "#09090b", foreground: "#fafafa", border: "#27272a", card: "#111113" }, borderRadius: { lg: "10px" } } }, plugins: [] } satisfies Config;
