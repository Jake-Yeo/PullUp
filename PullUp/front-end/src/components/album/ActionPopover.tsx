import { useState } from 'react'
import { Popover, Box } from '@mui/material'


import downloadIcon from '../../assets/icons/download.svg'

import './PhotoCard.css'

interface ReactionPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
}

const ReactionPopover = ({ anchorEl, onClose } : ReactionPopoverProps) => {


  // const [anchorEl, setAnchorEl ] = useState<HTMLElement | null>(null);
    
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
        <img src={downloadIcon}/>
        <p className='actionDivider'>|</p>
        <div className='reactions'>
          <p>🩷</p>
          <p>🔥</p>
          <p>👍</p>
        </div>

      </Box>
    </Popover>
  )
}

export default ReactionPopover