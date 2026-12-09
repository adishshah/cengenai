/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#040D1B",
        navy: "#071B33",
        elev: "#0A2445",
        subl: "#0F325E",
        cblue: "#1457D9",
        sky: { DEFAULT: "#38BDF8", 500: "#38BDF8" },
        pale: "#EAF3FF",
        vio: "#5936FF",
        head: "#7DE3FF",   // bright headings on dark
        soft: "#B4C6EA",   // descriptions on dark
        dim: "#8EA3CC",    // fine print on dark
        body: "#4D5F8A"    // descriptions on light
      },
      fontFamily: {
        display: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
