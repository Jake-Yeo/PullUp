import { useCreatePullupModal } from './CreatePullupModalContext'
import CreatePullupForm from './CreatePullupForm'
import Modal from '../ui/Modal'

function CreatePullupModal() {
  const { isOpen, closeCreateModal } = useCreatePullupModal()

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeCreateModal}
      title="Create Event"
      titleId="create-event-title"
    >
      <CreatePullupForm onCancel={closeCreateModal} onSuccess={closeCreateModal} />
    </Modal>
  )
}

export default CreatePullupModal
