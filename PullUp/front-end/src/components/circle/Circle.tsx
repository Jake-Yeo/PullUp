import { useRef, useState } from 'react'
import { useModal } from '../modal/ModalContext.js'
import { useSelector } from 'react-redux'

import Popper from '@mui/material/Popper'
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
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const circle = useSelector((state: any) =>
        state.user.currentUser.socialCircles.find((c: any) => c._id === id)
    )
    const members = circle?.members ?? []
    const membersOpen = Boolean(anchorEl)

    const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        setAnchorEl(event.currentTarget)
    }

    const handleMouseLeave = () => {
        closeTimer.current = setTimeout(() => setAnchorEl(null), 100)
    }

    const keepPreviewOpen = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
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

            <Popper
                open={membersOpen}
                anchorEl={anchorEl}
                placement="bottom"
                sx={{ zIndex: (theme) => theme.zIndex.tooltip }}
            >
                <Box
                    onMouseEnter={keepPreviewOpen}
                    onMouseLeave={handleMouseLeave}
                    sx={{
                        width: 220,
                        maxHeight: 240,
                        mt: 1,
                        overflowY: 'auto',
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        boxShadow: 4,
                    }}
                >
                    <List dense>
                        {members.map((member: any) => (
                            <ListItem key={String(member._id)}>
                                <ListItemText primary={member.name} />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Popper>
        </>
    )
}

export default Circle
