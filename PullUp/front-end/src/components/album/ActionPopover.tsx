import { Popover, Box } from '@mui/material'
import { REACTIONS, type Reaction, type ReactionId } from './reaction.ts'

import downloadIcon from '../../assets/icons/download.svg'

import './PhotoCard.css'

interface ReactionPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onReactionSelect: (reaction: Reaction['id']) => void;
  onDownload: () => void;
}

const ReactionPopover = ({ anchorEl, onClose, onReactionSelect, onDownload } : ReactionPopoverProps) => {

  const reactionOptions = Object.entries(REACTIONS)

  const handleDownloadClick = () => {
    onDownload()
    onClose()
  }

  return (
    <Popover
      className='uploadActionPopover'
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
      transformOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
    >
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
                onClose()
              }}
            >
              {emoji}
            </button>
          ))}
        </div>

      </Box>
    </Popover>
  )
}

export default ReactionPopover