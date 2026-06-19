import PullupCard from '../components/PullupCard'
import { MOCK_PULLUPS } from '../lib/mockPullup'
import { MOCK_USER } from '../lib/mockUser'
import { usePullupDetailsModal } from '../components/pullupDetails/PullupDetailsModalContext'
import { useSelector } from 'react-redux'

import './PullupsPage.css'

function PullupsPage() {

  const pullups = useSelector((state) => state.pullup.pullups);
  console.log(pullups)

  const { openDetailsModal } = usePullupDetailsModal();

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`;
  };

  const formatTime = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const myPullupCards = pullups
    .filter(pullup => pullup.creator._id === MOCK_USER.id)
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

  const upcomingPullupCards = pullups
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

  return (
    <>
      <div className='myPullups'>
        <h1>My Pullups</h1>
        <div className='pullups'>
          {myPullupCards}
        </div>
      </div>

      <div className='upcomingPullups'>
        <h1>Upcoming Pullups</h1>
        <div className='pullups'>
          {upcomingPullupCards}
        </div>
      </div>


      {/* <h1>My Pullups Placeholder page</h1>
      <p className="pullupsPlaceholder">
        A placeholder page for the pullups page.
      </p> */}
    </>
  )
}

export default PullupsPage
