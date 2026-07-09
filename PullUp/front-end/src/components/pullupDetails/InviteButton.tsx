import { useModal } from '../modal/ModalContext';
import './PullupDetailsForm.css';

interface InviteButtonProps {
  onInvite: () => void;
  isGoing: boolean;
}

export default function InviteButton({isGoing} : InviteButtonProps) {
  const { openModal } = useModal();

  return (
    <button
      className="invite-button"
      onClick={() => openModal('invitePlusOne')}
      disabled={!isGoing}
      title={!isGoing ? "You must RSVP before you can invite a plus-one" : "Forward this invite to one of your friends"}
    >
      Invite Plus-One
    </button>
  );
}