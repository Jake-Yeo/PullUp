import './FriendCard.css'
import './FriendInvite.css'
import '../Button.css'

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
                <button className="deleteButton">Delete</button>
                <button className="addButton">Add</button>
            </div>
        </div>
    )
}

export default FriendInvite