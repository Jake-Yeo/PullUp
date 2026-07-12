import AppModal from '../modal/AppModal'
import CreateCircleForm from './CreateCircleForm'
import { useModal, MODALS } from '../modal/ModalContext'


function CreateCircleModal() {
  const { activeModal, closeModal } = useModal()
  const isOpen = (activeModal === MODALS.CREATE_CIRCLE)

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Circle"
    >

      <CreateCircleForm
        handleClose={closeModal}
      />

    </AppModal>
  )
}

export default CreateCircleModal