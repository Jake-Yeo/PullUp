import { useModal, MODALS } from '../modal/ModalContext';
import './PullupDetailsForm.css';

interface InviteButtonProps {
  pullupId: string;
  onInvite: () => void;
  isGoing: boolean;
}

export default function InviteButton({ pullupId, isGoing} : InviteButtonProps) {
  const { openModal } = useModal();

  return (
    <button
      className="invite-button"
      onClick={() => openModal(MODALS.INVITE_PLUS_ONE, pullupId)}
      disabled={!isGoing}
      title={!isGoing ? "You must RSVP before you can invite a plus-one" : "Forward this invite to one of your friends"}
    >
      Invite Plus-One
    </button>
  );
}