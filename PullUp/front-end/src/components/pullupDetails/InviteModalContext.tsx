import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// Per-feature modal context for now. A shared ModalProvider in AppLayout
// will replace this when we add a second modal (e.g. create circle).
const InviteModalContext = createContext<any>(null)

export function InviteModalProvider({ children } : any) {
  const [isOpen, setIsOpen] = useState(false)

  const openInviteModal = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closeInviteModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  const value = useMemo(
    () => ({ isOpen, openInviteModal, closeInviteModal }),
    [isOpen, openInviteModal, closeInviteModal],
  )

  return (
    <InviteModalContext.Provider value={value}>
      {children}
    </InviteModalContext.Provider>
  )
}

export function useInviteModal() {
  const context = useContext(InviteModalContext)
  if (!context) {
    throw new Error('useInviteModal must be used within InviteModalProvider')
  }
  return context
}
