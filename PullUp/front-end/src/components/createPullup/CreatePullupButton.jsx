import React from 'react'
import { useCreatePullupModal } from './CreatePullupModalContext'

import '../Button.css'

const CreatePullupButton = ({label}) => {
  const { openCreateModal } = useCreatePullupModal();

  return (
    <div>
      <button className="smallBtn" onClick={openCreateModal}>{label}</button>
    </div>
  )
}

export default CreatePullupButton