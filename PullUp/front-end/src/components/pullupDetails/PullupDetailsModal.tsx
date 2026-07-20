import { useSelector } from 'react-redux'
import PullupDetailsForm from './PullupDetailsForm'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'
import { Drawer } from '@mui/material'
import { useModal, MODALS } from '../modal/ModalContext'

import './PullupDetailsModal.css'

function PullupDetailsModal() {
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
  const isHost = creatorId !== '' && creatorId === String(currentUser?._id ?? '')

  const canInvitePlusOne = currentPullup?.invitees?.some(
    (invitee: any) => {
      const isCurrentUser = String(invitee.inviteeId?._id ?? invitee.inviteeId) === String(currentUser._id)
      const isDirectInvite = !invitee.extendedBy

      return isCurrentUser && isDirectInvite
  })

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
        onInvite={handleInvite}
        onRsvp={async (nextRsvpd) => {
          if (!currentPullup || !currentUser._id) return
          await updateUserRsvp(currentUser._id, currentPullup._id, nextRsvpd ? 'accept' : 'reject')
        }}
        isHost={isHost}
        isGoing={rsvpdToCurrentPullup}
        canInvitePlusOne={canInvitePlusOne}
      />

    </Drawer>
  )
}

export default PullupDetailsModal
