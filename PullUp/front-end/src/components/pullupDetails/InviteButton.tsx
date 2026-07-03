import './PullupDetailsForm.css';
import { useInviteModal } from './InviteModalContext';

interface InviteButtonProps {
    pullup: any;
    onInvite: () => void;
    isHost: boolean;
    isGoing: boolean;
}

export default function InviteButton({pullup, onInvite, isHost, isGoing} : InviteButtonProps) {
    const {openInviteModal} = useInviteModal();

    const tooltipDisableType = isHost ? "friends" : "plus ones"
    const disableButton = (!pullup.allowPlusOnes && !isHost) || !isGoing;
    const disableTooltip = (!pullup.allowPlusOnes && !isHost) ? 'Host has disabled inviting plus ones for this pullup' : `You must RSVP before you can invite ${tooltipDisableType}`
    
    const handleOnClick = () => {
        openInviteModal()
        // onInvite();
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