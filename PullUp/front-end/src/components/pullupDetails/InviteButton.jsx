import './PullupDetailsForm.css';
import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useState } from 'react';
import { useInviteModal } from './InviteModalContext';

export default function InviteButton({pullup, onInvite, isHost}) {
    const {openInviteModal} = useInviteModal();
    const disableButton = !pullup.allowPlusOnes && !isHost;
    
    const handleOnClick = () => {
        openInviteModal()
    }
    const label = isHost ? "Invite Friends" : "Invite Plus Ones";
    return (
        <button
            className="invite-button"
            onClick={handleOnClick}
            disabled={disableButton}
            title={disableButton ? 'Host has disabled inviting plus ones for this pullup' : undefined}
        >
            {label}
        </button>
    );
}