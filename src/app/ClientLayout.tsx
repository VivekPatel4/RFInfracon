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

    const isLandingPage = pathname === "/landing-page";

    return (
        <>
            {!isLandingPage && header}
            {children}
            {!isLandingPage && footer}
        </>
    );
};

export default ClientLayout;
