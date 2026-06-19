import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"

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

const AddFriendForm = ({ handleClose }) => {
    const [username, setUsername] = useState('')

    // TODO: implement actual friend request logic with API endpoint
    const handleSendRequest = () => {
        if (username.trim()) {
            console.log('Sending friend request to:', username)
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
                onClick={handleSendRequest}
                sx={{ mt: 2 }}
            >
                Send Request
            </Button>
        </Box>
    )
}

export default AddFriendForm