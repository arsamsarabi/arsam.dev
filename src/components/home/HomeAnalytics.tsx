'use client'

import { useSendPageLoadedEvent } from '#/hooks/useSendPageLoadedEvent'

export const HomeAnalytics = () => {
  useSendPageLoadedEvent({ page: 'Home page' })
  return null
}
