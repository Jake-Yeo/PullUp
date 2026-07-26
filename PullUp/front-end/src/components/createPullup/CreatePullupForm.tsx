import { createPullup, CreatePullupError, isMockApiEnabled } from '../../api/createPullup'
import { validatePullupForm, type FieldErrors, } from '../../lib/validatePullupForm'
import { getAllFriendIds, } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'
import { moderatePullupContent } from '../../lib/moderatePullupContent'
import { MOCK_FRIENDS, MOCK_SOCIAL_CIRCLES } from '../../lib/mockUser'
import { useEffect, useMemo } from 'react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useToast } from '../toast/ToastProvider'
import { useModal, MODALS } from '../modal/ModalContext'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

import InviteePicker from '../invitee/InviteePicker'

import './ModalForm.css'

import PullupEditor from './PullupEditor'
import type { PullupFormData } from '../../types/PullupFormData'

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function normalizeSocialCircles(circles: any[]) {
  return (circles ?? []).map((circle) => ({
    id: String(circle._id ?? circle.id),
    name: circle.name,
    memberIds: (circle.members ?? []).map((member: any) =>
      String(member._id ?? member.id ?? member),
    ),
  }))
}

interface CreatePullupFormProps {
  onCancel : () => void;
  onSuccess: () => void;
}

function CreatePullupForm({ onCancel, onSuccess } : CreatePullupFormProps) {
  const { showToast } = useToast()
  const { openModal } = useModal()

  const [formData, setFormData] = useState<PullupFormData>({
    title: '',
    date: '',
    time: '',
    location: null,
    description: '',
    plusOneAllowed: false,
    inviteeIds: isMockApiEnabled() ? getAllFriendIds() : [],
  })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState<'form' | 'invitees'>('form')

  const userId = useSelector((state : any) => state.user.currentUser?._id)
  const rawFriends = useSelector((state : any) => state.user.currentUser.friends)
  const rawCircles = useSelector((state : any) => state.user.currentUser.socialCircles)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  const socialCircles = useMemo(
    () => (isMockApiEnabled() ? MOCK_SOCIAL_CIRCLES : normalizeSocialCircles(rawCircles)),
    [rawCircles],
  )

  const requiredFieldsFilled =
    Boolean(formData.title) &&
    Boolean(formData.date) &&
    Boolean(formData.time) &&
    formData.inviteeIds.length > 0

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
    getSocialCircles(userId)
  }, [userId])

  const handleCancel = () => {
    onCancel?.()
  }

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validatePullupForm({
      title: formData.title,
      date: formData.date,
      time: formData.time,
      inviteeIds: formData.inviteeIds
    })

    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors)
      return
    }

    const moderation = moderatePullupContent({ title: formData.title, description: formData.description })
    if (!moderation.ok) {
      setFieldErrors(moderation.fieldErrors)
      return
    }

    if (!userId) {
      showToast({
        message: 'You must be logged in to create a pull-up.',
        variant: 'error',
        autoDismiss: true,
      })
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      const createdPullup = await createPullup({
        title: formData.title,
        dateTime: validation.dateTime,
        location: formData.location,
        description: formData.description,
        plusOneAllowed: formData.plusOneAllowed,
        inviteeIds: formData.inviteeIds,
        creatorId: userId,
      })
      
      onSuccess?.()

      showToast({
        message: 'Pullup created successfully.',
        variant: 'success',
        autoDismiss: true,
      })

      openModal(MODALS.PULLUP_DETAILS, {
        pullupId: createdPullup.id,
      })

    } catch (error : any) {
      if (error instanceof CreatePullupError && error.field) {
        setFieldErrors({ [error.field]: error.message })
        return
      }

      showToast({
        message: error.message ?? 'Something went wrong while creating the pullup.',
        variant: 'error',
        autoDismiss: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (step === 'form') {
    return (
      <Box
        component="form"
        className="modalForm createPullupForm"
        onSubmit={handleSubmit}
        noValidate
      >

        <PullupEditor
          formData={formData}
          setFormData={setFormData}
          friends={friends}
          fieldErrors={fieldErrors}
          onEditInvitees={() => setStep('invitees')}
          isSubmitting={isSubmitting}
        />

        <Box className="formActions">
          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={handleCancel}
            disabled={isSubmitting}
            fullWidth
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || !requiredFieldsFilled}
            fullWidth
          >
            {isSubmitting ? 'Creating…' : 'Create'}
          </Button>
        </Box>
      </Box>
    )
  } else if (step === 'invitees') {
    return (
      // TODO: make same size as form modal
      <div>
        <InviteePicker
          friends={friends}
          socialCircles={socialCircles}
          selectedIds={formData.inviteeIds}
          onCancel={() => setStep('form')}
          onConfirm={(ids) => {
            setFormData((prev) => ({
              ...prev,
              inviteeIds: ids,
            }))

            setStep('form')
          }}
        />
      </div>
    )
  }
}

export default CreatePullupForm
