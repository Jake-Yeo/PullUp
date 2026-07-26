import { useState } from 'react'
import { useModal } from '../modal/ModalContext.js'
import { useSelector } from 'react-redux'

import Popover from '@mui/material/Popover'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'

import './Circle.css'

// Props: 
//  - name: string 
//  - img: url to image for circle 
interface CircleProps {
    name: string;
    id: string;
    img?: string; // TODO: Update when caller passes in img prop
}

const Circle = ({ id, name, img }: CircleProps) => {
    const { openModal } = useModal()
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
    const circle = useSelector((state: any) =>
        state.user.currentUser.socialCircles.find((c: any) => c._id === id)
    )
    const members = circle?.members ?? []
    const membersOpen = Boolean(anchorEl)

    const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }

    const handleMouseLeave = () => {
        setAnchorEl(null)
    }

    const handleDeleteClick = (event: React.MouseEvent) => {
        event.stopPropagation() // don't trigger the circle's onClick (edit modal)
        setAnchorEl(null)
        openModal('deleteCircle', { circleId: id, circleName: name })
    }

    return (
        <>
            <div
                className="circle"
                onClick={() => openModal('editCircle',
                    { circleName: name, circleId: id, circleMembers: members })}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                style={{ cursor: 'pointer' }}
            >
                <div className="circleChipWrap">
                    <img src={img} />
                    <button
                        type="button"
                        className="circleChipRemove"
                        aria-label={`Delete ${name}`}
                        onClick={handleDeleteClick}
                    >
                        ×
                    </button>
                </div>
                <h2 className='circleName'>{name}</h2>
            </div>

            <Popover
                open={membersOpen}
                anchorEl={anchorEl}
                onClose={handleMouseLeave}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                sx={{ pointerEvents: 'none' }}
                slotProps={{
                    paper: {
                        onMouseEnter: () => setAnchorEl(anchorEl),
                        onMouseLeave: handleMouseLeave,
                        sx: { pointerEvents: 'auto' },
                    },
                }}
                disableRestoreFocus
            >
                <Box sx={{ width: 220, maxHeight: 240, overflowY: 'auto' }}>
                    <List dense>
                        {members.map((member: any) => (
                            <ListItem key={String(member._id)}>
                                <ListItemText primary={member.name} />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Popover>
        </>
    )
}

export default Circle