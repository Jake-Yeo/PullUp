import CreatePullupButton from '../components/createPullup/CreatePullupButton'
import PullupList from '../components/pullup/PullupList'

import { useUserPullups } from '../hooks/useUserPullups'
import { DEV_USER_ID } from '../lib/mockUser'
import { useSelector } from 'react-redux'

import './PullupsPage.css'

function PullupsPage() {

  const { _id: userId } = useSelector(
    (state: any) => state.user.currentUser,
  )

  const { upcoming, hosted, loading, error } = useUserPullups(userId)

  return (
    <>
      <div className='newSection myPullups'>
        <div className='header'>
          <h1>My Pullups</h1>
          <CreatePullupButton label="Create" />
        </div>

        <PullupList
          pullups={hosted}
          loading={loading}
          error={error}
          emptyMessage="No hosted pullups"
          userId={userId}
          className="pullups"
        />
      </div>

      <div className='newSection upcomingPullups'>
        <div className='header'>
          <h1>Upcoming Pullups</h1>
        </div>

        <PullupList
          pullups={upcoming}
          loading={loading}
          error={error}
          emptyMessage="No upcoming pullups"
          userId={userId}
          className="pullups"
        />
      </div>
    </>
  )
}

export default PullupsPage
