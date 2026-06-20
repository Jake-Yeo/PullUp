import { useSelector } from 'react-redux'
import { usePullupDetailsModal } from './PullupDetailsModalContext'
import PullupDetailsForm from './PullupDetailsForm'
import Modal from '../ui/Modal'
import { DEV_USER_ID } from '../../lib/mockUser'

function PullupDetailsModal() {
  const { isOpen, activePullupId, closeDetailsModal } = usePullupDetailsModal()
  const pullups = useSelector((state) => state.pullup.pullups)

  const pullup = pullups.find((entry) => String(entry._id) === String(activePullupId))

  const creatorId = String(pullup?.creator?._id ?? pullup?.creator ?? '')
  const isHost = creatorId === DEV_USER_ID

  const handleInviteFriend = () => {
    // TODO: Connect this to the invite friend modal
  }

  const handleEdit = () => {

  }

  const handleInvite = () => {

  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeDetailsModal}
      titleId="event-details-title"
    >
      <PullupDetailsForm
        pullup={pullup}
        onInviteFriend={handleInviteFriend}
        onEdit={handleEdit}
        onInvite={handleInvite}
        isHost={isHost}
      />
    </Modal>
  )
}

export default PullupDetailsModal
