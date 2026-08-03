import { Button } from "@mui/material"
import AppModal from "../modal/AppModal"

interface RemoveConfirmationProps {
  isOpen: boolean;
  inviterNames: string[];
  onClose: () => void;
  onConfirm: () => void;
}

function RemoveConfirmation({
  isOpen,
  inviterNames,
  onClose,
  onConfirm,
}: RemoveConfirmationProps) {
  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      title="Remove Invitees"
    >
      <div className='confirmationBody'>
        <p className='confirmationMsg'>
          Removing {inviterNames.join(" and ")} will remove their plus-one as well.
          They will no longer see this pullup on their dashboard, unless they are invited again.
        </p>

        <div className='formActions'>
          <Button className='deleteButton' variant='contained' onClick={onConfirm}>Remove</Button>
          <Button variant='outlined' onClick={onClose}>Back</Button>
        </div>
      </div>
    </AppModal>
  )
}

export default RemoveConfirmation