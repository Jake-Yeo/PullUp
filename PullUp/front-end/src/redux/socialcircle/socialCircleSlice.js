import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as socialCircleApi from "../../api/socialCircles";
import { setSocialCircles } from "../user/userSlice";

export const getSocialCirclesThunk = createAsyncThunk(
    "socialCircle/getSocialCircles",
    async (userId, thunkAPI) => {
        try {
            const circles = await socialCircleApi.getSocialCircles(userId);
            thunkAPI.dispatch(setSocialCircles(circles));
            return circles;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const createSocialCircleThunk = createAsyncThunk(
    "socialCircle/createSocialCircle",
    async ({ userId, name }, thunkAPI) => {
        try {
            const circles = await socialCircleApi.createSocialCircle(userId, name);
            thunkAPI.dispatch(setSocialCircles(circles));
            return circles;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getSocialCircleMembersThunk = createAsyncThunk(
    "socialCircle/getSocialCircleMembers",
    async ({ userId, socialCircleId }, thunkAPI) => {
        try {
            const members = await socialCircleApi.getSocialCircleMembers(userId, socialCircleId);
            const circles = await socialCircleApi.getSocialCircles(userId);
            thunkAPI.dispatch(setSocialCircles(circles));
            return members;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateSocialCircleThunk = createAsyncThunk(
    "socialCircle/updateSocialCircle",
    async ({ userId, socialCircleId, action, memberId }, thunkAPI) => {
        try {
            const updatedCircle = await socialCircleApi.updateSocialCircle(userId, socialCircleId, action, memberId);
            const circles = await socialCircleApi.getSocialCircles(userId);
            thunkAPI.dispatch(setSocialCircles(updatedCircle));
            return updatedCircle;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const deleteSocialCircleThunk = createAsyncThunk(
    "socialCircle/deleteSocialCircle",
    async ({ userId, socialCircleId }, thunkAPI) => {
        try {
            const circles = await socialCircleApi.deleteSocialCircle(userId, socialCircleId);
            thunkAPI.dispatch(setSocialCircles(circles));
            return circles;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const socialCircleSlice = createSlice({
    name: "socialCircle",
    initialState: {
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addMatcher(
                (action) => action.type.startsWith('socialCircle/') && action.type.endsWith('/pending'),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('socialCircle/') && action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )
            .addMatcher(
                (action) => action.type.startsWith('socialCircle/') && action.type.endsWith('/fulfilled'),
                (state) => {
                    state.loading = false;
                }
            );
    },
});

export default socialCircleSlice.reducer;
