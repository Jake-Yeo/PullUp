import PullupCard from '../components/PullupCard'

import './PullupsPage.css'

function PullupsPage() {
  return (
    <>
      <div className='myPullups'>
        <h1>My Pullups</h1>
        <div className='pullups'>
          {/* <PullupCard title="new" location="location" date="date" time="time" /> */}
        </div>
      </div>

      <div className='upcomingPullups'>
        <h1>Upcoming Pullups</h1>
            <div className='pullups'>
              <PullupCard title="TITLE-1" location="location" date="date" time="time" />
              <PullupCard title="TITLE-2" location="location" date="date" time="time" />
              <PullupCard title="TITLE-3" location="location" date="date" time="time" />
              <PullupCard title="TITLE-4" location="location" date="date" time="time" />
              <PullupCard title="TITLE-5" location="location" date="date" time="time" />
              <PullupCard title="TITLE-6" location="location" date="date" time="time" />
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
