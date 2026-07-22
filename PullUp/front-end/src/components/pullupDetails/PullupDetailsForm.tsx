import './PullupDetailsForm.css';
import InviteButton from './InviteButton'
import InviteModal from './InviteModal';
import PullupLocationMap from '../location/PullupLocationMap';
import RsvpButton from '../pullup/RsvpButton';
import { formatLocationLabel, hasCoordinates } from '../../lib/locationTypes';
import { useSelector } from 'react-redux';

import calendarIcon from '../../assets/icons/calendar.svg'
import locationPinIcon from '../../assets/icons/location-pin.svg'

interface PullupDetailsFormProps {
  pullup: any;
  onEdit: () => void;
  onInvite: () => void;
  onRsvp: (nextRsvp: boolean) => Promise<void>;
  isHost: boolean;
  isGoing: boolean;
}

const PullupDetailsForm = ({
  pullup,
  onEdit,
  onInvite,
  onRsvp,
  isHost,
  isGoing,
} : PullupDetailsFormProps) => {

  if (!pullup) return <div className="pullup-details-container">Loading...</div>;

  const dateObject = new Date(pullup.pullupDate || Date.now());
  const formattedDate = dateObject.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const formattedTime = dateObject.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  const locationString = formatLocationLabel(pullup.location);
  const showMap = hasCoordinates(pullup.location);

  // Filter attendees: host sees all, others see only RSVP'd
  const displayAttendees = isHost
    ? pullup.invitees
    : pullup.invitees?.filter((i : any) => i.rsvp);

  const currentUser = useSelector((state: any) => state.user.currentUser)
  const canInvitePlusOne = pullup?.invitees?.some(
    (invitee: any) => {
      const isCurrentUser = String(invitee.inviteeId?._id ?? invitee.inviteeId) === String(currentUser._id)
      const isDirectInvite = !invitee.extendedBy

      return isCurrentUser && isDirectInvite
  })

  return (
    <div className="pullup-details-container">
      <div className="pullup-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h1 className='pullup-title'>{pullup.title || "Untitled Pullup"}</h1>
          {isHost && (
            <button className="edit-button-icon" onClick={onEdit} aria-label="Edit Event">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="grey" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
          )}
        </div>
        <p>Hosted by {pullup.creator?.name || "Unknown"}</p>
      </div>

      <div className="pullup-section attendees-section">
        <h2>Attendees</h2>
        <div className="attendees-grid">
          {displayAttendees && displayAttendees.map((inviteeObj : any, index: number) => {
            const user = inviteeObj.inviteeId;
            if (!user) return null;
            return (
              <div key={user._id || index} className="attendee-chip">
                <div className="attendee-avatar">
                  {typeof user === 'object' && user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="attendee-name">{typeof user === 'object' ? user.name : "Unknown"}</span>
                <span className="attendee-status">
                  {inviteeObj.rsvp ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                      <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pullup-section info-section">
        <h2>Pullup details</h2>

        <div className="info-row">
          <img src={calendarIcon} alt="" />
          <div className="info-text">
            <p>{formattedDate}</p>
            <p>{formattedTime}</p>
          </div>
        </div>

        <div className="info-row">
          <img src={locationPinIcon} alt="" />

          <div className="info-text">
            {showMap ? (
              <PullupLocationMap location={pullup.location} />
            ) : (
              <p className='pullup-location'>{locationString}</p>
            )}
          </div>
        </div>
      </div>

    {pullup.description && (
      <div className="pullup-section description-section">
        <h2>Description</h2>
        <p className='pullup-description'>{pullup.description}</p>
      </div>
    )}

    {!isHost && (
      <div className="button-row">
        <RsvpButton
          isGoing={isGoing}
          onChange={onRsvp}
        />

        {canInvitePlusOne && (
          <div className='inviteActions'>
          <InviteModal />
          <InviteButton pullup={pullup} onInvite={onInvite} isGoing={isGoing}/>
          </div>
        )}
      </div>
    )}
  </div>
  );
};

export default PullupDetailsForm;
