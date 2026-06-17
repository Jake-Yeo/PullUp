import Circle from '../components/Circle'
import FriendCard from '../components/FriendCard'
import './FriendsPage.css'

function FriendsPage() {
  return (
    <>
      <div className="circlesHeader">
        <h1>My Circles</h1>
        <button>+ Create Circle</button>
      </div>
      <div className="circlesContainer">
        <Circle name="Pullup Tech Team" />
        <Circle name="Besties <3" />
        <Circle name="Hiking Crew" />
      </div>
      <h1>My Friends</h1>
      <div className="friendsGrid">
      {Array.from({ length: 10 }).map((_,i) => (
        <FriendCard key={i} name={`Test User ${i}`}/>
      ))}
      </div>
      <h1>Friend Requests</h1>
      <p>Component to show friend requests will go here</p>
      <h1>Suggested Friends</h1>
      <p>Component to show suggested friends will go here</p>
    </>
  )
}

export default FriendsPage
