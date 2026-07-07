import { getAllFriendIds } from '../../lib/mockUser';
import { isMockApiEnabled } from '../../api/createPullup';
import { useEffect, useMemo, useState } from 'react';
import InviteePicker from '../invitee/InviteePicker'


import { useSelector } from 'react-redux'
import { MOCK_FRIENDS, MOCK_SOCIAL_CIRCLES, MOCK_USER } from '../../lib/mockUser'
import { getFriends } from '../../redux/friend/friendActions'
import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'
import AppModal from '../modal/AppModal'
import { useModal, MODALS } from '../modal/ModalContext';
import EditPullupForm from './EditPullupForm';

function normalizeFriends(users: any[]) {
  return (users ?? []).map((user) => ({
    id: String(user._id ?? user.id),
    name: user.name,
  }))
}

function normalizeSocialCircles(circles: any[]) {
  return (circles ?? []).map((circle) => ({
    id: String(circle._id ?? circle.id),
    name: circle.name,
    memberIds: (circle.members ?? []).map((member: any) =>
      String(member._id ?? member.id ?? member),
    ),
  }))
}

function EditPullupModal() {
  const { activeModal, modalData, closeModal } = useModal()
  const isOpen = (activeModal === MODALS.EDIT_PULLUP)

  const activePullupId = modalData?.pullupId
  const pullups = useSelector((state: any) => state.pullup.pullups)
  const currentUser = useSelector((state: any) => state.user.currentUser)

  const currentPullup = pullups.find(
    (pullup: any) => String(pullup._id) === String(activePullupId),
  )
  // const [inviteeIds, setInviteeIds] = useState(() =>
  //   isMockApiEnabled() ? getAllFriendIds() : [],
  // )

  // const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
  // const rawFriends = useSelector((state : any) => state.user.currentUser.friends)

  // const friends = useMemo(
  //   () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
  //   [rawFriends],
  // )

  // useEffect(() => {
  //   if (isMockApiEnabled() || !userId) return
  //   getFriends(userId)
  // }, [userId])
    

  const userId = useSelector((state : any) => state.user.currentUser._id) || MOCK_USER.id
  const rawFriends = useSelector((state : any) => state.user.currentUser.friends)
  const rawCircles = useSelector((state : any) => state.user.currentUser.socialCircles)

  const friends = useMemo(
    () => (isMockApiEnabled() ? MOCK_FRIENDS : normalizeFriends(rawFriends)),
    [rawFriends],
  )

  const socialCircles = useMemo(
    () => (isMockApiEnabled() ? MOCK_SOCIAL_CIRCLES : normalizeSocialCircles(rawCircles)),
    [rawCircles],
  )

  useEffect(() => {
    if (isMockApiEnabled() || !userId) return
    getFriends(userId)
    getSocialCircles(userId)
  }, [userId])

  return (
    <AppModal
      isOpen={isOpen}
      onClose={closeModal}
      title='Edit Pullup'
    >

    <EditPullupForm
      pullup={currentPullup}
      friends={friends}
      socialCircles={socialCircles}
      onCancel={closeModal}
      onSuccess={closeModal}
    />

    </AppModal>
  )
}

export default EditPullupModal
