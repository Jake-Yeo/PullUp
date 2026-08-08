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
import '../createPullup/ModalForm.css'

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function InviteModal() {
  const { showToast } = useToast()

  const { activeModal, closeModal, modalData, notifyPullupAction } = useModal()
  const isOpen = (activeModal === MODALS.INVITE_PLUS_ONE)
  const { pullupId, hostId } = modalData ?? {}

  const [pendingPlusOne, setPendingPlusOne] = useState<string | null>(null)
  const [showReplaceModal, setShowReplaceModal] = useState(false)
  const [showRemoveModal, setShowRemoveModal] = useState(false)
  const [inviteeIds, setInviteeIds] = useState(() =>
    isMockApiEnabled() ? getAllFriendIds() : [],
  )
  const [pullupInvitees, setPullupInvitees] = useState<InviteePayload[]>([])

  const userId = useSelector((state: any) => state.user.currentUser?._id)
  const rawFriends = useSelector((state: any) => state.user.currentUser.friends)

  const currentPlusOne = useMemo(
    () =>  pullupInvitees.find(invitee => invitee.extendedBy === userId),
    [pullupInvitees, userId]
  )

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  const disabledInviteeIds = useMemo(
    () => [
      ...new Set([
        ...pullupInvitees
          .filter(invitee => (invitee.extendedBy !== userId))
          .map(invitee => invitee.inviteeId),
        hostId
      ].filter((id: string) => Boolean(id))),
    ],
    [pullupInvitees, userId, hostId]
  )

  useEffect(() => {
    if (!isOpen || !pullupId) return

    async function loadInvitees() {
      const invitees = await getInvitees(pullupId)
      setPullupInvitees(invitees)

      const existingPlusOne = invitees.find(invitee => (invitee.extendedBy === userId))
      if (existingPlusOne) {
        setInviteeIds([existingPlusOne.inviteeId])
      } else {
        setInviteeIds([])
      }
    }
    loadInvitees()
  }, [isOpen, pullupId])

  const resetReplaceModal = () => {
    setPendingPlusOne(null)
    setShowReplaceModal(false)
  }

  const handleConfirm = async(ids: string[]) => {  
    try {
      // User deselects their current plus-one
      if (currentPlusOne && ids.length === 0) {
        setShowRemoveModal(true)
        return
      }
      
      // User picked someone else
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
    resetReplaceModal()
  }

  const handleRemove = async () => {
    if (!currentPlusOne) return
    await removeInvitations(pullupId, [currentPlusOne.inviteeId])
    notifyPullupAction()

    showToast({
      message: "Plus-one removed.",
      variant: 'success',
      autoDismiss: true,
    })

    setPendingPlusOne(null)
    setShowRemoveModal(false)

    closeModal()
  }

  const invitePlusOne = async (id: string) => {
    try {
      if (currentPlusOne) {
        await removeInvitations(pullupId, [currentPlusOne.inviteeId])
      }

      await createInvitation(pullupId, [{
        inviteeId: id,
        extendedBy: userId,
      }]);

      notifyPullupAction()
      setInviteeIds([id]);

      showToast({
        message: "Plus-one invited.",
        variant: 'success',
        autoDismiss: true,
      })

      closeModal()

    } catch (err) {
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
        disabledIds={disabledInviteeIds}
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
          <Button variant='outlined' onClick={resetReplaceModal}>Back</Button>
          <Button variant='contained' onClick={handleReplaceConfirm}>Confirm</Button>
        </div>
      </div>
    </AppModal>

    <AppModal
      isOpen={showRemoveModal}
      onClose={() => setShowRemoveModal(false)}
      title="Remove Plus-One"
    >
      <div className='confirmationBody'>
        <p className='confirmationMsg'>
          Are you sure you want to remove this friend as a plus-one? They will no longer see this pullup on their dashboard, unless they are invited again.
        </p>

        <div className='formActions'>
          <Button className='deleteButton' variant='contained' onClick={handleRemove}>Remove</Button>
          <Button variant='outlined' onClick={() => setShowRemoveModal(false)}>Back</Button>
        </div>
      </div>
    </AppModal>
    </>
  )
}

export default InviteModal
