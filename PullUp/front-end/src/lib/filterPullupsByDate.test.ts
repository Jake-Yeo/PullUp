import { describe, it, expect, vi, afterEach } from 'vitest'
import { filterPullupsByDate, filterPullupsWithLocation } from './filterPullupsByDate'

describe('filterPullupsByDate', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  const pullups = [
    { id: 'today', pullupDate: '2026-07-21T12:00:00.000Z', location: { lat: 1, lng: 2 } },
    { id: 'nextWeek', pullupDate: '2026-07-28T12:00:00.000Z', location: { lat: 1, lng: 2 } },
    { id: 'nextMonth', pullupDate: '2026-08-15T12:00:00.000Z', location: null },
    { id: 'invalid', pullupDate: 'not-a-date', location: { lat: 1, lng: 2 } },
  ]

  it('returns all valid dates for filter all', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-07-21T15:00:00Z'))

    const result = filterPullupsByDate(pullups, 'all')
    expect(result.map((p) => p.id)).toEqual(['today', 'nextWeek', 'nextMonth'])
  })

  it('filters to today', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-07-21T15:00:00Z'))

    const result = filterPullupsByDate(pullups, 'today')
    expect(result.map((p) => p.id)).toEqual(['today'])
  })

  it('filters to this month', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-07-21T15:00:00Z'))

    const result = filterPullupsByDate(pullups, 'thisMonth')
    expect(result.map((p) => p.id)).toEqual(['today', 'nextWeek'])
  })
})

describe('filterPullupsWithLocation', () => {
  it('keeps only pullups with lat/lng', () => {
    const result = filterPullupsWithLocation([
      { pullupDate: '2026-07-21', location: { lat: 49.2, lng: -123.1 } },
      { pullupDate: '2026-07-21', location: null },
      { pullupDate: '2026-07-21', location: { lat: null as unknown as number, lng: -123 } },
    ])

    expect(result).toHaveLength(1)
  })
})
