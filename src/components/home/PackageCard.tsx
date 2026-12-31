'use client'

import { sendGAEvent } from '@next/third-parties/google'
import type { ProjectType } from '#/constants/projects'

export type PackageCardProps = {
  pkg: ProjectType
}

export const PackageCard = ({ pkg }: PackageCardProps) => {
  const badgeClass = pkg.badge === 'New' ? 'bg-site-mint' : 'bg-site-sky'

  return (
    <div className="grid grid-cols-1 gap-2 border-b border-site-line py-3.5 sm:grid-cols-[232px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-5">
      <div className="flex flex-col items-start gap-1.5">
        <a
          href={pkg.link}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            sendGAEvent('event', 'Project link click', {
              value: { title: pkg.title },
            })
          }
          className="rounded-[2px] font-code text-xs font-medium text-site-ink transition-colors hover:text-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
        >
          {pkg.name}
        </a>
        <span
          className={`rounded-[2px] px-[7px] py-[3px] font-code text-[9px] uppercase tracking-[0.07em] text-site-ink ${badgeClass}`}
        >
          {pkg.badge}
        </span>
      </div>
      <p className="text-[13.5px] leading-[1.55] text-site-muted">
        {pkg.description}
      </p>
      <a
        href={pkg.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`${pkg.name} on npm`}
        onClick={() =>
          sendGAEvent('event', 'Project link click', {
            value: { title: pkg.title },
          })
        }
        className="inline-flex min-h-9 items-center gap-1.5 justify-self-start whitespace-nowrap rounded-[2px] font-code text-[10px] uppercase tracking-[0.06em] text-site-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
      >
        npm <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}
