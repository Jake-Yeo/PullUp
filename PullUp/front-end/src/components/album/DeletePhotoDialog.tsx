import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useToast } from '../toast/ToastProvider.js'
import Photo from '../../utils/album/Photo.js'

import '../createPullup/ModalForm.css'

interface DeletePhotoDialogProps {
  photo: Photo;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeletePhotoDialog({photo, onClose, onSuccess} : DeletePhotoDialogProps) {
  const { showToast } = useToast();

  const handleDelete = async () => {
    try {
      await photo.delete();
      onSuccess();
      showToast({
        message: 'Photo was successfully deleted!',
        variant: 'success',
        autoDismiss: true,
    });
    } catch (e) {
      showToast({
        message: "Deletion failed. Please try again later!",
        variant: 'error',
        autoDismiss: true,
      }); 
    } finally {
      onClose();
    }
  }

  return (
    <Box className="modalForm deletePhotoForm">
      <Typography>
        Are you sure you want to delete this photo from the shared album? This action cannot be undone.
      </Typography>

      <Box className="formActions">
        <Button
          onClick={handleDelete}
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