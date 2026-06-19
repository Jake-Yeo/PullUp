import { store } from "../Store";
import {
    getUserRsvpsThunk,
    updateUserRsvpThunk,
} from "./rsvpSlice";


// type:
// "invitation" (Get all pullups you were invited to)
// "rsvp" (Get all all pullups you rsvped to)
export const getUserRsvps = async (userId, type) => {
    return await store.dispatch(getUserRsvpsThunk({ userId, type })).unwrap();
};

// actions:
// "accept" (Accept an invitation to a pullup)
// "reject" (Reject an invitation to a pullup)
export const updateUserRsvp = async (userId, pullupId, action) => {
    return await store.dispatch(updateUserRsvpThunk({ userId, pullupId, action })).unwrap();
};
