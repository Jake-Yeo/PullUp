import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as rsvpApi from "../../api/rsvps";
import { setPullups } from "../pullup/pullupSlice";

const RSVP_LIST_TYPES = ["invitation", "rsvp", "upcoming", "hosted"];

const emptyListsByType = () =>
    Object.fromEntries(RSVP_LIST_TYPES.map((type) => [type, []]));

function pullupIdsMatch(left, right) {
    return String(left) === String(right);
}

function updatePullupInLists(listsByType, pullup) {
    for (const type of RSVP_LIST_TYPES) {
        const index = listsByType[type].findIndex((entry) =>
            pullupIdsMatch(entry._id, pullup._id),
        );
        if (index !== -1) {
            listsByType[type][index] = pullup;
        }
    }
}

export const getUserRsvpsThunk = createAsyncThunk(
    "rsvp/getUserRsvps",
    async ({ userId, type }, thunkAPI) => {
        try {
            const fetchedPullups = await rsvpApi.getUserRsvps(userId, type);
            const state = thunkAPI.getState();
            const pullups = [...state.pullup.pullups];
            for (const fetchedPullup of fetchedPullups) {
                const index = pullups.findIndex((entry) =>
                    pullupIdsMatch(entry._id, fetchedPullup._id),
                );
                if (index !== -1) {
                    pullups[index] = fetchedPullup;
                } else {
                    pullups.push(fetchedPullup);
                }
            }
            thunkAPI.dispatch(setPullups(pullups));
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
            const pullups = [...state.pullup.pullups];
            const index = pullups.findIndex((entry) =>
                pullupIdsMatch(entry._id, pullup._id),
            );
            if (index !== -1) {
                pullups[index] = pullup;
            } else {
                pullups.push(pullup);
            }
            thunkAPI.dispatch(setPullups(pullups));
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
        listsByType: emptyListsByType(),
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getUserRsvpsThunk.fulfilled, (state, action) => {
                const { type } = action.meta.arg;
                state.listsByType[type] = action.payload;
            })
            .addCase(updateUserRsvpThunk.fulfilled, (state, action) => {
                updatePullupInLists(state.listsByType, action.payload);
            })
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
