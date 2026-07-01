import { useState } from 'react';
import { Button } from '@mui/material';

import Box from '@mui/material/Box'
import FriendCard from '../friend/FriendCard';

import './InviteePicker.css'

function InviteePicker({
  friends,
  socialCircles,
  selectedIds,
  onCancel,
  onConfirm,
} : {
  friends: any[];
  socialCircles: any[];
  selectedIds: string[];
  onCancel: () => void;
  onConfirm: (ids: string[]) => void;
}) {

  const [tempSelectedIds, setTempSelectedIds] = useState(selectedIds);
  const selectedSet = new Set(tempSelectedIds)

  const toggleFriend = (friendId: string) => {
    if (selectedSet.has(friendId)) {
      setTempSelectedIds(tempSelectedIds.filter((id) => id !== friendId))
    } else {
      setTempSelectedIds([...tempSelectedIds, friendId])
    }
  }

  const isCircleFullySelected = (circle: any) =>
    circle.memberIds.length > 0 &&
    circle.memberIds.every((id: string) => selectedSet.has(id))

  const toggleCircle = (circle: any) => {
    const next = new Set(tempSelectedIds)

    if (isCircleFullySelected(circle)) {
      circle.memberIds.forEach((id: string) => next.delete(id))
    } else {
      circle.memberIds.forEach((id: string) => next.add(id))
    }

    setTempSelectedIds([...next])
  }

  return (
    <div className='inviteePicker'>
      <h1>InviteePicker componenet</h1>

      <div className='circlePicker'>
        <p>circlePicker</p>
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

      <Box className='friendPicker'>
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
      </Box>

      <Box className='inviteePickerActions'>
        <Button variant='outlined' onClick={onCancel}>Cancel</Button>
        <Button variant='contained' onClick={() => onConfirm(tempSelectedIds)}>Ok</Button>
      </Box>
    </div>
  )
}

export default InviteePicker