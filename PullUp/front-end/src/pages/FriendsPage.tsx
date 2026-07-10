import Circle from '../components/circle/Circle.js'
import CreateCircleButton from '../components/circle/CreateCircleButton.js'
import AddFriendButton from '../components/friend/AddFriendButton.js'
import FriendCard from '../components/friend/FriendCard.js'
import FriendInvite from '../components/friend/FriendInvite.js'

import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getFriends, getFriendRequests } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import './FriendsPage.css'
import '../components/Button.css'
import { useModal } from '../components/modal/ModalContext.js'

function FriendsPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector((state: any) => state.user.currentUser)
  const friendRequests = useSelector((state: any) => state.friend.incomingRequests)
  const { openModal } = useModal()

  // Get friends list, circles, and friend requests for given user 
  useEffect(() => {
    if (!userId) {
      console.log('No user ID found, skipping data fetch')
      return
    }
    getFriends(userId)
    getSocialCircles(userId)
    getFriendRequests(userId, 'incoming')
  }, [userId])

  return (
    <>
      <div className='newSection myCircles'>
        <div className='header'>
          <h1>My Circles</h1>
          <CreateCircleButton label="Create Circle" />
        </div>

        <div className="circlesContainer">
          {circles.length === 0 ?
            <p className='emptyMsg'>No circles created</p>
            :
            circles.map((circle: any) => (
              <Circle key={circle._id} name={circle.name} id={circle._id} members={circle.members} /> // TODO: Update interface in Circle.tsx when adding img prop
            ))}
        </div>
      </div>

      <div className='newSection myFriends'>
        <div className='header'>
          <h1>My Friends</h1>
          <AddFriendButton label="Add Friend" />
        </div>

        <div className="myFriendsGrid">
          {friends.length === 0 ?
            <p className='emptyMsg'>No friends added</p>
            :
            friends.map((friend: any) => (
              <FriendCard 
                key={friend._id} 
                name={friend.name} 
                onClick={() => openModal("manageFriend", {
                  friendId: friend._id,
                  friendName: friend.name,
                })} 
              /> // TODO: Update interface in FriendCard.tsx when adding img prop
            ))}
        </div>
      </div>

      {friendRequests.length > 0 &&
        <div className='newSection friendRequests'>
          <h1>Friend Requests</h1>

          {/* TODO: get friend requests list for user from api and dynamically render */}
          <div className="friendsGrid">
            {friendRequests.map((request: any) => (
              <FriendInvite key={request._id} name={request.requesterId.name} />  // TODO: Update interface in FriendInvite.tsx when adding img prop
            ))}
          </div>
        </div>
      }
    </>
  )
}

export default FriendsPage