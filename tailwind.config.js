/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14181C",
        surface: "#1D2229",
        surface2: "#242A32",
        line: "#2E3540",
        "line-light": "#DEDAD0",
        paper: "#E8E6E1",
        card: "#FFFFFF",
        muted: "#8B92A0",
        "muted-light": "#68686F",
        amber: "#E8A33D",
        "amber-ink": "#9C6414",
        sage: "#5B8C7B",
        "sage-ink": "#3B6656",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
