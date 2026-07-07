import { useSelector } from 'react-redux'
import PullupDetailsForm from './PullupDetailsForm'
import { DEV_USER_ID } from '../../lib/mockUser'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'
import { Drawer } from '@mui/material'
import { useModal, MODALS } from '../modal/ModalContext'

import './PullupDetailsModal.css'

function PullupDetailsModal() {
  // const {activeModal, modalData, closeModal} = useModal()
  const {activeModal, modalData, openModal, closeModal} = useModal()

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
  const isHost = creatorId === DEV_USER_ID

  const handleInviteFriend = () => {
    // TODO: Connect this to the invite friend modal
  }

  const handleEdit = () => {
    openModal(MODALS.EDIT_PULLUP, {
      pullupId: currentPullup._id,
    })
  }

  const handleInvite = () => {

  }

  const handleRsvp = () => {
    const helper = async () => {
      if (!currentPullup || !currentUser._id) return

      try {
        if (rsvpdToCurrentPullup) {
          await updateUserRsvp(currentUser._id, currentPullup._id, 'reject')
        } else {
          await updateUserRsvp(currentUser._id, currentPullup._id, 'accept')
        }
      } catch (error) {
        console.error('Failed to update RSVP:', error)
      }
    }
    helper()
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
        onInviteFriend={handleInviteFriend}
        onEdit={handleEdit}
        onInvite={handleInvite}
        onRsvp={handleRsvp}
        isHost={isHost}
        isGoing={rsvpdToCurrentPullup}
      />

    </Drawer>
  )
}

export default PullupDetailsModal
