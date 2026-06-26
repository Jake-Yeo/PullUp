import PullupCard from './PullupCard'
import './PullupList.css'

function PullupList({
  pullups,
  loading,
  error,
  emptyMessage,
  userId,
  onRsvpChange,
  onPullupClick,
  className = '',
}) {
  if (loading) {
    return <p className="pullupListMessage">Loading pullups…</p>
  }

  if (error) {
    return <p className="pullupListMessage pullupListError">{error}</p>
  }

  if (pullups.length === 0) {
    return <p className="pullupListMessage">{emptyMessage}</p>
  }

  return (
    <div className={className}>
      {pullups.map((pullup) => (
        <PullupCard
          key={pullup.id}
          {...pullup}
          userId={userId}
          onRsvpChange={onRsvpChange}
          onClick={onPullupClick}
        />
      ))}

      {/* TODO: remove when done */}
      {/* <PullupCard />
      <PullupCard />
      <PullupCard />
      <PullupCard /> */}
    </div>
  )
}

export default PullupList
