import Sidebar from '../components/layout/Sidebar'
import PullupCard from '../components/PullupCard'
import AlbumCard from '../components/AlbumCard'
import './DashboardPage.css'
import Circle from '../components/circle/Circle'
import FriendCard from '../components/friend/FriendCard'
import CreateCircleButton from '../components/circle/CreateCircleButton'

function DashboardPage() {
  return (
    <>
      <div className="pageLayout">
        <Sidebar />

        <main className="bodyLayout">
          <div className='grid-container'>

            <div className='box' style={{ gridArea: 'box-1' }}>
              <h1>Upcoming Pullups</h1>
              <div className='pullupResults'>
                <PullupCard title="TITLE-1" location="location" date="date" time="time" />
                <PullupCard title="TITLE-2" location="location" date="date" time="time" />
                <PullupCard title="TITLE-3" location="location" date="date" time="time" />
                <PullupCard title="TITLE-4" location="location" date="date" time="time" />
                <PullupCard title="TITLE-5" location="location" date="date" time="time" />
                <PullupCard title="TITLE-6" location="location" date="date" time="time" />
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
