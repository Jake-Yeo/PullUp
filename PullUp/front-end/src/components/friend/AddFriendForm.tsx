import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"
import { sendFriendRequest } from "../../redux/friend/friendActions.js"
import { useSelector } from "react-redux"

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
    handleClose : () => void;
}

const AddFriendForm = ({ handleClose } : AddFriendFormProps) => {
    const userId = useSelector((state: any) => state.user.currentUser._id)
    const [username, setUsername] = useState('')

    const handleSendRequest = () => {
        if (username.trim()) {
            console.log('Sending friend request to:', username)
            sendFriendRequest(userId, username)
            setUsername('')
        }
        handleClose()
    }

    return (
        <Box sx={style}>
            <h1>Add Friend</h1>
            <TextField
                fullWidth
                label="Search Username"
                variant="outlined"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username to search"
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