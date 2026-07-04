import { useState, useEffect } from 'react';
import './PullupDetailsForm.css';
import InviteButton from './InviteButton.js'
import { InviteModalProvider } from './InviteModalContext.js';
import InviteModal from './InviteModal.js';
import { updatePullup } from '../../redux/pullup/pullupActions.js';
import RsvpButton from '../pullup/RsvpButton';

import calendarIcon from '../../assets/icons/calendar.svg'
import locationPinIcon from '../../assets/icons/location-pin.svg'

interface PullupDetailsFormProps {
    pullup: any;
    onInviteFriend: () => void;
    onEdit: () => void;
    onInvite: () => void;
    onRsvp: () => void;
    isHost: boolean;
    isGoing: boolean;
}

const PullupDetailsForm = ({
  pullup,
  onInviteFriend,
  onEdit,
  onInvite,
  onRsvp,
  isHost,
  isGoing,
} : PullupDetailsFormProps) => {
  // const [panel, setPanel] = useState<'details' | 'invite'>('details');

  const [isEditing, setIsEditing] = useState(false);

  const [editTitle, setEditTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
      if (pullup) {
          const dateObj = new Date(pullup.pullupDate || Date.now());
          setEditTitle(pullup.title || '');
          setEditDate(dateObj.toISOString().split('T')[0]);
          const timeStr = dateObj.toTimeString().substring(0, 5);
          setEditTime(timeStr);
          setEditLocation(typeof pullup.location === 'string' 
              ? pullup.location 
              : pullup.location?.lat ? `${pullup.location.lat}, ${pullup.location.lng}` 
              : '');
          setEditDescription(pullup.description || '');
      }
  }, [pullup]);

  if (!pullup) return <div className="pullup-details-container">Loading...</div>;

    const dateObject = new Date(pullup.pullupDate || Date.now());
    const formattedDate = dateObject.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const formattedTime = dateObject.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    const onEditClick = () => {
        const helper = async () => {
            if (isEditing) {
                try {
                    const combinedDateTime = new Date(`${editDate}T${editTime}`).toISOString();

                    await updatePullup(pullup._id, editTitle, combinedDateTime, pullup.allowPlusOnes, editDescription, undefined, undefined);

                    setIsEditing(false);
                } catch (error) {
                    console.error("Failed to update pullup:", error);
                }
            } else {
                setIsEditing(true);
            }
        }
        helper();
    }

    // Use location representation or placeholder
    const locationString = typeof pullup.location === 'string'
        ? pullup.location
        : pullup.location?.lat ? `${pullup.location.lat}, ${pullup.location.lng}`
            : "Location not specified";

    // Filter attendees: host sees all, others see only RSVP'd
    const displayAttendees = isHost
        ? pullup.invitees
        : pullup.invitees?.filter((i : any) => i.rsvp);


    // TODO: fix editing stuff
    return (
        <div className="pullup-details-container">
            <div className="pullup-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    {isEditing ? (
                        <input
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            style={{ fontSize: '20px', fontWeight: 700, width: '100%', marginBottom: '8px', padding: '4px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: 'white', color: 'black' }}
                        />
                    ) : (
                        <h1>{pullup.title || "Untitled Pullup"}</h1>
                    )}
                    {isHost && (
                        <button className="edit-button-icon" onClick={onEditClick} aria-label="Edit Event">
                            {isEditing ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="green" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                </svg>
                            )}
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
                    {/* <div className="info-icon"> */}
                        {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> */}
                        <img src={calendarIcon} />
                    {/* </div> */}
                    <div className="info-text">
                        {isEditing ? (
                            <>
                                <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} style={{ marginBottom: '4px', padding: '2px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: 'white', color: 'black' }} />
                                <input type="time" value={editTime} onChange={(e) => setEditTime(e.target.value)} style={{ padding: '2px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: 'white', color: 'black' }} />
                            </>
                        ) : (
                            <>
                                <p>{formattedDate}</p>
                                <p>{formattedTime}</p>
                            </>
                        )}
                    </div>
                </div>

                <div className="info-row">
                    {/* <div className="info-icon"> */}
                        {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> */}
                        <img src={locationPinIcon}/>
                    {/* </div> */}
                    <div className="info-text" //style={{ flex: 1 }}
                    >
                        {isEditing ? (
                            <input value={editLocation} onChange={(e) => setEditLocation(e.target.value)} style={{ width: '100%', padding: '4px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box', backgroundColor: 'white', color: 'black' }} />
                        ) : (
                            <p>{locationString}</p>
                        )}
                    </div>
                </div>
            </div>

      {(pullup.description || isEditing) && (
        <div className="pullup-section description-section">
            {isEditing ? (
                <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    style={{ width: '100%', minHeight: '60px', fontFamily: 'inherit', resize: 'vertical', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box', backgroundColor: 'white', color: 'black' }}
                    placeholder="Description"
                />
            ) : (
                <p>{pullup.description}</p>
            )}
        </div>
      )}


      {/* <div className="button-row" style={{ marginTop: 'auto', alignSelf: 'center', width: '100%' }}> */}
        
        
        {!isHost && (
        <div className="button-row">

            <RsvpButton
                isGoing={isGoing}
                onChange={onRsvp}
            />

          <InviteModalProvider>
            <InviteModal />
            <InviteButton onInvite={onInvite} isGoing={isGoing}/>
              {/* <InviteButton pullup={pullup} onInvite={onInvite} isHost={isHost} isGoing={isGoing}/> */}
              {/* <InviteButton pullup={pullup} onInvite={() => setPanel('invite')} isHost={isHost} isGoing={isGoing}/> */}
          </InviteModalProvider>
        </div>
        )}

        {/* TODO: replace with RSVP button */}
        {/* <button className={`rsvp-button ${isGoing ? 'going' : ''}`} onClick={onRsvp}>
            {isGoing ? "I'm Going" : 'RSVP'}
          </button> */}
        


          {/* <InviteModalProvider>
            <InviteModal />
            <InviteButton onInvite={onInvite} isGoing={isGoing}/>
          </InviteModalProvider> */}

    </div>
  );
};

export default PullupDetailsForm;