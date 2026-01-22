"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { useEffect } from "react";
import { fetchContactInfo } from "./Slice/contactInfoSlice";
import { fetchBanners } from "./Slice/bannerSlice";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        store.dispatch(fetchContactInfo());
        store.dispatch(fetchBanners());
    }, []);

    return <Provider store={store}>{children}</Provider>;
}
