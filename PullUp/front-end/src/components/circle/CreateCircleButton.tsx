import { useModal, MODALS } from '../modal/ModalContext.js'

import '../Button.css'

interface CreateCircleProps {
  label: string;
  isDisabled: boolean;
}

const CreateCircleButton = ({ label, isDisabled }: CreateCircleProps) => {
  const { openModal } = useModal();

  return (
    <button className="smallBtn"
      onClick={() => openModal(MODALS.CREATE_CIRCLE)}
      disabled={isDisabled}>
      {label}
    </button>
  )
}

export default CreateCircleButton