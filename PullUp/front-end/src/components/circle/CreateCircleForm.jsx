import { useState } from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import FriendSelector from '../circle/FriendSelector.jsx'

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
    const [circleName, setCircleName] = useState('')
    const [selectedInvitees, setSelectedInvitees] = useState([])
    const [fieldErrors, setFieldErrors] = useState({})

    const handleSendRequest = () => {
        // TODO: submit circle name and selectedInvitees
        console.log(`Circle Name: ${circleName}`)
        console.log(`Selected Invitees: ${selectedInvitees.join(', ')}`)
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
                onClick={handleSendRequest}
                sx={{ mt: 2 }}
            >
                Create Circle
            </Button>
        </Box>
    )
}

export default CreateCircleForm
