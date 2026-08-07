import AppModal from '../modal/AppModal';
import { useModal } from '../modal/ModalContext';
import Photo from '../../utils/album/Photo';

import './PhotoCard.css'
import PhotoModalContent from './PhotoModalContent';

interface PhotoUseModal {
  activeModal: string;
  openModal: (name: string, data?: any) => void;
  closeModal: () => void;
  modalData: {pos: number, photos: Photo[]} | null;
}

export default function PhotoModal() {
  const { activeModal, openModal, closeModal, modalData} : PhotoUseModal = useModal();
  const isOpen = (activeModal === 'viewPhoto');
  
  if (!isOpen || !modalData) return;

  const {pos, photos} = modalData;

  const updateHandler = (pos: number) => {
    openModal("viewPhoto", {pos, photos})
  }

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title={photos[pos].getFormattedDateTaken()}
    >
      <PhotoModalContent pos={modalData.pos} photos={modalData.photos} onUpdate={updateHandler}/>  
    </AppModal>
  )
}