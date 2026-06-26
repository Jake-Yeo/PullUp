import './FriendCard.css'
import './FriendInvite.css'
import '../Button.css'

interface FriendInvite {
    name: string;
    img?: string; // TODO: Update when caller passes in img prop
}

const FriendInvite = ({ name, img } : FriendInvite) => {
    return (
        <div className="friendInvite">
            {img
                ? <img className="friendCardAvatar" src={img} alt="" />
                : <div className="friendCardAvatar friendCardAvatarDefault">{name.charAt(0)}</div>
            }
            <p className="friendInviteName">{name}</p>
            <div>
                {/* TODO: Implement friend request actions onClick */}
                <button className="smallBtn btnNoFill">Delete</button>
                <button className="smallBtn">Add</button>
            </div>
        </div>
    )
}

export default FriendInvite