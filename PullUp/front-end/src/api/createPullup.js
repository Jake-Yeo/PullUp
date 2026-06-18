import { MOCK_USER } from '../lib/mockUser'

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false'
const MOCK_DELAY_MS = 500

function buildPayload(formData) {
  const {
    title,
    dateTime,
    location,
    description,
    plusOneAllowed,
    inviteeIds,
  } = formData

  return {
    title: title.trim(),
    dateOfPullup: new Date(dateTime).toISOString(),
    dateCreated: new Date().toISOString(),
    plusOneAllowed,
    description: description?.trim() ?? '',
    ...(location?.trim() ? { location: location.trim() } : {}),
    invitees: inviteeIds.map((userId) => ({ user: userId })),
    creator: MOCK_USER.id,
  }
}

async function mockCreatePullup(payload) {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))

  if (payload.title.includes('SERVER_ERROR')) {
    throw new Error('Something went wrong while creating the pull-up. Please try again.')
  }

  return {
    id: `pullup-${Date.now()}`,
    ...payload,
  }
}

async function realCreatePullup(payload) {
  const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'
  const response = await fetch(`${apiUrl}/pullups`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let message = 'Something went wrong while creating the pull-up. Please try again.'
    try {
      const data = await response.json()
      if (data?.message) message = data.message
      else if (data?.error) message = data.error
    } catch {
      // use default message
    }
    throw new Error(message)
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
