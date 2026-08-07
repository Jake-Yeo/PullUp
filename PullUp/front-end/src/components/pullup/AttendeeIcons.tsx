import { getFriendInitial } from '../../lib/mockUser'
import './AttendeeIcons.css'

const MAX_VISIBLE_ATTENDEES = 3

interface Attendee {
  id: string;
  hasRsvpd: boolean;
  name: string;
}

interface AttendeeIconProps {
  attendees: Attendee[];
}

function AttendeeIcons({ attendees = [] }: AttendeeIconProps) {
  // Filter out users who haven't RSVP'd for host's pullup
  const rsvpdAttendees = attendees.filter(attendee => attendee.hasRsvpd)

  if (rsvpdAttendees.length === 0) {
    return null
  }

  const visibleAttendees = rsvpdAttendees.slice(0, MAX_VISIBLE_ATTENDEES)
  const overflowCount = rsvpdAttendees.length - visibleAttendees.length

  return (
    <div className="attendeeIcons">
      <div className="attendeeIconsList">
        {visibleAttendees.map(({id, hasRsvpd, name}) => (
          <div
            key={id}
            className={`attendeeIcon${hasRsvpd ? ' attendeeIconGoing' : ''}`}
            title={name}
          >
            {getFriendInitial(name)}
          </div>
        ))}
      </div>
      {overflowCount > 0 && (
        <div className="attendeesCount">+{overflowCount}</div>
      )}
    </div>
  )
}

export default AttendeeIcons
