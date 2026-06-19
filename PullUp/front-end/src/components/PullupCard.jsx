import React from 'react'
import { useState } from 'react'

import './PullupCard.css'
import './Button.css'
import { useSelector } from 'react-redux'

// TODO: update image with actual photos
import placeholder from '../assets/placeholder.png'

import AttendeeIcons from './AttendeeIcons'

const PullupCard = ({title, location, date, pullupId, onClick, time}) => {
  const [isClicked, setIsClicked] = useState(false);

  const pullups = useSelector((state) => state.pullup.pullups);

  const handleCardClick = (e) => {
    if (onClick) {
      onClick(e);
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
        <h2>{title}</h2>
        <p>{location}</p>
        <p>{date}  •  {time}</p>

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