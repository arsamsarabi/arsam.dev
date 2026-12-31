import { MY_RECENT_EMPLOYERS } from '#/constants/employment'
import { MY_SOCIAL_LINKS } from '#/constants/socials'

export const WorkLog = () => {
  const moreLinkClass =
    'inline-flex items-center gap-1.5 rounded-[2px] border-b border-transparent pb-0.5 font-code text-[10.5px] uppercase tracking-[0.06em] text-site-accent hover:border-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg'

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-6 pb-12 lg:pb-[58px]"
    >
      <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-site-ink pb-2.5">
        <h2
          id="work-title"
          className="font-heading text-[28px] font-medium leading-[1.05] tracking-[-0.025em] text-site-ink"
        >
          Where I&apos;ve worked
        </h2>
        <span className="ml-auto font-code text-[10px] uppercase tracking-[0.08em] text-site-muted">
          [ 04 — git log --work --tail 5 ]
        </span>
      </div>
      <div>
        {MY_RECENT_EMPLOYERS.map(({ title, role, duration, link }) => (
          <div
            key={title}
            className="grid grid-cols-1 gap-1 border-b border-site-line py-3.5 sm:grid-cols-[232px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-5"
          >
            <div>
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[2px] font-code text-xs font-medium text-site-ink transition-colors hover:text-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
                >
                  {title}
                </a>
              ) : (
                <span className="font-code text-xs font-medium text-site-ink">
                  {title}
                </span>
              )}
            </div>
            <p className="text-[13.5px] leading-[1.55] text-site-muted">
              {role}
            </p>
            <span className="whitespace-nowrap font-code text-[10px] uppercase tracking-[0.05em] text-site-muted">
              {duration}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        <a
          href={MY_SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noreferrer"
          className={moreLinkClass}
        >
          more on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
