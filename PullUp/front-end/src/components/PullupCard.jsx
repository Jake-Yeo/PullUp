import React from 'react'
import { useState } from 'react'

import './PullupCard.css'
import './Button.css'
import { useSelector } from 'react-redux'
import { updateUserRsvp } from '../redux/rsvp/rsvpActions'

// TODO: update image with actual photos
import placeholder from '../assets/placeholder.png'

import AttendeeIcons from './AttendeeIcons'

const PullupCard = ({ title, location, date, pullupId, onClick, time }) => {
  const pullups = useSelector((state) => state.pullup.pullups);
  const currentUser = useSelector((state) => state.user.currentUser);
  const currentPullup = pullups.find((pullup) => pullup._id === pullupId);
  const rsvpdToCurrentPullup = currentPullup?.invitees.find(
    (invitee) => invitee.inviteeId._id === currentUser._id
  )?.rsvp ?? false;

  const handleCardClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  const handleRsvpClick = (e) => {
    e.stopPropagation();
    const helper = async () => {
      try {
        if (rsvpdToCurrentPullup) {
          console.log("Rejecting RSVP for", pullupId);
          await updateUserRsvp(currentUser._id, pullupId, 'reject');
        } else {
          console.log("Accepting RSVP for", pullupId);
          await updateUserRsvp(currentUser._id, pullupId, 'accept');
        }
      } catch (error) {
        console.error("Failed to update RSVP:", error);
      }
    }
    helper();
  };

  return (
    <div className='pullupCard' onClick={handleCardClick}>
      <img className='pullupImg' src={placeholder} />

      <div className='pullupDetails'>
        <h2>{title}</h2>
        <p>{location}</p>
        <p>{date}  •  {time}</p>

        <div className='attendees'>
          <AttendeeIcons />
        </div>
      </div>

      <div className='attendeeStatus'>
        <button className={rsvpdToCurrentPullup ? 'goingBtn' : 'rsvpBtn'} onClick={handleRsvpClick}>
          {rsvpdToCurrentPullup ? "I'm Going" : "RSVP"}
        </button>
      </div>
    </div>
  )
}

export default PullupCard