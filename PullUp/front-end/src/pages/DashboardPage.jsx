import Sidebar from '../components/layout/Sidebar'
import PullupCard from '../components/PullupCard'
import AlbumCard from '../components/AlbumCard'
import './DashboardPage.css'
import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import { useSelector } from 'react-redux'


function DashboardPage() {
  const { openDetailsModal } = usePullupDetailsModal();

  const pullups = useSelector((state) => state.pullup.pullups);
  const currentUser = useSelector((state) => state.user.currentUser);

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`;
  };

  const formatTime = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const upcomingPullupCards = pullups
    .filter(pullup => pullup.creator._id !== currentUser._id)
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
                {/* TODO: add onclick and route prop to make button actually do things */}
                <CreateCircleButton label="Create" />
              </div>
              <div className="circlesContainerDashboard">
                <Circle name="Pullup Tech Team" />
                <Circle name="Besties <3" />
                <Circle name="Hiking Crew" />
              </div>
              <h2>My Friends</h2>
              <div className="friendsContainerDashboard">
                <div className="friendsGridDashboard">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <FriendCard key={i} name={`Test User ${i}`} />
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
