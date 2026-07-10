import { useState } from 'react'
import { Popover, Box } from '@mui/material'


import downloadIcon from '../../assets/icons/download.svg'

import './PhotoCard.css'



const ReactionPopover = () => {

  const isOpen = true;

  const [anchorEl, setAnchorEl ] = useState<HTMLElement | null>(null);
    
  return (
    <Popover
      className='uploadActionContainer'
      open={isOpen}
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