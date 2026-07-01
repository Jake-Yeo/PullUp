import { createSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
import { getFriends } from '../../redux/friend/friendActions.js'
import { isMockApiEnabled } from '../../api/createPullup.js'
import { MOCK_FRIENDS } from '../../lib/mockUser.js'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import AddInvitee from '../invitee/AddInvitee.jsx'
import InviteePicker from '../invitee/InviteePicker'

// const style = {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: 760,
//     bgcolor: 'background.paper',
//     borderRadius: '12px',
//     border: 'none',
//     boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
//     p: 4,
//     display: 'flex',
//     flexDirection: 'column',
//     gap: 2,
// };

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

interface CreateCircleFormProps {
    handleClose: () => void;
}

interface FieldError {
    invitees?: any;
    submit?: any;
}

const CreateCircleForm = ({ handleClose } : CreateCircleFormProps) => {
    const userId = useSelector((state: any) => state.user.currentUser._id)
    const rawFriends = useSelector((state : any) => state.user.currentUser.friends)
    const [circleName, setCircleName] = useState('')
    const [selectedInvitees, setSelectedInvitees] = useState<string[]>([])
    const [fieldErrors, setFieldErrors] = useState<FieldError>({})
    const [submitting, setSubmitting] = useState(false)
    const isCreateDisabled = submitting || !circleName.trim() || selectedInvitees.length === 0
    const [step, setStep] = useState<'form' | 'invitee'>('form')

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
  }, [userId])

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

    if (step === 'form') {
    return (
        // <Box component="form" sx={style} noValidate autoComplete="off">
        <Box
            component="form"
            noValidate
            autoComplete="off"
        >

{/* 
            <h1>Create Circle</h1> */}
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
                <AddInvitee
                    friends={friends}
                    selectedIds={selectedInvitees}
                    onChange={setSelectedInvitees}
                    error={fieldErrors.invitees}
                    onAddClick={() => setStep('invitee')}
                    // emptyMessage="No friends found. Add friends before creating a circle."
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
    } else if (step === 'invitee') {
    return(
      <div>
        <InviteePicker
          friends={friends}
          socialCircles={[]}
          selectedIds={selectedInvitees}
          onCancel={() => setStep('form')}
          onConfirm={(ids) => {
            setSelectedInvitees(ids)
            setStep('form')
          }}
        />
      </div>
    )
    }
}

export default CreateCircleForm
