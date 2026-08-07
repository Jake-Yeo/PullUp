import React, { useEffect, useState } from 'react'
import type { PullupFormData } from '../../types/PullupFormData';
import { formatForDateInput, formatForTimeInput, validatePullupForm, type FieldErrors } from '../../lib/validatePullupForm';
import { moderatePullupContent } from '../../lib/moderatePullupContent'
import { hasCoordinates } from '../../lib/locationTypes'
import { updatePullup, updateInvitations, getInvitees } from '../../api/pullups.ts';
import { useToast } from '../toast/ToastProvider'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

import InviteePicker from '../invitee/InviteePicker'
import PullupEditor from './PullupEditor'

type PickerPerson = {
  id: string
  name: string
  isPlusOne: boolean
  extendedBy?: string
}

function buildPickerPeople(
  invitees: any[],
  friends: any[],
  creatorId: string,
): PickerPerson[] {
  const pickerPeople: PickerPerson[] = invitees
    .filter((invitee: any) => String(invitee.inviteeId._id) !== creatorId)
    .map((invitee: any) => {
      const id = String(invitee.inviteeId._id)

      return {
        id,
        name: invitee.inviteeId.name,
        isPlusOne: Boolean(invitee.extendedBy),
        extendedBy: invitee.extendedBy,
      }
    })

  const pickerIds = new Set(pickerPeople.map(person => person.id))
  
  for (const friend of friends) {
    if (pickerIds.has(friend.id)) continue

    pickerPeople.push({
      id: friend.id,
      name: friend.name,
      isPlusOne: false,
    })
  }
  return pickerPeople
}

interface EditPullupFormProps {
  pullup: any;
  friends: any[];
  socialCircles: any[];
  onCancel: () => void;
  onSuccess: () => void;
}

function EditPullupForm({ pullup, friends, socialCircles, onCancel, onSuccess } : EditPullupFormProps) {

  if (!pullup) {
    return <div>Loading...</div>
  }

  const date = new Date(pullup.pullupDate)

  const initialFormData: PullupFormData = {
    title: pullup.title,
    description: pullup.description ?? "",
    location: hasCoordinates(pullup.location) ? pullup.location : null,
    date: formatForDateInput(date),
    time: formatForTimeInput(date),
    plusOneAllowed: pullup.allowPlusOnes,
    inviteeIds: pullup.invitees?.map((invitee: any) => String(invitee.inviteeId._id)) ?? []
  }

  const [formData, setFormData] = useState<PullupFormData>(initialFormData)
  const [pickerPeople, setPickerPeople] = useState(() => buildPickerPeople(pullup.invitees, friends, String(pullup.creator._id)))
  const [currentInvitees, setCurrentInvitees] = useState(pullup.invitees)

  const { showToast } = useToast()
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState<'form' | 'invitees'>('form')
  const [hasPlusOnes, setHasPlusOnes] = useState(false);

  const normalizeFormData = (data: PullupFormData) => ({
    ...data,
    inviteeIds: [...data.inviteeIds].sort()
  })

  const normalizeInvitees = (invitees: any[]) => invitees
    .map((invitee) => ({
      id: String(invitee.inviteeId._id),
      extendedBy: invitee.extendedBy ? String(invitee.extendedBy) : null,
    }))
    .sort((a,b) => a.id.localeCompare(b.id))

  const removeHangingPlusOnes = (selectedIds: string[]) => {
    const selected = new Set(selectedIds)

    for (const person of pickerPeople) {
      if (!person.extendedBy) continue

      if (!selected.has(person.extendedBy ?? "")) {
        selected.delete(person.id)
      }
    }
    return [...selected]
  }

  const originalInvitees = pullup.invitees
  const remainingInviteeIds = removeHangingPlusOnes(formData.inviteeIds)
  const hasChanged = JSON.stringify(normalizeFormData(formData)) !== JSON.stringify(normalizeFormData(initialFormData)) || 
    JSON.stringify(normalizeInvitees(currentInvitees)) !== JSON.stringify(normalizeInvitees(originalInvitees))
  const requiredFieldsFilled =
    Boolean(formData.title) &&
    Boolean(formData.date) &&
    Boolean(formData.time) &&
    remainingInviteeIds.length > 1

  const updateInviteeSelection = (ids: string[]) => {
    const cleanedIds = removeHangingPlusOnes(ids)

    setFormData((prev) => ({
      ...prev,
      inviteeIds: cleanedIds,
    }))

    const updatedInvitees = cleanedIds.map((id) => {
      const existingInvitee = currentInvitees.find((invitee: any) => String(invitee.inviteeId._id) === id)
      if (existingInvitee) {
        return {
          ...existingInvitee,
          // If plus-one's inviter is removed, make plus-one a normal invitee
          extendedBy: existingInvitee.extendedBy &&
            !cleanedIds.includes(String(existingInvitee.extendedBy))
              ? undefined : existingInvitee.extendedBy,
        }
      }

      // New regular invitee
      const friend = friends.find(friend => friend.id === id)
      return {
        inviteeId: {
          _id: id,
          name: friend.name,
        },
        extendedBy: undefined
      }
    })

    setCurrentInvitees(updatedInvitees)

    const updatedPickerPeople = buildPickerPeople(updatedInvitees, friends, String(pullup.creator._id))
    setPickerPeople(updatedPickerPeople)
  }

  const handleInviteeChange = (ids: string[]) => {
    updateInviteeSelection(ids)
  }

  const handleInviteeConfirm = (ids: string[]) => {
    updateInviteeSelection(ids)
    setStep('form')
  }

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
      await updatePullup(
        pullup._id,
        formData.title,
        validation.parsedDate!.toISOString(),
        formData.plusOneAllowed,
        formData.description,
        formData.location,
      )

      await updateInvitations(
        pullup._id,
        originalInvitees,
        currentInvitees
      )

      onSuccess?.()
      showToast({
        message: 'Pullup edited successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error : any) {
      // TODO: add EditPullupError

      // if (error instanceof CreatePullupError && error.field) {
      //   setFieldErrors({ [error.field]: error.message })
      //   return
      // }

      showToast({
        message: 'Something went wrong while editing the pullup.',
        variant: 'error',
        autoDismiss: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    const loadPlusOnes = async () => {
      const invitees = await getInvitees(pullup._id)
      const hasAnyPlusOnes = invitees.some(invitee => invitee.extendedBy)
      setHasPlusOnes(hasAnyPlusOnes)
    }

    loadPlusOnes()
  }, [pullup._id])

  if (step === 'form') {
    return (
      <Box
        component="form"
        className="modalForm editPullupForm"
        onSubmit={handleSubmit}
        noValidate
      >

        <PullupEditor
          formData={formData}
          setFormData={setFormData}
          friends={pickerPeople}
          fieldErrors={fieldErrors}
          hasPlusOnes={hasPlusOnes}
          onEditInvitees={() => setStep('invitees')}
          isSubmitting={isSubmitting}
          cleanInvitees={removeHangingPlusOnes}
          isEditing={true}
          onInviteeChange={handleInviteeChange}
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
            disabled={isSubmitting || !hasChanged || !requiredFieldsFilled}
            fullWidth
          >
            {isSubmitting ? 'Saving…' : 'Save'}
          </Button>
        </Box>
      </Box>
    )
  } else if (step === 'invitees') {
    return (
      <div>
        <InviteePicker
          friends={pickerPeople}
          socialCircles={socialCircles}
          selectedIds={formData.inviteeIds}
          onCancel={() => setStep('form')}
          onConfirm={handleInviteeConfirm}
        />
      </div>
    )
  }
}

export default EditPullupForm