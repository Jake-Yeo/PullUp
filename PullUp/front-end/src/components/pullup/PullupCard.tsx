import React, { memo, useEffect, useState } from 'react'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'
import RsvpButton from './RsvpButton'

import placeholder from '../../assets/placeholder.png'  // TODO: replace with actual images
import AttendeeIcons from './AttendeeIcons'

import './PullupCard.css'
import '../Button.css'

interface PullupCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  locationLabel: string;
  isHost: boolean;
  hasRsvpd: boolean;
  attendees: [];
  userId: string;
  onRsvpChange?: (id: string, nextRsvpd: boolean) => any;
  onClick?: (id: string) => any;
}

function PullupCard({
  id,
  title,
  date,
  time,
  locationLabel,
  isHost = false,
  hasRsvpd = false,
  attendees = [],
  userId,
  onRsvpChange,
  onClick,
} : PullupCardProps) {
  // const [isGoing, setIsGoing] = useState(hasRsvpd)
  // const [isUpdating, setIsUpdating] = useState(false)

  // useEffect(() => {
  //   setIsGoing(hasRsvpd)
  // }, [hasRsvpd])

  const handleCardClick = () => {
    onClick?.(id)
  }

  // const handleRsvpClick = async (event: React.MouseEvent<Element, MouseEvent>) => {
  //   event.stopPropagation()
  //   if (isHost || isUpdating || !userId) return

  //   const nextRsvpd = !isGoing
  //   setIsGoing(nextRsvpd)
  //   setIsUpdating(true)

  //   try {
  //     await updateUserRsvp(userId, id, nextRsvpd ? 'accept' : 'reject')
  //     onRsvpChange?.(id, nextRsvpd)
  //   } catch (err) {
  //     console.error('Error updating RSVP:', err)
  //     setIsGoing(!nextRsvpd)
  //   } finally {
  //     setIsUpdating(false)
  //   }
  // }

  return (
    <div
      className="pullupCard"
      onClick={handleCardClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          handleCardClick()
        }
      }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <img className="pullupImg" src={placeholder} alt="" />

      <div className="pullupDetails">
        <h2>{title}</h2>
        <p>{locationLabel}</p>
        <p>{date}  •  {time}</p>

        <div className="attendees">
          <AttendeeIcons attendees={attendees} />
        </div>
      </div>

      {!isHost && (
        <div className="attendeeStatus">
          <RsvpButton
            isGoing={hasRsvpd}
            onChange={async (nextRsvpd) => {
              await updateUserRsvp(userId, id, nextRsvpd ? 'accept' : 'reject')
              onRsvpChange?.(id, nextRsvpd)
            }}
          />

          {/* <button
            type="button"
            className={isGoing ? 'goingBtn' : 'rsvpBtn'}
            onClick={handleRsvpClick}
            disabled={isUpdating}
          >
            {isGoing ? "I'm Going" : 'RSVP'}
          </button> */}
        </div>
      )}
    </div>
  )
}

export default memo(PullupCard)
