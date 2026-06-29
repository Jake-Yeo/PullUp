// Create-only form for now. A shared PullupEditor (create + edit) will be
// extracted when the edit pullup flow is in scope.
import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import dayjs from 'dayjs'
import { createPullup, CreatePullupError, isMockApiEnabled } from '../../api/createPullup'
import InviteePicker from '../invitee/InviteePicker'
import { useToast } from '../toast/ToastProvider'
import { moderatePullupContent } from '../../lib/moderatePullupContent'
import {
  getAllFriendIds,
  getDefaultPullupTitle,
} from '../../lib/mockUser'
import {
  formatForDateInput,
  formatForTimeInput,
  validatePullupForm,
  type FieldErrors,
} from '../../lib/validatePullupForm'
import locationPinIcon from '../../assets/icons/location-pin.svg'
import './CreatePullupForm.css'

interface CreatePullupFormProps {
  onCancel : () => void;
  onSuccess: () => void;
}

function CreatePullupForm({ onCancel, onSuccess } : CreatePullupFormProps) {
  const { showToast } = useToast()
  const [title, setTitle] = useState("")
  // const [title, setTitle] = useState(getDefaultPullupTitle())
  const [date, setDate] = useState(() => formatForDateInput(new Date()))
  const [time, setTime] = useState(() => formatForTimeInput(new Date()))
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [plusOneAllowed, setPlusOneAllowed] = useState(false)
  const [inviteeIds, setInviteeIds] = useState(() =>
    isMockApiEnabled() ? getAllFriendIds() : [],
  )
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const dateTimeError =
    fieldErrors.dateTime || fieldErrors.date || fieldErrors.time

  const selectedDate = date ? dayjs(date) : null
  const selectedTime = (date && time) ? dayjs(`${date}T${time}`) : null
  const isSelectedDateToday = selectedDate?.isSame(dayjs(), 'day') ?? false

  const handleCancel = () => {
    onCancel?.()
  }

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validatePullupForm({ title, date, time, inviteeIds })
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors)
      return
    }

    const moderation = moderatePullupContent({ title, description })
    if (!moderation.ok) {
      setFieldErrors(moderation.fieldErrors)
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      await createPullup({
        title,
        dateTime: validation.dateTime,
        location,
        description,
        plusOneAllowed,
        inviteeIds,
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

  return (
    // TODO: create pullups modal
    // <p>hello? this is part of CreatePullupForm</p>

    <Box
      component="form"
      className="createPullupForm"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className='pullupField pullupTitle'>
        <h2>Pullup title *</h2>
        <TextField
          id="pullup-title"
          // placeholder="Pullup title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isSubmitting}
          error={Boolean(fieldErrors.title)}
          helperText={fieldErrors.title}
          fullWidth
        />
      </div>

{/* TODO: scroll content instead of making box bigger */}
      <div className='pullupField pullupDescription'>
        <h2>Description</h2>
        <TextField
          id="pullup-description"
          // label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          disabled={isSubmitting}
          error={Boolean(fieldErrors.description)}
          helperText={fieldErrors.description}
          multiline
          minRows={3}
          fullWidth
        />
      </div>
      
      <Box className="createWhenWhereRow">
        <div className='pullupField pullupLocation'>
          <h2>Location</h2>
          <TextField
            id="pullup-location"
            // label="Location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            disabled={isSubmitting}
            // placeholder="Add location"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      component="img"
                      src={locationPinIcon}
                      alt=""
                      sx={{ width: 20, height: 20 }}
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
            // label="Date"
            value={date ? dayjs(date) : null}
            onChange={(newValue) =>
              setDate(newValue ? formatForDateInput(newValue.toDate()) : '')
            }
            disabled={isSubmitting}
            minDate={dayjs().startOf('day')}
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
            // label="Time"
            value={selectedTime?.isValid() ? selectedTime : null}
            onChange={(newValue) =>
              setTime(newValue ? formatForTimeInput(newValue.toDate()) : '')
            }
            disabled={isSubmitting || !date}
            ampm={false}
            minTime={isSelectedDateToday ? dayjs().startOf('minute') : undefined}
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
      </Box>

      {dateTimeError && (
        <Typography variant="body2" color="error" className="createDateTimeMessage">
          {dateTimeError}
        </Typography>
      )}

      <Box className="createAttendeesRow">
        <Box className="createAttendeesMain">
          <h2>Invitees</h2>
          <InviteePicker
            selectedIds={inviteeIds}
            onChange={setInviteeIds}
            error={fieldErrors.invitees}
          />
        </Box>

        <Box className="createPlusOneField">
          <h2>Allow plus-one</h2>
          <FormControlLabel
            control={
              <Checkbox
                id="pullup-plus-one"
                checked={plusOneAllowed}
                onChange={(event) => setPlusOneAllowed(event.target.checked)}
                disabled={isSubmitting}
              />
            }
            label=""
            sx={{ m: 0 }}
          />
        </Box>
      </Box>

      <Box className="createFormActions">
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={handleCancel}
          disabled={isSubmitting}
          fullWidth
          size="large"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          fullWidth
          size="large"
        >
          {isSubmitting ? 'Creating…' : 'Create'}
        </Button>
      </Box>
    </Box>
  )
}

export default CreatePullupForm
