import { useState } from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import InviteePicker from '../invitee/InviteePicker.jsx'
import { createSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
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

interface CreateCircleFormProps {
    handleClose: () => void;
}

interface FieldError {
    invitees?: any;
    submit?: any;
}

const CreateCircleForm = ({ handleClose } : CreateCircleFormProps) => {
    const userId = useSelector((state: any) => state.user.currentUser._id)
    const [circleName, setCircleName] = useState('')
    const [selectedInvitees, setSelectedInvitees] = useState([])
    const [fieldErrors, setFieldErrors] = useState<FieldError>({})
    const [submitting, setSubmitting] = useState(false)
    const isCreateDisabled = submitting || !circleName.trim() || selectedInvitees.length === 0

    const handleSendRequest = async () => {
        if (isCreateDisabled) return
        setSubmitting(true)
        setFieldErrors({})
        try {
            await createSocialCircle(userId, circleName, selectedInvitees)
            handleClose()
        } catch (error : any) {
            setFieldErrors({ submit: error.message || 'Failed to create circle' })
        } finally {
            setSubmitting(false)
        }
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
                <InviteePicker
                    selectedIds={selectedInvitees}
                    onChange={setSelectedInvitees}
                    error={fieldErrors.invitees}
                    autoSelectAll={false}
                    showSocialCircles={false}
                    emptyMessage="No friends found. Add friends before creating a circle."
                />
            </Box>

            {fieldErrors.submit && (
                <Typography variant="body2" color="error">
                    {fieldErrors.submit}
                </Typography>
            )}

            <Button
                fullWidth
                variant="contained"
                disabled={isCreateDisabled}
                onClick={() => handleSendRequest()}
                sx={{ mt: 2 }}
            >
                {submitting ? 'Creating…' : 'Create Circle'}
            </Button>
        </Box>
    )
}

export default CreateCircleForm
