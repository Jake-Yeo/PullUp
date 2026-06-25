import React from 'react'

// TODO: update image with actual photos
import placeholder2 from '../assets/placeholder2.png'

import './AlbumCard.css'

const AlbumCard = (props) => {
  return (
    <div className='albumCard'>
        <img className='albumImg' src={placeholder2} />
        <div className='albumDetails'>
          <h2>{props.title}</h2>
          <p>{props.date}  •  Hosted by {props.host}</p>
          <p className='timeRemaining'>7 day(s) remaining</p>
        </div>
    </div>
  )
}

export default AlbumCard