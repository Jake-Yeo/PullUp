import { MOCK_USER } from '../lib/mockUser'

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false'
const MOCK_DELAY_MS = 500

export class CreatePullupError extends Error {
  constructor(message, field) {
    super(message)
    this.name = 'CreatePullupError'
    this.field = field
  }
}

function buildPayload(formData) {
  const {
    title,
    dateTime,
    description,
    plusOneAllowed,
    inviteeIds,
  } = formData

  return {
    title: title.trim(),
    pullupDate: new Date(dateTime).toISOString(),
    allowPlusOnes: plusOneAllowed,
    description: description?.trim() ?? '',
    invitees: inviteeIds,
    creator: MOCK_USER.id,
  }
}

async function mockCreatePullup(payload) {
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

async function realCreatePullup(payload) {
  const baseUrl = import.meta.env.VITE_API_URL ?? ''
  const response = await fetch(`${baseUrl}/pullups`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let message = 'Something went wrong while creating the pull-up. Please try again.'
    let field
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

export async function createPullup(formData) {
  const payload = buildPayload(formData)

  if (USE_MOCK) {
    return mockCreatePullup(payload)
  }

  return realCreatePullup(payload)
}

export function isMockApiEnabled() {
  return USE_MOCK
}
