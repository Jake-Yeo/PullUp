export function filterVisibleInvitees(userId, pullups) {

  return pullups.map(pullup => {
    const obj = pullup.toObject();

    // Host sees everyone
    if (obj.creator._id.toString() === userId.toString()) {
      return obj;
    }

    // Everyone else only sees who's RSVP'd and themself
    obj.invitees = obj.invitees.filter(invitee => 
      invitee.rsvp ||
      invitee.inviteeId._id.toString() === userId.toString()
    )
    return obj;
  })
}