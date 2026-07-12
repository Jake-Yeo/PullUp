import { useModal, MODALS } from '../modal/ModalContext.js'

import '../Button.css'

interface CreateCircleProps {
  label: string;
}

const CreateCircleButton = ({label} : CreateCircleProps) => {
	const { openModal } = useModal();

  return (
    <button className="smallBtn" onClick={() => openModal(MODALS.CREATE_CIRCLE)}>{label}</button>
  )
}

export default CreateCircleButton