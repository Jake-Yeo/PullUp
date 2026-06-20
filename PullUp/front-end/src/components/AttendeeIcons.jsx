import { getFriendInitial } from '../lib/mockUser'
import './AttendeeIcons.css'

const MAX_VISIBLE_ATTENDEES = 3

function AttendeeIcons({ attendees = [] }) {
  if (attendees.length === 0) {
    return null
  }

  const visibleAttendees = attendees.slice(0, MAX_VISIBLE_ATTENDEES)
  const overflowCount = attendees.length - visibleAttendees.length

  return (
    <div className="attendeeIcons">
      <div className="attendeeIconsList">
        {visibleAttendees.map((attendee) => (
          <div
            key={attendee.id}
            className={`attendeeIcon${attendee.hasRsvpd ? ' attendeeIconGoing' : ''}`}
            title={attendee.name}
          >
            {getFriendInitial(attendee.name)}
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
