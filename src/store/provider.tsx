"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { useEffect } from "react";
import { fetchContactInfo } from "./Slice/contactInfoSlice";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        store.dispatch(fetchContactInfo());
    }, []);

    return <Provider store={store}>{children}</Provider>;
}
