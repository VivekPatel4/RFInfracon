"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface ClientLayoutProps {
    children: React.ReactNode;
    header: React.ReactNode;
    footer: React.ReactNode;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    header,
    footer,
}) => {
    const pathname = usePathname();
    const [hostname, setHostname] = useState<string>("");

    useEffect(() => {
        if (typeof window !== "undefined") {
            setHostname(window.location.hostname);
        }
    }, []);

    const noLayoutPaths = ["/landing-page", "/pebgujarat"];
    const isNoLayoutPath = noLayoutPaths.includes(pathname);

    const noLayoutHosts = [
        "pebcompany.rfinfra.com",
        "pebgujarat.rfinfra.com",
    ];
    const isNoLayoutHost = noLayoutHosts.includes(hostname);

    const hideLayout = isNoLayoutPath || isNoLayoutHost;

    return (
        <>
            {!hideLayout && header}
            {children}
            {!hideLayout && footer}
        </>
    );
};

export default ClientLayout;
