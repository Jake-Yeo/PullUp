import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import AddFriendButton from '../components/friend/AddFriendButton'
import FriendCard from '../components/friend/FriendCard'
import FriendInvite from '../components/friend/FriendInvite'

import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getFriends, getFriendRequests } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import './FriendsPage.css'
import '../components/Button.css'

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
      <div className='newSection myCircles'>
        <div className='header'>
          <h1>My Circles</h1>
          <CreateCircleButton label="Create Circle" />
        </div>

        {/* TODO: get circles for user from api and dynamically render*/}
        <div className="circlesContainer">
          {circles.length === 0 ?
            <p className='emptyMsg'>No circles created</p>
            :
            circles.map((circle) => (
              <Circle key={circle._id} name={circle.name} />
          ))}

          {/* TODO: remove when done */}
          {/* <Circle name="(tester) what if the name is suuuuper long" />
          <Circle name="support" />
          <Circle name="all friends (default)" /> */}
        </div>
      </div>

      <div className='newSection myFriends'>
        <div className='header'>
          <h1>My Friends</h1>
          <AddFriendButton label="Add Friend" />
        </div>

        {/* TODO: get friends list for user from api and dynamically render */}
        <div className="myFriendsGrid">
          {friends.length === 0 ?
            <p className='emptyMsg'>No friends added</p>
            :
            friends.map((friend) => (
              <FriendCard key={friend._id} name={friend.name} />
            ))}

          {/* TODO: remove when done */}
          {/* <FriendCard name="friend_1" />
          <FriendCard name="friend_2" />
          <FriendCard name="friend_3" />
          <FriendCard name="firstName lastName" />
          <FriendCard name="friend_5" />
          <FriendCard name="friend_6" /> */}
        </div>
      </div>

      {friendRequests.length > 0 &&
        <div className='newSection friendRequests'>
          <h1>Friend Requests</h1>

          {/* TODO: get friend requests list for user from api and dynamically render */}
          <div className="friendsGrid">
            {friendRequests.map((request) => (
              <FriendInvite key={request._id} name={request.requesterId.name} />
            ))}
            
            {/* TODO: remove when done */}
            {Array.from({ length: 4 }).map((_, i) => (
              <FriendInvite key={i} name={`Suggested User ${i}`} />
          ))}
          </div>
        </div>
      }

      <div className='newSection suggestedFriends'>
        <h1>Suggested Friends</h1>
        {/* POST-MVP */}
        {/* TODO: get suggested friends for user from api and dynamically render */}
        <div className="friendsGrid">
          {Array.from({ length: 2 }).map((_, i) => (
            <FriendInvite key={i} name={`Suggested User ${i}`} />
          ))}
        </div>
      </div>
    </>
  )
}

export default FriendsPage
