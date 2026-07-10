import { useState } from 'react';
import { Button } from '@mui/material';
import { updateSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'

import '../invitee/InviteePicker.css'

function CirclePicker({
  socialCircles,
  selectedIds,
  userId,
  friendId,
  onCancel,
  onConfirm,
} : {
  socialCircles: any[]; // { id, name, memberIds: string[] }
  selectedIds: string[];
  userId: string;
  friendId: string;
  onCancel: () => void;
  onConfirm: (ids: string[]) => void;
}) {

  const [selectedSet, setSelectedSet] = useState(new Set<string>(selectedIds))
  const [submitting, setSubmitting] = useState(false)

  const toggleCircle = (circleId: string) => {
    setSelectedSet(prev => {
      const next = new Set(prev)
      if (next.has(circleId)) {
        next.delete(circleId)
      } else {
        next.add(circleId)
      }
      return next
    })
  }

  const handleConfirm = async () => {
    setSubmitting(true)
    try {
      const originalSet = new Set(selectedIds)

      const addedCircleIds = [...selectedSet].filter((id) => !originalSet.has(id))
      const removedCircleIds = [...originalSet].filter((id) => !selectedSet.has(id))
      const changedCircleIds = [...addedCircleIds, ...removedCircleIds]

      await Promise.all(
        changedCircleIds.map((circleId) => {
          const circle = socialCircles.find((c) => c.id === circleId)
          if (!circle) return Promise.resolve()

          const isNowSelected = selectedSet.has(circleId)
          const updatedMemberIds = isNowSelected
            ? [...circle.memberIds, friendId]
            : circle.memberIds.filter((id: string) => id !== friendId)

          return updateSocialCircle(userId, circleId, updatedMemberIds)
        })
      )

      onConfirm([...selectedSet])
    } catch (error) {
      console.error('Failed to update circles', error)
      // TODO: surface this error to the user rather than just logging
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='inviteePicker'>
      <div className='circlePicker'>
        {socialCircles.map((circle: any) => {
          const active = selectedSet.has(circle.id)
          return (
            <button
              key={circle.id}
              type="button"
              className={`inviteeCircleChip${active ? ' inviteeCircleChipActive' : ''}`}
              onClick={() => toggleCircle(circle.id)}
              disabled={submitting}
            >
              {circle.name}
            </button>
          )
        })}
      </div>
      <div className='inviteePickerActions'>
        <Button variant='outlined' onClick={onCancel} disabled={submitting}>Back</Button>
        <Button variant='contained' onClick={handleConfirm} disabled={submitting}>
          {submitting ? 'Saving…' : 'Confirm'}
        </Button>
      </div>
    </div>
  )
}

export default CirclePicker