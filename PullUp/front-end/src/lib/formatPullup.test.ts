import { describe, it, expect } from 'vitest'
import { formatPullupForCard } from './formatPullup'

describe('formatPullupForCard', () => {
  const pullup = {
    _id: '000000000000000000000031',
    title: 'Morning Run',
    pullupDate: '2026-06-25T10:00:00.000Z',
    creator: { _id: '000000000000000000000001', name: 'Alice' },
    location: {
      lat: 49.26,
      lng: -123.24,
      name: 'UBC Bookstore',
    },
    invitees: [
      { inviteeId: { _id: '000000000000000000000003', name: 'Charlie' }, rsvp: true },
      { inviteeId: { _id: '000000000000000000000002', name: 'Bob' }, rsvp: false },
    ],
  }

  it('marks host and RSVP state for the current user', () => {
    const asHost = formatPullupForCard(pullup, '000000000000000000000001')
    expect(asHost.isHost).toBe(true)
    expect(asHost.hasRsvpd).toBe(false)
    expect(asHost.locationLabel).toBe('UBC Bookstore')
    expect(asHost.hasLocation).toBe(true)
    expect(asHost.attendees).toHaveLength(2)
  })

  it('detects RSVP for invitee', () => {
    const asCharlie = formatPullupForCard(pullup, '000000000000000000000003')
    expect(asCharlie.isHost).toBe(false)
    expect(asCharlie.hasRsvpd).toBe(true)
  })
})
