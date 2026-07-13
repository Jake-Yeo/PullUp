import { Box } from '@mui/material'
import { REACTIONS, type Reaction, type ReactionId } from './reaction.ts'

import downloadIcon from '../../assets/icons/download.svg'
import trashIcon from '../../assets/icons/trash.svg'

import './PhotoCard.css'

interface ActionPopoverProps {
  onReactionSelect: (reaction: Reaction['id']) => void;
  onDownload: () => void;
  onDelete: () => void;
}

const ActionPopover = ({ onReactionSelect, onDownload, onDelete } : ActionPopoverProps) => {
  const reactionOptions = Object.entries(REACTIONS)

  return (
    <Box className='uploadActions'>
      <button className='actionBtn' onClick={onDownload}>
        <img src={downloadIcon}/>
      </button>
      <button className='actionBtn' onClick={onDelete}>
        <img src={trashIcon}/>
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