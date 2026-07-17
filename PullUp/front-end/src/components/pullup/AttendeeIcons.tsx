import { getFriendInitial } from '../../lib/mockUser'
import './AttendeeIcons.css'

const MAX_VISIBLE_ATTENDEES = 3

/** TODO: Update this interface since this matches the mock data. This is not what attendees returned from the backend.
 * The other option is to update the backend api so that it DOES have this structure OR keep the backend api as is but 
 * use map function transform each element in backend response for invitees to match Attendee interface. Use your discretion.
*/
interface Attendee {
  id: string;
  hasRsvpd: boolean;
  name: string;
}

interface AttendeeIconProps {
  attendees: Attendee[];
}

function AttendeeIcons({ attendees = [] }: AttendeeIconProps) {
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
