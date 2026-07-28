import { updateUserRsvp } from "../../redux/rsvp/rsvpActions"
import { getInvitees, removeInvitations } from "../../api/pullups"

export async function handleRsvpChange(
  userId: string,
  pullupId: string,
  nextRsvpd: boolean
) {
  // Removes plus-one if user invited one and un-rsvps
  if (!nextRsvpd) {
    const invitees = await getInvitees(pullupId)
    const plusOne = invitees.find(invitee => invitee.extendedBy === userId)

    if (plusOne) {
    	await removeInvitations(pullupId, [plusOne.inviteeId])
    }
  }
      
  await updateUserRsvp(userId, pullupId, nextRsvpd ? 'accept' : 'reject')
}
