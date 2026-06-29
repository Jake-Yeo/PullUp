export function formatForDateInput(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function formatForTimeInput(date: Date) {
  const pad = (value: Number) => String(value).padStart(2, '0')
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function formatForDatetimeLocal(date: Date) {
  return `${formatForDateInput(date)}T${formatForTimeInput(date)}`
}

export function combineDateAndTime(date: string, time: string) {
  if (!date || !time) return ''
  return `${date}T${time}`
}

export function parseDatetimeLocal(value: string) {
  if (!value) return null
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export interface FieldErrors {
  title?: string;
  date?: string;
  time?: string;
  dateTime?: string;
  invitees?: string;
  description?: string; // TODO: This is implied by usage in CreatePullupForm.tsx but is never set ¯\_(ツ)_/¯
}

export function validatePullupForm(
  { title, 
    date, 
    time, 
    inviteeIds 
  } : {
    title: string;
    date: string;
    time: string;
    inviteeIds: string[];
  } 
) {
  const fieldErrors : FieldErrors = {};

  const trimmedTitle = title?.trim() ?? ''
  if (!trimmedTitle) {
    fieldErrors.title = 'Title is required.'
  }

  const dateTime = combineDateAndTime(date, time)
  const parsedDate = parseDatetimeLocal(dateTime)

  if (!date) {
    fieldErrors.date = 'Date is required.'
  }
  if (!time) {
    fieldErrors.time = 'Time is required.'
  }

  if (date && time && !parsedDate) {
    fieldErrors.dateTime = 'Date and time are invalid.'
  } else if (parsedDate) {
    const floorNow = new Date()
    floorNow.setSeconds(0, 0)
    if (parsedDate.getTime() < floorNow.getTime()) {
      fieldErrors.dateTime = 'Date and time cannot be in the past.'
    }
  }

  if (!inviteeIds?.length) {
    fieldErrors.invitees = 'Select at least one attendee.'
  }

  return {
    ok: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    parsedDate,
    dateTime,
  }
}
