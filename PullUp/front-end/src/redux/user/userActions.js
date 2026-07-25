import { store } from "../Store";
import {
    createUserThunk,
    updateUserThunk,
    getUserThunk,
    deleteUserThunk,
    getUserViaAuthIdThunk,
    doesUsernameExistThunk
} from "./userSlice";

export const createUser = async (name, username, email, age) => {
    return await store.dispatch(createUserThunk({ name, username, email, age })).unwrap();
};

export const updateUser = async (userId, name, username) => {
    return await store.dispatch(updateUserThunk({ userId, name, username })).unwrap();
};

export const getUser = async (userId) => {
    return await store.dispatch(getUserThunk(userId)).unwrap();
};

export const getUserViaAuthId = async (authId) => {
    return await store.dispatch(getUserViaAuthIdThunk(authId)).unwrap();
};

export const doesAuthIdExist = async (authId) => {
    return await store.dispatch(doesAuthIdExistThunk(authId)).unwrap();
};

export const doesUserIdExist = async (userId) => {
    return await store.dispatch(doesUserIdExistThunk(userId)).unwrap();
};

export const doesUsernameExist = async (username) => {
    return await store.dispatch(doesUsernameExistThunk(username)).unwrap();
};

export const deleteUser = async (userId) => {
    return await store.dispatch(deleteUserThunk(userId)).unwrap();
};