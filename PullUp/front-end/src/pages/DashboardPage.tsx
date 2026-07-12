import { useEffect } from 'react'
import { useSelector } from 'react-redux'

import { useUserPullups } from '../hooks/useUserPullups.js'
import { DEV_USER_ID } from '../lib/mockUser.js'
import { getFriends } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import AlbumCard from '../components/album/AlbumCard'
import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import CreatePullupButton from '../components/createPullup/CreatePullupButton'
import FriendCard from '../components/friend/FriendCard'
import PullupList from '../components/pullup/PullupList'
import Sidebar from '../components/layout/Sidebar'

import './DashboardPage.css'
import '../components/Button.css'
import PhotoCard from '../components/album/PhotoCard.js'

function DashboardPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector(
    (state: any) => state.user.currentUser,
  )

  const { upcoming, loading, error } = useUserPullups(userId)

  useEffect(() => {
    if (!userId) return
    getFriends(userId)
    getSocialCircles(userId)
  }, [userId])

  return (
    <>
      <div className="pageLayout">
        <Sidebar />

        <main className="bodyLayout">
          <div className='grid-container'>

            <div className='box' style={{ gridArea: 'box-1' }}>
              <div className='header'>
                <h1>Upcoming Pullups</h1>
                <CreatePullupButton label="Create" />
              </div>

              <PullupList
                pullups={upcoming}
                loading={loading}
                error={error}
                emptyMessage="No upcoming pullups"
                userId={userId}
                className="pullupResults"
              />
            </div>

            <div className='box vertScroll' style={{ gridArea: 'box-2' }}>
              <h1>Pullup Albums</h1>
              <div className='albumResults'>
                <p className='emptyMsg'>No pullup albums</p>

                <PhotoCard/>
                {/* TODO: remove when done */}
                {/* <AlbumCard title="Morning run" date="Aug 23, 2026" host="Jane Doe" />
                <AlbumCard title="Movie Night" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="Aug 23, 2026" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" /> */}
              </div>
            </div>

            <div className='box vertScroll' style={{ gridArea: 'box-3' }}>
              <h1>Friends</h1>
              <div className="friendsDashboardHeader">
                <h2>My Circles</h2>
                <CreateCircleButton label="Create" />
              </div>
              <div className="circlesContainerDashboard">
                {circles.length === 0 ? 
                <p className="emptyMsg">No circles yet</p> 
                :
                circles.map((circle: any) => (
                  <Circle
                    key={circle._id}
                    id={circle._id}
                    name={circle.name}
                    members={circle.members} />
                ))}
              </div>
              <h2>My Friends</h2>
              <div className="friendsContainerDashboard">
                <div className="friendsGridDashboard">
                  {friends.length === 0 ?
                    <p className="emptyMsg">No friends yet</p>
                    :
                    friends.map((friend: any) => (
                      <FriendCard key={friend._id} name={friend.name} />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default DashboardPage