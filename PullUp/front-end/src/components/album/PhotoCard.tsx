import { useState, useEffect } from 'react'
import type { Reaction } from './reaction.ts'
import ActionPopover from './ActionPopover'
import Reactions from './Reactions'

import './PhotoCard.css'

// TODO: replace with actual img
import placeholder from '../../assets/placeholder.png'


function PhotoCard() {
  const [showActions, setShowActions] = useState(false)

  // TODO: get from db
  const [reactions, setReactions] = useState<Reaction[]>([
    { id: 'heart', count: 1, },
    { id: 'fire', count: 0, },
    { id: 'like', count: 6, }
  ])

  const handleMouseEnter = () => {
    setShowActions(true)
  }

  const handleMouseLeave = () => {
    setShowActions(false)
  }

  const handleReactionSelect = (selectedId: Reaction['id']) => {
    setReactions((current) => 
      current.map((reaction) => 
        reaction.id === selectedId ? {
          ...reaction,
          count: reaction.count + 1
        } : reaction
      )
    )
  }

  // TODO:
  const handleDownload =() => {
    console.log("Downloading...")


    // add toast when download successfull
  }

  useEffect(() => {
    async function loadPhoto() {
      // TODO: but something like
      // const photo = await getPhoto(photoId)
      // setReactions(photo.reactions);
    }

    loadPhoto();
  }, []);

  return (
    <div className='photoCard'>
      <div
        className='photoContainer'
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >

        <img className="photoUpload" src={placeholder} />

        <Reactions
          reactions={reactions}
        />

        {showActions && (
          <ActionPopover 
            onReactionSelect={handleReactionSelect}
            onDownload={handleDownload}
          />
        )}

      </div>
    </div>
  )
}

export default PhotoCard