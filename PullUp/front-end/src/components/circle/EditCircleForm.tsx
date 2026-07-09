import { getSocialCircleMembers, updateSocialCircle, deleteSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'
import { isMockApiEnabled } from '../../api/createPullup.js'
import { MOCK_FRIENDS } from '../../lib/mockUser.js'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import InviteePicker from '../invitee/InviteePicker.js'
import InviteePreview from '../invitee/InviteePreview.js'

import '../createPullup/ModalForm.css'
import { useToast } from '../toast/ToastProvider.js'

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

interface EditCircleFormProps {
  handleClose: () => void;
  circleId: string;
  circleName: string;
  circleMembers: any[];
}

interface FieldError {
  invitees?: any;
  submit?: any;
}

const EditCircleForm = ({ handleClose, circleName, circleId, circleMembers }: EditCircleFormProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)
  const [selectedFriends, setSelectedFriends] = useState<string[]>(circleMembers.map((member) => String(member._id)))
  const [fieldErrors, setFieldErrors] = useState<FieldError>({})
  const [submitting, setSubmitting] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const isUpdateDisabled = submitting || selectedFriends.length < 2
  const [step, setStep] = useState<'form' | 'invitee'>('form')
  const { showToast } = useToast()


  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getSocialCircleMembers(userId, circleId)
  }, [userId])

  const handleUpdateRequest = async () => {
    await updateSocialCircle(userId, circleId, selectedFriends)
    handleClose()
    showToast({
        message: 'Circle updated.',
        variant: 'success',
        autoDismiss: true,
      })
  }

  const handleDeleteClick = () => {
    setDeleteConfirmOpen(true)
  }

  const handleConfirmDelete = async () => {
    setDeleteConfirmOpen(false)
    try {
      await deleteSocialCircle(userId, circleId)
      handleClose()
      showToast({
        message: 'Circle deleted.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error: any) {
      showToast({
        message: 'An error occurred. Circle was not deleted.',
        variant: 'error',
        autoDismiss: true,
      })
    }
  }

  if (step === 'form') {
    return (
      <>
        <Box
          component="form"
          className="modalForm editCircleForm"
          noValidate
          autoComplete="off"
        >
          <div className='pullupField'>
            <h2>Circle Name</h2>
            <TextField
              fullWidth
              value={circleName}
              disabled
            />
          </div>

          <Box className="pullupField inviteesSelection">
            <h2>Friends *</h2>
            <InviteePreview
              friends={friends}
              selectedIds={selectedFriends}
              onChange={setSelectedFriends}
              onAddClick={() => setStep('invitee')}
            />
          </Box>

          {fieldErrors.submit && (
            <Typography variant="body2" color="error">
              {fieldErrors.submit}
            </Typography>
          )}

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
              fullWidth
              variant="contained"
              disabled={isUpdateDisabled}
              onClick={() => handleUpdateRequest()}
            >
              {submitting ? 'Updating…' : 'Update'}
            </Button>

            <Button
              type="button"
              variant="contained"
              className="deleteButton"
              onClick={handleDeleteClick}
              fullWidth
            >
              Delete
            </Button>
          </Box>
        </Box>

        <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
          <DialogTitle>Delete Circle?</DialogTitle>
          <DialogContent>
            Are you sure you want to delete "{circleName}"? This action cannot be undone.
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
            <Button onClick={handleConfirmDelete} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </>
    )
  } else if (step === 'invitee') {
    return (
      <div>
        <InviteePicker
          friends={friends}
          socialCircles={[]}
          selectedIds={selectedFriends}
          onCancel={() => setStep('form')}
          onConfirm={(ids) => {
            setSelectedFriends(ids)
            setStep('form')
          }}
        />
      </div>
    )
  }
}

export default EditCircleForm