import { describe, it, expect } from 'vitest'
import { moderatePullupContent } from './moderatePullupContent'

describe('moderatePullupContent', () => {
  it('allows clean content', () => {
    const result = moderatePullupContent({
      title: 'Study Session',
      description: 'Quiet work at the library',
    })

    expect(result.ok).toBe(true)
    expect(result.fieldErrors).toEqual({})
  })

  it('flags profane title', () => {
    const result = moderatePullupContent({
      title: 'shit party',
      description: 'all good',
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.title).toMatch(/isn't allowed/)
  })

  it('flags profane description', () => {
    const result = moderatePullupContent({
      title: 'Party',
      description: 'a shit gathering',
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.description).toMatch(/isn't allowed/)
  })

  it('flags violent language in title', () => {
    const result = moderatePullupContent({
      title: 'Bring a weapon to the party',
      description: 'all good',
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.title).toMatch(/isn't allowed/)
  })

  it('flags violent language in description', () => {
    const result = moderatePullupContent({
      title: 'Party',
      description: 'bring a knife for the cake',
    })

    expect(result.ok).toBe(false)
    expect(result.fieldErrors.description).toMatch(/isn't allowed/)
  })
})
