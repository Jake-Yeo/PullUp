import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import type { Toast } from './Toast'

const ToastContext = createContext<any>(null)

const AUTO_DISMISS_MS = 3000

let toastId = 0

function nextToastId() {
  toastId += 1
  return toastId
}

export function ToastProvider({ children } : any) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast : Toast) => toast.id !== id))
  }, [])

  const showToast = useCallback((
    { message, 
      variant = 'success', 
      autoDismiss = true 
    } : 
    {
      message: string;
      variant: string;
      autoDismiss: boolean;  
    }
  ) => {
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
          sx={{
            bottom: `${24 + index * 72}px !important`,
            pointerEvents: 'none',
          }}
        >
          <Alert
            severity={toast.variant === 'error' ? 'error' : 'success'}
            variant="filled"
            onClose={() => dismissToast(toast.id)}
            sx={{ width: '100%', pointerEvents: 'auto' }}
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
