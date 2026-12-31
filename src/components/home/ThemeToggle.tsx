'use client'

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
      className="inline-flex min-h-9 items-center gap-1.5 self-start rounded-[2px] border border-site-line bg-site-surface px-3 py-2 font-code text-[10px] uppercase tracking-[0.06em] text-site-ink transition-colors hover:border-site-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      onClick={() => setTheme(nextTheme)}
    >
      <span aria-hidden="true">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
