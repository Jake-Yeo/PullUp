import Sidebar from '../components/layout/Sidebar'
import PullupCard from '../components/PullupCard'
import AlbumCard from '../components/AlbumCard'
import './DashboardPage.css'

function DashboardPage() {
  return (
    <>
    <div className="pageLayout">
      <Sidebar />
      
      <main className="bodyLayout">
        <div className='grid-container'>

          <div className='box' style={{gridArea:'box-1'}}>
            <h1>Upcoming Pullups</h1>
            <PullupCard
              title="TITLE"
              location="location"
              date="date"
              time="time"
            />              
          </div>

          <div className='box' style={{gridArea:'box-2'}}>
            <h1>Recent Albums</h1>
            <AlbumCard
              title="TITLE"
              date="date"
              host="Jane Doe"
            />
          </div>
          <div className='box'style={{gridArea:'box-3'}}>
            <h1>Friends</h1>
          </div>
        </div>
      </main>
    </div>
    </>
  )
}

export default DashboardPage
