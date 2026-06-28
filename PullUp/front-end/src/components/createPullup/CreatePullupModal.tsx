import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useCreatePullupModal } from './CreatePullupModalContext'
import CreatePullupForm from './CreatePullupForm'

function CreatePullupModal() {
  const { isOpen, closeCreateModal, notifyPullupCreated } = useCreatePullupModal()

  const handleSuccess = () => {
    notifyPullupCreated()
    closeCreateModal()
  }

  return (
    <Dialog
      open={isOpen}
      onClose={closeCreateModal}
      maxWidth="md"
      fullWidth
      aria-labelledby="create-event-title"
    >
      <DialogTitle id="create-event-title">Create Event</DialogTitle>
      <DialogContent dividers>
        <CreatePullupForm onCancel={closeCreateModal} onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  )
}

export default CreatePullupModal
