import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import Toast from './Toast'
import './Toast.css'

const ToastContext = createContext(null)

let toastId = 0

function nextToastId() {
  toastId += 1
  return toastId
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(({ message, variant = 'success', autoDismiss = variant === 'success' }) => {
    const id = nextToastId()
    setToasts((current) => [...current, { id, message, variant, autoDismiss }])
    return id
  }, [])

  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toastContainer" aria-live="polite">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            onDismiss={() => dismissToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
