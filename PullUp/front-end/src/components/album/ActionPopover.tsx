import { Box } from '@mui/material'
import { REACTIONS, type Reaction, type ReactionId } from './reaction.ts'

import downloadIcon from '../../assets/icons/download.svg'

import './PhotoCard.css'

interface ActionPopoverProps {
  onReactionSelect: (reaction: Reaction['id']) => void;
  onDownload: () => void;
}

const ActionPopover = ({ onReactionSelect, onDownload } : ActionPopoverProps) => {
  const reactionOptions = Object.entries(REACTIONS)

  const handleDownloadClick = () => {
    onDownload()
  }

  return (
    <Box className='uploadActions'>
      <button className='downloadBtn' onClick={handleDownloadClick}>
        <img src={downloadIcon}/>
      </button>

      <div className='actionDivider'/>

      <div className='reactions'>
        {reactionOptions.map(([id, emoji]) => (
          <button
            key={id}
            className='reactionBtn'
            onClick={() => {
              onReactionSelect(id as ReactionId)
            }}
          >
            {emoji}
          </button>
        ))}
      </div>

      </Box>
  )
}

export default ActionPopover