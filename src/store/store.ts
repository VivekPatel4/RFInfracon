import { configureStore } from "@reduxjs/toolkit";
import contactInfoReducer from "./Slice/contactInfoSlice";
import bannerReducer from "./Slice/bannerSlice";

export const store = configureStore({
  reducer: {
    contactInfo: contactInfoReducer,
    banner: bannerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
