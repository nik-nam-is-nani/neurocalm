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
        // Primary Colors - Trustworthy Calm
        primary: {
          DEFAULT: "#4A90A4", // trustworthy-calm
          50: "#F0F7F9", // trustworthy-calm-50
          100: "#D6EBF1", // trustworthy-calm-100
          200: "#B8DCE6", // trustworthy-calm-200
          300: "#8BC4D3", // trustworthy-calm-300
          400: "#6AACBE", // trustworthy-calm-400
          500: "#4A90A4", // trustworthy-calm-500
          600: "#3D7A8A", // trustworthy-calm-600
          700: "#326470", // trustworthy-calm-700
          800: "#284E56", // trustworthy-calm-800
          900: "#1F3A40", // trustworthy-calm-900
        },
        // Secondary Colors - Growth Hope
        secondary: {
          DEFAULT: "#7FB069", // growth-hope
          50: "#F4F9F1", // growth-hope-50
          100: "#E5F2DD", // growth-hope-100
          200: "#D1E8C4", // growth-hope-200
          300: "#B5DA9E", // growth-hope-300
          400: "#9AC583", // growth-hope-400
          500: "#7FB069", // growth-hope-500
          600: "#6A9456", // growth-hope-600
          700: "#557845", // growth-hope-700
          800: "#425C36", // growth-hope-800
          900: "#324429", // growth-hope-900
        },
        // Accent Colors - Warm Encouragement
        accent: {
          DEFAULT: "#F4A261", // warm-encouragement
          50: "#FEF8F2", // warm-encouragement-50
          100: "#FDEEE0", // warm-encouragement-100
          200: "#FBDCC1", // warm-encouragement-200
          300: "#F8C394", // warm-encouragement-300
          400: "#F6B27D", // warm-encouragement-400
          500: "#F4A261", // warm-encouragement-500
          600: "#E08A47", // warm-encouragement-600
          700: "#C67233", // warm-encouragement-700
          800: "#A85C24", // warm-encouragement-800
          900: "#8A4A1A", // warm-encouragement-900
        },
        // Background Colors
        background: "#FEFEFE", // clean-canvas
        surface: "#F8F9FA", // subtle-depth
        // Text Colors
        text: {
          primary: "#2D3748", // clear-reading
          secondary: "#718096", // gentle-hierarchy
        },
        // Status Colors
        success: {
          DEFAULT: "#68D391", // earned-celebration
          50: "#F0FFF4", // earned-celebration-50
          100: "#C6F6D5", // earned-celebration-100
          200: "#9AE6B4", // earned-celebration-200
          300: "#68D391", // earned-celebration-300
          400: "#48BB78", // earned-celebration-400
          500: "#38A169", // earned-celebration-500
          600: "#2F855A", // earned-celebration-600
          700: "#276749", // earned-celebration-700
          800: "#22543D", // earned-celebration-800
          900: "#1C4532", // earned-celebration-900
        },
        warning: {
          DEFAULT: "#F6AD55", // gentle-attention
          50: "#FFFAF0", // gentle-attention-50
          100: "#FEEBC8", // gentle-attention-100
          200: "#FBD38D", // gentle-attention-200
          300: "#F6AD55", // gentle-attention-300
          400: "#ED8936", // gentle-attention-400
          500: "#DD6B20", // gentle-attention-500
          600: "#C05621", // gentle-attention-600
          700: "#9C4221", // gentle-attention-700
          800: "#7B341E", // gentle-attention-800
          900: "#652B19", // gentle-attention-900
        },
        error: {
          DEFAULT: "#FC8181", // supportive-concern
          50: "#FFF5F5", // supportive-concern-50
          100: "#FED7D7", // supportive-concern-100
          200: "#FEB2B2", // supportive-concern-200
          300: "#FC8181", // supportive-concern-300
          400: "#F56565", // supportive-concern-400
          500: "#E53E3E", // supportive-concern-500
          600: "#C53030", // supportive-concern-600
          700: "#9B2C2C", // supportive-concern-700
          800: "#822727", // supportive-concern-800
          900: "#63171B", // supportive-concern-900
        },
        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // minimal-separation
          light: "#F7FAFC", // subtle-separation
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.5' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.6' }],
        'xl': ['1.25rem', { lineHeight: '1.5' }],
        '2xl': ['1.5rem', { lineHeight: '1.4' }],
        '3xl': ['1.875rem', { lineHeight: '1.3' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(74, 144, 164, 0.05)',
        'organic': '0 4px 20px rgba(74, 144, 164, 0.08)',
        'focused': '0 6px 25px rgba(74, 144, 164, 0.12)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'gentle-fade': 'gentleFade 0.3s ease-out',
        'gentle-slide': 'gentleSlide 0.3s ease-out',
      },
      keyframes: {
        gentleFade: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gentleSlide: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionDuration: {
        '300': '300ms',
      },
      transitionTimingFunction: {
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-balance': {
          'text-wrap': 'balance',
        },
        '.shadow-organic': {
          'box-shadow': '0 4px 20px rgba(74, 144, 164, 0.08)',
        },
        '.shadow-gentle': {
          'box-shadow': '0 2px 10px rgba(74, 144, 164, 0.05)',
        },
        '.shadow-focused': {
          'box-shadow': '0 6px 25px rgba(74, 144, 164, 0.12)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}