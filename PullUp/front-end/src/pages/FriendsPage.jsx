import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'
import './FriendsPage.css'

// Abstracted header + button pattern
const SectionHeader = ({ title, buttonLabel }) => (
  <div className="friendsDashboardHeader">
    <h1>{title}</h1>
    {/* TODO: add onclick and route prop to make button actually do things */}
    {buttonLabel && <button className="actionButton">{buttonLabel}</button>}
  </div>
)

function FriendsPage() {
  return (
    <>
      {/* TODO: link button to create circle UI */}
      <SectionHeader title="My Circles" buttonLabel="+ Create Circle" />
      {/* TODO: get circles for user from api and dynamically render*/}
      <div className="circlesContainer">
        <Circle name="Pullup Tech Team" />
        <Circle name="Besties <3" />
        <Circle name="Hiking Crew" />
      </div>
      {/* TODO: link button to add friend UI */}
      <SectionHeader title="My Friends" buttonLabel="+ Add Friend" />
      {/* TODO: get friends list for user from api and dynamically render */}
      <div className="friendsGrid">
        {Array.from({ length: 10 }).map((_, i) => (
          <FriendCard key={i} name={`Test User ${i}`} />
        ))}
      </div>
      <h1>Friend Requests</h1>
      {/* TODO: get friend requests list for user from api and dynamically render */}
      <div className="friendsGrid">
        {Array.from({ length: 5 }).map((_, i) => (
          <FriendInvite key={i} name={`Test User ${i}`} />
        ))}
      </div>
      <h1>Suggested Friends</h1>
      {/* POST-MVP */}
      {/* TODO: get suggested friends for user from api and dynamically render */}
      <div className="friendsGrid">
        {Array.from({ length: 2 }).map((_, i) => (
          <FriendInvite key={i} name={`Suggested User ${i}`} />
        ))}
      </div>
    </>
  )
}

export default FriendsPage
