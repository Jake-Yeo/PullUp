import { useModal } from '../modal/ModalContext'

import '../Button.css'

interface AddFriendButtonProps {
    label: string;
}

const AddFriendButton = ({ label } : AddFriendButtonProps) => {
    const { openModal } = useModal()

    return (
        <button className="smallBtn" onClick={() => openModal('addFriend')}>
            {label}
        </button>
    )
}

export default AddFriendButton