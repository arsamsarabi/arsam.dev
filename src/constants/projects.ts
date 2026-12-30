export type ProjectType = {
  name: string
  title: string
  description: string
  link: string
  badge: string
  display: boolean
}

export const MY_PROJECT_LINKS: Array<ProjectType> = [
  {
    title: 'grit',
    name: '@arsams/grit',
    description:
      'An opinionated Git assistant: interactive TUI and scriptable CLI.',
    link: 'https://www.npmjs.com/package/@arsams/grit',
    badge: 'New',
    display: true,
  },
  {
    title: 'arsam cli',
    name: 'arsam',
    description: 'My portfolio as an interactive terminal app.',
    link: 'https://www.npmjs.com/package/arsam',
    badge: 'Updated',
    display: true,
  },
  {
    title: 'fallguys-names',
    name: 'fallguys-names',
    description:
      'Fully customizable what-three-words generator with a default set of fallguys names.',
    link: 'https://www.npmjs.com/package/fallguys-names',
    badge: 'Updated',
    display: false,
  },
  {
    title: 'awesome-mui-ripple',
    name: 'awesome-mui-ripple',
    description: 'Add MUI ripple effect to your React components',
    link: 'https://www.npmjs.com/package/awesome-mui-ripple',
    badge: 'Stale',
    display: false,
  },
  {
    title: 'konami-codes-react',
    name: '@arsams/konami-codes-react',
    description: 'A React hook that provides Konami codes functionality.',
    link: 'https://www.npmjs.com/package/@arsams/konami-codes-react',
    badge: 'Updated',
    display: true,
  },
  {
    title: 'readable-http-codes',
    name: 'readable-http-codes',
    description:
      'Zero-dependency, readable HTTP code enums for a cleaner codebase.',
    link: 'https://www.npmjs.com/package/readable-http-codes',
    badge: 'Updated',
    display: true,
  },
  {
    title: 'gh-calendar-scraper',
    name: 'gh-calendar-scraper',
    description: 'Scrapes a users GitHub contributions calendar',
    link: 'https://www.npmjs.com/package/gh-calendar-scraper',
    badge: 'Outdated',
    display: false,
  },
  {
    title: 'konami-codes',
    name: '@arsams/konami-codes',
    description: 'A typescript class that provides Konami codes functionality.',
    link: 'https://www.npmjs.com/package/@arsams/konami-codes',
    badge: 'Updated',
    display: false,
  },
]

export type AppScreenshot = {
  app: { light: string; dark: string }
  site: { light: string; dark?: string }
}

export type AppType = {
  title: string
  description: string
  link: string
  screenshot: AppScreenshot
  status: 'development' | 'beta' | 'production' | 'maintenance'
}

export const MY_APPS: Array<AppType> = [
  {
    title: 'Homa',
    description:
      'Self-hostable calendar that puts every calendar on one timeline: two-way CalDAV, Google and Microsoft sync, ICS subscriptions, tasks, routines and the Jalali calendar in English and Farsi.',
    link: 'https://homa.day',
    screenshot: {
      app: {
        light: '/images/apps/homa-light.webp',
        dark: '/images/apps/homa-dark.webp',
      },
      site: {
        light: '/images/apps/marketing/homa-light.webp',
      },
    },
    status: 'development',
  },
  {
    title: 'Linkdean',
    description:
      'Self-hostable bookmarks with folders, tags, full-text search and encrypted vaults for private links.',
    link: 'https://linkdean.app',
    screenshot: {
      app: {
        light: '/images/apps/linkdean-light.webp',
        dark: '/images/apps/linkdean-dark.webp',
      },
      site: {
        light: '/images/apps/marketing/linkdean-light.webp',
      },
    },
    status: 'beta',
  },
  {
    title: 'Tanoor',
    description:
      'Early-stage self-hostable recipe book: accounts and a personal library are in place; the UI is still rough while the product takes shape.',
    link: 'https://tanoor.app',
    screenshot: {
      app: {
        light: '/images/apps/tanoor-light.webp',
        dark: '/images/apps/tanoor-dark.webp',
      },
      site: {
        light: '/images/apps/marketing/tanoor-light.webp',
        dark: '/images/apps/marketing/tanoor-dark.webp',
      },
    },
    status: 'development',
  },
  {
    title: 'Daana',
    description:
      'Markdown notes app for Mac. Every note is a plain .md file in a folder you choose, with preview, one-key editing and plain-word search.',
    link: 'https://daana.website',
    screenshot: {
      app: {
        light: '/images/apps/daana-light.webp',
        dark: '/images/apps/daana-dark.webp',
      },
      site: {
        light: '/images/apps/marketing/daana-light.webp',
      },
    },
    status: 'production',
  },
]
