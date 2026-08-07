import { useModal, MODALS } from '../modal/ModalContext';
import './PullupDetailsForm.css';

interface InviteButtonProps {
  pullup: any;
  onInvite: () => void;
  isGoing: boolean;
}

export default function InviteButton({ pullup, isGoing} : InviteButtonProps) {
  const { openModal } = useModal();

  return (
    <button
      className="invite-button"
      onClick={() => openModal(MODALS.INVITE_PLUS_ONE, {
        pullupId: pullup._id,
        hostId: pullup.creator._id
      })}
      disabled={!isGoing || !pullup.allowPlusOnes}
      title={!isGoing ? "You must RSVP before you can invite a plus-one" : 
        !pullup.allowPlusOnes ? "The host isn't allowing plus-ones for this pullup" : "Forward this invite to one of your friends"}
    >
      Invite Plus-One
    </button>
  );
}