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
      disabled={isDisabled}
      title={isDisabled ? "Add two or more friends to start creating circles" : "Create a circle"}>
      {label}
    </button>
  )
}

export default CreateCircleButton