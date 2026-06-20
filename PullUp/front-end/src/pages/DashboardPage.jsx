import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import Sidebar from '../components/layout/Sidebar'
import AlbumCard from '../components/AlbumCard'
import './DashboardPage.css'
import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import PullupList from '../components/PullupList'
import { useUserPullups } from '../hooks/useUserPullups'
import { DEV_USER_ID } from '../lib/mockUser'
import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'
import { getFriends } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

function DashboardPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector(
    (state) => state.user.currentUser,
  )
  const { openDetailsModal } = usePullupDetailsModal()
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
              <h1>Upcoming Pullups</h1>
              <PullupList
                pullups={upcoming}
                loading={loading}
                error={error}
                emptyMessage="No upcoming pullups"
                userId={DEV_USER_ID}
                onPullupClick={openDetailsModal}
                className="pullupResults"
              />
            </div>

            <div className='box vertScroll' style={{ gridArea: 'box-2' }}>
              <h1>Recent Albums</h1>
              <div className='albumResults'>
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
                <AlbumCard title="TITLE" date="date" host="Jane Doe" />
              </div>
            </div>


            <div className='box friendsBox' style={{ gridArea: 'box-3' }}>
              <h1>Friends</h1>
              <div className="friendsDashboardHeader">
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
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default DashboardPage
