/** @type {import('tailwindcss').Config} */
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: c("bg"),
        surface: c("surface"),
        ink: c("ink"),
        muted: c("muted"),
        line: c("line"),
        accent: c("accent"),
        ok: c("ok"),
        warn: c("warn"),
        danger: c("danger"),
      },
      fontFamily: {
        sans: ["Geist_400Regular"],
        "sans-md": ["Geist_500Medium"],
        "sans-sb": ["Geist_600SemiBold"],
        "sans-bd": ["Geist_700Bold"],
        mono: ["GeistMono_400Regular"],
        "mono-md": ["GeistMono_500Medium"],
        "mono-sb": ["GeistMono_600SemiBold"],
        "mono-bd": ["GeistMono_700Bold"],
        "mono-logo": ["JetBrainsMono_700Bold"],
      },
    },
  },
  plugins: [],
};
