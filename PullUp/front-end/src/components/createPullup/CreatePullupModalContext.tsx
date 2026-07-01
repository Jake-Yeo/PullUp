// import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// // Per-feature modal context for now. A shared ModalProvider in AppLayout
// // will replace this when we add a second modal (e.g. create circle).
// const CreatePullupModalContext = createContext<any>(null)

// export function CreatePullupModalProvider({ children } : any) {
//   const [isOpen, setIsOpen] = useState(false)
//   const [pullupsRefreshKey, setPullupsRefreshKey] = useState(0)

//   const openCreateModal = useCallback(() => {
//     setIsOpen(true)
//   }, [])

//   const closeCreateModal = useCallback(() => {
//     setIsOpen(false)
//   }, [])

//   const notifyPullupCreated = useCallback(() => {
//     setPullupsRefreshKey((key) => key + 1)
//   }, [])

//   const value = useMemo(
//     () => ({
//       isOpen,
//       openCreateModal,
//       closeCreateModal,
//       pullupsRefreshKey,
//       notifyPullupCreated,
//     }),
//     [isOpen, openCreateModal, closeCreateModal, pullupsRefreshKey, notifyPullupCreated],
//   )

//   return (
//     <CreatePullupModalContext.Provider value={value}>
//       {children}
//     </CreatePullupModalContext.Provider>
//   )
// }

// export function useCreatePullupModal() {
//   const context = useContext(CreatePullupModalContext)
//   if (!context) {
//     throw new Error('useCreatePullupModal must be used within CreatePullupModalProvider')
//   }
//   return context
// }
