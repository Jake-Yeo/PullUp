import { store } from "../Store";
import {
    createUserThunk,
    updateUserThunk,
    getUserThunk,
    deleteUserThunk,
    setupMockCurrentUserThunk,
} from "./userSlice";

export const createUser = async (name, email, age) => {
    return await store.dispatch(createUserThunk({ name, email, age })).unwrap();
};

export const updateUser = async (userId, userData) => {
    return await store.dispatch(updateUserThunk({ userId, userData })).unwrap();
};

export const getUser = async (userId) => {
    return await store.dispatch(getUserThunk(userId)).unwrap();
};

export const deleteUser = async (userId) => {
    return await store.dispatch(deleteUserThunk(userId)).unwrap();
};

export const setupMockCurrentUser = async () => {
    return await store.dispatch(setupMockCurrentUserThunk()).unwrap();
};
