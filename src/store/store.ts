import { configureStore } from "@reduxjs/toolkit";
import contactInfoReducer from "./Slice/contactInfoSlice";

export const store = configureStore({
  reducer: {
    contactInfo: contactInfoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
