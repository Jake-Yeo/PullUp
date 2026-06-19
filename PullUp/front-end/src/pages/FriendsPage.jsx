import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import AddFriendButton from '../components/friend/AddFriendButton'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'
import './FriendsPage.css'
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getFriends, getFriendRequests } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

function FriendsPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector(state => state.user.currentUser)
  const friendRequests = useSelector(state => state.friend.incomingRequests)

  useEffect(() => {
    if (!userId) {
      console.log('No user ID found, skipping data fetch')
      return
    }
    getFriends(userId)
    getSocialCircles(userId)
    getFriendRequests(userId, 'incoming')
  }, [userId])

  // TODO: add suggested friends functionality post-MVP
  const [suggestedFriends, setSuggestedFriends] = useState([])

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
            <FriendCard key={friend._id} name={friend.name} />
          ))}
      </div>
      <h1>Friend Requests</h1>
      {/* TODO: get friend requests list for user from api and dynamically render */}
      <div className="friendsGrid">
        {console.log(friendRequests)}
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
