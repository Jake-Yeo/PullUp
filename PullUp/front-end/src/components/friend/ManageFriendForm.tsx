import { useState, useMemo, useEffect } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Chip from '@mui/material/Chip'

// import { addFriendToCircles, removeFriend } from '../../redux/friend/friendActions'
import { removeFriend } from '../../redux/friend/friendActions'
import '../createPullup/ModalForm.css'

interface ManageFriendFormProps {
  handleClose: () => void;
  friendId: string;
  friendName: string;
  friendCircles: any[];
}

interface FieldError {
  submit?: any;
}

const ManageFriendForm = ({ handleClose, friendId, friendName, friendCircles }: ManageFriendFormProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const userCircles = useSelector((state: any) => state.user.currentUser.socialCircles)
  const [selectedCircles, setSelectedCircles] = useState<string[]>(
    friendCircles?.map((circle) => String(circle._id)) || []
  )
  const [fieldErrors, setFieldErrors] = useState<FieldError>({})
  const [submitting, setSubmitting] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [step, setStep] = useState<'form' | 'addCircles'>('form')

  const availableCircles = useMemo(() => {
    return (userCircles || []).map((circle: any) => ({
      id: String(circle._id),
      name: circle.name,
    }))
  }, [userCircles])

  const currentCircleNames = useMemo(() => {
    return friendCircles?.map((circle: any) => circle.name) || []
  }, [friendCircles])

  const handleAddToCircles = async () => {
    if (selectedCircles.length === 0) return
    setSubmitting(true)
    setFieldErrors({})
    try {
      // await addFriendToCircles(userId, friendId, selectedCircles)
      handleClose()
    } catch (error: any) {
      setFieldErrors({ submit: error.message || 'Failed to add friend to circles' })
    } finally {
      setSubmitting(false)
    }
  }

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
            <h2>Friend Name</h2>
            <Typography variant="body1" sx={{ padding: '12px 16px' }}>
              {friendName}
            </Typography>
          </div>

          <Box className="pullupField">
            <h2>Circles</h2>
            {currentCircleNames.length > 0 ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {currentCircleNames.map((circleName: string) => (
                  <Chip
                    key={circleName}
                    label={circleName}
                    variant="outlined"
                  />
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="textSecondary">
                Not in any circles yet
              </Typography>
            )}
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

            <Button
              fullWidth
              variant="contained"
              disabled={submitting}
              onClick={() => setStep('addCircles')}
            >
              Add to Circles
            </Button>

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
  } else if (step === 'addCircles') {
    return (
      <Box className="modalForm manageFriendForm" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <h2>Add {friendName} to Circles</h2>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {availableCircles.map((circle: any) => (
            <Button
              key={circle.id}
              variant={selectedCircles.includes(circle.id) ? 'contained' : 'outlined'}
              onClick={() => {
                setSelectedCircles((prev) =>
                  prev.includes(circle.id)
                    ? prev.filter((id) => id !== circle.id)
                    : [...prev, circle.id]
                )
              }}
              fullWidth
              sx={{ justifyContent: 'flex-start' }}
            >
              {selectedCircles.includes(circle.id) ? '✓ ' : ''}
              {circle.name}
            </Button>
          ))}
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            color="inherit"
            onClick={() => setStep('form')}
            fullWidth
          >
            Back
          </Button>
          <Button
            variant="contained"
            onClick={handleAddToCircles}
            disabled={selectedCircles.length === 0 || submitting}
            fullWidth
          >
            {submitting ? 'Adding...' : 'Add to Selected'}
          </Button>
        </Box>
      </Box>
    )
  }
}

export default ManageFriendForm