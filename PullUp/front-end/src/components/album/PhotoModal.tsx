import AppModal from '../modal/AppModal';
import { useModal } from '../modal/ModalContext';
import Photo from '../../utils/album/Photo';

import './PhotoCard.css'

interface PhotoUseModal {
  activeModal: string;
  closeModal: () => void;
  modalData: Photo;
}

export default function PhotoModal() {
  const { activeModal, closeModal, modalData} : PhotoUseModal = useModal()
  const isOpen = (activeModal === 'viewPhoto');

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title={(isOpen && modalData) ? modalData.getFormattedDateTaken(): ''}
    >
      {isOpen && modalData &&
        <img className='expandedPhoto' src={modalData.src}/>
      }
    </AppModal>
  )
}