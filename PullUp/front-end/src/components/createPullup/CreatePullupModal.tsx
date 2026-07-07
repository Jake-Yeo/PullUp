import { useModal, MODALS } from '../modal/ModalContext'
import CreatePullupForm from './CreatePullupForm'
import AppModal from '../modal/AppModal'

function CreatePullupModal() {
  const { activeModal, closeModal } = useModal();
  const isOpen = (activeModal === MODALS.CREATE_PULLUP);

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Pullup"
    >

      <CreatePullupForm
        onCancel={closeModal}
        onSuccess={closeModal}
      />

    </AppModal>
  )
}

export default CreatePullupModal
