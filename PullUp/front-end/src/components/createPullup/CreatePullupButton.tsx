import { useModal } from '../modal/ModalContext';

import '../Button.css'

interface CreatePullupButtonProps {
  label: string;
}

const CreatePullupButton = ({label} : CreatePullupButtonProps) => {
  const { openModal } = useModal();

  return (
    <div>
      <button className="smallBtn" onClick={() => openModal('createPullup')}>{label}</button>
    </div>
  )
}

export default CreatePullupButton