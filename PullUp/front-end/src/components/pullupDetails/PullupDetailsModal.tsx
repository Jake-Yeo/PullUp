import { useSelector } from 'react-redux'
// import { usePullupDetailsModal } from './PullupDetailsModalContext'
import PullupDetailsForm from './PullupDetailsForm'
// import Modal from '../ui/Modal'
import { DEV_USER_ID } from '../../lib/mockUser'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'
import { Drawer } from '@mui/material'
import { useModal } from '../modal/ModalContext'


function PullupDetailsModal() {
  // const { isOpen, activePullupId, closeDetailsModal } = usePullupDetailsModal()
  const {activeModal, modalData, closeModal} = useModal()

  const isOpen = (activeModal === 'pullup-details')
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
      anchor='right'
      open={isOpen}
      onClose={closeModal}
    >

    {/* // TODO: keep PullupDetailsForm same, change <Modal> to <Drawer>
    // <Modal
    //   isOpen={isOpen}
    //   onClose={closeDetailsModal}
    //   titleId="event-details-title"
    // > */}
      <PullupDetailsForm
        pullup={currentPullup}
        onInviteFriend={handleInviteFriend}
        onEdit={handleEdit}
        onInvite={handleInvite}
        onRsvp={handleRsvp}
        isHost={isHost}
        isGoing={rsvpdToCurrentPullup}
      />
    {/* // </Modal> */}

    </Drawer>
  )
}

export default PullupDetailsModal
