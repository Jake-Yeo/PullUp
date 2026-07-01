// import { useEffect, useMemo, useRef, useState } from 'react'
// import { useSelector } from 'react-redux'

// import { isMockApiEnabled } from '../../api/createPullup'
// import { getFriends } from '../../redux/friend/friendActions'
// import { getSocialCircles } from '../../redux/socialcircle/socialCircleActions'

import {
  MOCK_FRIENDS,
  MOCK_SOCIAL_CIRCLES,
  MOCK_USER,
  getFriendInitial,
} from '../../lib/mockUser'


// function normalizeFriends(users: any[]) {
//   return (users ?? []).map((user) => ({
//     id: String(user._id ?? user.id),
//     name: user.name,
//   }))
// }

// function normalizeSocialCircles(circles: any[]) {
//   return (circles ?? []).map((circle) => ({
//     id: String(circle._id ?? circle.id),
//     name: circle.name,
//     memberIds: (circle.members ?? []).map((member: any) =>
//       String(member._id ?? member.id ?? member),
//     ),
//   }))
// }


// TODO: new invitee picker, only display circles and friends
function InviteePicker({
  friends,
  selectedIds,
  onChange,
  onBack,


  // onChange,
  // autoSelectAll = false,
  // showSocialCircles = true,
  // selectedSet,
  // toggleFriend,
  // toggleCircle,
  // isCircleFullySelected,
} : {
  friends: any[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  onBack: () => void;

  // onChange: (selectedFriends: any[]) => void;
  //   autoSelectAll: boolean;
  //   showSocialCircles: boolean;
  //   emptyMessage: string;
  //   onAddClick?: () => void;
  //   selectedSet: any;
  //   toggleFriend: any;
  //   toggleCircle: any;
  //   isCircleFullySelected: (circle: any) => boolean;
}) {

  const selectedSet = new Set(selectedIds)

  const toggleFriend = (friendId: string) => {
    if (selectedSet.has(friendId)) {
      onChange(selectedIds.filter((id) => id !== friendId))
    } else {
      onChange([...selectedIds, friendId])
    }
  }

  return (
    <div className='inviteePicker'>
      <h1>InviteePicker componenet</h1>

      <div className='circlePicker'>
        <p>circlePicker</p>
          {/* {socialCircles.map((circle: any) => {
            const active = isCircleFullySelected(circle)
            return (
              <button
                key={circle.id}
                type="button"
                className={`inviteeCircleChip${active ? ' inviteeCircleChipActive' : ''}`}
                onClick={() => toggleCircle(circle)}
              >
                {circle.name}
              </button>
            )
          })} */}
      </div>

      <div className='friendPicker'>
        <p>friendPicker</p>
        {friends.map((friend) => {
          const isSelected = selectedSet.has(friend.id)
          return (
            <button
              key={friend.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`inviteeFriendCard${isSelected ? ' inviteeFriendCardSelected' : ''}`}
              onClick={() => toggleFriend(friend.id)}
            >
              <span className="inviteeFriendAvatar" aria-hidden="true">
                {getFriendInitial(friend.name)}
              </span>
              <span className="inviteeFriendName">{friend.name}</span>
            </button>
          )
        })}
      </div>

    </div>
  )
}

export default InviteePicker