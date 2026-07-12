import { useState } from 'react';
import { Button } from '@mui/material';
import FriendCard from '../friend/FriendCard';

import './InviteePicker.css'

function InviteePicker({
  friends,
  socialCircles,
  selectedIds,
  onCancel,
  onConfirm,
  maxSelections,
} : {
  friends: any[];
  socialCircles: any[];
  selectedIds: string[];
  onCancel: () => void;
  onConfirm: (ids: string[]) => void;
  maxSelections?: number;
}) {

  const [selectedSet, setSelectedSet] = useState(new Set<string>(selectedIds))

  const toggleFriend = (friendId: string) => {
    setSelectedSet(prev => {
      const next = new Set(prev)

      if (next.has(friendId)) {
        next.delete(friendId)
      } else {
        if (maxSelections === 1) {
          next.clear()
        }
        
        next.add(friendId)
      }

      return next
    })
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

  return (
    <div className='inviteePicker'>

      <div className='circlePicker'>
        {socialCircles.map((circle: any) => {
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
          return (
            <div key={friend.id} className='friendCardScaled'>
              <FriendCard
                name={friend.name}
                // img={friend.img}  // TODO: replace with actual image
                isSelected={isSelected}
                onClick={() => toggleFriend(friend.id)}
              />
            </div>
          )
        })}
      </div>

      <div className='inviteePickerActions'>
        <Button variant='outlined' onClick={onCancel}>Back</Button>
        <Button variant='contained' onClick={() => onConfirm([...selectedSet])}>Confirm</Button>
      </div>

    </div>
  )
}

export default InviteePicker