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
import { Button } from '@mui/material';

import './InviteModal.css'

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

  const [pendingPlusOne, setPendingPlusOne] = useState<string | null>(null)
  const [showReplaceModal, setShowReplaceModal] = useState(false)
  const [inviteeIds, setInviteeIds] = useState(() =>
    isMockApiEnabled() ? getAllFriendIds() : [],
  )

  const [hostInvitees, setHostInvitees] = useState<InviteePayload[]>([])

  const hostInviteeIds = hostInvitees.map(invitee => invitee.inviteeId)
  const userId = useSelector((state: any) => state.user.currentUser?._id)
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)

  const currentPlusOne = useMemo(
    () =>  hostInvitees.find(invitee => invitee.extendedBy === userId),
    [hostInvitees, userId]
  )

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
      console.log("BEFORE:\n", hostInvitees)
      console.log("Current +1:", currentPlusOne)

      if (currentPlusOne) {
        setPendingPlusOne(ids[0])
        setShowReplaceModal(true)
        return
      }

      await invitePlusOne(ids[0])

    } catch (err) {
      showToast({
        message: 'Failed to invite plus-one.',
        variant: 'error',
        autoDismiss: true,
      })
    }
  }

  const handleReplaceConfirm = async () => {
    if (!pendingPlusOne) return
    await invitePlusOne(pendingPlusOne)

    setPendingPlusOne(null)
    setShowReplaceModal(false)
  }

  const invitePlusOne = async (id: string) => {
    try {

      console.log("Adding:", id)

      if (currentPlusOne) {
        await removeInvitations(pullupId, [currentPlusOne.inviteeId])
      }

      await createInvitation(pullupId, [{
        inviteeId: id,
        extendedBy: userId,
      }]);

      const test = getInvitees(pullupId)
      console.log("AFTER:\n", test)
      setInviteeIds([id]);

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
    <>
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

    <AppModal
      isOpen={showReplaceModal}
      onClose={() => setShowReplaceModal(false)}
      title="Change Plus-One"
    >
      <div className='confirmationBody'>
        <p className='confirmationMsg'>You have already invited a plus-one for this pullup. Inviting this friend will replace your current plus-one invitation.</p>

        <div className='inviteePickerActions'>
          <Button variant='outlined' onClick={() => {
              setPendingPlusOne(null)
              setShowReplaceModal(false)
            }}
          >
            Back
          </Button>
          <Button variant='contained' onClick={handleReplaceConfirm}>Confirm</Button>
        </div>
      </div>
    </AppModal>
    </>
  )
}

export default InviteModal
