import { useInviteModal } from './InviteModalContext';
import './PullupDetailsForm.css';

interface InviteButtonProps {
  onInvite: () => void;
  isGoing: boolean;
}

export default function InviteButton({isGoing} : InviteButtonProps) {
  const {openInviteModal} = useInviteModal();

  const handleOnClick = () => {
    openInviteModal()
  }

  return (
    <button
      className="invite-button"
      onClick={handleOnClick}
      disabled={!isGoing}
      title={!isGoing ? "You must RSVP before you can invite a plus-one" : "Forward this invite to one of your friends"}
    >
      Invite Plus-One
    </button>
  );
}