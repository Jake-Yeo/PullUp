import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as userApi from "../../api/users";

export const createUserThunk = createAsyncThunk(
    "user/createUser",
    async ({ name, username, email, age }, thunkAPI) => {
        try {
            return await userApi.createUser(name, username, email, age);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserThunk = createAsyncThunk(
    "user/updateUser",
    async ({ userId, name, username }, thunkAPI) => {
        try {
            return await userApi.updateUser(userId, name, username);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getUserThunk = createAsyncThunk(
    "user/getUser",
    async (userId, thunkAPI) => {
        try {
            return await userApi.getUser(userId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getUserViaAuthIdThunk = createAsyncThunk(
    "user/getUserViaAuthId",
    async (authId, thunkAPI) => {
        try {
            return await userApi.getUserViaAuthId(authId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);


export const deleteUserThunk = createAsyncThunk(
    "user/deleteUser",
    async (userId, thunkAPI) => {
        try {
            return await userApi.deleteUser(userId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const doesAuthIdExistThunk = createAsyncThunk(
    "user/doesAuthIdExist",
    async (authId, thunkAPI) => {
        try {
            return await userApi.doesAuthIdExist(authId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const doesUserIdExistThunk = createAsyncThunk(
    "user/doesUserIdExist",
    async (userId, thunkAPI) => {
        try {
            return await userApi.doesUserIdExist(userId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);


export const doesUsernameExistThunk = createAsyncThunk(
    "user/doesUsernameExist",
    async (username, thunkAPI) => {
        try {
            return await userApi.doesUsernameExist(username);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const userSlice = createSlice({
    name: "user",
    initialState: {
        currentUser: {
            _id: "",
            name: "",
            email: "",
            age: null,
            friends: [],
            socialCircles: [],
        },
        loading: false,
        error: null,
    },
    reducers: {
        setFriends: (state, action) => {
            state.currentUser.friends = action.payload;
        },
        setSocialCircles: (state, action) => {
            state.currentUser.socialCircles = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createUserThunk.fulfilled, (state, action) => {
                state.currentUser = action.payload;
            })
            .addCase(getUserThunk.fulfilled, (state, action) => {
                state.currentUser = action.payload;
            })
            .addCase(getUserViaAuthIdThunk.fulfilled, (state, action) => {
                if (action.payload?.exists && action.payload?.user) {
                    state.currentUser = action.payload.user;
                }
            })
            .addCase(updateUserThunk.fulfilled, (state, action) => {
                state.currentUser = action.payload;
            })
            .addCase(deleteUserThunk.fulfilled, (state) => {
                state.currentUser = {};
            })
            .addMatcher(
                (action) => action.type.startsWith('user/') && action.type.endsWith('/pending'),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('user/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('user/') && action.type.endsWith('/fulfilled'),
                (state) => {
                    state.loading = false;
                }
            );
    },
});

export const { setFriends, setSocialCircles } = userSlice.actions;

export default userSlice.reducer;