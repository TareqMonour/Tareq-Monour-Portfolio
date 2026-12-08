import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111A",
        panel: "#0D1822",
        line: "#173047",
        teal: "#2DD4BF",
        blue: "#60A5FA",
        gold: "#F5B942",
        muted: "#94A3B8",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0,0,0,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
