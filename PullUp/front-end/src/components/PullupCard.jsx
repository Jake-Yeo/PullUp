import React from 'react'

import './PullupCard.css'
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
        <h3>{props.location}</h3>
        <h3>{props.date}  •  {props.time}</h3>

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