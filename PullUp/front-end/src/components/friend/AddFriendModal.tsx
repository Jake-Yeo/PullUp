import AppModal from '../modal/AppModal'
import { useModal } from '../modal/ModalContext'
import AddFriendForm from './AddFriendForm'

function AddFriendModal() {
  const { activeModal, closeModal } = useModal()
  const isOpen = (activeModal === 'addFriend')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Add Friend"
    >
      {isOpen && <AddFriendForm handleClose={closeModal} />}
    </AppModal>
  )
}

export default AddFriendModal