import { useSelector } from 'react-redux'
import { removeFriend } from '../../redux/friend/friendActions.js'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useToast } from '../toast/ToastProvider.js'

import '../createPullup/ModalForm.css'

interface RemoveFriendDialogProps {
  friendId: string;
  friendUsername: string;
  onClose: () => void;
}

const RemoveFriendDialog = ({ friendId, friendUsername, onClose }: RemoveFriendDialogProps) => {
  const userId = useSelector((state: any) => state.user.currentUser._id)
  const { showToast } = useToast()

  const handleConfirmRemove = async () => {
    onClose()
    try {
      await removeFriend(userId, friendId)
      showToast({
        message: 'Friend removed.',
        variant: 'success',
        autoDismiss: true,
      })
    } catch (error: any) {
      console.error('Failed to remove friend', error)
      showToast({
        message: error?.message || 'Failed to remove friend.',
        variant: 'error',
        autoDismiss: true,
      })
    }
  }

  return (
    <Box className="modalForm removeFriendForm">
      <Typography>
        Are you sure you want to remove {friendUsername} from your friends? 
        This will also remove {friendUsername} from any circles. Any circles that fall below two members as a result will also be deleted.
        This action cannot be undone.
      </Typography>

      <Box className="formActions">
        <Button
          onClick={handleConfirmRemove}
          color="error"
          className="deleteButton"
          variant="contained"
          fullWidth
        >
          Remove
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

export default RemoveFriendDialog