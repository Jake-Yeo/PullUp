import { useState } from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import FriendSelector from '../circle/FriendSelector.jsx'
import { createSocialCircle, updateSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
import { useSelector } from 'react-redux'

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 760,
    bgcolor: 'background.paper',
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
    p: 4,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
};

const CreateCircleForm = ({ handleClose }) => {
    const userId = useSelector(state => state.user.currentUser._id)
    const [circleName, setCircleName] = useState('')
    const [selectedInvitees, setSelectedInvitees] = useState([])
    const [fieldErrors, setFieldErrors] = useState({})
    const isCreateDisabled = !circleName.trim() || selectedInvitees.length === 0

    const handleSendRequest = () => {
        console.log(`Selected Invitees: ${selectedInvitees}`)
        if (isCreateDisabled) return
        createSocialCircle(userId, circleName, selectedInvitees)
        handleClose()
    }

    return (
        <Box component="form" sx={style} noValidate autoComplete="off">
            <h1>Create Circle</h1>
            <TextField
                fullWidth
                label="Circle Name"
                value={circleName}
                onChange={(e) => setCircleName(e.target.value)}
                margin="normal"
                variant="outlined"
            />

            <Box sx={{ mt: 3 }}>
                <h2>Invite Members</h2>
                <FriendSelector
                    selectedIds={selectedInvitees}
                    onChange={setSelectedInvitees}
                    error={fieldErrors.invitees}
                />
            </Box>

            <Button
                fullWidth
                variant="contained"
                disabled={isCreateDisabled}
                onClick={() => handleSendRequest()}
                sx={{ mt: 2 }}
            >
                Create Circle
            </Button>
        </Box>
    )
}

export default CreateCircleForm
