import { useEffect, useState } from 'react'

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
		} catch (err) {
			console.error('Error updating RSVP:', err)
			setIsGoing(!nextRsvpd)
		} finally {
			setIsUpdating(false)
		}
	}

  return (
    <button
      type="button"
      className={isGoing ? 'goingBtn' : 'rsvpBtn'}
      onClick={handleRsvpClick}
      disabled={disabled || isUpdating}
    >
      {isGoing ? "I'm Going" : 'RSVP'}
    </button>
  )
}

export default RsvpButton