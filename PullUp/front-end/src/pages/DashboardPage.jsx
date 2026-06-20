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

function DashboardPage() {
  const { openDetailsModal } = usePullupDetailsModal()
  const { upcoming, loading, error } = useUserPullups(DEV_USER_ID)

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
