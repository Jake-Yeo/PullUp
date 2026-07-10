/**
 * Client-side date filters for the map page (Today / This Week / This Month).
 * Applied after fetching upcoming pullups and filtering to those with coordinates.
 */
import dayjs from 'dayjs'
import type { PullupLocation } from './locationTypes'

export const MAP_DATE_FILTERS = {
  all: 'All',
  today: 'Today',
  thisWeek: 'This Week',
  thisMonth: 'This Month',
} as const

export type MapDateFilterKey = keyof typeof MAP_DATE_FILTERS

interface PullupWithDate {
  pullupDate: string | Date
  location?: PullupLocation | null
}

export function filterPullupsByDate<T extends PullupWithDate>(
  pullups: T[],
  filterKey: MapDateFilterKey,
): T[] {
  const now = dayjs()

  return pullups.filter((pullup) => {
    const date = dayjs(pullup.pullupDate)
    if (!date.isValid()) return false

    switch (filterKey) {
      case 'all':
        return true
      case 'today':
        return date.isSame(now, 'day')
      case 'thisWeek':
        return date.isSame(now, 'week')
      case 'thisMonth':
        return date.isSame(now, 'month')
      default:
        return true
    }
  })
}

export function filterPullupsWithLocation<T extends PullupWithDate>(pullups: T[]): T[] {
  return pullups.filter(
    (pullup) => pullup.location?.lat != null && pullup.location?.lng != null,
  )
}
