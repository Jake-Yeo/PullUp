import { store } from "../Store";
import {
    getSocialCirclesThunk,
    createSocialCircleThunk,
    getSocialCircleMembersThunk,
    updateSocialCircleThunk,
    deleteSocialCircleThunk,
} from "./socialCircleSlice";

export const getSocialCircles = async (userId) => {
    return await store.dispatch(getSocialCirclesThunk(userId)).unwrap();
};

export const createSocialCircle = async (userId, name, circleMembers) => {
    return await store.dispatch(createSocialCircleThunk({ userId, name, circleMembers })).unwrap();
};

export const getSocialCircleMembers = async (userId, socialCircleId) => {
    return await store.dispatch(getSocialCircleMembersThunk({ userId, socialCircleId })).unwrap();
};

export const updateSocialCircle = async (userId, socialCircleId, action, memberId) => {
    return await store.dispatch(updateSocialCircleThunk({ userId, socialCircleId, action, memberId })).unwrap();
};

export const deleteSocialCircle = async (userId, socialCircleId) => {
    return await store.dispatch(deleteSocialCircleThunk({ userId, socialCircleId })).unwrap();
};
