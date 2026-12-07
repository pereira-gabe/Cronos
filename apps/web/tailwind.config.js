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
        mono: ["JetBrainsMono_400Regular"],
        "mono-md": ["JetBrainsMono_500Medium"],
        "mono-sb": ["JetBrainsMono_600SemiBold"],
        "mono-bd": ["JetBrainsMono_700Bold"],
      },
    },
  },
  plugins: [],
};
