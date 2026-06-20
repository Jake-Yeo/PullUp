import './PullupDetailsForm.css';
import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useState } from 'react';
import { useInviteModal } from './InviteModalContext';

export default function InviteButton({pullup, onInvite, isHost, isGoing}) {
    const {openInviteModal} = useInviteModal();

    const tooltipDisableType = isHost ? "friends" : "plus ones"
    const disableButton = (!pullup.allowPlusOnes && !isHost) || !isGoing;
    const disableTooltip = (!pullup.allowPlusOnes && !isHost) ? 'Host has disabled inviting plus ones for this pullup' : `You must RSVP before you can invite ${tooltipDisableType}`
    
    const handleOnClick = () => {
        openInviteModal()
    }
    const buttonLabel = isHost ? "Invite Friends" : "Invite Plus Ones";
    return (
        <button
            className="invite-button"
            onClick={handleOnClick}
            disabled={disableButton}
            title={disableButton ? disableTooltip : buttonLabel}
        >
            {buttonLabel}
        </button>
    );
}