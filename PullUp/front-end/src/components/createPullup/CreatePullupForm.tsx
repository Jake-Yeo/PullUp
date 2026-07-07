// Create-only form for now. A shared PullupEditor (create + edit) will be
// extracted when the edit pullup flow is in scope.
import { createPullup, CreatePullupError, isMockApiEnabled } from '../../api/createPullup'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { formatForDateInput, formatForTimeInput, validatePullupForm, type FieldErrors, } from '../../lib/validatePullupForm'
import { getAllFriendIds, getDefaultPullupTitle, } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'
import { moderatePullupContent } from '../../lib/moderatePullupContent'
import { MOCK_FRIENDS, MOCK_SOCIAL_CIRCLES, MOCK_USER } from '../../lib/mockUser'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { useEffect, useMemo } from 'react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useToast } from '../toast/ToastProvider'

import dayjs from 'dayjs'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import InviteePicker from '../invitee/InviteePicker'
import InviteePreview from '../invitee/InviteePreview'

import calendarIcon from '../../assets/icons/calendar.svg'
import clockIcon from '../../assets/icons/clock.svg'
import locationPinIcon from '../../assets/icons/location-pin.svg'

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

  // const [title, setTitle] = useState('')
  // const [date, setDate] = useState('')
  // const [time, setTime] = useState('')
  // const [location, setLocation] = useState('')
  // const [description, setDescription] = useState('')
  // const [plusOneAllowed, setPlusOneAllowed] = useState(false)
  // const [inviteeIds, setInviteeIds] = useState(() =>
  //   isMockApiEnabled() ? getAllFriendIds() : [],
  // )

  const [formData, setFormData] = useState<PullupFormData>({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    plusOneAllowed: false,
    inviteeIds: isMockApiEnabled() ? getAllFriendIds() : [],
  })

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState<'form' | 'invitees'>('form')

  const CustomCalendarIcon = () => (
    <img src={calendarIcon} alt="" style={{ width: 20, height: 20}}/>
  )

  const CustomClockIcon = () => (
    <img src={clockIcon} alt="" style={{ width: 20, height: 20}}/>
  )

  const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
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

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
    getSocialCircles(userId)
  }, [userId])

  // const dateTimeError =
  //   fieldErrors.dateTime || fieldErrors.date || fieldErrors.time

  // const selectedDate = date ? dayjs(date) : null
  // const selectedTime = (date && time) ? dayjs(`${date}T${time}`) : null
  // const isSelectedDateToday = selectedDate?.isSame(dayjs(), 'day') ?? false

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

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      await createPullup({
        title: formData.title,
        dateTime: validation.dateTime,
        location: formData.location,
        description: formData.description,
        plusOneAllowed: formData.plusOneAllowed,
        inviteeIds: formData.inviteeIds,
      })

      onSuccess?.()
      showToast({
        message: 'Pullup created successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error : any) {
      if (error instanceof CreatePullupError && error.field) {
        setFieldErrors({ [error.field]: error.message })
        return
      }

      showToast({
        message: error.message ?? 'Something went wrong while creating the pullup.',
        variant: 'error',
        autoDismiss: false,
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

        {/* <div className='pullupField pullupTitle'>
          <h2>Pullup title *</h2>
          <TextField
            id="pullup-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isSubmitting}
            error={Boolean(fieldErrors.title)}
            helperText={fieldErrors.title}
            fullWidth
          />
        </div> */}

        {/* <div className='pullupField pullupDescription'>
          <h2>Description</h2>
          <TextField
            id="pullup-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            disabled={isSubmitting}
            error={Boolean(fieldErrors.description)}
            helperText={fieldErrors.description}
            multiline
            minRows={3}
            maxRows={3}
            fullWidth
          />
        </div> */}
        
        {/* <Box className="createWhenWhereRow">
          <div className='pullupField pullupLocation'>
            <h2>Location</h2>
            <TextField
              id="pullup-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              disabled={isSubmitting}
              fullWidth
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Box
                        component="img"
                        src={locationPinIcon}
                        alt=""
                        sx={{ width: 20, height: 20, mr: "0px" }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </div>
          
          <div className='pullupField pullupDate'>
            <h2>Date *</h2>
            <DatePicker
              value={date ? dayjs(date) : null}
              onChange={(newValue) =>
                setDate(newValue ? formatForDateInput(newValue.toDate()) : '')
              }
              disabled={isSubmitting}
              minDate={dayjs().startOf('day')}
              slots={{ openPickerIcon: CustomCalendarIcon }}
              slotProps={{
                textField: {
                  id: 'pullup-date',
                  fullWidth: true,
                  error: Boolean(fieldErrors.date || fieldErrors.dateTime),
                },
                popper: {
                  placement: 'bottom-start',
                },
              }}
            />
          </div>
          
          <div className='pullupField pullupTime'>
            <h2>Time *</h2>
            <TimePicker
              value={selectedTime?.isValid() ? selectedTime : null}
              onChange={(newValue) =>
                setTime(newValue ? formatForTimeInput(newValue.toDate()) : '')
              }
              ampm={false}
              minTime={isSelectedDateToday ? dayjs().startOf('minute') : undefined}
              slots={{ openPickerIcon: CustomClockIcon }}
              slotProps={{
                textField: {
                  id: 'pullup-time',
                  fullWidth: true,
                  error: Boolean(fieldErrors.time || fieldErrors.dateTime),
                },
                popper: {
                  placement: 'bottom-start',
                },
              }}
            />
          </div>
        </Box> */}

        {/* {dateTimeError && (
          <Typography variant="body2" color="error" className="createDateTimeMessage">
            {dateTimeError}
          </Typography>
        )} */}

        {/* <Box className="createAttendeesRow">
          <Box className="inviteesSelection pullupField">
            <h2>Invitees *</h2>
            <InviteePreview
              friends={friends}
              selectedIds={inviteeIds}
              onChange={setInviteeIds}
              error={fieldErrors.invitees}
              onAddClick={() => setStep('invitees')}
            />
          </Box>

          <Box className="createPlusOneField pullupField">
            <h2>Allow plus-one</h2>
            <FormControlLabel
              control={
                <Checkbox
                  id="pullup-plus-one"
                  checked={plusOneAllowed}
                  onChange={(event) => setPlusOneAllowed(event.target.checked)}
                  disabled={isSubmitting}
                  sx={{ p: 0 }}
                />
              }
              label=""
              sx={{ m: 0 }}
            />
          </Box>
        </Box> */}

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
            disabled={isSubmitting}  // TODO: disable button until all required fields are filled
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
            // setInviteeIds(ids)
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
