import { useModal } from '../modal/ModalContext.js'

import '../Button.css'

interface CreateCircleProps {
  label: string;
}

const CreateCircleButton = ({label} : CreateCircleProps) => {
	const { openModal } = useModal();

  return (
    <button className="smallBtn" onClick={() => openModal('createCircle')}>{label}</button>
  )
}

export default CreateCircleButton