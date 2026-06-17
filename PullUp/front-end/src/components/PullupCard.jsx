import React from 'react'

import './PullupCard.css'

// TODO: update image with actual photos
import placeholder from '../assets/placeholder.png'

import AttendeeIcons from './AttendeeIcons'
import ButtonRSVP from './ButtonRSVP'
import ButtonGoing from './ButtonGoing'

const PullupCard = (props) => {
  return (
    <div className='pullupCard'>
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
        <ButtonRSVP />
        {/* <ButtonGoing /> */}
      </div>
    </div>
  )
}

export default PullupCard