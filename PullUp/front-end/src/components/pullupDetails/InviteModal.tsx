import { useInviteModal } from './InviteModalContext'
import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useEffect, useMemo, useState } from 'react';
import InviteePicker from '../invitee/InviteePicker'


import { useSelector } from 'react-redux'
import { MOCK_FRIENDS, MOCK_SOCIAL_CIRCLES, MOCK_USER } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import AppModal from '../modal/AppModal'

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

    </AppModal>
  )
}

export default InviteModal
