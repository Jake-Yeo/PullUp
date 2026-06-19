import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useState } from "react"

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const AddFriendForm = () => {
    const [username, setUsername] = useState('')

    // TODO: implement actual friend request logic with API endpoint
    const handleSendRequest = () => {
        if (username.trim()) {
            console.log('Sending friend request to:', username)
            setUsername('')
        }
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