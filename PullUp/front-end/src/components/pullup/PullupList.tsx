import { useModal, MODALS } from '../modal/ModalContext';
import PullupCard from './PullupCard'
import './PullupList.css'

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
}

function PullupList({
  pullups,
  loading,
  error,
  emptyMessage,
  userId,
  onRsvpChange,
  className = '',
} : PullupListProps) {

  const { openModal } = useModal()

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
          onClick={(id) => openModal(MODALS.PULLUP_DETAILS, {pullupId: id})}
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
