import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice";
import friendReducer from "./friend/friendSlice";

export const store = configureStore({
    reducer: {
        user: userReducer,
        friend: friendReducer,
    }
})