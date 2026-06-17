import './FriendCard.css'

const FriendCard = ({ name, img }) => {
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