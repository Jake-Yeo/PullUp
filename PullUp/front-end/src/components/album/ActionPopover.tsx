import { Box } from '@mui/material'
import { REACTIONS, type Reaction, type ReactionId } from './ReactionTypes.ts'

import downloadIcon from '../../assets/icons/download.svg'
import trashIcon from '../../assets/icons/trash.svg'

import './PhotoCard.css'

interface ActionPopoverProps {
  disableDelete: boolean;
  onReactionSelect: (reaction: Reaction['id']) => void;
  onDownload: () => void;
  onDelete: () => void;
}

const ActionPopover = ({ disableDelete, onReactionSelect, onDownload, onDelete } : ActionPopoverProps) => {
  const reactionOptions = Object.entries(REACTIONS)
  const disableDeleteTooltip = "Only the uploader or pullup host has permission to delete this photo"

  return (
    <Box className='uploadActions'>
      <button className='actionBtn' onClick={onDownload}>
        <img src={downloadIcon}/>
      </button>
      <button className='actionBtn' onClick={onDelete} disabled={disableDelete} title={disableDelete ? disableDeleteTooltip : undefined}>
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