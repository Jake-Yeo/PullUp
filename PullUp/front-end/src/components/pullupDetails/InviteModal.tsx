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

import { createInvitation } from '../../redux/pullup/pullupActions';
import { getInvitees } from '../../redux/pullup/pullupActions';

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function InviteModal() {
  const { showToast } = useToast()

  const { activeModal, closeModal, modalData } = useModal()
  const isOpen = (activeModal === MODALS.INVITE_PLUS_ONE)

  const pullupId = modalData

  const [inviteeIds, setInviteeIds] = useState(() =>
    isMockApiEnabled() ? getAllFriendIds() : [],
  )

  const [hostInviteeIds, setHostInviteeIds] = useState<string[]>([])

  const userId = useSelector((state: any) => state.user.currentUser._id) || MOCK_USER.id
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  useEffect(() => {
    if (!isOpen || !pullupId) return

    async function loadInvitees() {
      const invitees = await getInvitees(pullupId)
      setHostInviteeIds(invitees)
    }
    loadInvitees()
  }, [isOpen, pullupId])

  const handleConfirm = async(ids: string[]) => {  
    try {
      // TODO: remove previously selected plus-one from invitees list
      setInviteeIds(ids);
      await createInvitation(pullupId, ids);

      showToast({
        message: "Plus-one invited.",
        variant: 'success',
        autoDismiss: true,
      })

      closeModal()

    } catch (err) {
      console.error("invite plus-one failed:", err)

      showToast({
        message: 'Failed to invite plus-one.',
        variant: 'error',
        autoDismiss: true,
      })
    }
  }

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    if (userId) {
      getFriends(userId)
    }
  }, [userId])

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title='Invite Plus-One'
    >

      <InviteePicker
        friends={friends}
        socialCircles={[]}
        selectedIds={inviteeIds}
        onCancel={closeModal}
        onConfirm={handleConfirm}
        isPlusOne={true}
        disabledIds={hostInviteeIds}
      />

    </AppModal>
  )
}

export default InviteModal
