"use client";

import React from "react";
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

    const noLayoutPaths = ["/landing-page", "/pebgujarat"];
    const isNoLayoutPage = noLayoutPaths.includes(pathname);

    return (
        <>
            {!isNoLayoutPage && header}
            {children}
            {!isNoLayoutPage && footer}
        </>
    );
};

export default ClientLayout;
