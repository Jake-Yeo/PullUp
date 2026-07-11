/**
 * Formats raw pullup documents from the API into card-friendly display fields,
 * including location labels via locationTypes helpers.
 */
import dayjs from 'dayjs'
import { formatLocationLabel, hasCoordinates } from './locationTypes'

function formatInviteeName(inviteeId: { name?: string } | string | null | undefined) {
  if (typeof inviteeId === 'object' && inviteeId?.name) {
    return inviteeId.name
  }
  return 'Guest'
}

function formatAttendeesForCard(invitees: Array<{ inviteeId?: { _id?: string; name?: string } | string; rsvp?: boolean }> | undefined) {
  return (invitees ?? [])
    .map((entry) => {
      const inviteeId = (entry.inviteeId as { _id?: string } | string | undefined)?._id ?? entry.inviteeId
      if (!inviteeId) return null

      return {
        id: String(inviteeId),
        name: formatInviteeName(entry.inviteeId as { name?: string } | string),
        hasRsvpd: Boolean(entry.rsvp),
      }
    })
    .filter((entry): entry is { id: string; name: string; hasRsvpd: boolean } => entry != null)
}

export function formatPullupForCard(pullup: any, currentUserId: string) {
  const pullupDate = dayjs(pullup.pullupDate)
  const creatorId = String(pullup.creator?._id ?? pullup.creator)
  const userId = String(currentUserId)
  const invitee = (pullup.invitees ?? []).find(
    (entry: any) => String(entry.inviteeId?._id ?? entry.inviteeId) === userId,
  )

  return {
    id: String(pullup._id),
    title: pullup.title,
    date: pullupDate.isValid() ? pullupDate.format('MMM D, YYYY') : '',
    time: pullupDate.isValid() ? pullupDate.format('HH:mm') : '',
    locationLabel: formatLocationLabel(pullup.location),
    hasLocation: hasCoordinates(pullup.location),
    isHost: creatorId === userId,
    hasRsvpd: Boolean(invitee?.rsvp),
    attendees: formatAttendeesForCard(pullup.invitees),
  }
}

export { formatLocationLabel }
