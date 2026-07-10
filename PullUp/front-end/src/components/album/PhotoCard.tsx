import { useState } from 'react'
import ActionPopover from './ActionPopover'
import Reactions from './Reactions'

// TODO: replace with actual img
import placeholder from '../../assets/placeholder.png'

import './PhotoCard.css'


function PhotoCard() {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null)
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event?.currentTarget)
  }

  const handleReactionSelect = (reaction: string) => {
    console.log("selected:", reaction)
    setSelectedReaction(reaction)

    // TODO: update reaction count (?)
  }

  // TODO:
  const handleDownload =() => {
    console.log("Downloading...")


    // add toast when download successfull
  }

  return (
    <div className='photoCard'>

      <div className='photoContainer'>
        <img className="photoUpload" src={placeholder} onClick={handleClick}/>
        <Reactions />
      </div>

      {/* TODO: remove when done */}
      {selectedReaction &&
        <p>You reacted with {selectedReaction}</p>
      }

      <ActionPopover 
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        onReactionSelect={handleReactionSelect}
        onDownload={handleDownload}
      />
    </div>
  )
}

export default PhotoCard