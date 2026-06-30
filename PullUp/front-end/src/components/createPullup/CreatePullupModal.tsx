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
      PaperProps={{ sx: { borderRadius: "24px" } }}
    >
      <DialogTitle id="create-event-title" sx={{ textAlign: "center", pt: 3, pb: 0 }}> 
        <h1>Create Pullup</h1>
      </DialogTitle>

      <DialogContent sx={{  px: 4.5, pt: 0, pb: 4.5, }}>
        <CreatePullupForm onCancel={closeCreateModal} onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  )
}

export default CreatePullupModal
