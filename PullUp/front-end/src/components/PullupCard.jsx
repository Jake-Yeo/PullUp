import React from 'react'
import { useState } from 'react'

import './PullupCard.css'
import './Button.css'

// TODO: update image with actual photos
import placeholder from '../assets/placeholder.png'

import AttendeeIcons from './AttendeeIcons'

const PullupCard = (props) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleCardClick = (e) => {
    if (props.onClick) {
      props.onClick(e);
    }
  };

  const handleRsvpClick = (e) => {
    e.stopPropagation();
    setIsClicked(!isClicked);
  };

  return (
    <div className='pullupCard' onClick={handleCardClick}>
      <img className='pullupImg' src={placeholder} />

      <div className='pullupDetails'>
        <h2>{props.title}</h2>
        <p>{props.location}</p>
        <p>{props.date}  •  {props.time}</p>

        <div className='attendees'>
          <AttendeeIcons />
        </div>
      </div>

      <div className='attendeeStatus'>
        <button className={isClicked ? 'goingBtn' : 'rsvpBtn'} onClick={handleRsvpClick}>
          {isClicked ? "I'm Going" : "RSVP"}
        </button>
      </div>
    </div>
  )
}

export default PullupCard