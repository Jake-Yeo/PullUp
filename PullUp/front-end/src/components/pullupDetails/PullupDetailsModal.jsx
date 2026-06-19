import { usePullupDetailsModal } from './PullupDetailsModalContext'
import PullupDetailsForm from './PullupDetailsForm'
import Modal from '../ui/Modal'
import { MOCK_PULLUPS } from '../../lib/mockPullup'
import { MOCK_USER } from '../../lib/mockUser'

function PullupDetailsModal() {
  const { isOpen, activePullupId, closeDetailsModal } = usePullupDetailsModal()
  
  const pullup = MOCK_PULLUPS.find(p => p._id === activePullupId);

  const isHost = pullup?.creator?._id === MOCK_USER.id || pullup?.creator?.id === MOCK_USER.id;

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
