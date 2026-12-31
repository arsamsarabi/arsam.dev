import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
    },
    extend: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
        '3xl': '2048px',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        site: {
          bg: 'var(--site-bg)',
          surface: 'var(--site-surface)',
          card: 'var(--site-card)',
          raised: 'var(--site-raised)',
          border: 'var(--site-border)',
          line: 'var(--site-line)',
          'line-soft': 'var(--site-line-soft)',
          ink: 'var(--site-ink)',
          strong: 'var(--site-strong)',
          text: 'var(--site-text)',
          muted: 'var(--site-muted)',
          accent: 'var(--site-accent)',
          sky: 'var(--site-sky)',
          mint: 'var(--site-mint)',
          butter: 'var(--site-butter)',
          blush: 'var(--site-blush)',
          live: 'var(--site-live)',
          info: 'var(--site-info)',
          warn: 'var(--site-warn)',
        },
        brand: {
          primary: {
            lightest: 'var(--brand-primary-lightest)',
            light: 'var(--brand-primary-light)',
            DEFAULT: 'var(--brand-primary)',
            dark: 'var(--brand-primary-dark)',
            darkest: 'var(--brand-primary-darkest)',
          },
          secondary: {
            lightest: 'var(--brand-secondary-lightest)',
            light: 'var(--brand-secondary-light)',
            DEFAULT: 'var(--brand-secondary)',
            dark: 'var(--brand-secondary-dark)',
            darkest: 'var(--brand-secondary-darkest)',
          },
          accent: {
            lightest: 'var(--brand-accent-lightest)',
            light: 'var(--brand-accent-light)',
            DEFAULT: 'var(--brand-accent)',
            dark: 'var(--brand-accent-dark)',
            darkest: 'var(--brand-accent-darkest)',
          },
          success: {
            lightest: 'var(--brand-success-lightest)',
            light: 'var(--brand-success-light)',
            DEFAULT: 'var(--brand-success)',
            dark: 'var(--brand-success-dark)',
            darkest: 'var(--brand-success-darkest)',
          },
          danger: {
            lightest: 'var(--brand-danger-lightest)',
            light: 'var(--brand-danger-light)',
            DEFAULT: 'var(--brand-danger)',
            dark: 'var(--brand-danger-dark)',
            darkest: 'var(--brand-danger-darkest)',
          },
          warning: {
            lightest: 'var(--brand-warning-lightest)',
            light: 'var(--brand-warning-light)',
            DEFAULT: 'var(--brand-warning)',
            dark: 'var(--brand-warning-dark)',
            darkest: 'var(--brand-warning-darkest)',
          },
          light: 'hsl(var(--brand-light))',
          dark: 'hsl(var(--brand-dark))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        caret: {
          '50%': { opacity: '0' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        caret: 'caret 1s step-end infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
        code: [
          'var(--font-code)',
          "'Fira Code', 'Fira Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
        ],
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require('tailwindcss-animate')],
} satisfies Config

export default config
