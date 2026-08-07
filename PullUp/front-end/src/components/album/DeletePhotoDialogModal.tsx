import AppModal from '../modal/AppModal';
import { useModal } from '../modal/ModalContext';
import DeletePhotoDialog from './DeletePhotoDialog';


export default function DeletePhotoDialogModal() {
  const { activeModal, closeModal, modalData} = useModal()
  const isOpen = (activeModal === 'deletePhoto')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Delete Photo"
    >
      {isOpen && modalData &&
        <DeletePhotoDialog photo={modalData.photo} onClose={closeModal} onSuccess={modalData.onSuccess}/>
      }
    </AppModal>
  )
}