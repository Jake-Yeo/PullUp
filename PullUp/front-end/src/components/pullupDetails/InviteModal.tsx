import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useEffect, useMemo, useState } from 'react';
import InviteePicker from '../invitee/InviteePicker'

import { useToast } from '../toast/ToastProvider';
import { useSelector } from 'react-redux'
import { MOCK_FRIENDS } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import AppModal from '../modal/AppModal'
import { useModal, MODALS } from '../modal/ModalContext';

import { createInvitation } from '../../redux/pullup/pullupActions';
import { getInvitees } from '../../redux/pullup/pullupActions';
import { removeInvitations } from '../../api/pullups';
import type { InviteePayload } from '../../lib/inviteeTypes';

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

  const [hostInvitees, setHostInvitees] = useState<InviteePayload[]>([])

  const hostInviteeIds = hostInvitees.map(invitee => invitee.inviteeId)
  const userId = useSelector((state: any) => state.user.currentUser?._id)
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  useEffect(() => {
    if (!isOpen || !pullupId) return

    async function loadInvitees() {
      const invitees = await getInvitees(pullupId)
      setHostInvitees(invitees)

      const currentPlusOne = invitees.find(invitee => (invitee.extendedBy === userId))
      if (currentPlusOne) {
        setInviteeIds([currentPlusOne.inviteeId])
      } else {
        setInviteeIds([])
      }
    }
    loadInvitees()
  }, [isOpen, pullupId])

  const handleConfirm = async(ids: string[]) => {  
    try {

      const currentInvites = await getInvitees(pullupId);
      const currentPlusOne = currentInvites.find(invitee => invitee.extendedBy === userId)

      if (currentPlusOne) {
        await removeInvitations(pullupId, [currentPlusOne.inviteeId])
      }

      // TODO: remove previously selected plus-one from invitees list
      console.log("BEFORE:\n", currentInvites)
      console.log("Adding:", ids)

      setInviteeIds(ids);
      await createInvitation(pullupId, [
        {
          inviteeId: ids[0],
          extendedBy: userId,
        }
      ]);

      const added = getInvitees(pullupId)

      // TODO: remove when done
      console.log("AFTER:\n", added)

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
