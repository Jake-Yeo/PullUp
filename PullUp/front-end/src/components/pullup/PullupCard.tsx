import { memo, useEffect, useState } from 'react'
import { useToast } from '../toast/ToastProvider'
import { handleRsvpChange } from './rsvpHandler'

import RsvpButton from './RsvpButton'
import { fetchPullupCoverPhoto } from '../../api/photo'

import placeholder from '../../assets/placeholder.png'  // TODO: replace with actual images
import AttendeeIcons from './AttendeeIcons'
import HostIcon from '../../assets/icons/host.svg'

import './PullupCard.css'
import '../Button.css'

function formatDisplayTime(time: string) {
  if (!time) return ''

  const [hours, minutes] = time.split(":").map(Number)

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return time
  }

  const date = new Date()
  date.setHours(hours, minutes)

  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  })
}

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

  const { showToast } = useToast()

  const [coverPhoto, setCoverPhoto] = useState(placeholder);

  const formattedTime = formatDisplayTime(time)

  useEffect(() => {
    fetchPullupCoverPhoto(id, setCoverPhoto);
  }, []);

  const handleCardClick = () => {
    onClick?.(id)
  }

  const handleRsvp = async (nextRsvpd: boolean) => {
    try {
      await handleRsvpChange(userId, id, nextRsvpd)
      onRsvpChange?.(id, nextRsvpd)
    } catch (err) {
      showToast({
        message: "Failed to update RSVP status. Please try again later!",
        variant: 'error',
        autoDismiss: true,
      });

      throw err
    }
  }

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
      <img className="pullupImg" src={coverPhoto} crossOrigin='anonymous'/>

      <div className="pullupDetails">
        <div className='cardHeader'>
          <h2 className='pullupTitle'>{title}</h2>

          {isHost && (
            <img className='hostIcon' src={HostIcon}/>
          )}
        </div>
        
        <p className='pullupLocation'>{locationLabel}</p>
        <p>{date}  •  {formattedTime}</p>

        <div className="attendees">
          <AttendeeIcons attendees={attendees} />
        </div>
      </div>

      <div className="attendeeStatus">
        <RsvpButton
          isGoing={hasRsvpd}
          onChange={handleRsvp}
        />
      </div>
    </div>
  )
}

export default memo(PullupCard)
