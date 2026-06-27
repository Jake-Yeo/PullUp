import PullupCard from './PullupCard'
import './PullupList.css'

/** TODO: NGL This makes no sense to me but is what is in a Pullup according to usage in PullupCard.tsx. Whoever
 * is doing the integration w/ backend please change it to something sensible
 */

interface Pullup {
  id: string;
  title: string;
  date: string;
  time: string;
  locationLabel: string;
  isHost: boolean;
  hasRsvpd: boolean;
  attendees: [];
}

interface PullupListProps {
  pullups: Pullup[];
  loading: boolean;
  error: any;
  emptyMessage: string;
  userId: string;
  className: string;
  onRsvpChange?: (id: string, nextRsvpd: boolean) => any;
  onPullupClick?: (id: string) => any;
}

function PullupList({
  pullups,
  loading,
  error,
  emptyMessage,
  userId,
  onRsvpChange,
  onPullupClick,
  className = '',
} : PullupListProps) {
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
