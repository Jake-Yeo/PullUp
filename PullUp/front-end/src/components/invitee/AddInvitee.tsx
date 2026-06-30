import { useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { isMockApiEnabled } from '../../api/createPullup'
import { getFriends } from '../../redux/friend/friendActions'
import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'
import {
  MOCK_FRIENDS,
  MOCK_SOCIAL_CIRCLES,
  MOCK_USER,
  getFriendInitial,
} from '../../lib/mockUser'
import './AddInvitee.css'

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function normalizeSocialCircles(circles: any[]) {
  return (circles ?? []).map((circle) => ({
    id: String(circle._id ?? circle.id),
    name: circle.name,
    memberIds: (circle.members ?? []).map((member: any) =>
      String(member._id ?? member.id ?? member),
    ),
  }))
}

function AddInvitee(
  {
    selectedIds,
    onChange,
    error,
    autoSelectAll = true,
    showSocialCircles = true,
    emptyMessage = 'No friends found. Add friends before creating a pull-up.',
    onAddClick,
  } : 
  {
    selectedIds: [];
    error: any;
    onChange: (selectedFriends: any[]) => void;
    autoSelectAll: boolean;
    showSocialCircles: boolean;
    emptyMessage: string;
    onAddClick?: () => void;
  }
) {
  const [isExpanded, setIsExpanded] = useState(false)
  const hasAutoSelectedRef = useRef(false)

  const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
  const rawFriends = useSelector((state : any) => state.user.currentUser.friends)
  const rawCircles = useSelector((state : any) => state.user.currentUser.socialCircles)
  const friendLoading = useSelector((state : any) => state.friend.loading)
  const circleLoading = useSelector((state : any) => state.socialCircle.loading)
  const friendError = useSelector((state : any) => state.friend.error)
  const circleError = useSelector((state : any) => state.socialCircle.error)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  const socialCircles = useMemo(
    () =>
      isMockApiEnabled()
        ? MOCK_SOCIAL_CIRCLES
        : normalizeSocialCircles(rawCircles),
    [rawCircles],
  )

  const isLoading =
    !isMockApiEnabled() &&
    (showSocialCircles
      ? (friendLoading || circleLoading) && friends.length === 0 && socialCircles.length === 0
      : friendLoading && friends.length === 0)

  const loadWarnings = [
    friendError ? String(friendError) : null,
    showSocialCircles && circleError ? String(circleError) : null,
  ].filter(Boolean)

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return

    getFriends(userId)
    if (showSocialCircles) {
      getSocialCircles(userId)
    }
  }, [userId, showSocialCircles])

  useEffect(() => {
    if (!autoSelectAll || isMockApiEnabled() || hasAutoSelectedRef.current) return
    if (friends.length === 0) return

    onChange(friends.map((friend) => friend.id))
    hasAutoSelectedRef.current = true
  }, [autoSelectAll, friends, onChange])

  const selectedSet = new Set<string>(selectedIds)
  const selectedFriends = friends.filter((friend) => selectedSet.has(friend.id))

  const toggleFriend = (friendId: string) => {
    const next = new Set(selectedSet)
    if (next.has(friendId)) {
      next.delete(friendId)
    } else {
      next.add(friendId)
    }
    onChange([...next])
  }

  const removeFriend = (friendId: string) => {
    onChange(selectedIds.filter((id) => id !== friendId))
  }

  const isCircleFullySelected = (circle: any) =>
    circle.memberIds.length > 0 && circle.memberIds.every((id: string) => selectedSet.has(id))

  const toggleCircle = (circle: any) => {
    const next = new Set(selectedSet)
    const fullySelected = isCircleFullySelected(circle)

    if (fullySelected) {
      circle.memberIds.forEach((id: string) => next.delete(id))
    } else {
      circle.memberIds.forEach((id: string) => next.add(id))
    }

    onChange([...next])
  }

  if (isLoading) {
    return (
      <Box className="AddInviteeLoading" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>
        <CircularProgress size={20} />
        <Typography variant="body2" color="text.secondary">
          Loading attendees…
        </Typography>
      </Box>
    )
  }

  return (
    <div className={`AddInvitee${error ? ' AddInviteeError' : ''}`}>
      {loadWarnings.map((warning) => (
        <Typography key={warning} variant="body2" color="warning.main" sx={{ mb: 1 }}>
          {warning}
        </Typography>
      ))}

      {!isMockApiEnabled() && friends.length === 0 && loadWarnings.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {emptyMessage}
        </Typography>
      )}

      <div className="inviteeCompactRow">
        <div className="inviteeSelectedList">
          {/* TODO: this is the invitess display */}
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
          {/* TODO: select invitees button */}
          <button
            type="button"
            className="inviteeAddBtn"
            // onClick={() => setIsExpanded((open) => !open)}
            onClick={() => {
              if (onAddClick) {
                onAddClick()
              } else {
                setIsExpanded((open) => !open)  // fall back, just in case
              }
            }}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Hide attendee picker' : 'Add attendees'}
          >
            <span className="inviteeAddBtnPlus" aria-hidden="true">+</span>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="inviteeExpandedPanel">
          {showSocialCircles && socialCircles.length > 0 && (
            <div className="inviteeCircleSection">
              {/* <span className="inviteeSectionLabel">Social circles</span> */}
              <div className="inviteeCircleList">
                {/* TODO: circles */}
                {socialCircles.map((circle) => {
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
          )}

          <div className="inviteeFriendGrid" role="listbox" aria-multiselectable="true">
            {/* TODO: friend cards */}
            {friends.map((friend) => {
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

export default AddInvitee
