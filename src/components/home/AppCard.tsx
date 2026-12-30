import { sendGAEvent } from '@next/third-parties/google'
import { Icon, type IconNamesType } from '#/components/Icon'
import type { AppType } from '#/constants/projects'

const STATUS_STYLES: Record<
  AppType['status'],
  { icon: IconNamesType; className: string }
> = {
  development: { icon: 'hammer', className: 'text-site-warn' },
  beta: { icon: 'flask-conical', className: 'text-site-info' },
  production: { icon: 'circle-check', className: 'text-site-live' },
  maintenance: { icon: 'wrench', className: 'text-site-muted' },
}

const StatusLabel = ({ status }: { status: AppType['status'] }) => {
  const { icon, className } = STATUS_STYLES[status]
  return (
    <span
      className={`ml-auto inline-flex items-center gap-1.5 self-center font-code text-sm ${className}`}
    >
      <Icon name={icon} className="size-5" />
      {status}
    </span>
  )
}

const BrowserDots = () => (
  <span aria-hidden="true" className="flex items-center gap-1">
    <span className="size-1.5 rounded-full bg-brand-danger" />
    <span className="size-1.5 rounded-full bg-brand-warning" />
    <span className="size-1.5 rounded-full bg-brand-success" />
  </span>
)

export const AppCard = ({
  title,
  description,
  link,
  screenshot,
  status,
}: AppType) => {
  const host = new URL(link).host

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      onClick={() =>
        sendGAEvent('event', 'Project link click', { value: { title } })
      }
      className="group flex flex-col gap-5 rounded-2xl border border-site-border bg-site-card p-6 transition-colors hover:border-site-accent focus-visible:border-site-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg md:col-span-2 md:flex-row lg:col-span-3"
    >
      {/* Lazy images skip loading while display:none, so only the visible theme's screenshot downloads */}
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-xl border border-site-border bg-site-raised md:w-1/2 lg:w-3/5">
        <img
          src={screenshot.app.light}
          alt={`${title} app screenshot`}
          loading="lazy"
          className="size-full object-cover object-left-top dark:hidden"
        />
        <img
          src={screenshot.app.dark}
          alt={`${title} app screenshot`}
          loading="lazy"
          className="hidden size-full object-cover object-left-top dark:block"
        />

        {/* Marketing site screenshot in a small browser window over the app */}
        <figure className="absolute bottom-3 right-3 w-[42%] overflow-hidden rounded-lg border border-site-border bg-site-bg shadow-xl shadow-black/20 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1">
          <div className="flex items-center gap-2 border-b border-site-border bg-site-card px-2 py-1.5">
            <BrowserDots />
            <span className="truncate font-code text-[10px] text-site-muted">
              {host}
            </span>
          </div>
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={screenshot.site.light}
              alt={`${title} website screenshot`}
              loading="lazy"
              className="size-full object-cover object-left-top dark:hidden"
            />
            <img
              src={screenshot.site.dark ?? screenshot.site.light}
              alt={`${title} website screenshot`}
              loading="lazy"
              className="hidden size-full object-cover object-left-top dark:block"
            />
          </div>
        </figure>
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-baseline gap-3">
          <h2 className="font-body text-2xl font-semibold text-site-strong">
            {title}
          </h2>
          <StatusLabel status={status} />
        </div>
        <p className="leading-relaxed">{description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 font-code text-sm text-site-accent">
          {host}
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  )
}
