export const DEV_USER_ID =
  import.meta.env.VITE_DEV_USER_ID ?? '000000000000000000000001'

export const MOCK_USER = {
  id: DEV_USER_ID,
  name: import.meta.env.VITE_DEV_USER_NAME ?? 'Alice',
}

export const MOCK_FRIENDS = [
  { id: '000000000000000000000001', name: 'Alice' },
  { id: '000000000000000000000002', name: 'Bob' },
  { id: '000000000000000000000003', name: 'Charlie' },
  { id: '000000000000000000000004', name: 'Joe' },
]

export const MOCK_SOCIAL_CIRCLES = [
  {
    id: 'circle-study',
    name: 'Study Group',
    memberIds: ['friend-molly', 'friend-heaton', 'friend-jake'],
  },
  {
    id: 'circle-soccer',
    name: 'Soccer',
    memberIds: ['friend-daniel', 'friend-david', 'friend-jake'],
  },
]

export function getDefaultPullupTitle() {
  return `${MOCK_USER.name}'s Pullup`
}

export function getAllFriendIds() {
  return MOCK_FRIENDS.map((friend) => friend.id)
}

export function getFriendInitial(name) {
  return name.trim().charAt(0).toUpperCase()
}
