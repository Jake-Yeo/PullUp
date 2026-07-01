import React from 'react'

import AppModal from '../modal/AppModal'
import CreateCircleForm from './CreateCircleForm'
import { useModal } from '../modal/ModalContext'


function CreateCircleModal() {
	// const { isOpen, closeCreateModal } = useCreate()
  const { activeModal, closeModal } = useModal()
  const isOpen = (activeModal === 'createCircle')

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Circle"
    >

      <CreateCircleForm
        handleClose={closeModal}
      />

    </AppModal>
  )
}

export default CreateCircleModal