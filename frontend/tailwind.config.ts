import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // HFI brand palette (PRD Section 8: green = health/growth, blue = trust/calm,
        // orange = energy/youth, used sparingly for CTAs)
        hfi: {
          green: {
            50: "#eefaf3",
            100: "#d3f0e0",
            300: "#7bd6ac",
            500: "#1a9c63",
            600: "#15804f",
            700: "#116640",
          },
          blue: {
            50: "#eef4fb",
            100: "#d3e4f5",
            300: "#7fb2e0",
            500: "#1f6fb2",
            600: "#185a90",
          },
          orange: {
            400: "#ff9d4d",
            500: "#f5822e",
            600: "#dc6a18",
          },
          cream: "#fbfaf7",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
