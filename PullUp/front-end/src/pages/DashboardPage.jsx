import Sidebar from '../components/layout/Sidebar'
import PullupCard from '../components/PullupCard'
import AlbumCard from '../components/AlbumCard'
import './DashboardPage.css'
import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import { MOCK_PULLUPS } from '../lib/mockPullup'
import { MOCK_USER } from '../lib/mockUser'
import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import { useSelector } from 'react-redux'
import { getFriends } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'
import { useEffect } from 'react'

function DashboardPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector(state => state.user.currentUser)

  const { openDetailsModal } = usePullupDetailsModal();

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`;
  };

  const formatTime = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const upcomingPullupCards = MOCK_PULLUPS
    .filter(pullup => pullup.creator._id !== MOCK_USER.id)
    .map(pullup => (
      <PullupCard
        key={pullup._id}
        title={pullup.title}
        location={pullup.locationName}
        date={formatDate(pullup.pullupDate)}
        time={formatTime(pullup.pullupDate)}
        pullupId={pullup._id}
        onClick={() => openDetailsModal(pullup._id)}
      />
    ));

  useEffect(() => {
    if (!userId) {
      console.log('No user ID found, skipping data fetch')
      return
    }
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
              <div className='pullupResults'>
                {upcomingPullupCards}
              </div>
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
