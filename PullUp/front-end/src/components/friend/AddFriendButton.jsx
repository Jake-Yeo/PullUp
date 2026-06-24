import Modal from '@mui/material/Modal'
import { useState } from 'react'
import AddFriendForm from './AddFriendForm.jsx'

import '../Button.css'

const AddFriendButton = ({ label }) => {
    const [open, setOpen] = useState(false)
    const handleOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    return (
        <div>
            <button className="smallBtn" onClick={handleOpen}>
                {label}
            </button>
            <Modal open={open} onClose={handleClose}>
                <AddFriendForm handleClose={handleClose} />
            </Modal>
        </div>
    )
}

export default AddFriendButton