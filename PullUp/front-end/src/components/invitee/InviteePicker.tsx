import { useState, useEffect } from 'react';
import { Button, Tooltip } from '@mui/material';
import FriendCard from '../friend/FriendCard';
import AppModal from '../modal/AppModal';
import './InviteePicker.css'

function InviteePicker({
  friends,
  socialCircles,
  selectedIds,
  onCancel,
  onConfirm,

  // For plus-ones
  isPlusOne,
  disabledIds,
} : {
  friends: any[];
  socialCircles?: any[];
  selectedIds: string[];
  onCancel: () => void;
  onConfirm: (ids: string[]) => void;

  isPlusOne?: boolean;
  disabledIds?: string[];
}) {

  const [selectedSet, setSelectedSet] = useState(new Set<string>(selectedIds))
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false)

  const isDisabled = (friendId: string) => {
    return Boolean(isPlusOne && disabledIds?.includes(friendId))
  }

  const hasSelectionChanged =
    (selectedIds.length !== selectedSet.size) || 
    (selectedIds.some(id => !selectedSet.has(id)))

  useEffect(() => {
    setSelectedSet(new Set(selectedIds))
  }, [selectedIds])

  const toggleFriend = (friendId: string) => {
    if (isDisabled(friendId)) return;

    setSelectedSet(prev => {
      const next = new Set(prev)

      if (next.has(friendId)) {
        next.delete(friendId)
      } else {
        if (isPlusOne) {
          next.clear()
        }
        
        next.add(friendId)
      }

      return next
    })
  }

  const getPlusOneTooltip = (friend: any) => {
    if (!friend.isPlusOne) return ""

    const inviter = friends.find((person) => person.id === friend.extendedBy)
    return `${inviter.name}'s plus-one`
  }

  const getRemovedInvitersWithPlusOnes = () => {
    const newSelectedIds = [...selectedSet]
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
        return inviter?.name
      })
      .filter(Boolean)
  }

  const isCircleFullySelected = (circle: any) =>
    circle.memberIds.every((id: string) => selectedSet.has(id))

  const toggleCircle = (circle: any) => {
    setSelectedSet(prev => {
      const next = new Set(prev)

      if (isCircleFullySelected(circle)) {
        circle.memberIds.forEach((id: string) => next.delete(id))
      } else {
        circle.memberIds.forEach((id: string) => next.add(id))
      }

      return next;
    })
  }

  const handleConfirm = () => {
    const removedInviters = getRemovedInvitersWithPlusOnes()

    if (removedInviters.length > 0) {
      setShowConfirmationDialog(true)
      return
    }

    confirmSelection()
  }

  const confirmSelection = () => {
    const finalSelectedIds = [...selectedSet].filter(id => {
      const friend = friends.find(person => person.id === id)

      // Keep everyone who isn't a plus-one
      if (!friend?.isPlusOne) return true

      // Keep plus-one if their inviter is stil selected
      return selectedSet.has(friend.extendedBy)
    })

    onConfirm(finalSelectedIds)
    setShowConfirmationDialog(false)
  }

  return (
    <div className='inviteePicker'>

      <div className='circlePicker'>
        {socialCircles?.map((circle: any) => {
          const active = isCircleFullySelected(circle)
          return (
            <button
              key={circle.id}
              type="button"
              className={`inviteeCircleChip${active ? ' inviteeCircleChipActive' : ''}`}
              onClick={() => toggleCircle(circle)}
            >
              {circle.name}
            </button>
          )
        })}
      </div>

      <div className='friendPicker'>
        {friends.map((friend) => {
          const isSelected = selectedSet.has(friend.id)
          const disabled = isDisabled(friend.id)

          return (
          <Tooltip
            key={friend.id}
            title={disabled ? "This friend is already invited" : getPlusOneTooltip(friend)}
          >
            <div className={`friendCardScaled ${disabled ? 'disabledFriend' : ''}`}>
              <FriendCard
                name={friend.name}
                // img={friend.img}  // TODO: replace with actual image
                className={friend.isPlusOne ? 'friendPlusOne' : ''}
                isSelected={isSelected}
                onClick={() => toggleFriend(friend.id)}
              />
            </div>
          </Tooltip>
          )          
        })}
      </div>

      <div className='inviteePickerActions'>
        <Button variant='outlined' onClick={onCancel}>Back</Button>
        <Button variant='contained' disabled={!hasSelectionChanged} onClick={handleConfirm}>Confirm</Button>
      </div>

      <AppModal
        isOpen={showConfirmationDialog}
        onClose={() => setShowConfirmationDialog(false)}
        title="Remove Invitees"
      >
        <div className='confirmationBody'>
          <p className='confirmationMsg'>
            Removing {getRemovedInvitersWithPlusOnes().join(" and ")} will remove their plus-one as well.
            They will no longer see this pullup on their dashboard, unless they are invited again.
          </p>

          <div className='formActions'>
            <Button className='deleteButton' variant='contained' onClick={confirmSelection}>Remove</Button>
            <Button variant='outlined' onClick={() => setShowConfirmationDialog(false)}>Back</Button>
          </div>
        </div>
      </AppModal>

    </div>
  )
}

export default InviteePicker