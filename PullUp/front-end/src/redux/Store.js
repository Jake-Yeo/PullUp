import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice";
import friendReducer from "./friend/friendSlice";
import socialCircleReducer from "./socialcircle/socialCircleSlice";
import pullupReducer from "./pullup/pullupSlice";
import rsvpReducer from "./rsvp/rsvpSlice";

export const store = configureStore({
    reducer: {
        user: userReducer,
        friend: friendReducer,
        socialCircle: socialCircleReducer,
        pullup: pullupReducer,
        rsvp: rsvpReducer,
    }
})