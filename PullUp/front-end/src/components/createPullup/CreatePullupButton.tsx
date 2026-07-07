import { useModal, MODALS } from '../modal/ModalContext';

import '../Button.css'

interface CreatePullupButtonProps {
  label: string;
}

const CreatePullupButton = ({label} : CreatePullupButtonProps) => {
  const { openModal } = useModal();

  return (
    <div>
      <button className="smallBtn" onClick={() => openModal(MODALS.CREATE_PULLUP)}>{label}</button>
    </div>
  )
}

export default CreatePullupButton