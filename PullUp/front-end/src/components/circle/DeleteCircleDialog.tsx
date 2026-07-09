import '../createPullup/ModalForm.css'
import { useSelector } from 'react-redux'
import { deleteSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'

import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useToast } from '../toast/ToastProvider.js'

interface DeleteCircleDialogProps {
  open: boolean;
  circleId: string;
  circleName: string;
  onClose: () => void;
  onDeleted?: () => void; // optional extra callback (e.g. close parent modal too)
}

const DeleteCircleDialog = ({ open, circleId, circleName, onClose, onDeleted }: DeleteCircleDialogProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const { showToast } = useToast()

  const handleConfirmDelete = async () => {
    onClose()
    try {
      await deleteSocialCircle(userId, circleId)
      onDeleted?.()
      showToast({
        message: 'Circle deleted.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error) {
      console.error('Failed to delete circle', error)
      showToast({
        message: 'An error occurred. Circle was not deleted',
        variant: 'error',
        autoDismiss: true,
      })
    }
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete Circle?</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete "{circleName}"? This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleConfirmDelete} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteCircleDialog