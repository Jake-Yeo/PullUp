import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice";
import friendReducer from "./friend/friendSlice";
import socialCircleReducer from "./socialcircle/socialCircleSlice";

export const store = configureStore({
    reducer: {
        user: userReducer,
        friend: friendReducer,
        socialCircle: socialCircleReducer,
    }
})