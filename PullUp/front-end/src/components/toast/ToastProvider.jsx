import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

const ToastContext = createContext(null)

const AUTO_DISMISS_MS = 3000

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
      {toasts.map((toast, index) => (
        <Snackbar
          key={toast.id}
          open
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          autoHideDuration={toast.autoDismiss ? AUTO_DISMISS_MS : null}
          onClose={(_, reason) => {
            if (reason === 'clickaway') return
            dismissToast(toast.id)
          }}
          sx={{ bottom: `${24 + index * 72}px !important` }}
        >
          <Alert
            severity={toast.variant === 'error' ? 'error' : 'success'}
            variant="filled"
            onClose={() => dismissToast(toast.id)}
            sx={{ width: '100%' }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      ))}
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
