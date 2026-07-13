import AppModal from '../modal/AppModal';
import { useModal } from '../modal/ModalContext';
import './PhotoCard.css'

export default function PhotoModal() {
  const { activeModal, closeModal, modalData} = useModal()
  const isOpen = (activeModal === 'viewPhoto')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title=""
    >
      {isOpen && modalData &&
        <img className='expandedPhoto' src={modalData.photo.src}/>
      }
    </AppModal>
  )
}