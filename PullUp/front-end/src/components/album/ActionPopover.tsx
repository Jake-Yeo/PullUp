import { Popover, Box } from '@mui/material'

import downloadIcon from '../../assets/icons/download.svg'

import './PhotoCard.css'

interface ReactionPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onReactionSelect: (reaction: string) => void;
  onDownload: () => void;
}

const ReactionPopover = ({ anchorEl, onClose, onReactionSelect, onDownload } : ReactionPopoverProps) => {

  const reactions = ['🩷', '🔥', '👍']
  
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
          {reactions.map((reaction) => (
            <button
              key={reaction}
              className='reactionBtn'
              onClick={() => {
                onReactionSelect(reaction)
                onClose()
              }}
            >
              {reaction}
            </button>
          ))}
        </div>

      </Box>
    </Popover>
  )
}

export default ReactionPopover