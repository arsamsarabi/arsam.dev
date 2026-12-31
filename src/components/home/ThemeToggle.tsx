'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme()
  // The theme is only known on the client; the visuals come from the .dark class on <html>
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = mounted && resolvedTheme === 'dark'
  const nextTheme = isDark ? 'light' : 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      title={`Switch to ${nextTheme} theme`}
      className="inline-flex items-center gap-0.5 self-start rounded-[2px] border border-site-line bg-site-surface p-1 transition-colors hover:border-site-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
      onClick={() => setTheme(nextTheme)}
    >
      <span
        aria-hidden="true"
        className={`inline-flex size-7 items-center justify-center rounded-[2px] transition-colors ${
          isDark ? 'text-site-muted' : 'bg-site-butter text-site-ink'
        }`}
      >
        <Sun className="size-3.5" strokeWidth={1.75} />
      </span>
      <span
        aria-hidden="true"
        className={`inline-flex size-7 items-center justify-center rounded-[2px] transition-colors ${
          isDark ? 'bg-site-sky text-site-ink' : 'text-site-muted'
        }`}
      >
        <Moon className="size-3.5" strokeWidth={1.75} />
      </span>
    </button>
  )
}
