import Circle from '../components/circle/Circle.js'
import CreateCircleButton from '../components/circle/CreateCircleButton.js'
import AddFriendButton from '../components/friend/AddFriendButton.js'
import FriendCard from '../components/friend/FriendCard.js'
import FriendInvite from '../components/friend/FriendInvite.js'

import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getFriends, getFriendRequests, getFriendSocialCircles } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import './FriendsPage.css'
import '../components/Button.css'
import { useModal } from '../components/modal/ModalContext.js'

function FriendsPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector((state: any) => state.user.currentUser)
  const friendRequests = useSelector((state: any) => state.friend.incomingRequests)
  const [friendCircles, setFriendCircles] = useState<{ [key: string]: any[] }>({})
  const { openModal } = useModal()

  // TODO: add suggested friends functionality post-MVP
  const [suggestedFriends, setSuggestedFriends] = useState([])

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

  // Get circles that each friend is in using Redux thunk
  useEffect(() => {
    const fetchFriendCircles = async () => {
      const circlesMap: { [key: string]: any[] } = {}

      for (const friend of friends) {
        try {
          const circles = await getFriendSocialCircles(userId, friend._id)
          circlesMap[friend._id] = circles
        } catch (error) {
          console.error(`Failed to fetch circles for friend ${friend._id}`, error)
          circlesMap[friend._id] = []
        }
      }

      setFriendCircles(circlesMap)
    }

    if (friends && friends.length > 0) {
      fetchFriendCircles()
    }
  }, [userId, friends])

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
            circles.map((circle: any) => (
              <Circle key={circle._id} name={circle.name} id={circle._id} members={circle.members} /> // TODO: Update interface in Circle.tsx when adding img prop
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
                  friendCircles: friendCircles[friend._id] || [],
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

            {/* TODO: remove when done */}
            {Array.from({ length: 4 }).map((_, i) => (
              <FriendInvite key={i} name={`Suggested User ${i}`} /> // TODO: Update interface in FriendInvite.tsx when adding img prop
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