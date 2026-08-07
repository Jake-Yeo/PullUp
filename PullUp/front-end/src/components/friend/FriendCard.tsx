import './FriendCard.css'

interface FriendCardProps {
  name: string;
  img?: string; // TODO: Update when caller passes in img prop

  // For invitee picker
  className?: string;
  isSelected?: boolean;
  onClick?: () => void
}

const FriendCard = ({ name, img, className, isSelected = false, onClick } : FriendCardProps) => {
  return (
    <div
      className={`friendCard${isSelected ? ' friendCardSelected' : ''}${onClick ? ' friendCardClickable' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
    >
      {img 
        ? <img className="friendCardAvatar" src={img} alt="" />
        : <div className="friendCardAvatar friendCardAvatarDefault">{name.charAt(0)}</div>
      }
      <p className="friendCardName">{name}</p>
    </div>
  )
}

export default FriendCard