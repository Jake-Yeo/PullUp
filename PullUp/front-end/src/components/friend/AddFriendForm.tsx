import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"
import { sendFriendRequest } from "../../redux/friend/friendActions.js"
import { useSelector } from "react-redux"
import { useToast } from "../toast/ToastProvider.js"
import '../createPullup/ModalForm.css'

interface AddFriendFormProps {
    handleClose: () => void;
}

const AddFriendForm = ({ handleClose }: AddFriendFormProps) => {
    const userId = useSelector((state: any) => state.user.currentUser._id)
    const [username, setUsername] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const { showToast } = useToast()

    const handleSendRequest = () => {
        if (!username.trim()) return

        setSubmitting(true)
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
            .finally(() => {
                setSubmitting(false)
            })
    }

    return (
        <Box
            component="form"
            className="modalForm"
            noValidate
            autoComplete="off"
        >
            <div className="pullupField">
                <h2>Friend ID</h2>
                <TextField
                    fullWidth
                    variant="outlined"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter friend_id to search"
                    disabled={submitting}
                />
            </div>

            <Box className="formActions">
                <Button
                    type="button"
                    variant="outlined"
                    color="inherit"
                    onClick={handleClose}
                    disabled={submitting}
                    fullWidth
                >
                    Close
                </Button>
                <Button
                    type="button"
                    variant="contained"
                    onClick={handleSendRequest}
                    disabled={submitting || !username.trim()}
                    fullWidth
                >
                    {submitting ? 'Sending…' : 'Send Request'}
                </Button>
            </Box>
        </Box>
    )
}

export default AddFriendForm