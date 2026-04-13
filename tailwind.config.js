module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Healthcare Professional Confidence
        primary: {
          DEFAULT: "#00b8ff", // cyan-500
          50: "#e0f7ff", // cyan-50
          100: "#b3ecff", // cyan-100
          200: "#80e0ff", // cyan-200
          300: "#4dd4ff", // cyan-300
          400: "#26c6ff", // cyan-400
          500: "#00b8ff", // cyan-500
          600: "#00a3e6", // cyan-600
          700: "#008acc", // cyan-700
          800: "#0071b3", // cyan-800
          900: "#004d80", // cyan-900
        },
        // Secondary Colors - Supporting navigation
        secondary: {
          DEFAULT: "#009bd6", // sky-600
          50: "#e0f4fc", // sky-50
          100: "#b3e5f7", // sky-100
          200: "#80d4f2", // sky-200
          300: "#4dc3ed", // sky-300
          400: "#26b5e9", // sky-400
          500: "#00a7e5", // sky-500
          600: "#009bd6", // sky-600
          700: "#0087c2", // sky-700
          800: "#0073ad", // sky-800
          900: "#005580", // sky-900
        },
        // Accent Colors - Call-to-action prominence
        accent: {
          DEFAULT: "#00719c", // teal-700
          50: "#e0f2f7", // teal-50
          100: "#b3dfeb", // teal-100
          200: "#80cadf", // teal-200
          300: "#4db5d3", // teal-300
          400: "#26a5ca", // teal-400
          500: "#0095c1", // teal-500
          600: "#0085b3", // teal-600
          700: "#00719c", // teal-700
          800: "#005d85", // teal-800
          900: "#003d5c", // teal-900
        },
        // Background Colors
        background: "#fafbfc", // slate-50
        surface: "#f1f5f9", // slate-100
        // Text Colors
        text: {
          primary: "#1e293b", // slate-800
          secondary: "#64748b", // slate-500
          muted: "#94a3b8", // slate-400
        },
        // Semantic Colors
        success: {
          DEFAULT: "#059669", // emerald-600
          light: "#d1fae5", // emerald-100
          dark: "#047857", // emerald-700
        },
        warning: {
          DEFAULT: "#d97706", // amber-600
          light: "#fef3c7", // amber-100
          dark: "#b45309", // amber-700
        },
        error: {
          DEFAULT: "#dc2626", // red-600
          light: "#fee2e2", // red-100
          dark: "#b91c1c", // red-700
        },
        // Border Colors
        border: {
          DEFAULT: "#e2e8f0", // slate-200
          light: "#f1f5f9", // slate-100
        },
      },
      fontFamily: {
        headline: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        cta: ['Poppins', 'sans-serif'],
        accent: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'base': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'in-out': 'ease-in-out',
        'out': 'ease-out',
      },
    },
  },
  plugins: [],
}