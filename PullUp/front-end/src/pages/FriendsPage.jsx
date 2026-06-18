import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import AddFriendButton from '../components/friend/AddFriendButton'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'
import './FriendsPage.css'

function FriendsPage() {
  return (
    <>
      <div className="friendsDashboardHeader">
        <h1>My Circles</h1>
        <CreateCircleButton label="+ Create Circle" />
      </div>
      {/* TODO: get circles for user from api and dynamically render*/}
      <div className="circlesContainer">
        <Circle name="Pullup Tech Team" />
        <Circle name="Besties <3" />
        <Circle name="Hiking Crew" />
      </div>
      <div className="friendsDashboardHeader">
        <h1>My Friends</h1>
        <AddFriendButton label="+ Add Friend" />
      </div>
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
