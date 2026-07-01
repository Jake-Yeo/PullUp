// import { useCreatePullupModal } from './CreatePullupModalContext'
import { useModal } from '../modal/ModalContext';

import '../Button.css'

interface CreatePullupButtonProps {
  label: string;
}

const CreatePullupButton = ({label} : CreatePullupButtonProps) => {
  // const { openCreateModal } = useCreatePullupModal();

  const { openModal } = useModal();

  // const handleClick = () => {
  //   openCreateModal()                // old
  //   openModal('createPullup')        // new
  // }

  return (
    <div>
      {/* <button className="smallBtn" onClick={openCreateModal}>{label}</button> */}
      {/* <button className="smallBtn" onClick={handleClick}>{label}</button> */}
      <button className="smallBtn" onClick={() => openModal('createPullup')}>{label}</button>
    </div>
  )
}

export default CreatePullupButton