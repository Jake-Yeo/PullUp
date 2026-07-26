import { useState, useMemo, useEffect } from 'react'
import { useSelector } from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CirclePreview from './CirclePreview.js'

import { getFriendSocialCircles } from '../../redux/friend/friendActions'
import '../createPullup/ModalForm.css'
import CirclePicker from './CirclePicker.js'
import { useModal } from '../modal/ModalContext.js'

interface ManageFriendFormProps {
  handleClose: () => void;
  friendId: string;
  friendName: string;
  friendUsername: string;
}

interface FieldError {
  submit?: any;
}

const ManageFriendForm = ({ handleClose, friendId, friendName, friendUsername }: ManageFriendFormProps) => {
  const { openModal } = useModal()
  const userCircles = useSelector((state: any) => state.user.currentUser.socialCircles)
  const [selectedCircles, setSelectedCircles] = useState<string[]>([])
  const [fieldErrors, setFieldErrors] = useState<FieldError>({})
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState<'form' | 'circlePicker'>('form')

  const userId = useSelector((state: any) => state.user.currentUser._id)

  const availableCircles = useMemo(() => {
    return (userCircles || []).map((circle: any) => ({
      id: String(circle._id),
      name: circle.name,
      memberIds: circle.members.map((member: any) => String(member._id)),
    }))
  }, [userCircles])

  // Get all circles that friend is in using Redux thunk
  useEffect(() => {
    getFriendSocialCircles(userId, friendId)
      .then((circles: any) => {
        setSelectedCircles(circles.map((circle: any) => String(circle._id)))
      })
      .catch((error: any) => {
        console.error(`Failed to fetch circles for friend ${friendId}`, error)
        setSelectedCircles([])
      })
  }, [userId, friendId])

  const handleRemoveClick = () => {
    openModal('removeFriend', {
      friendId,
      friendUsername,
    })
  }

  if (step === 'form') {
    return (
      <Box
        component="form"
        className="modalForm manageFriendForm"
        noValidate
        autoComplete="off"
      >
        <div className='pullupField'>
          <h1>{friendName}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{friendUsername}</p>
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
          <Button
            type="button"
            variant="contained"
            className="deleteButton"
            onClick={handleRemoveClick}
            disabled={submitting}
            fullWidth
          >
            Remove Friend
          </Button>
        </Box>
      </Box>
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