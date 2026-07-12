import { useState } from 'react';
import { Button } from '@mui/material';
import { updateSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
import { useToast } from '../toast/ToastProvider.js'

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
  const { showToast } = useToast()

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

      // Reject removals that would leave a circle with fewer than 2 members
      // before applying any updates, so we don't partially save.
      const undersizedRemovals = removedCircleIds
        .map((circleId) => socialCircles.find((c) => c.id === circleId))
        .filter((circle) => circle && circle.memberIds.filter((id: string) => id !== friendId).length < 2)

      if (undersizedRemovals.length > 0) {
        const names = undersizedRemovals.map((c) => c.name).join(', ')
        showToast({
          message: `Cannot remove friend from ${names}: circles must keep at least 2 members.`,
          variant: 'error',
          autoDismiss: true,
        })
        return
      }

      // Save sequentially — parallel PATCHes race on the same User __v and fail.
      for (const circleId of changedCircleIds) {
        const circle = socialCircles.find((c) => c.id === circleId)
        if (!circle) continue

        const isNowSelected = selectedSet.has(circleId)
        const updatedMemberIds = isNowSelected
          ? [...new Set([...circle.memberIds, friendId])]
          : circle.memberIds.filter((id: string) => id !== friendId)

        await updateSocialCircle(userId, circleId, updatedMemberIds)
      }

      onConfirm([...selectedSet])
    } catch (error: any) {
      const message = typeof error === 'string' ? error : error?.message
      console.error('Failed to update circles', error)
      showToast({
        message: message || 'Failed to update circles.',
        variant: 'error',
        autoDismiss: true,
      })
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