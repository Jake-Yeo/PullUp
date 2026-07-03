import { useEffect } from 'react'
import { useSelector } from 'react-redux'

import { useUserPullups } from '../hooks/useUserPullups.js'
import { DEV_USER_ID } from '../lib/mockUser.js'
// import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext.jsx'
import { getFriends } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import AlbumCard from '../components/AlbumCard'
import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import CreatePullupButton from '../components/createPullup/CreatePullupButton'
import FriendCard from '../components/friend/FriendCard'
import PullupList from '../components/pullup/PullupList'
import Sidebar from '../components/layout/Sidebar'

import './DashboardPage.css'
import '../components/Button.css'
import { useModal } from '../components/modal/ModalContext.js'

function DashboardPage() {  
  const { _id: userId, friends, socialCircles: circles } = useSelector(
    (state : any) => state.user.currentUser,
  )
  // const { openDetailsModal } = usePullupDetailsModal()
    const { openModal } = useModal()
  const { upcoming, loading, error } = useUserPullups(DEV_USER_ID)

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
                userId={DEV_USER_ID}
                // onPullupClick={openDetailsModal}
                onPullupClick={(id) => openModal('pullup-details', {pullupId: id})}
                className="pullupResults"
              />
            </div>

            <div className='box vertScroll' style={{ gridArea: 'box-2' }}>
              <h1>Pullup Albums</h1>
              <div className='albumResults'>
                <p className='emptyMsg'>No pullup albums</p>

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

              {/* TODO: remove message once ts migration is done and moved frineds/circles to separate list componenet */}
              <p className='emptyMsg'>No friends or circles added</p>

              {/* <div className="friendsDashboardHeader">
                <h2>My Circles</h2>
                <CreateCircleButton label="Create" />
              </div>
              <div className="circlesContainerDashboard">
                {circles.map((circle) => (
                  <Circle key={circle._id} name={circle.name} />
                ))}
              </div>
              <h2>My Friends</h2>
              <div className="friendsContainerDashboard">
                <div className="friendsGridDashboard">
                  {friends.length === 0 ?
                    <h1>No friends yet</h1>
                    :
                    friends.map((friend) => (
                      <FriendCard key={friend._id} name={friend.name} />
                    ))}
                </div>
              </div> */}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default DashboardPage
