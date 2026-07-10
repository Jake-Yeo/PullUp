import { useState } from 'react'
import ActionPopover from './ActionPopover'
import Reactions from './Reactions'

// TODO: replace with actual img
import placeholder from '../../assets/placeholder.png'

import './PhotoCard.css'


function PhotoCard() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event?.currentTarget)
  }

  return (
    <div className='photoCard'>

      <div className='photoContainer'>
        <img className="photoUpload" src={placeholder} onClick={handleClick}/>
        <Reactions />
      </div>

      <ActionPopover 
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
      />
    </div>
  )
}

export default PhotoCard