import { memo } from 'react'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'
import { useToast } from '../toast/ToastProvider'
import { getInvitees, removeInvitations } from '../../api/pullups'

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

  const { showToast } = useToast()

  const handleCardClick = () => {
    onClick?.(id)
  }

  const handleRsvpChange = async (nextRsvpd: boolean) => {
    try {
      await updateUserRsvp(userId, id, nextRsvpd ? 'accept' : 'reject')

      if (!nextRsvpd) {
        const invitees = await getInvitees(id)
        const plusOne = invitees.find(invitee => invitee.extendedBy === userId)

        if (plusOne) {
          await removeInvitations(id, [plusOne.inviteeId])
        }
      }
      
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
      <img className="pullupImg" src={placeholder} alt="" />

      <div className="pullupDetails">
        <h2 className='pullupTitle'>{title}</h2>
        <p className='pullupLocation'>{locationLabel}</p>
        <p>{date}  •  {time}</p>

        <div className="attendees">
          <AttendeeIcons attendees={attendees} />
        </div>
      </div>

      {!isHost && (
        <div className="attendeeStatus">
          <RsvpButton
            isGoing={hasRsvpd}
            onChange={handleRsvpChange}
          />
        </div>
      )}
    </div>
  )
}

export default memo(PullupCard)
