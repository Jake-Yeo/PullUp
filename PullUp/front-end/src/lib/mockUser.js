export const DEV_USER_ID =
  import.meta.env.VITE_DEV_USER_ID ?? '000000000000000000000001'

export const MOCK_USER = {
  id: DEV_USER_ID,
  name: import.meta.env.VITE_DEV_USER_NAME ?? 'Alice',
}

export const MOCK_FRIENDS = [
  { id: 'friend-molly', name: 'Molly Liao' },
  { id: 'friend-jake', name: 'Jake Yeo' },
  { id: 'friend-heaton', name: 'Heaton Chan' },
  { id: 'friend-david', name: 'David Falade' },
  { id: 'friend-daniel', name: 'Daniel Lee' },
  { id: 'friend-a', name: 'Friend A' },
  { id: 'friend-b', name: 'Friend B' },
  { id: 'friend-c', name: 'Friend C' },
  { id: 'friend-d', name: 'Friend D' },
  { id: 'friend-e', name: 'Friend E' },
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
