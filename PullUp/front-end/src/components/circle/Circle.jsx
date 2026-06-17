import React from 'react'
import './Circle.css'

// Props: 
//  - name: string 
//  - img: url to image for circle 
const Circle = ({ name, img }) => {
    return (
        <div className="circle">
            <img src={img}/>
            <p>{name}</p>
        </div>
    )
}

export default Circle