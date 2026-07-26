import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as friendApi from "../../api/friends";
import { setFriends, setSocialCircles } from "../user/userSlice";

export const getFriendsThunk = createAsyncThunk(
    "friend/getFriends",
    async (userId, thunkAPI) => {
        try {
            const friends = await friendApi.getFriends(userId);
            thunkAPI.dispatch(setFriends(friends));
            return friends;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const sendFriendRequestThunk = createAsyncThunk(
    "friend/sendFriendRequest",
    async ({ userId, friendUsername }, thunkAPI) => {
        try {
            return await friendApi.sendFriendRequest(userId, friendUsername);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const removeFriendThunk = createAsyncThunk(
    "friend/removeFriend",
    async ({ userId, friendId }, thunkAPI) => {
        try {
            const { friends, socialCircles } = await friendApi.removeFriend(userId, friendId);
            thunkAPI.dispatch(setFriends(friends));
            thunkAPI.dispatch(setSocialCircles(socialCircles));
            return { friends, socialCircles };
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

export const getFriendSocialCirclesThunk = createAsyncThunk(
    "friend/getFriendSocialCircles",
    async ({ userId, friendId }, thunkAPI) => {
        try {
            const result = await friendApi.getFriendSocialCircles(userId, friendId);
            return result;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const friendSlice = createSlice({
    name: "friend",
    initialState: {
        incomingRequests: [],
        outgoingRequests: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(sendFriendRequestThunk.fulfilled, (state, action) => {
                state.outgoingRequests.push(action.payload);
            })
            .addCase(getFriendRequestsThunk.fulfilled, (state, action) => {
                if (action.meta.arg.type === "incoming") {
                    state.incomingRequests = action.payload;
                } else {
                    state.outgoingRequests = action.payload;
                }
            })
            .addCase(handleFriendRequestThunk.fulfilled, (state, action) => {
                state.incomingRequests = state.incomingRequests.filter((req) => req._id !== action.meta.arg.requestId);
                state.outgoingRequests = state.outgoingRequests.filter((req) => req._id !== action.meta.arg.requestId)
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
