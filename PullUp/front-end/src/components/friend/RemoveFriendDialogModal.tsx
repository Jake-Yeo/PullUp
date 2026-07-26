import AppModal from '../modal/AppModal'
import { useModal } from '../modal/ModalContext'
import RemoveFriendDialog from './RemoveFriendDialog'

function RemoveFriendDialogModal() {
  const { activeModal, closeModal, modalData } = useModal()
  const isOpen = (activeModal === 'removeFriend')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Remove Friend"
    >
      {isOpen && modalData && (
        <RemoveFriendDialog
          friendId={modalData.friendId}
          friendUsername={modalData.friendUsername}
          onClose={closeModal}
        />
      )}
    </AppModal>
  )
}

export default RemoveFriendDialogModal