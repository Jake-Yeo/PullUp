import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Portal from '@mui/material/Portal'
import Snackbar from '@mui/material/Snackbar'
import type { Toast } from './Toast'

const ToastContext = createContext<any>(null)

const AUTO_DISMISS_MS = 3000

let toastId = 0

function nextToastId() {
  toastId += 1
  return toastId
}

/**
 * MUI Modal/Drawer sets aria-hidden on body siblings (including portaled Snackbars).
 * Keep toasts readable by AT and Playwright getByRole('alert') while a drawer is open.
 */
function unveilSnackbars() {
  document.querySelectorAll('.MuiSnackbar-root[aria-hidden="true"]').forEach((el) => {
    el.removeAttribute('aria-hidden')
  })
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

  useEffect(() => {
    unveilSnackbars()
    const observer = new MutationObserver(unveilSnackbars)
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['aria-hidden'],
    })
    return () => observer.disconnect()
  }, [toasts])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toasts.map((toast, index) => (
        // Portal outside #root — Drawer sets aria-hidden on #root and would hide in-tree toasts.
        <Portal key={toast.id}>
          <Snackbar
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
              // Stay above MUI Drawer (1200) while a pullup details panel is open
              zIndex: (theme) => theme.zIndex.drawer + 2,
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
        </Portal>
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
