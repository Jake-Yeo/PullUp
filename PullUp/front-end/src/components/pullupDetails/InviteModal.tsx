import Dialog from '@mui/material/Dialog'
import { IconButton } from '@mui/material'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useInviteModal } from './InviteModalContext'
import InviteePreview from '../invitee/InviteePreview'
import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useEffect, useMemo, useState } from 'react';
import InviteePicker from '../invitee/InviteePicker'


import { useSelector } from 'react-redux'
import { MOCK_FRIENDS, MOCK_SOCIAL_CIRCLES, MOCK_USER } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import AppModal from '../modal/AppModal'
// import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'


function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}



function InviteModal() {
  const { isOpen, closeInviteModal } = useInviteModal()




  const [inviteeIds, setInviteeIds] = useState(() =>
        isMockApiEnabled() ? getAllFriendIds() : [],
    )

    const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
  const rawFriends = useSelector((state : any) => state.user.currentUser.friends)

    const friends = useMemo(
      () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
      [rawFriends],
    )

      useEffect(() => {
        if (isMockApiEnabled() || !userId) return
        getFriends(userId)
      }, [userId])
    
  return (
    <AppModal
        isOpen={isOpen}
        onClose={closeInviteModal}
        title='Invite Plus-One'
    >

    

    {/* // <Dialog
    //   open={isOpen}
    //   maxWidth="md"
    //   fullWidth
    //   aria-labelledby="invite-modal"
    // > */}
        {/* <DialogTitle id="invite-modal">Invite to Pullup</DialogTitle> */}
        {/* <IconButton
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
            </IconButton> */}
        {/* <DialogContent> */}
            {/* TODO: fixing this modal for the next PR */}
            {/* placeholder */}


            {/* TODO: limit to 1 person only */}
            {/* TODO: send request after selection */}
            <InviteePicker
                friends={friends}
                socialCircles={[]}
                selectedIds={inviteeIds}
                onCancel={closeInviteModal}
                onConfirm={(ids) => {
                    setInviteeIds(ids);
                    closeInviteModal()
                }}
            />



            {/* <InviteePreview
                selectedIds={inviteeIds}
                onChange={setInviteeIds}
                error={undefined}
            /> */}



        {/* </DialogContent> */}
        {/* <div className="button-row" style={{width: '40%', padding:'8px'}}>
            <button className="invite-button" onClick={closeInviteModal} >
                Confirm
            </button>
        </div> */}


    {/* // </Dialog> */}
    </AppModal>
  )
}

export default InviteModal
