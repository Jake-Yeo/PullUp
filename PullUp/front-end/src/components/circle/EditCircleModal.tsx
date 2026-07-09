import AppModal from '../modal/AppModal'
import { useModal } from '../modal/ModalContext'
import EditCircleForm from './EditCircleForm'


function EditCircleModal() {
  const { activeModal, closeModal, modalData } = useModal()
  const isOpen = (activeModal === 'editCircle')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Edit Circle"
    >
      {isOpen && modalData &&
        <EditCircleForm
          handleClose={closeModal}
          circleId={modalData.circleId}
          circleName={modalData.circleName}
          circleMembers={modalData.circleMembers}
        />
      }
    </AppModal>
  )
}

export default EditCircleModal