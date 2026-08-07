import { secureFetch } from './secureFetch'

/**
 * Pullup REST API client (CRUD, invitations, RSVPs).
 * Sends structured PullupLocation on create/update when coordinates are present.
 */
import { hasCoordinates, type PullupLocation } from '../lib/locationTypes'
import type { InviteePayload } from '../lib/inviteeTypes'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'


const handleError = async (response: Response, backupResponse: string) => {
  try {
    const data = await response.json()
    throw new Error(data.error || backupResponse)
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : backupResponse)
  }
}

export const createPullup = async (
  title: string,
  pullupDate: string,
  allowPlusOnes: boolean,
  description: string,
  location: PullupLocation | null | undefined,
  creator: string,
  invitees: string[],
) => {
  const body: Record<string, unknown> = { title, pullupDate, allowPlusOnes, description, creator, invitees }
  if (hasCoordinates(location)) {
    body.location = location
  }
  const response = await secureFetch(`${API_URL}/pullups`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) await handleError(response, 'Failed to create pullup')
  return response.json()
}

export const getPullup = async (pullupId: string) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to get pullup')
  return response.json()
}

export const updatePullup = async (
  pullupId: string,
  title: string,
  pullupDate: string,
  allowPlusOnes: boolean,
  description: string,
  location?: PullupLocation | null,
) => {
  const body: Record<string, unknown> = { title, pullupDate, allowPlusOnes, description }
  if (location === null) {
    body.location = null
  } else if (hasCoordinates(location)) {
    body.location = location
  }
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) await handleError(response, 'Failed to update pullup')
  return response.json()
}

export const deletePullup = async (pullupId: string) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to delete pullup')
  return response.json()
}

export const getRsvps = async (pullupId: string) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/rsvps`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to get RSVPs')
  return response.json()
}

export const getInvitees = async (pullupId: string): Promise<InviteePayload[]> => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/invitations`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to get invitees')
  return response.json()
}

export const createInvitation = async (pullupId: string, invitees: InviteePayload[]) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/invitations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ invitees }),
  })
  if (!response.ok) await handleError(response, 'Failed to create invitation')
  return response.json()
}

export const removeInvitations = async (pullupId: string, userIds: string[]) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/invitations`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ user_ids: userIds }),
  })
  if (!response.ok) await handleError(response, 'Failed to remove invitations')
  return response.json()
}

export const updateInvitationRsvp = async (pullupId: string, invitationId: string, rsvp: boolean) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/invitations/${invitationId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ rsvp }),
  })
  if (!response.ok) await handleError(response, 'Failed to update RSVP')
  return response.json()
}

export const updateInvitations = async (
  pullupId: string,
  originalInvitees: any[],
  updatedInvitees: any[],
) => {
  const originalInviteeIds = originalInvitees.map(invitee => String(invitee.inviteeId._id))
  const updatedInviteeIds = updatedInvitees.map(invitee => String(invitee.inviteeId._id))
  const removedInvitees = originalInviteeIds.filter((id) => !updatedInviteeIds.includes(id))

  // Users who were plus-ones but are now direct invitees
  const convertedPlusOneIds = originalInvitees
    .filter(invitee => {
      const id = String(invitee.inviteeId._id)
      return Boolean(invitee.extendedBy) && updatedInviteeIds.includes(id)
    })
    .map(invitee => String(invitee.inviteeId._id))

  // Remove deleted invitees and convert plus-ones
  const toRemove = [
    ...new Set([
      ...removedInvitees,
      ...convertedPlusOneIds,
    ])
  ]

  if (toRemove.length > 0) {
    await removeInvitations(pullupId, toRemove)
  }

  const invitationsToCreate = updatedInvitees
    .filter(invitee => {
      const id = String(invitee.inviteeId._id)
      return !originalInviteeIds.includes(id) || convertedPlusOneIds.includes(id)
    })
    .map(invitee => ({
      inviteeId: String(invitee.inviteeId._id),
      ...(invitee.extendedBy ? { extendedBy: invitee.extendedBy } : {})
    }))

  if (invitationsToCreate.length > 0) {
    await createInvitation(pullupId, invitationsToCreate)
  }
}
