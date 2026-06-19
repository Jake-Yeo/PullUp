import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as rsvpApi from "../../api/rsvps";
import pullupSlice from "../pullup/pullupSlice";

export const getUserRsvpsThunk = createAsyncThunk(
    "rsvp/getUserRsvps",
    async ({ userId, type }, thunkAPI) => {
        try {
            const fetchedPullups = await rsvpApi.getUserRsvps(userId, type);
            const state = thunkAPI.getState();
            const pullups = [...state.pullup.pullups];
            for (const fetchedPullup of fetchedPullups) {
                const index = pullups.findIndex(p => p._id === fetchedPullup._id);
                if (index !== -1) {
                    pullups[index] = fetchedPullup;
                } else {
                    pullups.push(fetchedPullup);
                }
            }
            thunkAPI.dispatch(pullupSlice.actions.setPullups(pullups));
            return fetchedPullups;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserRsvpThunk = createAsyncThunk(
    "rsvp/updateUserRsvp",
    async ({ userId, pullupId, action }, thunkAPI) => {
        try {
            const pullup = await rsvpApi.updateUserRsvp(userId, pullupId, action);
            const state = thunkAPI.getState();
            const pullups = state.pullup.pullups;
            const index = pullups.findIndex(p => p._id === pullup._id);
            if (index !== -1) {
                pullups[index] = pullup;
            } else {
                pullups.push(pullup);
            }
            thunkAPI.dispatch(pullupSlice.actions.setPullups([...pullups]));
            return pullup;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const rsvpSlice = createSlice({
    name: "rsvp",
    initialState: {
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addMatcher(
                (action) => action.type.startsWith('rsvp/') && action.type.endsWith('/pending'),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('rsvp/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('rsvp/') && action.type.endsWith('/fulfilled'),
                (state) => {
                    state.loading = false;
                }
            );
    },
});

export default rsvpSlice.reducer;
