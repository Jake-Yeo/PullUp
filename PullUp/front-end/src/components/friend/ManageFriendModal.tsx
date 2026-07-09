import AppModal from '../modal/AppModal'
import { useModal } from '../modal/ModalContext'
import ManageFriendForm from './ManageFriendForm'


function ManageFriendModal() {
  const { activeModal, closeModal, modalData } = useModal()
  const isOpen = (activeModal === 'manageFriend')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Manage Friend"
    >

      <ManageFriendForm
        handleClose={closeModal}
        friendId={modalData?.friendId}
        friendName={modalData?.friendName}
        friendCircles={modalData?.friendCircles}
      />

    </AppModal>
  )
}

export default ManageFriendModal