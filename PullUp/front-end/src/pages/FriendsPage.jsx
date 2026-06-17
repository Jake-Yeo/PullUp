import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'
import './FriendsPage.css'

const SectionHeader = ({ title, buttonLabel }) => (
  <div className="friendsDashboardHeader">
    <h1>{title}</h1>
    {buttonLabel && <button className="actionButton">{buttonLabel}</button>}
  </div>
)

function FriendsPage() {
  return (
    <>
      {/* TODO: link button to create circle UI */}
      <SectionHeader title="My Circles" buttonLabel="+ Create Circle" />
      <div className="circlesContainer">
        <Circle name="Pullup Tech Team" />
        <Circle name="Besties <3" />
        <Circle name="Hiking Crew" />
      </div>
      {/* TODO: link button to add friend UI */}
      <SectionHeader title="My Friends" buttonLabel="+ Add Friend" />
      <div className="friendsGrid">
        {Array.from({ length: 10 }).map((_, i) => (
          <FriendCard key={i} name={`Test User ${i}`} />
        ))}
      </div>
      <h1>Friend Requests</h1>
      <div className="friendsGrid">
        {Array.from({ length: 5 }).map((_, i) => (
          <FriendInvite key={i} name={`Test User ${i}`} />
        ))}
      </div>
      <h1>Suggested Friends</h1>
      <div className="friendsGrid">
        {Array.from({ length: 2 }).map((_, i) => (
          <FriendInvite key={i} name={`Suggested User ${i}`} />
        ))}
      </div>
    </>
  )
}

export default FriendsPage
