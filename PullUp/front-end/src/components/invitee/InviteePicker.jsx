import { useEffect, useState } from 'react'

import Box from '@mui/material/Box'

import CircularProgress from '@mui/material/CircularProgress'

import Typography from '@mui/material/Typography'

import { isMockApiEnabled } from '../../api/createPullup'

import { fetchFriends, fetchSocialCircles } from '../../api/userData'

import {

  MOCK_FRIENDS,

  MOCK_SOCIAL_CIRCLES,

  MOCK_USER,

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

  const [friends, setFriends] = useState(isMockApiEnabled() ? MOCK_FRIENDS : [])

  const [socialCircles, setSocialCircles] = useState(

    isMockApiEnabled() ? MOCK_SOCIAL_CIRCLES : [],

  )

  const [isLoading, setIsLoading] = useState(!isMockApiEnabled())

  const [loadWarnings, setLoadWarnings] = useState([])



  useEffect(() => {

    if (isMockApiEnabled()) {

      setFriends(MOCK_FRIENDS)

      setSocialCircles(MOCK_SOCIAL_CIRCLES)

      setIsLoading(false)

      return undefined

    }



    let cancelled = false



    async function loadInviteeData() {

      setIsLoading(true)

      setLoadWarnings([])



      const [friendsResult, circlesResult] = await Promise.allSettled([

        fetchFriends(MOCK_USER.id),

        fetchSocialCircles(MOCK_USER.id),

      ])



      if (cancelled) return



      const warnings = []

      let loadedFriends = []



      if (friendsResult.status === 'fulfilled') {

        loadedFriends = friendsResult.value

        setFriends(loadedFriends)

      } else {

        warnings.push(friendsResult.reason?.message ?? 'Failed to load friends.')

        setFriends([])

      }



      if (circlesResult.status === 'fulfilled') {

        setSocialCircles(circlesResult.value)

      } else {

        warnings.push(circlesResult.reason?.message ?? 'Failed to load social circles.')

        setSocialCircles([])

      }



      if (loadedFriends.length > 0) {

        onChange(loadedFriends.map((friend) => friend.id))

      } else if (warnings.length > 0) {

        onChange([])

      }



      setLoadWarnings(warnings)

      setIsLoading(false)

    }



    loadInviteeData()



    return () => {

      cancelled = true

    }

  }, [onChange])



  const selectedSet = new Set(selectedIds)

  const selectedFriends = friends.filter((friend) => selectedSet.has(friend.id))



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



  if (isLoading) {

    return (

      <Box className="inviteePickerLoading" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>

        <CircularProgress size={20} />

        <Typography variant="body2" color="text.secondary">

          Loading attendees…

        </Typography>

      </Box>

    )

  }



  return (

    <div className={`inviteePicker${error ? ' inviteePickerError' : ''}`}>

      {loadWarnings.map((warning) => (

        <Typography key={warning} variant="body2" color="warning.main" sx={{ mb: 1 }}>

          {warning}

        </Typography>

      ))}



      {!isMockApiEnabled() && friends.length === 0 && loadWarnings.length === 0 && (

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>

          No friends found. Add friends before creating a pull-up.

        </Typography>

      )}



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

          {socialCircles.length > 0 && (

            <div className="inviteeCircleSection">

              <span className="inviteeSectionLabel">Social circles</span>

              <div className="inviteeCircleList">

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



export default InviteePicker


