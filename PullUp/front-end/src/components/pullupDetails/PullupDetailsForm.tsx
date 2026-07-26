import './PullupDetailsForm.css';
import AppModal from '../modal/AppModal';
import InviteButton from './InviteButton'
import InviteModal from './InviteModal';
import PullupLocationMap from '../location/PullupLocationMap';
import RsvpButton from '../pullup/RsvpButton';

import { Button, Tooltip } from '@mui/material';
import { useState } from 'react';
import { formatLocationLabel, hasCoordinates } from '../../lib/locationTypes';
import { useSelector } from 'react-redux';

import calendarIcon from '../../assets/icons/calendar.svg'
import editIcon from '../../assets/icons/edit.svg'
import locationPinIcon from '../../assets/icons/location-pin.svg'
import trashIcon from '../../assets/icons/trash.svg'

interface PullupDetailsFormProps {
  pullup: any;
  onEdit: () => void;
  onDelete: () => void;
  onInvite: () => void;
  onRsvp: (nextRsvp: boolean) => Promise<void>;
  isHost: boolean;
  isGoing: boolean;
}

const PullupDetailsForm = ({
  pullup,
  onEdit,
  onDelete,
  onInvite,
  onRsvp,
  isHost,
  isGoing,
} : PullupDetailsFormProps) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const currentUser = useSelector((state: any) => state.user.currentUser)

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

  const canInvitePlusOne = pullup?.invitees?.some(
    (invitee: any) => {
      const isCurrentUser = String(invitee.inviteeId?._id ?? invitee.inviteeId) === String(currentUser._id)
      const isDirectInvite = !invitee.extendedBy

      return isCurrentUser && isDirectInvite
  })

  const handleDeleteConfirm = () => {
    onDelete()
    setShowDeleteModal(false)
  }

  return (
    <div className="pullup-details-container pullupDrawerContent">
      <div className="pullup-header">
        <div className='pullup-title-row'>
          <h1 className='pullup-title'>{pullup.title || "Untitled Pullup"}</h1>
          {isHost && (
            <div className='hostActions'>
              <Tooltip title='Edit pullup'>
                <button onClick={onEdit} aria-label="Edit Event">
                  <img src={editIcon}/>
                </button>
              </Tooltip>

              <Tooltip title='Delete pullup'>
                <button onClick={() => setShowDeleteModal(true)} aria-label="Delete Event">
                  <img src={trashIcon}/>
                </button>
              </Tooltip>

            </div>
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

    <AppModal
      isOpen={showDeleteModal}
      onClose={() => setShowDeleteModal(false)}
      title='Delete Pullup'
    >
      <div className='confirmationBody'>
        <p className='confirmationMsg'>
          Are you sure you want to delete this pullup? This action cannot be undone.
        </p>

        <div className='formActions'>
          <Button className='deleteButton' variant='contained' onClick={handleDeleteConfirm}>Remove</Button>
          <Button variant='outlined' onClick={() => setShowDeleteModal(false)}>Back</Button>
        </div>
      </div>
    </AppModal>

    </div>
  );
};

export default PullupDetailsForm;
