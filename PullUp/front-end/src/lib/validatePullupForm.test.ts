import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  validatePullupForm,
  formatForDateInput,
  combineDateAndTime,
  parseDatetimeLocal,
} from './validatePullupForm'

describe('validatePullupForm', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('requires title, date, time, and invitees', () => {
    const result = validatePullupForm({
      title: '  ',
      date: '',
      time: '',
      inviteeIds: [],
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.title).toBe('Title is required.')
    expect(result.fieldErrors.date).toBe('Date is required.')
    expect(result.fieldErrors.time).toBe('Time is required.')
    expect(result.fieldErrors.invitees).toBe('Select at least one attendee.')
  })

  it('rejects dates in the past', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-07-21T15:00:00'))

    const result = validatePullupForm({
      title: 'Morning Run',
      date: '2026-07-20',
      time: '10:00',
      inviteeIds: ['u1'],
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.dateTime).toBe('Date and time cannot be in the past.')
  })

  it('accepts a valid future form', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-07-21T15:00:00'))

    const result = validatePullupForm({
      title: 'Study Night',
      date: '2026-08-01',
      time: '18:30',
      inviteeIds: ['u1', 'u2'],
    })

    expect(result.ok).toBe(true)
    expect(result.fieldErrors).toEqual({})
    expect(result.dateTime).toBe('2026-08-01T18:30')
    expect(result.parsedDate).toBeInstanceOf(Date)
  })
})

describe('date helpers', () => {
  it('formatForDateInput pads month and day', () => {
    expect(formatForDateInput(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('combineDateAndTime and parseDatetimeLocal round-trip', () => {
    const combined = combineDateAndTime('2026-12-01', '09:15')
    expect(combined).toBe('2026-12-01T09:15')
    expect(parseDatetimeLocal(combined)?.getFullYear()).toBe(2026)
    expect(parseDatetimeLocal('')).toBeNull()
  })
})
