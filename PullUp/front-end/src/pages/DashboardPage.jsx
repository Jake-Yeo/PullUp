import PullupCard from '../components/PullupCard'
import AlbumCard from '../components/AlbumCard'

function DashboardPage() {
  return (
    <>
      <h1>Home</h1>

      <PullupCard
        title="TITLE"
        location="location"
        date="date"
        time="time"
      />

      <AlbumCard
        title="TITLE"
        date="date"
        host="Jane Doe"
      />
    </>
  )
}

export default DashboardPage
