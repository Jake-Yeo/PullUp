import { useCallback, useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { getUserRsvps } from '../redux/rsvp/rsvpActions'
import { formatPullupForCard } from '../lib/formatPullup'
// import { useCreatePullupModal } from '../components/createPullup/CreatePullupModalContext'

export function useUserPullups(userId) {
  // const { pullupsRefreshKey } = useCreatePullupModal()
  const allPullups = useSelector((state) => state.pullup.pullups)
  const upcomingRaw = useSelector((state) => state.rsvp.listsByType.upcoming)
  const hostedRaw = useSelector((state) => state.rsvp.listsByType.hosted)
  const listsLoading = useSelector((state) => state.rsvp.listsLoading)
  const error = useSelector((state) => state.rsvp.error)

  const loadPullups = useCallback(async () => {
    if (!userId) return

    try {
      await Promise.all([
        getUserRsvps(userId, 'upcoming'),
        getUserRsvps(userId, 'hosted'),
      ])
    } catch (err) {
      console.error('Error fetching pullups:', err)
    }
  }, [userId])

  // useEffect(() => {
  //   if (!userId || pullupsRefreshKey === 0) return
  //   loadPullups()
  // }, [userId, pullupsRefreshKey, loadPullups])

  // TOOD: temp replaced with redux
  useEffect(() => {
    if (!userId) return
    loadPullups()
  }, [userId, loadPullups])

  const upcoming = useMemo(
    () => upcomingRaw.map((rawPullup) => {
      const latest = allPullups.find(p => p._id === rawPullup._id) || rawPullup;
      return formatPullupForCard(latest, userId);
    }),
    [upcomingRaw, allPullups, userId],
  )

  const hosted = useMemo(
    () => hostedRaw.map((rawPullup) => {
      const latest = allPullups.find(p => p._id === rawPullup._id) || rawPullup;
      return formatPullupForCard(latest, userId);
    }),
    [hostedRaw, allPullups, userId],
  )

  return {
    upcoming,
    hosted,
    loading: listsLoading,
    error,
    refetch: loadPullups,
  }
}
