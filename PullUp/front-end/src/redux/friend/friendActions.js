import { store } from "../Store";
import {
    getFriendsThunk,
    sendFriendRequestThunk,
    removeFriendThunk,
    getFriendRequestsThunk,
    handleFriendRequestThunk,
    getFriendSocialCirclesThunk,
} from "./friendSlice";

export const getFriends = async (userId) => {
    return await store.dispatch(getFriendsThunk(userId)).unwrap();
};

export const sendFriendRequest = async (userId, friendUsername) => {
    return await store.dispatch(sendFriendRequestThunk({ userId, friendUsername })).unwrap();
};

export const removeFriend = async (userId, friendId) => {
    return await store.dispatch(removeFriendThunk({ userId, friendId })).unwrap();
};

// type
// "incoming" (Get friend requests that were sent to you)
// "outgoing" (Get friend requests that you sent)
export const getFriendRequests = async (userId, type) => {
    return await store.dispatch(getFriendRequestsThunk({ userId, type })).unwrap();
};

// actions:
// "accept" (Accept a friend request)
// "reject" (Reject a friend request)
// "rescind" (Rescind a friend request you made)
export const handleFriendRequest = async (userId, requestId, action) => {
    return await store.dispatch(handleFriendRequestThunk({ userId, requestId, action })).unwrap();
};

export const getFriendSocialCircles = async (userId, friendId) => {
    return await store.dispatch(getFriendSocialCirclesThunk({ userId, friendId })).unwrap();
};
