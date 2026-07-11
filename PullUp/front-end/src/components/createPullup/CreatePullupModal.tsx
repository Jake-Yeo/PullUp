import { useModal, MODALS } from '../modal/ModalContext'
import CreatePullupForm from './CreatePullupForm'
import AppModal from '../modal/AppModal'

function CreatePullupModal() {
  const { activeModal, closeModal, notifyPullupAction } = useModal();
  const isOpen = (activeModal === MODALS.CREATE_PULLUP);

  const handleSuccess = () => {
    notifyPullupAction()
    closeModal()
  }

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Pullup"
    >

      <CreatePullupForm
        onCancel={closeModal}
        onSuccess={handleSuccess}
      />

    </AppModal>
  )
}

export default CreatePullupModal
