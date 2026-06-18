import { useEffect } from 'react'

const AUTO_DISMISS_MS = 3000

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast.autoDismiss) return undefined

    const timer = window.setTimeout(onDismiss, AUTO_DISMISS_MS)
    return () => window.clearTimeout(timer)
  }, [toast.autoDismiss, onDismiss])

  return (
    <div className={`toast toast${toast.variant === 'error' ? 'Error' : 'Success'}`} role="status">
      <span className="toastMessage">{toast.message}</span>
      {!toast.autoDismiss && (
        <button type="button" className="toastDismiss" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  )
}

export default Toast
