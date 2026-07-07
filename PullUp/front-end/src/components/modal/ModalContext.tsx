import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ModalContext = createContext<any>(null)

export const MODALS = {
  CREATE_PULLUP: 'createPullup',
  EDIT_PULLUP: 'editPullup',
  PULLUP_DETAILS: 'pullupDetails',
  CREATE_CIRCLE: 'createCircle',
  EDIT_CIRCLE: 'editCircle',
  INVITE_PLUS_ONE: 'invitePlusOne',
} as const;

export type ModalName = typeof MODALS[keyof typeof MODALS];

export function ModalProvider({ children } : any) {
  const [activeModal, setActiveModal] = useState<ModalName | null>(null)
  const [modalData, setModalData] = useState<any>(null)
  
  // const [refreshKeys, setRefreshKeys] = useState({pullups: 0, circles: 0})

  const openModal = useCallback((name: ModalName, data?: any) => {
    setActiveModal(name)
    setModalData(data)
  }, [])

  const closeModal = useCallback(() => {
    setActiveModal(null)
    setModalData(null)
  }, [])

  // TODO: need to implement notify
  // original
  // const [pullupsRefreshKey, setPullupsRefreshKey] = useState(0)
  // const notifyPullupCreated = useCallback(() => {
  //   setPullupsRefreshKey((key) => key + 1)
  // }, [])

  // new
  // const notify = useCallback(() => {
  //   
  // }, [])

  const value = useMemo(
    () => ({
      activeModal,
      modalData,
      openModal,
      closeModal,
      // refreshKeys,
      // notify,
    }),
    // [activeModal, modalData, openModal, closeModal, refreshKeys, notify],
    [activeModal, modalData, openModal, closeModal],
  )

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within ModalProvider')
  }
  return context
}