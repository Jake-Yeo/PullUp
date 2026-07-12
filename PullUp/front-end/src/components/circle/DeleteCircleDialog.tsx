import '../createPullup/ModalForm.css'
import { useSelector } from 'react-redux'
import { deleteSocialCircle } from '../../redux/socialcircle/socialCircleActions.js'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useToast } from '../toast/ToastProvider.js'

interface DeleteCircleDialogProps {
  circleId: string;
  circleName: string;
  onClose: () => void;
  onDeleted?: () => void; // optional extra callback (e.g. close parent modal too)
}

const DeleteCircleDialog = ({ circleId, circleName, onClose, onDeleted }: DeleteCircleDialogProps) => {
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
    <Box className="modalForm deleteCircleForm">
      <Typography>
        Are you sure you want to delete "{circleName}"? This action cannot be undone.
      </Typography>

      <Box className="formActions">
        <Button
          onClick={handleConfirmDelete}
          color="error"
          className="deleteButton"
          variant="contained"
          fullWidth
        >
          Delete
        </Button>
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={onClose}
          fullWidth
        >
          Cancel
        </Button>
      </Box>
    </Box>
  )
}

export default DeleteCircleDialog