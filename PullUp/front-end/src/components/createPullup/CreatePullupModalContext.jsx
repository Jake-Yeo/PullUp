import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// Per-feature modal context for now. A shared ModalProvider in AppLayout
// will replace this when we add a second modal (e.g. create circle).
const CreatePullupModalContext = createContext(null)

export function CreatePullupModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  const openCreateModal = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closeCreateModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  const value = useMemo(
    () => ({ isOpen, openCreateModal, closeCreateModal }),
    [isOpen, openCreateModal, closeCreateModal],
  )

  return (
    <CreatePullupModalContext.Provider value={value}>
      {children}
    </CreatePullupModalContext.Provider>
  )
}

export function useCreatePullupModal() {
  const context = useContext(CreatePullupModalContext)
  if (!context) {
    throw new Error('useCreatePullupModal must be used within CreatePullupModalProvider')
  }
  return context
}
