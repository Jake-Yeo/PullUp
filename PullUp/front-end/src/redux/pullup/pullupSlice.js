import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as pullupApi from "../../api/pullups";

export const createPullupThunk = createAsyncThunk(
    "pullup/createPullup",
    async ({ title, pullupDate, allowPlusOnes, description, lat, lng, creator, invitees }, thunkAPI) => {
        try {
            const response = await pullupApi.createPullup(title, pullupDate, allowPlusOnes, description, lat, lng, creator, invitees);
            const pullupId = response.id;
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getPullupThunk = createAsyncThunk(
    "pullup/getPullup",
    async (pullupId, thunkAPI) => {
        try {
            return await pullupApi.getPullup(pullupId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updatePullupThunk = createAsyncThunk(
    "pullup/updatePullup",
    async ({ pullupId, title, pullupDate, allowPlusOnes, description, lat, lng }, thunkAPI) => {
        try {
            return await pullupApi.updatePullup(pullupId, title, pullupDate, allowPlusOnes, description, lat, lng);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const deletePullupThunk = createAsyncThunk(
    "pullup/deletePullup",
    async (pullupId, thunkAPI) => {
        try {
            await pullupApi.deletePullup(pullupId);
            return pullupId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getRsvpsThunk = createAsyncThunk(
    "pullup/getRsvps",
    async (pullupId, thunkAPI) => {
        try {
            await pullupApi.getRsvps(pullupId);
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getInviteesThunk = createAsyncThunk(
    "pullup/getInvitees",
    async (pullupId, thunkAPI) => {
        try {
            await pullupApi.getInvitees(pullupId);
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const createInvitationThunk = createAsyncThunk(
    "pullup/createInvitation",
    async ({ pullupId, inviteeIds }, thunkAPI) => {
        try {
            await pullupApi.createInvitation(pullupId, inviteeIds);
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const removeInvitationsThunk = createAsyncThunk(
    "pullup/removeInvitations",
    async ({ pullupId, userIds }, thunkAPI) => {
        try {
            await pullupApi.removeInvitations(pullupId, userIds);
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateInvitationRsvpThunk = createAsyncThunk(
    "pullup/updateInvitationRsvp",
    async ({ pullupId, invitationId, rsvp }, thunkAPI) => {
        try {
            await pullupApi.updateInvitationRsvp(pullupId, invitationId, rsvp);
            const pullup = await pullupApi.getPullup(pullupId);
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const pullupSlice = createSlice({
    name: "pullup",
    initialState: {
        pullups: [],
        loading: false,
        error: null,
    },
    reducers: {
        setPullups: (state, action) => {
            state.pullups = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createPullupThunk.fulfilled, (state, action) => {
                state.pullups.push(action.payload);
            })
            .addCase(getPullupThunk.fulfilled, (state, action) => {
                const index = state.pullups.findIndex(p => p._id === action.payload._id);
                if (index !== -1) {
                    state.pullups[index] = action.payload;
                } else {
                    state.pullups.push(action.payload);
                }
            })
            .addCase(updatePullupThunk.fulfilled, (state, action) => {
                const index = state.pullups.findIndex(p => p._id === action.payload._id);
                if (index !== -1) {
                    state.pullups[index] = action.payload;
                }
            })
            .addCase(deletePullupThunk.fulfilled, (state, action) => {
                state.pullups = state.pullups.filter(p => p._id !== action.payload);
            })
            .addMatcher(
                (action) => action.type.startsWith('pullup/') && action.type.endsWith('/pending'),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('pullup/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('pullup/') && action.type.endsWith('/fulfilled'),
                (state) => {
                    state.loading = false;
                }
            );
    },
});

export const { setPullups } = pullupSlice.actions;

export default pullupSlice.reducer;
