'use client'

import { MY_RECENT_EMPLOYERS } from '#/constants/employment'
import { MY_APPS, MY_PROJECT_LINKS } from '#/constants/projects'
import { MY_SOCIAL_LINKS } from '#/constants/socials'
import { useSendPageLoadedEvent } from '#/hooks/useSendPageLoadedEvent'
import { AppCard } from './AppCard'
import { ContactCard } from './ContactCard'
import { PackageCard } from './PackageCard'
import { SocialLinks } from './SocialLinks'
import { ThemeToggle } from './ThemeToggle'
import { WorkLog } from './WorkLog'

const PACKAGES = MY_PROJECT_LINKS.filter(({ display }) => display)

const NAV = [
  { href: '#apps', n: '01', label: 'Apps' },
  { href: '#packages', n: '02', label: 'Packages' },
  { href: '#work', n: '03', label: 'Work' },
  { href: '#contact', n: '04', label: 'Contact' },
]

const [CURRENT_ROLE, ...EARLIER_ROLES] = MY_RECENT_EMPLOYERS
const EARLIER_TEXT =
  EARLIER_ROLES.length === 1
    ? EARLIER_ROLES[0].title
    : `${EARLIER_ROLES.slice(0, -1)
        .map(({ title }) => title)
        .join(', ')} and ${EARLIER_ROLES[EARLIER_ROLES.length - 1].title}`

const FOCUS =
  'rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg'

export const HomePage = () => {
  useSendPageLoadedEvent({ page: 'Home page' })

  return (
    <div className="atelier-sheet min-h-svh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-[2px] focus:border focus:border-site-ink focus:bg-site-surface focus:px-3 focus:py-2 focus:font-code focus:text-[11px] focus:uppercase focus:tracking-[0.06em] focus:text-site-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto min-h-svh w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-site-line-soft bg-site-bg sm:w-[calc(100%-3rem)]">
        <div className="grid min-h-svh lg:grid-cols-[228px_minmax(0,1fr)]">
          <aside className="border-b border-site-line lg:border-b-0 lg:border-r">
            <div className="flex flex-col gap-5 px-4 py-5 sm:px-6 lg:sticky lg:top-0 lg:h-svh lg:gap-6 lg:overflow-y-auto lg:px-[22px] lg:pb-7 lg:pt-7">
              <div>
                <p className="font-code text-[11px] font-medium uppercase tracking-[0.07em] text-site-ink">
                  ARSAM SARABI <span className="text-site-accent">✳</span>
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-site-muted">
                  <strong className="font-medium text-site-ink">
                    Staff Software Engineer
                  </strong>{' '}
                  @ ONI.
                  <br />
                  Product maker.
                </p>
              </div>

              <nav aria-label="Sections">
                <ul className="flex flex-wrap gap-x-4 gap-y-0.5 lg:flex-col lg:gap-0.5">
                  {NAV.map(({ href, n, label }) => (
                    <li key={href}>
                      <a
                        href={href}
                        className={`flex items-baseline gap-2.5 py-1 font-code text-[11px] uppercase tracking-[0.07em] text-site-muted transition-colors hover:text-site-ink lg:py-2 ${FOCUS}`}
                      >
                        <span className="text-[10px] text-site-accent">
                          {n}
                        </span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <span className="mb-1.5 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
                  Elsewhere
                </span>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 lg:flex-col">
                  <SocialLinks variant="rail" />
                </div>
              </div>

              <ThemeToggle />
            </div>
          </aside>

          <main
            id="main-content"
            className="min-w-0 px-4 pb-1 sm:px-6 lg:px-10"
          >
            <section
              aria-labelledby="hero-title"
              className="grid gap-8 py-9 lg:grid-cols-[minmax(0,1.45fr)_250px] lg:gap-12 lg:pb-[54px] lg:pt-[62px]"
            >
              <div>
                <p className="mb-5 flex items-center gap-2 font-code text-[11px] uppercase tracking-[0.09em] text-site-accent">
                  [ 01 — ARSAM SARABI ]
                </p>
                <h1
                  id="hero-title"
                  className="font-heading text-[clamp(2.75rem,7.5vw,5rem)] font-medium leading-[0.95] tracking-[-0.035em] text-site-ink"
                >
                  Staff Software Engineer
                  <br />
                  and{' '}
                  <em className="font-normal italic text-site-accent">
                    product maker.
                  </em>
                </h1>
                <p className="mt-6 max-w-[560px] text-[15.5px] leading-[1.68] text-site-muted">
                  I design and build enterprise-grade applications that scale,
                  and lead the teams behind them. In my own time I create open
                  source apps, developer tooling and npm packages.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Staff Software Engineer @ ONI',
                    'Open source apps',
                    'Developer tooling',
                    'npm packages',
                  ].map((label) => (
                    <li
                      key={label}
                      className="rounded-[2px] border border-site-line bg-site-surface px-2.5 py-1.5 font-code text-[10px] uppercase tracking-[0.06em] text-site-muted"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              <aside
                aria-label="At a glance"
                className="flex flex-col gap-5 border-t border-site-line pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-1"
              >
                <div>
                  <span className="mb-1.5 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
                    Now
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-site-muted">
                    <strong className="font-medium text-site-ink">
                      {CURRENT_ROLE.role}
                    </strong>{' '}
                    @{' '}
                    <a
                      href={CURRENT_ROLE.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`border-b border-transparent text-site-accent hover:border-site-accent ${FOCUS}`}
                    >
                      {CURRENT_ROLE.title}
                    </a>
                    <br />
                    {CURRENT_ROLE.duration}
                  </p>
                </div>
                <div>
                  <span className="mb-1.5 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
                    Before
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-site-muted">
                    {EARLIER_TEXT}.
                  </p>
                </div>
                <div>
                  <span className="mb-1.5 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
                    Say hello
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-site-muted">
                    <a
                      href="mailto:me@arsam.dev"
                      className={`border-b border-transparent text-site-accent hover:border-site-accent ${FOCUS}`}
                    >
                      me@arsam.dev
                    </a>
                  </p>
                </div>
              </aside>
            </section>

            <section
              id="apps"
              aria-labelledby="apps-title"
              className="scroll-mt-6 pb-12 lg:pb-[58px]"
            >
              <div className="mb-7 flex items-baseline justify-between gap-4 border-b border-site-line pb-3">
                <h2
                  id="apps-title"
                  className="font-code text-[10.5px] font-medium uppercase tracking-[0.08em] text-site-ink"
                >
                  [ 02 — Apps ]
                </h2>
                <span className="font-code text-[10.5px] uppercase tracking-[0.08em] text-site-muted">
                  {String(MY_APPS.length).padStart(2, '0')} apps
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {MY_APPS.map((app, index) => (
                  <AppCard key={app.title} app={app} index={index} />
                ))}
              </div>
            </section>

            <section
              id="packages"
              aria-labelledby="packages-title"
              className="scroll-mt-6 pb-12 lg:pb-[58px]"
            >
              <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-site-ink pb-2.5">
                <h2
                  id="packages-title"
                  className="font-heading text-[28px] font-medium leading-[1.05] tracking-[-0.025em] text-site-ink"
                >
                  Packages on npm
                </h2>
                <span className="ml-auto font-code text-[10px] uppercase tracking-[0.08em] text-site-muted">
                  [ 03 — Packages ]
                </span>
              </div>
              <div className="border-t border-site-line">
                {PACKAGES.map((pkg) => (
                  <PackageCard key={pkg.name} pkg={pkg} />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href="https://www.npmjs.com/~arsamsarabi"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-code text-[10.5px] uppercase tracking-[0.06em] text-site-accent hover:border-site-accent ${FOCUS}`}
                >
                  More packages on npm <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={MY_SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-code text-[10.5px] uppercase tracking-[0.06em] text-site-accent hover:border-site-accent ${FOCUS}`}
                >
                  More projects on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>

            <WorkLog />
            <ContactCard />

            <div className="flex flex-wrap justify-between gap-2.5 border-t border-site-line py-3.5 font-code text-[9.5px] uppercase tracking-[0.07em] text-site-muted">
              <span>© {new Date().getFullYear()} Arsam Sarabi</span>
              <span>arsam.dev</span>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
