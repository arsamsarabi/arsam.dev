import { sendGAEvent } from '@next/third-parties/google'
import type { AppType } from '#/constants/projects'

const TINTS = ['bg-site-sky', 'bg-site-mint', 'bg-site-butter', 'bg-site-blush']

export type AppCardProps = {
  app: AppType
  index: number
}

export const AppCard = ({ app, index }: AppCardProps) => {
  const tint = TINTS[index % TINTS.length]
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="group overflow-hidden rounded-[4px] border border-site-line bg-site-surface transition-colors hover:border-site-accent">
      <a
        href={app.link}
        target="_blank"
        rel="noreferrer"
        onClick={() =>
          sendGAEvent('event', 'Project link click', {
            value: { title: app.title },
          })
        }
        className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-site-accent"
      >
        <div
          className={`m-2.5 mb-0 aspect-[16/10] overflow-hidden rounded-[2px] border border-site-line ${tint}`}
        >
          {/* Lazy images skip loading while display:none, so only the visible theme's screenshot downloads */}
          <img
            src={app.screenshot.app.light}
            alt={`${app.title} app screenshot`}
            loading="lazy"
            className="size-full object-cover object-left-top dark:hidden"
          />
          <img
            src={app.screenshot.app.dark}
            alt={`${app.title} app screenshot`}
            loading="lazy"
            className="hidden size-full object-cover object-left-top dark:block"
          />
        </div>
        <div className="flex flex-col gap-2.5 px-[18px] pb-[18px] pt-[15px]">
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`rounded-[2px] px-2 py-1 font-code text-[9.5px] uppercase tracking-[0.06em] text-site-ink ${tint}`}
            >
              {app.status}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-code text-[10px] tracking-[0.08em] text-site-muted">
              {number}
            </span>
            <h3 className="font-heading text-[27px] font-medium leading-none tracking-[-0.025em] text-site-ink">
              {app.title}
            </h3>
            <span
              aria-hidden="true"
              className="ml-auto text-base text-site-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-site-muted">
            {app.description}
          </p>
        </div>
      </a>
    </article>
  )
}
