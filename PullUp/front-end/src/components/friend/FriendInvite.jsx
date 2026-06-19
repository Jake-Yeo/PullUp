import './FriendCard.css'
import './FriendInvite.css'


const FriendInvite = ({ name, img }) => {
    return (
        <div className="friendInvite roundedBorder">
            {img
                ? <img className="friendCardAvatar" src={img} alt="" />
                : <div className="friendCardAvatar friendCardAvatarDefault">{name.charAt(0)}</div>
            }
            <p className="friendInviteName">{name}</p>
            <div>
                {/* TODO: Implement friend request actions onClick */}
                <button className="acceptButton">Accept</button>
                <button className="rejectButton">Reject</button>
            </div>
        </div>
    )
}

export default FriendInvite