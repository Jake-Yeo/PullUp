// Create-only form for now. A shared PullupEditor (create + edit) will be
// extracted when the edit pullup flow is in scope.
import { useState } from 'react'
import { createPullup } from '../../api/createPullup'
import InviteePicker from '../invitee/InviteePicker'
import { useToast } from '../toast/ToastProvider'
import {
  getAllFriendIds,
  getDefaultPullupTitle,
} from '../../lib/mockUser'
import {
  formatForDateInput,
  formatForTimeInput,
  validatePullupForm,
} from '../../lib/validatePullupForm'
import locationPinIcon from '../../assets/icons/location-pin.svg'
import './CreatePullupForm.css'

function CreatePullupForm({ onCancel, onSuccess }) {
  const { showToast } = useToast()
  const [title, setTitle] = useState(getDefaultPullupTitle())
  const [date, setDate] = useState(() => formatForDateInput(new Date()))
  const [time, setTime] = useState(() => formatForTimeInput(new Date()))
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [plusOneAllowed, setPlusOneAllowed] = useState(false)
  const [inviteeIds, setInviteeIds] = useState(getAllFriendIds())
  const [fieldErrors, setFieldErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCancel = () => {
    onCancel?.()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validation = validatePullupForm({ title, date, time, inviteeIds })
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors)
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
        message: 'Pull-up created successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error) {
      showToast({
        message: error.message ?? 'Something went wrong while creating the pull-up.',
        variant: 'error',
        autoDismiss: false,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass = (field) =>
    fieldErrors[field] ? 'createField createFieldError' : 'createField'

  const hasDateTimeError =
    fieldErrors.date || fieldErrors.time || fieldErrors.dateTime

  return (
    <form
      className="createPullupForm"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={fieldClass('title')}>
        <label htmlFor="pullup-title">Event title</label>
        <input
          id="pullup-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isSubmitting}
        />
        {fieldErrors.title && <p className="createFieldMessage">{fieldErrors.title}</p>}
      </div>

      <div className={fieldClass('description')}>
        <label htmlFor="pullup-description">Description</label>
        <textarea
          id="pullup-description"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          disabled={isSubmitting}
        />
        {fieldErrors.description && (
          <p className="createFieldMessage">{fieldErrors.description}</p>
        )}
      </div>

      <div className={`createWhenWhereRow${hasDateTimeError ? ' createWhenWhereRowError' : ''}`}>
        <div className="createField createLocationField">
          <label htmlFor="pullup-location">Location</label>
          <div className="createLocationInputWrap">
            <img src={locationPinIcon} alt="" className="createLocationIcon" />
            <input
              id="pullup-location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              disabled={isSubmitting}
              placeholder="Add location"
            />
          </div>
        </div>

        <div className={fieldClass('date')}>
          <label htmlFor="pullup-date">Date</label>
          <input
            id="pullup-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className={fieldClass('time')}>
          <label htmlFor="pullup-time">Time</label>
          <input
            id="pullup-time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            disabled={isSubmitting}
          />
        </div>
      </div>

      {(fieldErrors.date || fieldErrors.time || fieldErrors.dateTime) && (
        <p className="createFieldMessage createDateTimeMessage">
          {fieldErrors.dateTime || fieldErrors.date || fieldErrors.time}
        </p>
      )}

      <div className="createAttendeesRow">
        <div className="createAttendeesMain">
          <span className="createFieldLabel">Attendees</span>
          <InviteePicker
            selectedIds={inviteeIds}
            onChange={setInviteeIds}
            error={fieldErrors.invitees}
          />
        </div>

        <div className="createPlusOneField">
          <span className="createFieldLabel">Allow plus-one</span>
          <label className="createPlusOneCheckbox" htmlFor="pullup-plus-one">
            <input
              id="pullup-plus-one"
              type="checkbox"
              className="createPlusOneInput"
              checked={plusOneAllowed}
              onChange={(event) => setPlusOneAllowed(event.target.checked)}
              disabled={isSubmitting}
            />
            <span className="createPlusOneBox" aria-hidden="true">
              {plusOneAllowed && <span className="createPlusOneCheck">✓</span>}
            </span>
          </label>
        </div>
      </div>

      <div className="createFormActions">
        <button
          type="button"
          className="createCancelBtn"
          onClick={handleCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button type="submit" className="createSubmitBtn" disabled={isSubmitting}>
          {isSubmitting ? 'Creating…' : 'Create'}
        </button>
      </div>
    </form>
  )
}

export default CreatePullupForm
