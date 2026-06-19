import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import AddFriendButton from '../components/friend/AddFriendButton'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'
import './FriendsPage.css'
import { useState, useEffect } from 'react'
import { getSocialCircles } from '../api/circles.js'
import { getFriends, getIncomingFriendRequests } from '../api/friends.js'


function FriendsPage() {
  // TODO: replace with redux state userid
  const userId = "000000000000000000000001" // stub user id
  // TODO: should be a redux state that gets applied to friends page and dashboard page
  const [circles, setCircles] = useState([])
  // TODO: should be a redux state that gets applied to friends page and dashboard page
  const [friends, setFriends] = useState([])
  // TODO: should be a redux state that gets applied to friends page and dashboard page
  const [friendRequests, setFriendRequests] = useState([])
  const [suggestedFriends, setSuggestedFriends] = useState([])

  useEffect(() => {
    const req = getSocialCircles(userId)
    req
      .then((data) => setCircles(data))
      .catch((err) => console.error('Error fetching social circles:', err))
  }, [])

  useEffect(() => {
    const req = getFriends(userId)
    req
      .then((data) => setFriends(data))
      .catch((err) => console.error('Error fetching friends:', err))
  }, [])

  useEffect(() => {
    const req = getIncomingFriendRequests(userId)
    req
      .then((data) => {
        setFriendRequests(data)
        console.log(`friend requests: ${friendRequests}`)
      })
      .catch((err) => console.error('Error fetching friend requests:', err))
  }, [])

  return (
    <>
      <div className="friendsDashboardHeader">
        <h1>My Circles</h1>
        <CreateCircleButton label="+ Create Circle" />
      </div>
      {/* TODO: get circles for user from api and dynamically render*/}
      <div className="circlesContainer">
        {circles.map((circle) => (
          <Circle key={circle._id} name={circle.name} />
        ))}
      </div>
      <div className="friendsDashboardHeader">
        <h1>My Friends</h1>
        <AddFriendButton label="+ Add Friend" />
      </div>
      {/* TODO: get friends list for user from api and dynamically render */}
      <div className="friendsGrid">
        {friends.length === 0 ?
          <h1>No friends yet</h1>
          :
          friends.map((friend) => (
            <FriendCard key={friend.id} name={friend.name} />
          ))}
      </div>
      <h1>Friend Requests</h1>
      {/* TODO: get friend requests list for user from api and dynamically render */}
      <div className="friendsGrid">
        {friendRequests.length === 0 ?
          <h1>No friend requests</h1>
          :
          friendRequests.map((request) => (
            <FriendInvite key={request._id} name={request.requesterId.name} />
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
