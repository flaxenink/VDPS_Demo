/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    fontFamily: {
      sans: ['"Open Sans"', "sans-serif"],
    },
    extend: {
      /* ── VPDS Color Tokens ── */
      colors: {
        visa: {
          blue: "#1434CB",
          "blue-hover": "#173BE8",
          "blue-pressed": "#0F2595",
          gold: "#FCC015",
          "gold-hover": "#FCC936",
          "gold-pressed": "#D39D03",
        },
        surface: {
          1: "#FFFFFF",
          2: "#F5F5F5",
          3: "#F0F0F0",
        },
        text: {
          primary: "#000000",
          subtle: "#4A4A4A",
          "on-active": "#FFFFFF",
        },
        border: {
          DEFAULT: "rgba(0,0,0,0.1)",
        },
        disabled: "rgba(0,0,0,0.2)",
        messaging: {
          negative: "#D65151",
          "negative-text": "#AD2929",
          positive: "#40996B",
          "positive-text": "#2C6849",
          warning: "#C38004",
          "warning-text": "#875903",
          info: "#0088C7",
          "info-text": "#005E8A",
        },
      },

      /* ── VPDS Typography ── */
      fontSize: {
        "display-1": ["3.75rem", { lineHeight: "1.3", fontWeight: "600" }],
        "display-2": ["3.0625rem", { lineHeight: "1.27", fontWeight: "600" }],
        "headline-1": ["2rem", { lineHeight: "1.31", fontWeight: "600" }],
        "headline-2": ["1.5625rem", { lineHeight: "1.32", fontWeight: "500" }],
        "headline-3": ["1.25rem", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-4": ["1.125rem", { lineHeight: "1.33", fontWeight: "600" }],
        "subtitle-1": ["1rem", { lineHeight: "1.31", fontWeight: "600" }],
        "subtitle-2": ["1rem", { lineHeight: "1.31", fontWeight: "500" }],
        "subtitle-3": ["0.875rem", { lineHeight: "1.29", fontWeight: "600" }],
        "body-1": ["1rem", { lineHeight: "1.5", fontWeight: "400" }],
        "body-2": ["0.875rem", { lineHeight: "1.57", fontWeight: "400" }],
        "body-3": ["0.75rem", { lineHeight: "1.5", fontWeight: "400" }],
        "button-lg": ["0.875rem", { lineHeight: "1.29", fontWeight: "600" }],
        "button-md": ["0.75rem", { lineHeight: "1.0", fontWeight: "600" }],
        "label-lg": ["0.875rem", { lineHeight: "1.14", fontWeight: "400" }],
        label: ["0.75rem", { lineHeight: "1.33", fontWeight: "400" }],
        "label-sm": ["0.6875rem", { lineHeight: "1.27", fontWeight: "400" }],
        overline: ["0.625rem", { lineHeight: "1.3", fontWeight: "600", letterSpacing: "0.07em", textTransform: "uppercase" }],
      },

      /* ── VPDS Border Radius ── */
      borderRadius: {
        vpds: "6px",
        pill: "9999px",
      },

      /* ── VPDS Border Width ── */
      borderWidth: {
        vpds: "2px",
      },

      /* ── VPDS Elevation / Shadows ── */
      boxShadow: {
        "vpds-xs": "0 1px 3px 0 rgba(0,0,0,0.05)",
        "vpds-sm": "0 1px 2px -1px rgba(0,0,0,0.1), 0 1px 3px 0 rgba(0,0,0,0.1)",
        "vpds-md": "0 4px 15px -1px rgba(0,0,0,0.08), 0 4px 2px -2px rgba(0,0,0,0.1)",
        "vpds-lg": "0 10px 18px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
        "vpds-xl": "0 20px 25px -5px rgba(0,0,0,0.1), 0 4px 10px 2px rgba(0,0,0,0.1)",
      },

      /* ── VPDS Component Heights ── */
      height: {
        "btn-sm": "36px",
        "btn-md": "46px",
        "btn-lg": "52px",
      },

      /* ── VPDS Breakpoints ── */
      screens: {
        xs: "320px",
        md: "768px",
        lg: "1024px",
        xl: "1440px",
      },
    },
  },
  plugins: [],
};
