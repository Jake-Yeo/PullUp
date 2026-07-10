import AppModal from '../modal/AppModal'
import { useModal } from '../modal/ModalContext'
import DeleteCircleDialog from './DeleteCircleDialog'

function DeleteCircleDialogModal() {
  const { activeModal, closeModal, modalData } = useModal()
  const isOpen = (activeModal === 'deleteCircle')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Delete Circle"
    >
      {isOpen && modalData && (
        <DeleteCircleDialog
          circleId={modalData.circleId}
          circleName={modalData.circleName}
          onClose={closeModal}
          onDeleted={modalData.onDeleted}
        />
      )}
    </AppModal>
  )
}

export default DeleteCircleDialogModal