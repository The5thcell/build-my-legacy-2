/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* gold-transparent */
        input: "var(--color-input)", /* elevated-navy */
        ring: "var(--color-ring)", /* warm-gold */
        background: "var(--color-background)", /* cosmic-black */
        foreground: "var(--color-foreground)", /* warm-off-white */
        primary: {
          DEFAULT: "var(--color-primary)", /* warm-gold */
          foreground: "var(--color-primary-foreground)", /* cosmic-black */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* deep-navy */
          foreground: "var(--color-secondary-foreground)", /* warm-off-white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* warm-brown-red */
          foreground: "var(--color-destructive-foreground)", /* warm-off-white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* deep-navy */
          foreground: "var(--color-muted-foreground)", /* soft-blue-gray */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* muted-bronze */
          foreground: "var(--color-accent-foreground)", /* warm-off-white */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* elevated-navy */
          foreground: "var(--color-popover-foreground)", /* warm-off-white */
        },
        card: {
          DEFAULT: "var(--color-card)", /* elevated-navy */
          foreground: "var(--color-card-foreground)", /* warm-off-white */
        },
        success: {
          DEFAULT: "var(--color-success)", /* deep-forest-green */
          foreground: "var(--color-success-foreground)", /* warm-off-white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* dark-goldenrod */
          foreground: "var(--color-warning-foreground)", /* warm-off-white */
        },
        error: {
          DEFAULT: "var(--color-error)", /* warm-brown-red */
          foreground: "var(--color-error-foreground)", /* warm-off-white */
        },
        surface: "var(--color-surface)", /* elevated-navy */
        'text-primary': "var(--color-text-primary)", /* warm-off-white */
        'text-secondary': "var(--color-text-secondary)", /* soft-blue-gray */
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'caption': ['Source Sans Pro', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        breathe: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        },
        'stellar-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-out-right': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        breathe: "breathe 2s ease-in-out infinite alternate",
        'stellar-pulse': "stellar-pulse 2s ease-in-out infinite",
        'fade-in': "fade-in 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        'slide-in-right': "slide-in-right 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        'slide-out-right': "slide-out-right 300ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
      boxShadow: {
        'cosmic': '0 0 20px rgba(212, 175, 55, 0.15)',
        'depth': '0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)',
        'depth-lg': '0 8px 25px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
        'depth-sm': '0 2px 4px rgba(0, 0, 0, 0.05)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}