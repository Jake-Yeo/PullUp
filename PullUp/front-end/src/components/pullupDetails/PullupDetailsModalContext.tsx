// import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// // Per-feature modal context for now. A shared ModalProvider in AppLayout
// // will replace this when we add a second modal (e.g. create circle).
// const PullupDetailsModalContext = createContext<any>(null)

// export function PullupDetailsModalProvider({ children } : any) {
//   const [isOpen, setIsOpen] = useState(false)
//   const [activePullupId, setActivePullupId] = useState<null | string>(null)

//   const openDetailsModal = useCallback((pullupId: string) => {
//     setActivePullupId(pullupId)
//     setIsOpen(true)
//   }, [])

//   const closeDetailsModal = useCallback(() => {
//     setIsOpen(false)
//     setActivePullupId(null)
//   }, [])

//   const value = useMemo(
//     () => ({ isOpen, activePullupId, openDetailsModal, closeDetailsModal }),
//     [isOpen, activePullupId, openDetailsModal, closeDetailsModal],
//   )

//   return (
//     <PullupDetailsModalContext.Provider value={value}>
//       {children}
//     </PullupDetailsModalContext.Provider>
//   )
// }

// export function usePullupDetailsModal() {
//   const context = useContext(PullupDetailsModalContext)
//   if (!context) {
//     throw new Error('usePullupDetailsModal must be used within PullupDetailsModalProvider')
//   }
//   return context
// }
