import Dialog from '@mui/material/Dialog'
import { IconButton } from '@mui/material'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useInviteModal } from './InviteModalContext'
import InviteePreview from '../invitee/InviteePreview'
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
      maxWidth="md"
      fullWidth
      aria-labelledby="invite-modal"
    >
        <DialogTitle id="invite-modal">Invite to Pullup</DialogTitle>
        <IconButton
            aria-label="close"
            onClick={closeInviteModal}
            sx={(theme) => ({
                position: 'absolute',
                right: 8,
                top: 8,
                color: theme.palette.grey[500],
            })}
            >
                x
            </IconButton>
        <DialogContent dividers>
            {/* TODO: fixing this modal for the next PR */}
            placeholder
            {/* <InviteePreview
                selectedIds={inviteeIds}
                onChange={setInviteeIds}
                error={undefined}
            /> */}
        </DialogContent>
        <div className="button-row" style={{width: '40%', padding:'8px'}}>
            <button className="invite-button" onClick={closeInviteModal} >
                Confirm
            </button>
        </div>
    </Dialog>
  )
}

export default InviteModal
