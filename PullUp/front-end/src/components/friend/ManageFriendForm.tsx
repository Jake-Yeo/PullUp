import { useState, useMemo, useEffect } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import CirclePreview from './CirclePreview.js'

// import { addFriendToCircles, removeFriend } from '../../redux/friend/friendActions'
import { getFriendSocialCircles, removeFriend } from '../../redux/friend/friendActions'
import '../createPullup/ModalForm.css'
import CirclePicker from './CirclePicker.js'

interface ManageFriendFormProps {
  handleClose: () => void;
  friendId: string;
  friendName: string;
}

interface FieldError {
  submit?: any;
}

const ManageFriendForm = ({ handleClose, friendId, friendName }: ManageFriendFormProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const userCircles = useSelector((state: any) => state.user.currentUser.socialCircles)
  const [selectedCircles, setSelectedCircles] = useState<string[]>([])
  const [fieldErrors, setFieldErrors] = useState<FieldError>({})
  const [submitting, setSubmitting] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [step, setStep] = useState<'form' | 'circlePicker'>('form')

  const availableCircles = useMemo(() => {
    return (userCircles || []).map((circle: any) => ({
      id: String(circle._id),
      name: circle.name,
      memberIds: circle.members.map((member: any) => String(member._id)),
    }))
  }, [userCircles])

  // Get all circles that friend is in using Redux thunk
  useEffect(() => {
    const circlesMap: { [key: string]: any[] } = {}
    try {
      const circles = getFriendSocialCircles(userId, friendId)
      console.log(`Fetched circles for friend ${friendId}:`, circles)
      circles.then((circles) => {
        circlesMap[friendId] = circles
        setSelectedCircles(circles.map((circle: any) => String(circle._id)))
      }).catch((error) => {
        console.error(`Failed to fetch circles for friend ${friendId}`, error)
        circlesMap[friendId] = []
      })
    } catch (error) {
      console.error(`Failed to fetch circles for friend ${friendId}`, error)
      circlesMap[friendId] = []
    }
  }, [])

const handleRemoveFriend = async () => {
  setDeleteConfirmOpen(false)
  setSubmitting(true)
  setFieldErrors({})
  try {
    await removeFriend(userId, friendId)
    handleClose()
  } catch (error: any) {
    setFieldErrors({ submit: error.message || 'Failed to remove friend' })
  } finally {
    setSubmitting(false)
  }
}

if (step === 'form') {
  return (
    <>
      <Box
        component="form"
        className="modalForm manageFriendForm"
        noValidate
        autoComplete="off"
      >
        <div className='pullupField'>
          <h1>{friendName}</h1>
        </div>

        <Box className="pullupField">
          <h2>Circles</h2>
          <CirclePreview
            circles={availableCircles}
            selectedIds={selectedCircles}
            friendId={friendId}
            onChange={setSelectedCircles}
            onAddClick={() => setStep('circlePicker')}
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
            Close
          </Button>
          {/* 
            <Button
              fullWidth
              variant="contained"
              disabled={submitting}
              onClick={() => handleAddToCircles()}
            >
              Add to Circles
            </Button> */}

          <Button
              type="button"
              variant="contained"
              className="deleteButton"
              onClick={() => setDeleteConfirmOpen(true)}
              fullWidth
              disabled={submitting}
            >
              Remove Friend
            </Button>
        </Box>
      </Box>

      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Remove Friend?</DialogTitle>
        <DialogContent>
          Are you sure you want to remove "{friendName}" from your friends? This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleRemoveFriend} color="error" variant="contained">
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
} else if (step === 'circlePicker') {
  return (
    <CirclePicker
      userId={userId}
      friendId={friendId}
      socialCircles={availableCircles}
      selectedIds={selectedCircles}
      onCancel={() => setStep('form')}
      onConfirm={(ids) => {
        setSelectedCircles(ids)
        setStep('form')
      }}
    />
  )
}
}

export default ManageFriendForm