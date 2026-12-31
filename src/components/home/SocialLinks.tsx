'use client'

import { sendGAEvent } from '@next/third-parties/google'
import { MY_SOCIAL_LINKS } from '#/constants/socials'

export const SOCIAL_ITEMS = [
  { key: 'github', label: 'GitHub', href: MY_SOCIAL_LINKS.github },
  { key: 'instagram', label: 'Instagram', href: MY_SOCIAL_LINKS.instagram },
  { key: 'linkedin', label: 'LinkedIn', href: MY_SOCIAL_LINKS.linkedin },
] as const

type SocialLinksProps = {
  variant: 'rail' | 'contact'
}

export const SocialLinks = ({ variant }: SocialLinksProps) => {
  const linkClass =
    variant === 'rail'
      ? 'inline-flex items-center gap-1.5 rounded-[2px] font-code text-[10.5px] uppercase tracking-[0.05em] text-site-muted transition-colors hover:text-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg'
      : 'inline-flex items-center gap-1 rounded-[2px] border-b border-transparent pb-0.5 font-code text-[10.5px] uppercase tracking-[0.06em] text-site-ink transition-colors hover:border-site-accent hover:text-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg'

  return (
    <>
      {SOCIAL_ITEMS.map(({ key, label, href }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={linkClass}
          onClick={() =>
            sendGAEvent('event', 'Social link click', {
              value: { name: key },
            })
          }
        >
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </>
  )
}
