
export  const getRemovedInvitersWithPlusOnes = (
	friends: any[],
	selectedIds: string[],
	newSelectedIds: string[],
) => {
  const removedIds = selectedIds.filter(id => !newSelectedIds.includes(id))
   
  return friends
    .filter(friend => {
      if (!friend.isPlusOne) return false

      const isInviterRemoved = removedIds.includes(friend.extendedBy)
      const isPlusOneStillInvited = newSelectedIds.includes(friend.id)

      return isInviterRemoved && isPlusOneStillInvited
    })
    .map(friend => {
      const inviter = friends.find(person => person.id === friend.extendedBy)
      return inviter.name
    })
}