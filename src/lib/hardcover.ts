import { unstable_cache } from 'next/cache'
import { env } from '#/utils/env'

const HARDCOVER_ENDPOINT =
  process.env.HARDCOVER_API_URL || 'https://api.hardcover.app/v1/graphql'

const CURRENTLY_READING_QUERY = `
  query CurrentlyReading {
    me {
      user_books(
        where: { status_id: { _eq: 2 } }
        order_by: { updated_at: desc }
        limit: 1
      ) {
        rating
        book {
          title
          pages
          slug
          image {
            url
          }
          contributions {
            author {
              name
            }
          }
        }
        edition {
          pages
          image {
            url
          }
        }
        user_book_reads(order_by: { id: desc }, limit: 1) {
          progress_pages
          progress
        }
      }
    }
  }
`

export type CurrentlyReading = {
  title: string
  author: string | null
  coverUrl: string | null
  rating: number | null
  pagesRead: number | null
  totalPages: number | null
  percent: number | null
  url: string | null
}

type RawUserBook = {
  rating?: number | string | null
  book?: {
    title?: string | null
    pages?: number | string | null
    slug?: string | null
    image?: { url?: string | null } | null
    contributions?: Array<{
      author?: { name?: string | null } | null
    } | null> | null
  } | null
  edition?: {
    pages?: number | string | null
    image?: { url?: string | null } | null
  } | null
  user_book_reads?: Array<{
    progress_pages?: number | string | null
    progress?: number | string | null
  } | null> | null
}

type RawMe = {
  user_books?: RawUserBook[] | null
}

type RawCurrentlyReadingResponse = {
  data?: {
    me?: RawMe | RawMe[] | null
  }
  errors?: Array<{ message?: string }>
}

const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const toHttpUrl = (value: unknown): string | null =>
  typeof value === 'string' && /^https?:\/\//.test(value) ? value : null

const normalizeReading = (
  payload: RawCurrentlyReadingResponse
): CurrentlyReading | null => {
  const me = Array.isArray(payload.data?.me)
    ? payload.data?.me[0]
    : payload.data?.me
  const userBook = me?.user_books?.[0]
  const book = userBook?.book

  if (!book?.title) return null

  const read = userBook?.user_book_reads?.[0]
  const pagesRead = toNumber(read?.progress_pages)
  const totalPages = toNumber(userBook?.edition?.pages) ?? toNumber(book.pages)

  let percent: number | null = null
  if (pagesRead != null && totalPages && totalPages > 0) {
    percent = clamp(Math.round((pagesRead / totalPages) * 100), 0, 100)
  } else {
    const rawProgress = toNumber(read?.progress)
    if (rawProgress != null && rawProgress > 0) {
      percent = clamp(
        Math.round(rawProgress <= 1 ? rawProgress * 100 : rawProgress),
        0,
        100
      )
    } else if (pagesRead === 0) {
      percent = 0
    }
  }

  const rawRating = toNumber(userBook?.rating)
  const rating = rawRating != null ? clamp(rawRating, 0, 5) : null

  const authors =
    book.contributions
      ?.map((contribution) => contribution?.author?.name)
      .filter((name): name is string => Boolean(name)) ?? []

  return {
    title: book.title,
    author: authors.length > 0 ? authors.join(', ') : null,
    coverUrl:
      toHttpUrl(book.image?.url) ?? toHttpUrl(userBook?.edition?.image?.url),
    rating,
    pagesRead,
    totalPages,
    percent,
    url: book.slug ? `https://hardcover.app/books/${book.slug}` : null,
  }
}

const fetchCurrentlyReading = async (
  token: string
): Promise<CurrentlyReading | null> => {
  const response = await fetch(HARDCOVER_ENDPOINT, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
      'user-agent': 'arsam.dev portfolio (https://arsam.dev)',
    },
    body: JSON.stringify({ query: CURRENTLY_READING_QUERY }),
    cache: 'no-store',
    signal: AbortSignal.timeout(6000),
  })

  if (!response.ok) {
    throw new Error(`Hardcover API returned ${response.status}`)
  }

  const payload = (await response.json()) as RawCurrentlyReadingResponse

  if (payload.errors?.length) {
    throw new Error(
      payload.errors[0]?.message ?? 'Hardcover API returned an error'
    )
  }

  return normalizeReading(payload)
}

// Cache for one minute so reading progress updates soon after a change in Hardcover.
const getCachedCurrentlyReading = unstable_cache(
  async (token: string) => fetchCurrentlyReading(token),
  ['hardcover-currently-reading'],
  { revalidate: 60 }
)

export const getCurrentlyReading =
  async (): Promise<CurrentlyReading | null> => {
    const token = env.HARDCOVER_API_TOKEN?.trim()
    if (!token) return null

    try {
      return await getCachedCurrentlyReading(token)
    } catch (error) {
      console.error('Hardcover currently reading fetch failed', error)
      return null
    }
  }
