import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useInviteModal } from './InviteModalContext'
import InviteePicker from '../invitee/InviteePicker'
import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useState } from 'react';

function InviteModal() {
  const { isOpen, closeInviteModal } = useInviteModal()
  const [inviteeIds, setInviteeIds] = useState(() =>
        isMockApiEnabled() ? getAllFriendIds() : [],
    )

  return (
    <Dialog
      open={isOpen}
      onClose={closeInviteModal}
      maxWidth="md"
      fullWidth
      aria-labelledby="invite-modal"
    >
      <DialogTitle id="invite-modal">Invite to Pullup</DialogTitle>
      <DialogContent dividers>
        <InviteePicker
            selectedIds={inviteeIds}
            onChange={setInviteeIds}
            error={undefined}
        />
      </DialogContent>
    </Dialog>
  )
}

export default InviteModal
