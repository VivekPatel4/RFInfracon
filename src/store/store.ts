import { configureStore } from "@reduxjs/toolkit";
import contactInfoReducer from "./Slice/contactInfoSlice";
import bannerReducer from "./Slice/bannerSlice";
import projectReducer from "./Slice/projectSlice";

export const store = configureStore({
  reducer: {
    contactInfo: contactInfoReducer,
    banner: bannerReducer,
    projects: projectReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
