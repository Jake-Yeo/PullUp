import { store } from "../Store";
import {
    getUserRsvpsThunk,
    updateUserRsvpThunk,
} from "./rsvpSlice";


// type:
// "invitation" (Get all pullups you were invited to)
// "rsvp" (Get all pullups you rsvped to)
// "upcoming" (Get future pullups you host or are invited to)
// "hosted" (Get pullups you created)
export const getUserRsvps = async (userId, type) => {
    return await store.dispatch(getUserRsvpsThunk({ userId, type })).unwrap();
};

// actions:
// "accept" (Accept an invitation to a pullup)
// "reject" (Reject an invitation to a pullup)
export const updateUserRsvp = async (userId, pullupId, action) => {
    console.log(userId)
    return await store.dispatch(updateUserRsvpThunk({ userId, pullupId, action })).unwrap();
};
