import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useModal } from '../modal/ModalContext.js'
import { deleteSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'

import Popover from '@mui/material/Popover'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

import './Circle.css'
import DeleteCircleDialog from './DeleteCircleDialog.js'

// Props: 
//  - name: string 
//  - img: url to image for circle 
interface CircleProps {
    name: string;
    id: string;
    members: any[];
    img?: string; // TODO: Update when caller passes in img prop
}

const Circle = ({ id, name, img, members }: CircleProps) => {
    const { openModal } = useModal()
    const userId = useSelector((state: any) => state.user.currentUser._id)

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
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
        setDeleteConfirmOpen(true)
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
                        {members.map((member) => (
                            <ListItem key={String(member._id)}>
                                <ListItemText primary={member.name} />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Popover>

            <DeleteCircleDialog
                open={deleteConfirmOpen}
                circleId={id}
                circleName={name}
                onClose={() => setDeleteConfirmOpen(false)}
            />
        </>
    )
}

export default Circle