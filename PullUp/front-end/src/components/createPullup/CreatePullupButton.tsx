import { useCreatePullupModal } from './CreatePullupModalContext'

import '../Button.css'

interface CreatePullupButtonProps {
  label: string;
}

const CreatePullupButton = ({label} : CreatePullupButtonProps) => {
  const { openCreateModal } = useCreatePullupModal();

  return (
    <div>
      <button className="smallBtn" onClick={openCreateModal}>{label}</button>
    </div>
  )
}

export default CreatePullupButton