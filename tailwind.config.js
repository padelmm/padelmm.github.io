import plugin from "tailwindcss/plugin";

// Sizes come from `--fs-*` in index.css so the Text size preference can
// grow them. Line heights are ratios of the size, which keeps the
// Default level pixel-identical to Tailwind's stock values. `2xl` and up
// stay stock: those are the LCD digits and headings that already read well.
const scaled = (token, lineHeight) => [
  `var(--fs-${token})`,
  lineHeight ? { lineHeight: `calc(var(--fs-${token}) * ${lineHeight})` } : {},
];

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bl: {
          navy: "#0a1428",
          deep: "#0f1f3d",
          ink: "#1a2a4a",
          mist: "#243558",
          gold: "#facc15",
          cyan: "#22d3ee",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ['"SF Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      boxShadow: {
        glass:
          "0 8px 24px -8px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        lcd: "0 0 12px rgba(34,211,238,0.35)",
        "lcd-gold": "0 0 12px rgba(250,204,21,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      fontSize: {
        "4xs": scaled("4xs"),
        "3xs": scaled("3xs"),
        "2xs": scaled("2xs"),
        xs: scaled("xs", "4 / 3"),
        sm: scaled("sm", "10 / 7"),
        base: scaled("base", "1.5"),
        lg: scaled("lg", "14 / 9"),
        xl: scaled("xl", "1.4"),
      },
    },
  },
  plugins: [
    // `bigtext:` applies only when the Text size preference is above Default.
    plugin(({ addVariant }) => {
      addVariant(
        "bigtext",
        ':root:is([data-text-size="large"],[data-text-size="larger"],[data-text-size="largest"]) &',
      );
    }),
  ],
};
