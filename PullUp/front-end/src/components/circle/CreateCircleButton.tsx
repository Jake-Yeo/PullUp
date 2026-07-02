import { useModal } from '../modal/ModalContext.js'

import '../Button.css'

interface CreateCircleProps {
  label: string;
}

const CreateCircleButton = ({label} : CreateCircleProps) => {
	const { openModal } = useModal();

  return (
    <div>
      <button className="smallBtn" onClick={() => openModal('createCircle')}>{label}</button>
    </div>
  )
}

export default CreateCircleButton