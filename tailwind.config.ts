import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: "#f0f4ff",
          100: "#dce8ff",
          200: "#b5cfff",
          300: "#7aaaff",
          400: "#3d7dff",
          500: "#1055f4",
          600: "#0438e0",
          700: "#052db5",
          800: "#092994",
          900: "#0c2677",
          950: "#081650",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          cyan: "#06b6d4",
          violet: "#8b5cf6",
          emerald: "#10b981",
          amber: "#f59e0b",
          rose: "#f43f5e",
        },
        surface: {
          DEFAULT: "#0d1117",
          elevated: "#161b22",
          card: "#1c2333",
          border: "#30363d",
          hover: "#21262d",
        },
        brand: {
          blue: "#3d7dff",
          purple: "#8b5cf6",
          cyan: "#06b6d4",
          glow: "rgba(61, 125, 255, 0.15)",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Fira Code", "monospace"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #0d1117 0%, #0d1b3e 50%, #0d1117 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(28, 35, 51, 0.8) 0%, rgba(22, 27, 34, 0.9) 100%)",
        "brand-gradient": "linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)",
        "glow-gradient": "radial-gradient(ellipse at center, rgba(61, 125, 255, 0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(61, 125, 255, 0.3)",
        "glow-sm": "0 0 15px rgba(61, 125, 255, 0.2)",
        "glow-lg": "0 0 60px rgba(61, 125, 255, 0.4)",
        card: "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6)",
        "inset-border": "inset 0 0 0 1px rgba(255, 255, 255, 0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "shimmer": "shimmer 2s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-subtle": "bounceSubtle 2s ease-in-out infinite",
        "typing": "typing 3s steps(30) infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        slideDown: { from: { opacity: "0", transform: "translateY(-8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        scaleIn: { from: { opacity: "0", transform: "scale(0.95)" }, to: { opacity: "1", transform: "scale(1)" } },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(61, 125, 255, 0.2)" },
          "50%": { boxShadow: "0 0 40px rgba(61, 125, 255, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        bounceSubtle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        typing: {
          "0%": { width: "0" },
          "60%": { width: "100%" },
          "90%, 100%": { width: "100%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
