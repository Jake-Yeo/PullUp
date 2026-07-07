import React from 'react'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { formatForDateInput, formatForTimeInput, type FieldErrors, } from '../../lib/validatePullupForm'
import type { PullupFormData } from '../../types/PullupFormData'

import dayjs from 'dayjs'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import InviteePreview from '../invitee/InviteePreview'

import calendarIcon from '../../assets/icons/calendar.svg'
import clockIcon from '../../assets/icons/clock.svg'
import locationPinIcon from '../../assets/icons/location-pin.svg'

interface PullupEditorProps {
  formData: PullupFormData;
  setFormData: React.Dispatch<React.SetStateAction<PullupFormData>>;

  friends: any[];
  fieldErrors: FieldErrors;
  onEditInvitees: () => void;
  isSubmitting: boolean;
}

function PullupEditor({
  formData,
  setFormData,
  friends,
  fieldErrors,
  onEditInvitees,
  isSubmitting
} : PullupEditorProps) {

  const CustomCalendarIcon = () => (
    <img src={calendarIcon} alt="" style={{ width: 20, height: 20}}/>
  )

  const CustomClockIcon = () => (
    <img src={clockIcon} alt="" style={{ width: 20, height: 20}}/>
  )
  
  const dateTimeError = fieldErrors.dateTime || fieldErrors.date || fieldErrors.time
  const selectedDate = formData.date ? dayjs(formData.date) : null
  const selectedTime = (formData.date && formData.time) ? dayjs(`${formData.date}T${formData.time}`) : null
  const isSelectedDateToday = selectedDate?.isSame(dayjs(), 'day') ?? false

  return (
    <>
      <div className='pullupField pullupTitle'>
        <h2>Pullup title *</h2>
        <TextField
          id="pullup-title"
          value={formData.title}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              title: event.target.value,
            }))
          }
          disabled={isSubmitting}
          error={Boolean(fieldErrors.title)}
          helperText={fieldErrors.title}
          fullWidth
        />
      </div>

      <div className='pullupField pullupDescription'>
        <h2>Description</h2>
        <TextField
          id="pullup-description"
          value={formData.description}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              description: event.target.value,
            }))
          }
          disabled={isSubmitting}
          error={Boolean(fieldErrors.description)}
          helperText={fieldErrors.description}
          multiline
          minRows={3}
          maxRows={3}
          fullWidth
        />
      </div>
        
      <Box className="createWhenWhereRow">
        <div className='pullupField pullupLocation'>
          <h2>Location</h2>
          <TextField
            id="pullup-location"
            value={formData.location}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                location: event.target.value,
              }))
            }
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
            // value={date ? dayjs(date) : null}
            value={selectedDate}
            onChange={(newValue) =>
              // setDate(newValue ? formatForDateInput(newValue.toDate()) : '')
              setFormData((prev) => ({
                ...prev,
                date: newValue ? formatForDateInput(newValue.toDate()) : '',
              }))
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
              // setTime(newValue ? formatForTimeInput(newValue.toDate()) : '')
              setFormData((prev) => ({
                ...prev,
                time: newValue ? formatForTimeInput(newValue.toDate()) : '',
              }))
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
      </Box>

      {dateTimeError && (
        <Typography variant="body2" color="error" className="createDateTimeMessage">
          {dateTimeError}
        </Typography>
      )}

      <Box className="createAttendeesRow">
        <Box className="inviteesSelection pullupField">
          <h2>Invitees *</h2>
          <InviteePreview
            friends={friends}
            selectedIds={formData.inviteeIds}
            onChange={(ids) => 
              setFormData((prev) => ({
                ...prev,
                inviteeIds: ids,
              }))
            }
            error={fieldErrors.invitees}
            // onAddClick={() => setStep('invitees')}
            onAddClick={onEditInvitees}
          />
        </Box>

        <Box className="createPlusOneField pullupField">
          <h2>Allow plus-one</h2>
          <FormControlLabel
            control={
              <Checkbox
                id="pullup-plus-one"
                checked={formData.plusOneAllowed}
                onChange={(event) => //setPlusOneAllowed(event.target.checked)
                  setFormData((prev) => ({
                    ...prev,
                    plusOneAllowed: event.target.checked,
                  }))
                }
                disabled={isSubmitting}
                sx={{ p: 0 }}
              />
            }
            label=""
            sx={{ m: 0 }}
          />
        </Box>
      </Box>
    </>
  )
}

export default PullupEditor