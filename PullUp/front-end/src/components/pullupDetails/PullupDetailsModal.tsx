import { useSelector } from 'react-redux'
import PullupDetailsForm from './PullupDetailsForm'
import { Drawer } from '@mui/material'
import { useModal, MODALS } from '../modal/ModalContext'
import { deletePullup } from '../../api/pullups'
import { useToast } from '../toast/ToastProvider'
import { handleRsvpChange } from '../pullup/rsvpHandler'

import './PullupDetailsModal.css'

function PullupDetailsModal() {
  const { showToast } = useToast()
  const {activeModal, modalData, openModal, closeModal, notifyPullupAction} = useModal()

  const isOpen = (activeModal === MODALS.PULLUP_DETAILS)
  const activePullupId = modalData?.pullupId
  const pullups = useSelector((state: any) => state.pullup.pullups)
  const currentUser = useSelector((state: any) => state.user.currentUser)

  const currentPullup = pullups.find(
    (pullup: any) => String(pullup._id) === String(activePullupId),
  )

  const rsvpdToCurrentPullup =
    currentPullup?.invitees?.find(
      (invitee: any) =>
        String(invitee.inviteeId?._id ?? invitee.inviteeId) === String(currentUser._id),
    )?.rsvp ?? false

  const creatorId = String(currentPullup?.creator?._id ?? currentPullup?.creator ?? '')
  const isHost = creatorId !== '' && creatorId === String(currentUser?._id ?? '')

  const handleEdit = () => {
    openModal(MODALS.EDIT_PULLUP, {
      pullupId: currentPullup._id,
    })
  }

  const handleInvite = () => {

  }

  const handleRsvpClick = async (nextRsvpd: boolean) => {
    if (!currentPullup) {
      showToast({
        message: "This pullup is no longer available.",
        variant: 'error',
        autoDismiss: true,
      });
      return
    }

    try {
      await handleRsvpChange(currentUser._id, currentPullup._id, nextRsvpd)
    } catch (err) {
      showToast({
        message: "Failed to update RSVP status. Please try again later!",
        variant: 'error',
        autoDismiss: true,
      });

      throw err
    }
  }

  const handleDelete = async () => {
    try {
      await deletePullup(currentPullup._id)
      notifyPullupAction()
      closeModal()

      showToast({
        message: 'Pullup deleted successfully.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (err) {
      showToast({
        message: 'Something went wrong while deleting the pullup. Try again later.',
        variant: 'error',
        autoDismiss: false,
      })
    }
  }

  return (
    <Drawer
      className='pullupDrawer'
      anchor='right'
      open={isOpen}
      onClose={closeModal}
    >

      <PullupDetailsForm
        pullup={currentPullup}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onInvite={handleInvite}
        onRsvp={handleRsvpClick}
        isHost={isHost}
        isGoing={rsvpdToCurrentPullup}
      />

    </Drawer>
  )
}

export default PullupDetailsModal
