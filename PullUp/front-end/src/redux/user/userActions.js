import { store } from "../Store";
import {
    createUserThunk,
    updateUserThunk,
    getUserThunk,
    deleteUserThunk,
    getUserViaAuthIdThunk
} from "./userSlice";

export const createUser = async (name, authId, email, age) => {
    return await store.dispatch(createUserThunk({ name, authId, email, age })).unwrap();
};

export const updateUser = async (userId, userData) => {
    return await store.dispatch(updateUserThunk({ userId, userData })).unwrap();
};

export const getUser = async (userId) => {
    return await store.dispatch(getUserThunk(userId)).unwrap();
};

export const getUserViaAuthId = async (authId) => {
    return await store.dispatch(getUserViaAuthIdThunk(authId)).unwrap();
};

export const deleteUser = async (userId) => {
    return await store.dispatch(deleteUserThunk(userId)).unwrap();
};