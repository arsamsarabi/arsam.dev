import type { Metadata } from 'next'
import { HomePage } from '#/components/home'

// Rendered per request so the Hardcover reading card picks up the runtime token.
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Arsam',
    description: 'Staff Software Engineer and product maker',
    openGraph: {
      images: ['/images/logo.png/'],
    },
  }
}

export default function Home() {
  return <HomePage />
}
