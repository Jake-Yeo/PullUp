import { createSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
import { getFriends } from '../../redux/friend/friendActions.js'
import { isMockApiEnabled } from '../../api/createPullup'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

import InviteePicker from '../invitee/InviteePicker'
import InviteePreview from '../invitee/InviteePreview'
import { useToast } from '../toast/ToastProvider'

import '../createPullup/ModalForm.css'

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

interface CreateCircleFormProps {
  handleClose: () => void;
}

const CreateCircleForm = ({ handleClose }: CreateCircleFormProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)
  const socialCircles = useSelector((state: any) => state.user.currentUser.socialCircles ?? [])
  const { showToast } = useToast()
  const [circleName, setCircleName] = useState('')
  const [selectedInvitees, setSelectedInvitees] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const isCreateDisabled = submitting || !circleName.trim() || selectedInvitees.length < 2
  const [step, setStep] = useState<'form' | 'invitee'>('form')

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  const friends = useMemo(
    () => (normalizeFriends(rawFriends)),
    [rawFriends],
  )

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
  }, [userId])

  const handleSendRequest = async () => {
    if (isCreateDisabled) return

    const normalizedName = circleName.trim().toLocaleLowerCase()
    const duplicateCircle = socialCircles.some(
      (circle: any) => circle.name.trim().toLocaleLowerCase() === normalizedName,
    )
    if (duplicateCircle) {
      showToast({
        message: 'Circles cannot have the same name.',
        variant: 'error',
        autoDismiss: true,
      })
      return
    }

    setSubmitting(true)
    try {
      await createSocialCircle(userId, circleName, selectedInvitees)
      handleClose()
    } catch (error) {
      console.error('Error creating social circle:', error)
    }
  }

  if (step === 'form') {
    return (
      <Box
        component="form"
        className="modalForm createCircleForm"
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >

        <div className='pullupField'>
          <h2>Circle Name *</h2>
          <TextField
            fullWidth
            value={circleName}
            onChange={(e) => setCircleName(e.target.value)}
            slotProps={{
              htmlInput: {
                minLength: 1,
                maxLength: 50,
                required: true
              }
            }}
          />
        </div>


        <Box className="pullupField inviteesSelection">
          <h2>Friends *</h2>
          <InviteePreview
            friends={friends}
            selectedIds={selectedInvitees}
            onChange={setSelectedInvitees}
            error={
              selectedInvitees.length < 2
                ? 'Select 2 or more friends to create a circle'
                : undefined
            }
            onAddClick={() => setStep('invitee')}
          />
        </Box>

        <Box className="formActions">

          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={handleClose}
            disabled={submitting}
            fullWidth
          >
            Cancel
          </Button>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isCreateDisabled}
            onClick={() => handleSendRequest()}
          >
            {submitting ? 'Creating…' : 'Create'}
          </Button>
        </Box>
      </Box>
    )
  } else if (step === 'invitee') {
    return (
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
