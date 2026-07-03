import CreatePullupButton from '../components/createPullup/CreatePullupButton'
import PullupList from '../components/pullup/PullupList'

import { useUserPullups } from '../hooks/useUserPullups'
import { DEV_USER_ID } from '../lib/mockUser'
// import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'

import { useModal } from '../components/modal/ModalContext'

import './PullupsPage.css'

function PullupsPage() {
  // const { openDetailsModal } = usePullupDetailsModal()
  const { openModal } = useModal()
  const { upcoming, hosted, loading, error } = useUserPullups(DEV_USER_ID)

  return (
    <>
      <div className='newSection myPullups'>
        <div className='header'>
          <h1>My Pullups</h1>
          <CreatePullupButton label="Create"/>
        </div>

        <PullupList
          pullups={hosted}
          loading={loading}
          error={error}
          emptyMessage="No hosted pullups"
          userId={DEV_USER_ID}
          // onPullupClick={openDetailsModal}
          onPullupClick={(id) => openModal('pullup-details', {pullupId: id})}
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
          userId={DEV_USER_ID}
          // onPullupClick={openDetailsModal}
          onPullupClick={(id) => openModal('pullup-details', {pullupId: id})}
          className="pullups"
        />
      </div>
    </>
  )
}

export default PullupsPage
