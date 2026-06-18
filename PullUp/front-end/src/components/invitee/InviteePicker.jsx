import { useState } from 'react'
import {
  MOCK_FRIENDS,
  MOCK_SOCIAL_CIRCLES,
  getFriendInitial,
} from '../../lib/mockUser'
import './InviteePicker.css'

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function InviteePicker({ selectedIds, onChange, error }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const selectedSet = new Set(selectedIds)
  const selectedFriends = MOCK_FRIENDS.filter((friend) => selectedSet.has(friend.id))

  const toggleFriend = (friendId) => {
    const next = new Set(selectedSet)
    if (next.has(friendId)) {
      next.delete(friendId)
    } else {
      next.add(friendId)
    }
    onChange([...next])
  }

  const removeFriend = (friendId) => {
    onChange(selectedIds.filter((id) => id !== friendId))
  }

  const isCircleFullySelected = (circle) =>
    circle.memberIds.length > 0 && circle.memberIds.every((id) => selectedSet.has(id))

  const toggleCircle = (circle) => {
    const next = new Set(selectedSet)
    const fullySelected = isCircleFullySelected(circle)

    if (fullySelected) {
      circle.memberIds.forEach((id) => next.delete(id))
    } else {
      circle.memberIds.forEach((id) => next.add(id))
    }

    onChange([...next])
  }

  return (
    <div className={`inviteePicker${error ? ' inviteePickerError' : ''}`}>
      <div className="inviteeCompactRow">
        <div className="inviteeSelectedList">
          {selectedFriends.map((friend) => (
            <div key={friend.id} className="inviteeChipWrap">
              <span className="inviteeChip" title={friend.name}>
                {getInitials(friend.name)}
              </span>
              <button
                type="button"
                className="inviteeChipRemove"
                aria-label={`Remove ${friend.name}`}
                onClick={() => removeFriend(friend.id)}
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            className="inviteeAddBtn"
            onClick={() => setIsExpanded((open) => !open)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Hide attendee picker' : 'Add attendees'}
          >
            <span className="inviteeAddBtnPlus" aria-hidden="true">+</span>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="inviteeExpandedPanel">
          <div className="inviteeCircleSection">
            <span className="inviteeSectionLabel">Social circles</span>
            <div className="inviteeCircleList">
              {MOCK_SOCIAL_CIRCLES.map((circle) => {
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
          </div>

          <div className="inviteeFriendGrid" role="listbox" aria-multiselectable="true">
            {MOCK_FRIENDS.map((friend) => {
              const isSelected = selectedSet.has(friend.id)
              return (
                <button
                  key={friend.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`inviteeFriendCard${isSelected ? ' inviteeFriendCardSelected' : ''}`}
                  onClick={() => toggleFriend(friend.id)}
                >
                  <span className="inviteeFriendAvatar" aria-hidden="true">
                    {getFriendInitial(friend.name)}
                  </span>
                  <span className="inviteeFriendName">{friend.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {error && <p className="inviteeError">{error}</p>}
    </div>
  )
}

export default InviteePicker
