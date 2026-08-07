/**
 * Create-pullup API client used by CreatePullupForm.
 * Builds the POST payload (including optional PullupLocation) with mock or live API.
 */
import { hasCoordinates, type PullupLocation } from '../lib/locationTypes'
import { API_BASE_URL } from './apiBaseUrl'

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false'
const MOCK_DELAY_MS = 500

export class CreatePullupError extends Error {
  field?: string

  constructor(message: string, field?: string) {
    super(message)
    this.name = 'CreatePullupError'
    this.field = field
  }
}

export interface CreatePullupFormData {
  title: string
  dateTime: string
  description?: string
  location?: PullupLocation | null
  plusOneAllowed: boolean
  inviteeIds: string[]
  creatorId: string
}

interface CreatePullupPayload {
  title: string
  pullupDate: string
  allowPlusOnes: boolean
  description: string
  invitees: string[]
  creator: string
  location?: PullupLocation
}

function buildPayload(formData: CreatePullupFormData): CreatePullupPayload {
  const {
    title,
    dateTime,
    description,
    location,
    plusOneAllowed,
    inviteeIds,
    creatorId,
  } = formData

  const payload: CreatePullupPayload = {
    title: title.trim(),
    pullupDate: new Date(dateTime).toISOString(),
    allowPlusOnes: plusOneAllowed,
    description: description?.trim() ?? '',
    invitees: inviteeIds,
    creator: creatorId,
  }

  if (hasCoordinates(location)) {
    payload.location = location
  }

  return payload
}

async function mockCreatePullup(payload: CreatePullupPayload) {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))

  if (payload.title.includes('SERVER_ERROR')) {
    throw new CreatePullupError(
      'Something went wrong while creating the pull-up. Please try again.',
    )
  }

  return {
    id: `pullup-${Date.now()}`,
    ...payload,
  }
}

async function realCreatePullup(payload: CreatePullupPayload) {
  const response = await fetch(`${API_BASE_URL}/pullups`, {
    credentials: 'include',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let message = 'Something went wrong while creating the pull-up. Please try again.'
    let field: string | undefined
    try {
      const data = await response.json()
      if (data?.message) message = data.message
      else if (data?.error) message = data.error
      if (data?.field) field = data.field
    } catch {
      // use default message
    }
    throw new CreatePullupError(message, field)
  }

  return response.json()
}

export async function createPullup(formData: CreatePullupFormData) {
  const payload = buildPayload(formData)

  if (USE_MOCK) {
    return mockCreatePullup(payload)
  }

  return realCreatePullup(payload)
}

export function isMockApiEnabled() {
  return USE_MOCK
}
