import './FriendCard.css'

interface FriendCardProps {
  name: string;
  img: string;
}

const FriendCard = ({ name, img } : FriendCardProps) => {
  return (
    <div className="friendCard">
      {img 
        ? <img className="friendCardAvatar" src={img} alt="" />
        : <div className="friendCardAvatar friendCardAvatarDefault">{name.charAt(0)}</div>
      }
      <p className="friendCardName">{name}</p>
    </div>
  )
}

export default FriendCard