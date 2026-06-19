import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as friendApi from "../../api/friends";

export const getFriendsThunk = createAsyncThunk(
    "friend/getFriends",
    async (userId, thunkAPI) => {
        try {
            return await friendApi.getFriends(userId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const sendFriendRequestThunk = createAsyncThunk(
    "friend/sendFriendRequest",
    async ({ userId, friendId }, thunkAPI) => {
        try {
            return await friendApi.sendFriendRequest(userId, friendId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const removeFriendThunk = createAsyncThunk(
    "friend/removeFriend",
    async ({ userId, friendId }, thunkAPI) => {
        try {
            return await friendApi.removeFriend(userId, friendId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getFriendRequestsThunk = createAsyncThunk(
    "friend/getFriendRequests",
    async ({ userId, type }, thunkAPI) => {
        try {
            return await friendApi.getFriendRequests(userId, type);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const handleFriendRequestThunk = createAsyncThunk(
    "friend/handleFriendRequest",
    async ({ userId, requestId, action }, thunkAPI) => {
        try {
            const result = await friendApi.handleFriendRequest(userId, requestId, action);

            if (action === "accept") {
                thunkAPI.dispatch(getFriendsThunk(userId));
            }

            return result;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const friendSlice = createSlice({
    name: "friend",
    initialState: {
        friends: [],
        incomingRequests: [],
        outgoingRequests: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getFriendsThunk.fulfilled, (state, action) => {
                state.friends = action.payload;
            })
            .addCase(sendFriendRequestThunk.fulfilled, (state, action) => {
                state.outgoingRequests.push(action.payload);
            })
            .addCase(removeFriendThunk.fulfilled, (state, action) => {
                state.friends = state.friends.filter(
                    (friend) => friend._id !== action.payload._id
                );
            })
            .addCase(getFriendRequestsThunk.fulfilled, (state, action) => {
                if (action.payload.type === "incoming") {
                    state.incomingRequests = action.payload.requests;
                } else if (action.payload.type === "outgoing") {
                    state.outgoingRequests = action.payload.requests;
                }
            })
            .addCase(handleFriendRequestThunk.fulfilled, (state, action) => {
                state.incomingRequests = state.incomingRequests.filter(
                    (req) => req._id !== action.payload._id
                );
                state.outgoingRequests = state.outgoingRequests.filter(
                    (req) => req._id !== action.payload._id
                );

            })
            .addMatcher(
                (action) => action.type.startsWith('friend/') && action.type.endsWith('/pending'),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('friend/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('friend/') && action.type.endsWith('/fulfilled'),
                (state) => {
                    state.loading = false;
                }
            );
    },
});

export default friendSlice.reducer;
