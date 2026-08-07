import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"
import { sendFriendRequest } from "../../redux/friend/friendActions.js"
import { useSelector } from "react-redux"
import { useToast } from "../toast/ToastProvider.js"
import '../createPullup/ModalForm.css'
import { doesUsernameExist } from "../../redux/user/userActions.js"

interface AddFriendFormProps {
    handleClose: () => void;
}

const AddFriendForm = ({ handleClose }: AddFriendFormProps) => {
    const currentUser = useSelector((state: any) => state.user.currentUser)
    const userId = currentUser?._id
    const currentUsername = currentUser?.username

    const [username, setUsername] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const { showToast } = useToast()

    const handleSendRequest = async () => {
        const trimmedUsername = username.trim()
        if (!trimmedUsername) return

        if (currentUsername && trimmedUsername.toLowerCase() === currentUsername.toLowerCase()) {
            showToast({
                message: "You can't send a friend request to yourself.",
                variant: 'error',
                autoDismiss: true,
            })
            return
        }

        setSubmitting(true)

        try {
            const data = await doesUsernameExist(trimmedUsername)

            if (!data) {
                showToast({
                    message: 'Could not verify username. Please try again.',
                    variant: 'error',
                    autoDismiss: true,
                })
                setSubmitting(false)
                return
            }

            if (!data.exists) {
                showToast({
                    message: `User "${trimmedUsername}" does not exist.`,
                    variant: 'error',
                    autoDismiss: true,
                })
                setSubmitting(false)
                return
            }

            await sendFriendRequest(userId, trimmedUsername)

            setUsername('')
            showToast({
                message: 'Friend request sent!',
                variant: 'success',
                autoDismiss: true,
            })
            handleClose()
        } catch (error: any) {
            const message = typeof error === 'string' ? error : error?.message
            console.error('Failed to send friend request:', message)
            showToast({
                message: message || 'Failed to send friend request.',
                variant: 'error',
                autoDismiss: true,
            })
        } finally {
            setSubmitting(false)
        }
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        handleSendRequest()
    }

    return (
        <Box
            component="form"
            className="modalForm"
            noValidate
            autoComplete="off"
            onSubmit={handleSubmit}
        >
            <div className="pullupField">
                <h2>Send Friend Request to User</h2>
                <TextField
                    fullWidth
                    variant="outlined"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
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
                >
                    Close
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={submitting || !username.trim()}
                >
                    {submitting ? 'Sending…' : 'Send Request'}
                </Button>
            </Box>
        </Box>
    )
}

export default AddFriendForm
