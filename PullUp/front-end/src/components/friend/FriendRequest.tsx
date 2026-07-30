import './FriendCard.css'
import './FriendRequest.css'
import '../Button.css'
import { handleFriendRequest } from '../../redux/friend/friendActions.js'
import { useSelector } from 'react-redux';
import { useToast } from '../toast/ToastProvider.js'

interface FriendRequest {
    name: string;
    requestId: string;
    type: 'incoming' | 'outgoing';
    img?: string; // TODO: Update when caller passes in img prop
}

const FriendRequest = ({ name, requestId, img, type }: FriendRequest) => {
    const currentUser = useSelector((state: any) => state.user.currentUser)
    const { showToast } = useToast()

    const acceptFriendRequest = () => {
        handleFriendRequest(currentUser._id, requestId, "accept")
            .then(() => {
                showToast({
                    message: `Friend request accepted`,
                    variant: 'success',
                    autoDismiss: true,
                })
            })
            .catch(() => {
                showToast({
                    message: `Failed to accept friend request`,
                    variant: 'error',
                    autoDismiss: true,
                })
            })
    }

    const rejectFriendRequest = () => {
        handleFriendRequest(currentUser._id, requestId, "reject")
            .then(() => {
                showToast({
                    message: `Friend request rejected`,
                    variant: 'success',
                    autoDismiss: true,
                })
            })
            .catch(() => {
                showToast({
                    message: `Failed to reject friend request`,
                    variant: 'error',
                    autoDismiss: true,
                })
            })
    }

    const cancelFriendRequest = () => {
        handleFriendRequest(currentUser._id, requestId, "rescind")
            .then(() => {
                showToast({
                    message: `Friend request canceled`,
                    variant: 'success',
                    autoDismiss: true,
                })
            })
            .catch(() => {
                showToast({
                    message: `Failed to cancel friend request`,
                    variant: 'error',
                    autoDismiss: true,
                })
            })
    }

    return (
        <div className="friendInvite">
            {img
                ? <img className="friendCardAvatar" src={img} alt="" />
                : <div className="friendCardAvatarDefault friendRequest">{name.charAt(0)}</div>
            }
            <p className="friendInviteName">{name}</p>

            {type === 'incoming' ? (
                <div>
                    <button className="smallBtn btnNoFill" onClick={rejectFriendRequest}>
                        Reject
                    </button>
                    <button className="smallBtn" onClick={acceptFriendRequest}>
                        Accept
                    </button>
                </div>
            ) : (
                <div>
                    <button className="smallBtn" onClick={cancelFriendRequest}>
                        Cancel
                    </button>
                </div>
            )}
        </div>
    )
}

export default FriendRequest