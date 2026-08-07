import React from 'react'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { formatForDateInput, formatForTimeInput, type FieldErrors, } from '../../lib/validatePullupForm'
import type { PullupFormData } from '../../types/PullupFormData'
import { Tooltip } from '@mui/material'

import dayjs from 'dayjs'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import InviteePreview from '../invitee/InviteePreview'
import LocationPicker from '../location/LocationPicker'

import calendarIcon from '../../assets/icons/calendar.svg'
import clockIcon from '../../assets/icons/clock.svg'

interface PullupEditorProps {
  formData: PullupFormData;
  setFormData: React.Dispatch<React.SetStateAction<PullupFormData>>;
  friends: any[];
  fieldErrors: FieldErrors;
  hasPlusOnes?: boolean;
  onEditInvitees: () => void;
  isSubmitting: boolean;
  cleanInvitees?: (ids: string[]) => string[];
  isEditing?: boolean;
  onInviteeChange?: (ids: string[]) => void;
}

function PullupEditor({
  formData,
  setFormData,
  friends,
  fieldErrors,
  hasPlusOnes,
  onEditInvitees,
  isSubmitting,
  cleanInvitees,
  isEditing = false,
  onInviteeChange,
} : PullupEditorProps) {

  const CustomCalendarIcon = () => (
    <img src={calendarIcon} alt="" style={{ width: 20, height: 20}}/>
  )

  const CustomClockIcon = () => (
    <img src={clockIcon} alt="" style={{ width: 20, height: 20}}/>
  )
  
  const dateTimeError = fieldErrors.dateTime || fieldErrors.date || fieldErrors.time
  const selectedDate = (formData.date && dayjs(formData.date).isValid()) ? dayjs(formData.date) : null
  const selectedTime = (formData.date && formData.time) ? dayjs(`${formData.date}T${formData.time}`) : null
  const isSelectedDateToday = selectedDate?.isSame(dayjs(), 'day') ?? false

  const handleChange = (ids: string[]) => {
    const cleanedIds = cleanInvitees ? cleanInvitees(ids) : ids

    setFormData((prev) => ({
      ...prev,
      inviteeIds: cleanedIds,
    }))

    onInviteeChange?.(cleanedIds)
  }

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
          slotProps={{
            htmlInput: {
              maxLength: 500
            }
          }}
          fullWidth
        />
      </div>
        
      <Box className="createWhenWhereRow">
        <div className='pullupField pullupLocation'>
          <h2>Location</h2>
          <LocationPicker
            id="pullup-location"
            value={formData.location}
            onChange={(location) =>
              setFormData((prev) => ({
                ...prev,
                location,
              }))
            }
            disabled={isSubmitting}
            placeholder="Add location"
            label=""
          />
        </div>
        
        <div className='pullupField pullupDate'>
          <h2>Date *</h2>
          <DatePicker
            value={selectedDate}
            onChange={(newValue) =>
              setFormData((prev) => ({
                ...prev,
                date: newValue?.isValid() ? formatForDateInput(newValue.toDate()) : '',
                // Clear time if date is cleared
                time: newValue?.isValid() ? prev.time : '',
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
              setFormData((prev) => ({
                ...prev,
                time: newValue?.isValid() ? formatForTimeInput(newValue.toDate()) : '',
              }))
            }
            ampm={true}
            ampmInClock={true}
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

        <div className='createDateTimeMessageContainer'>
          <Typography variant="body2" color="error"
            className="createDateTimeMessage"
            sx={{ visibility: dateTimeError ? 'visible' : 'hidden' }}
          >
            {dateTimeError} 
          </Typography>
        </div>
      </Box>

      <Box className="createAttendeesRow">
        <Box className="inviteesSelection pullupField">
          <h2>Invitees *</h2>
          {isEditing && (
            <p className='editingNote'>Removing an invitee will remove their plus-one as well</p>
          )}
          <InviteePreview
            friends={friends}
            selectedIds={formData.inviteeIds}
            onChange={handleChange}
            error={fieldErrors.invitees}
            onAddClick={onEditInvitees}
          />
        </Box>

        <Box className={`createPlusOneField pullupField ${hasPlusOnes ? ' disabled-field' : ''}`}>
          <h2>Allow plus-one</h2>

          <Tooltip
            title={hasPlusOnes ? "Cannot edit this field because someone has already invited a plus-one" : ""}
          >
          <FormControlLabel
            control={
              <Checkbox
                id="pullup-plus-one"
                checked={formData.plusOneAllowed}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    plusOneAllowed: event.target.checked,
                  }))
                }
                disabled={isSubmitting || hasPlusOnes}
                sx={{ p: 0 }}
              />
            }
            label=""
            sx={{ m: 0 }}
          />
          </Tooltip>

        </Box>
      </Box>
    </>
  )
}

export default PullupEditor