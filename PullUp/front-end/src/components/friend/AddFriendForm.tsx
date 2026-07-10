import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"
import { sendFriendRequest } from "../../redux/friend/friendActions.js"
import { useSelector } from "react-redux"
import { useToast } from "../toast/ToastProvider.js"

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 760,
    bgcolor: 'background.paper',
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
    p: 4,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
};

interface AddFriendFormProps {
    handleClose: () => void;
}

const AddFriendForm = ({ handleClose }: AddFriendFormProps) => {
    const userId = useSelector((state: any) => state.user.currentUser._id)
    const [username, setUsername] = useState('')
    const { showToast } = useToast()

    const handleSendRequest = () => {
        if (username.trim()) {
            console.log('Sending friend request to:', username)
            sendFriendRequest(userId, username)
                .then(() => {
                    setUsername('')
                    showToast({
                        message: 'Friend request sent!',
                        variant: 'success',
                        autoDismiss: true,
                    })
                    handleClose()
                })
                .catch((error) => {
                    const message = typeof error === 'string' ? error : error?.message
                    console.error('Failed to send friend request:', message)
                    showToast({
                        message: message || 'Failed to send friend request.',
                        variant: 'error',
                        autoDismiss: true,
                    })
                })
                }
    }

    return (
        <Box sx={style}>
            <h1>Add Friend</h1>
            <TextField
                fullWidth
                label="Enter numeric friend_id"
                variant="outlined"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter friend_id to search"
            />
            <Button
                fullWidth
                variant="contained"
                onClick={() => handleSendRequest()}
                disabled={!username.trim()}
                sx={{ mt: 2 }}
            >
                Send Request
            </Button>
        </Box>
    )
}

export default AddFriendForm