import { SocialLinks } from './SocialLinks'

const EMAIL = 'me@arsam.dev'

export const ContactCard = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-6 border-t border-site-ink pb-6 pt-10"
    >
      <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="font-code text-[11px] uppercase tracking-[0.09em] text-site-accent">
            [ 05 — Contact ]
          </p>
          <p className="mb-3.5 mt-4 font-code text-[11px] tracking-[0.05em] text-site-muted">
            <span aria-hidden="true" className="text-site-accent">
              $
            </span>{' '}
            contact --say-hello
          </p>
          <h2
            id="contact-title"
            className="font-heading text-[clamp(2.625rem,6vw,4.125rem)] font-medium leading-[0.96] tracking-[-0.035em] text-site-ink"
          >
            Let&apos;s{' '}
            <em className="font-normal italic text-site-accent">talk.</em>
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-[2px] border-b border-site-accent pb-[3px] font-code text-[12.5px] tracking-[0.02em] text-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg"
          >
            {EMAIL} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="flex flex-col gap-3.5 lg:pb-1">
          <nav
            aria-label="Social links"
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            <SocialLinks variant="contact" />
          </nav>
          <span className="font-code text-[10px] uppercase tracking-[0.07em] text-site-muted">
            arsam.dev
          </span>
        </div>
      </div>
    </section>
  )
}
