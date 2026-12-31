import { type CurrentlyReading, getCurrentlyReading } from '#/lib/hardcover'
import { SocialLinks } from './SocialLinks'

const FOCUS =
  'rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-site-bg'

const SHELL =
  'border-t border-site-line lg:col-start-1 lg:row-start-2 lg:border-r lg:border-t-0'

const INNER =
  'flex flex-col gap-5 px-4 py-5 sm:px-6 lg:px-[22px] lg:pb-7 lg:pt-2'

const STARS = [0, 1, 2, 3, 4]

const Star = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6z" />
  </svg>
)

const formatRating = (rating: number) =>
  Number.isInteger(rating) ? String(rating) : rating.toFixed(1)

const StarRating = ({ rating }: { rating: number }) => {
  const clamped = Math.max(0, Math.min(5, rating))
  const label =
    clamped > 0 ? `Rated ${formatRating(clamped)} out of 5` : 'Not rated yet'

  return (
    <span
      className="inline-flex items-center gap-[2px]"
      role="img"
      aria-label={label}
    >
      {STARS.map((index) => {
        const fill = Math.max(0, Math.min(1, clamped - index))
        return (
          <span
            key={index}
            aria-hidden="true"
            className="relative inline-block size-[13px]"
          >
            <Star className="absolute inset-0 size-full text-site-line" />
            {fill > 0 ? (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star className="size-[13px] max-w-none text-site-accent" />
              </span>
            ) : null}
          </span>
        )
      })}
    </span>
  )
}

const ReadingCard = ({ reading }: { reading: CurrentlyReading }) => {
  const {
    title,
    author,
    coverUrl,
    rating,
    pagesRead,
    totalPages,
    percent,
    url,
  } = reading

  const coverInner = coverUrl ? (
    <img
      src={coverUrl}
      alt={`Cover of ${title}`}
      loading="lazy"
      className="size-full object-cover"
    />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-full items-center justify-center font-heading text-2xl font-medium text-site-muted"
    >
      {title.slice(0, 1)}
    </span>
  )

  const cover = (
    <div className="aspect-[2/3] w-[64px] shrink-0 self-start overflow-hidden rounded-[2px] border border-site-line bg-site-butter shadow-[2px_2px_0_0_var(--site-line)] sm:w-[84px] lg:w-[58px]">
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${title} on Hardcover`}
          className={`block size-full ${FOCUS}`}
        >
          {coverInner}
        </a>
      ) : (
        coverInner
      )}
    </div>
  )

  const ratingLabel =
    rating != null ? `${formatRating(rating)} / 5` : 'Not rated'
  const progressLabel =
    percent != null
      ? `${percent}%`
      : pagesRead != null && pagesRead > 0
        ? `${pagesRead} ${pagesRead === 1 ? 'page' : 'pages'}`
        : 'Not started'
  const pagesLabel =
    pagesRead != null && pagesRead > 0 && totalPages != null
      ? `Page ${pagesRead} of ${totalPages}`
      : totalPages != null
        ? `${totalPages} pages`
        : null

  return (
    <div className="overflow-hidden rounded-[4px] border border-site-line bg-site-surface">
      <div className="flex gap-3 p-2.5 sm:gap-4 sm:p-3 lg:gap-2.5 lg:p-2.5">
        {cover}
        <div className="min-w-0 flex-1 py-0.5">
          <h3 className="font-heading text-[15px] font-medium leading-[1.15] tracking-[-0.015em] text-site-ink sm:text-[19px] lg:text-[15px]">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} on Hardcover`}
                className={`transition-colors hover:text-site-accent ${FOCUS}`}
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {author ? (
            <p className="mt-1 font-code text-[9px] uppercase tracking-[0.06em] text-site-muted">
              {author}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <StarRating rating={rating ?? 0} />
            <span className="font-code text-[9px] uppercase tracking-[0.06em] text-site-muted">
              {ratingLabel}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-site-line px-2.5 pb-2.5 pt-2 sm:px-3 lg:px-2.5">
        <div className="flex items-baseline justify-between gap-2 font-code text-[9px] uppercase tracking-[0.06em]">
          <span className="text-site-muted">Progress</span>
          <span className="text-site-ink">{progressLabel}</span>
        </div>
        <div
          className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-site-line-soft"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent ?? 0}
          aria-label={`Reading progress for ${title}`}
        >
          <div
            className="h-full rounded-full bg-site-accent"
            style={{ width: `${percent ?? 0}%` }}
          />
        </div>
        {pagesLabel ? (
          <p className="mt-1.5 font-code text-[9px] uppercase tracking-[0.06em] text-site-muted">
            {pagesLabel}
          </p>
        ) : null}
      </div>
    </div>
  )
}

const ReadingSkeleton = () => (
  <div
    aria-hidden="true"
    className="overflow-hidden rounded-[4px] border border-site-line bg-site-surface"
  >
    <div className="flex gap-2.5 p-2.5 motion-safe:animate-pulse sm:gap-4 sm:p-3 lg:gap-2.5 lg:p-2.5">
      <div className="aspect-[2/3] w-[64px] shrink-0 self-start rounded-[2px] border border-site-line bg-site-line-soft sm:w-[84px] lg:w-[58px]" />
      <div className="flex-1 space-y-2 py-1">
        <div className="h-3 w-4/5 rounded-[2px] bg-site-line-soft" />
        <div className="h-2 w-2/5 rounded-[2px] bg-site-line-soft" />
        <div className="mt-3 h-2 w-3/5 rounded-[2px] bg-site-line-soft" />
      </div>
    </div>
    <div className="space-y-2 border-t border-site-line px-2.5 py-2.5 motion-safe:animate-pulse sm:px-3 lg:px-2.5">
      <div className="h-2 w-1/2 rounded-[2px] bg-site-line-soft" />
      <div className="h-[3px] w-full rounded-full bg-site-line-soft" />
    </div>
  </div>
)

const SidebarBody = ({
  reading,
  loading = false,
}: {
  reading: CurrentlyReading | null
  loading?: boolean
}) => (
  <div className={INNER}>
    <div>
      <span className="mb-1.5 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
        Elsewhere
      </span>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 lg:flex-col">
        <SocialLinks variant="rail" />
      </div>
    </div>

    {loading || reading ? (
      <div>
        <span className="mb-2 block font-code text-[10px] uppercase tracking-[0.09em] text-site-muted">
          Currently reading
        </span>
        {reading ? <ReadingCard reading={reading} /> : <ReadingSkeleton />}
      </div>
    ) : null}
  </div>
)

export const SocialSidebar = async () => {
  const reading = await getCurrentlyReading()

  return (
    <aside aria-label="Socials and reading" className={SHELL}>
      <SidebarBody reading={reading} />
    </aside>
  )
}

export const SocialSidebarSkeleton = () => (
  <aside aria-label="Socials and reading" className={SHELL}>
    <SidebarBody reading={null} loading />
  </aside>
)
