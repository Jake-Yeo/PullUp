import { useSelector } from 'react-redux'
import { usePullupDetailsModal } from './PullupDetailsModalContext'
import PullupDetailsForm from './PullupDetailsForm'
import Modal from '../ui/Modal'
import { DEV_USER_ID } from '../../lib/mockUser'
import { updateUserRsvp } from '../../redux/rsvp/rsvpActions'

function PullupDetailsModal() {

    const { isOpen, activePullupId, closeDetailsModal } = usePullupDetailsModal()

    const pullups = useSelector((state) => state.pullup.pullups);
    const currentUser = useSelector((state) => state.user.currentUser);
    const currentPullup = pullups.find((pullup) => pullup._id === activePullupId);
    const rsvpdToCurrentPullup = currentPullup?.invitees.find(
        (invitee) => invitee.inviteeId._id === currentUser._id
    )?.rsvp ?? false;

    const creatorId = String(currentPullup?.creator?._id ?? currentPullup?.creator ?? '')
    const isHost = creatorId === DEV_USER_ID

    const handleInviteFriend = () => {
        // TODO: Connect this to the invite friend modal
    }

    const handleEdit = () => {

    }

    const handleRsvp = () => {
        const helper = async () => {
            try {
                if (rsvpdToCurrentPullup) {
                    console.log("Rejecting RSVP for", currentPullup._id);
                    await updateUserRsvp(currentUser._id, currentPullup._id, 'reject');
                } else {
                    console.log("Accepting RSVP for", currentPullup._id);
                    await updateUserRsvp(currentUser._id, currentPullup._id, 'accept');
                }
            } catch (error) {
                console.error("Failed to update RSVP:", error);
            }
        }
        helper();
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={closeDetailsModal}
            titleId="event-details-title"
        >
            <PullupDetailsForm
                pullup={currentPullup}
                onInviteFriend={handleInviteFriend}
                onEdit={handleEdit}
                onRsvp={handleRsvp}
                isHost={isHost}
                isGoing={rsvpdToCurrentPullup}
            />
        </Modal>
    )
}

export default PullupDetailsModal
