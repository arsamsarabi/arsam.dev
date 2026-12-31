import { DM_Mono, Familjen_Grotesk, Public_Sans } from 'next/font/google'

export const heading = Familjen_Grotesk({
  display: 'swap',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
})

export const body = Public_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-body',
})

export const code = DM_Mono({
  display: 'swap',
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-code',
})
