import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useEffect, useMemo, useState } from 'react';
import InviteePicker from '../invitee/InviteePicker'

import { useToast } from '../toast/ToastProvider';
import { useSelector } from 'react-redux'
import { MOCK_FRIENDS, MOCK_USER } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import AppModal from '../modal/AppModal'
import { useModal, MODALS } from '../modal/ModalContext';

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function InviteModal() {
  const { showToast } = useToast()

  const { activeModal, closeModal } = useModal()
  const isOpen = (activeModal === MODALS.INVITE_PLUS_ONE)

  const [inviteeIds, setInviteeIds] = useState(() =>
    isMockApiEnabled() ? getAllFriendIds() : [],
  )

  const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
  const rawFriends = useSelector((state : any) => state.user.currentUser.friends)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  const handleConfirm = (ids: string[]) => {
    {/* TODO: send request after selection */}

    setInviteeIds(ids);

    showToast({
      message: "Waiting for host to accept invitee.",
      variant: 'success',
      autoDismiss: true,
    })

    closeModal()
  }

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
  }, [userId])
    
  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title='Invite Plus-One'
    >

      {/* TODO: limit to 1 person only */}
      <InviteePicker
        friends={friends}
        socialCircles={[]}
        selectedIds={inviteeIds}
        onCancel={closeModal}
        onConfirm={handleConfirm}
      />

    </AppModal>
  )
}

export default InviteModal
