import dayjs from 'dayjs'

function formatLocationLabel(location) {
  if (!location) return 'No location'
  if (typeof location === 'string' && location.trim()) return location.trim()
  if (location.lat != null && location.lng != null) {
    return `${location.lat}, ${location.lng}`
  }
  return 'No location'
}

export function formatPullupForCard(pullup, currentUserId) {
  const pullupDate = dayjs(pullup.pullupDate)
  const creatorId = String(pullup.creator?._id ?? pullup.creator)
  const userId = String(currentUserId)
  const invitee = (pullup.invitees ?? []).find(
    (entry) => String(entry.inviteeId?._id ?? entry.inviteeId) === userId,
  )

  return {
    id: String(pullup._id),
    title: pullup.title,
    date: pullupDate.isValid() ? pullupDate.format('MMM D, YYYY') : '',
    time: pullupDate.isValid() ? pullupDate.format('HH:mm') : '',
    locationLabel: formatLocationLabel(pullup.location),
    isHost: creatorId === userId,
    hasRsvpd: Boolean(invitee?.rsvp),
  }
}
