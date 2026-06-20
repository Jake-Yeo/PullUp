import PullupList from '../components/PullupList'
import { useUserPullups } from '../hooks/useUserPullups'
import { DEV_USER_ID } from '../lib/mockUser'
import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'
import './PullupsPage.css'

function PullupsPage() {
  const { openDetailsModal } = usePullupDetailsModal()
  const { upcoming, hosted, loading, error } = useUserPullups(DEV_USER_ID)

  return (
    <>
      <div className='myPullups'>
        <h1>My Pullups</h1>
        <PullupList
          pullups={hosted}
          loading={loading}
          error={error}
          emptyMessage="No hosted pullups yet"
          userId={DEV_USER_ID}
          onPullupClick={openDetailsModal}
          className="pullups"
        />
      </div>

      <div className='upcomingPullups'>
        <h1>Upcoming Pullups</h1>
        <PullupList
          pullups={upcoming}
          loading={loading}
          error={error}
          emptyMessage="No upcoming pullups"
          userId={DEV_USER_ID}
          onPullupClick={openDetailsModal}
          className="pullups"
        />
      </div>
    </>
  )
}

export default PullupsPage
