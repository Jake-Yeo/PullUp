import { useEffect } from 'react'
import { useCreatePullupModal } from './CreatePullupModalContext'
import CreatePullupForm from './CreatePullupForm'
import './CreatePullupModal.css'

function CreatePullupModal() {
  const { isOpen, closeCreateModal } = useCreatePullupModal()

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCreateModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeCreateModal])

  if (!isOpen) return null

  return (
    <div
      className="createModalBackdrop"
      onClick={closeCreateModal}
      role="presentation"
    >
      <div
        className="createModalDialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-event-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="create-event-title" className="createModalTitle">
          Create Event
        </h2>
        <CreatePullupForm onCancel={closeCreateModal} onSuccess={closeCreateModal} />
      </div>
    </div>
  )
}

export default CreatePullupModal
