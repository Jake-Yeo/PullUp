import { useEffect, useState } from 'react'
import { useToast } from '../toast/ToastProvider'

interface RsvpButtonProps {
  isGoing: boolean;
  disabled?: boolean;
  onChange: (nextRsvp: boolean) => Promise<void>;
}

function RsvpButton({
  isGoing: hasRsvpd,
  disabled = false,
  onChange
} : RsvpButtonProps) {
  const { showToast } = useToast()

  const [isGoing, setIsGoing] = useState(hasRsvpd)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    setIsGoing(hasRsvpd)
  }, [hasRsvpd])

  const handleRsvpClick = async (event: React.MouseEvent<Element, MouseEvent>) => {
    event.stopPropagation()

    if (disabled || isUpdating) return

    const nextRsvpd = !isGoing
    setIsGoing(nextRsvpd)
    setIsUpdating(true)

    try {
      await onChange(nextRsvpd)

      showToast({
        message: nextRsvpd
          ? "You're going!"
          : "No longer going.",
        variant: 'success',
        autoDismiss: true,
        duration: 10000,
      })
    } catch (err) {
      setIsGoing(!nextRsvpd)
      showToast({
        message: nextRsvpd ? "Failed to RSVP. Please try again later!" : "Failed to un-RSVP. Please try again later!",
        variant: 'error',
        autoDismiss: true,
      }); 
    } finally {
      setIsUpdating(false)
    }
  }

  const getTooltip = () => {
    var tooltip : string = '';
    
    if (isUpdating)
      tooltip = '';
    else if (isGoing) 
      tooltip = 'Remove RSVP for this pullup';
    else
      tooltip = 'RSVP for this pullup';

    return tooltip;
  }

  return (
    <button
      type="button"
      className={isGoing ? 'goingBtn' : 'rsvpBtn'}
      onClick={handleRsvpClick}
      disabled={disabled || isUpdating}
      title={getTooltip()}
    >
      {isGoing ? "RSVP'd" : 'RSVP'}
    </button>
  )
}

export default RsvpButton