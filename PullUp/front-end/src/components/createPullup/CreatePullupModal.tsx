import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
// import { useCreatePullupModal } from './CreatePullupModalContext'
import { useModal } from '../modal/ModalContext'
import CreatePullupForm from './CreatePullupForm'
import AppModal from '../modal/AppModal'

function CreatePullupModal() {
  // const { isOpen, closeCreateModal, notifyPullupCreated } = useCreatePullupModal()
  // const { closeCreateModal, notifyPullupCreated } = useCreatePullupModal()
  
  const { activeModal, closeModal } = useModal();
  const isOpen = (activeModal === 'createPullup')

  const handleSuccess = () => {
    // notifyPullupCreated()
    // closeCreateModal()

    // notifyPullupCreated()
    handleClose()
  }

  const handleClose = () => {
    closeModal()
    // closeCreateModal()  //old
  }

  return (
    <AppModal
      isOpen={isOpen}
      // onClose={closeCreateModal}
      onClose={handleClose}
      title="Create Pullup"
    >

      <CreatePullupForm
        // onCancel={closeCreateModal}
        onCancel={handleClose}
        onSuccess={handleSuccess}
      />

    </AppModal>

    // <Dialog
    //   open={isOpen}
    //   onClose={closeCreateModal}
    //   maxWidth="md"
    //   fullWidth
    //   aria-labelledby="create-event-title"
    //   slotProps={{ paper: { sx: { borderRadius: "24px" } } }}
    // >
    //   <DialogTitle
    //     id="create-event-title"
    //     sx={{
    //       textAlign: "center", pt: 4, pb: 0,
    //       fontSize: "var(--h1-font-size)",
    //       fontWeight: "bold",
    //       color: "var(--text-primary)"
    //     }}>
    //     Create Pullup
    //   </DialogTitle>

    //   <DialogContent sx={{  px: 4.5, pt: 0, pb: 4, }}>
    //     <CreatePullupForm onCancel={closeCreateModal} onSuccess={handleSuccess} />
    //   </DialogContent>
    // </Dialog>
  )
}

export default CreatePullupModal
