import { store } from "../Store";
import {
    createPullupThunk,
    getPullupThunk,
    updatePullupThunk,
    deletePullupThunk,
    getRsvpsThunk,
    getInviteesThunk,
    createInvitationThunk,
    removeInvitationsThunk,
    updateInvitationRsvpThunk,
} from "./pullupSlice";

export const createPullup = async (title, pullupDate, allowPlusOnes, description, location, creator, invitees) => {
    return await store.dispatch(createPullupThunk({ title, pullupDate, allowPlusOnes, description, location, creator, invitees })).unwrap();
};

export const getPullup = async (pullupId) => {
    return await store.dispatch(getPullupThunk(pullupId)).unwrap();
};

export const updatePullup = async (pullupId, title, pullupDate, allowPlusOnes, description, location) => {
    return await store.dispatch(updatePullupThunk({ pullupId, title, pullupDate, allowPlusOnes, description, location })).unwrap();
};

export const deletePullup = async (pullupId) => {
    return await store.dispatch(deletePullupThunk(pullupId)).unwrap();
};

export const getRsvps = async (pullupId) => {
    return await store.dispatch(getRsvpsThunk(pullupId)).unwrap();
};

export const getInvitees = async (pullupId) => {
    return await store.dispatch(getInviteesThunk(pullupId)).unwrap();
};

export const createInvitation = async (pullupId, inviteeIds) => {
    return await store.dispatch(createInvitationThunk({ pullupId, inviteeIds })).unwrap();
};

export const removeInvitations = async (pullupId, userIds) => {
    return await store.dispatch(removeInvitationsThunk({ pullupId, userIds })).unwrap();
};

export const updateInvitationRsvp = async (pullupId, invitationId, rsvp) => {
    return await store.dispatch(updateInvitationRsvpThunk({ pullupId, invitationId, rsvp })).unwrap();
};
