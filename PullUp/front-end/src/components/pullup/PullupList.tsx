import { useModal, MODALS } from '../modal/ModalContext';
import PullupCard from './PullupCard'
import { type Pullup } from './types';
import { useEffect, useRef } from 'react';
import './PullupList.css'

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
  const containerRef = useRef<HTMLDivElement>(null)
  const momentumLockRef = useRef(false)
  const momentumTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const extendMomentumLock = () => {
      momentumLockRef.current = true
      if (momentumTimerRef.current) clearTimeout(momentumTimerRef.current)
      momentumTimerRef.current = setTimeout(() => {
        momentumLockRef.current = false
      }, 150)
    }

    const handleWindowWheel = (event: WheelEvent) => {
      if (!momentumLockRef.current) return

      extendMomentumLock()
      if (!container.contains(event.target as Node)) {
        event.preventDefault()
      }
    }

    const handleWheel = (event: WheelEvent) => {
      const hasHorizontalOverflow = container.scrollWidth > container.clientWidth
      const isVerticalWheel = Math.abs(event.deltaY) > Math.abs(event.deltaX)

      if (!hasHorizontalOverflow || !isVerticalWheel || event.deltaY === 0) return

      extendMomentumLock()
      event.preventDefault()
      container.scrollLeft += event.deltaY
    }

    window.addEventListener('wheel', handleWindowWheel, { passive: false, capture: true })
    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', handleWindowWheel, true)
      container.removeEventListener('wheel', handleWheel)
      if (momentumTimerRef.current) clearTimeout(momentumTimerRef.current)
      momentumLockRef.current = false
    }
  }, [loading, error, pullups.length])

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
    <div ref={containerRef} className={className}>
      {pullups.map((pullup) => (
        <PullupCard
          key={pullup.id}
          {...pullup}
          userId={userId}
          onRsvpChange={onRsvpChange}
          onClick={(id) => openModal(MODALS.PULLUP_DETAILS, {pullupId: id})}
        />
      ))}
    </div>
  )
}

export default PullupList
