import Modal from '@mui/material/Modal'
import { useState } from 'react'
import CreateCircleForm from './CreateCircleForm.jsx'

import '../Button.css'

interface CreateCircleProps {
    label: string;
}

const CreateCircleButton = ({label} : CreateCircleProps) => {
    const [open, setOpen] = useState(false)
    const handleOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    return (
        <div>
            <button className="smallBtn" onClick={handleOpen}>{label}</button>
            <Modal open={open} onClose={handleClose}>
                <CreateCircleForm handleClose={handleClose} />
            </Modal>
        </div>
    )
}

export default CreateCircleButton