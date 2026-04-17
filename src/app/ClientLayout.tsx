"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import FloatingContactButtons from "@/components/Layout/FloatingContactButtons";

interface ClientLayoutProps {
    children: React.ReactNode;
    header: React.ReactNode;
    footer: React.ReactNode;
}

const GlobalLoader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isRemoving, setIsRemoving] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsRemoving(true);
            setTimeout(() => {
                setIsLoading(false);
            }, 500);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    if (!isLoading) return null;

    return (
        <div className={`fixed inset-0 z-[99999] bg-white flex justify-center items-center transition-opacity duration-500 ${isRemoving ? 'opacity-0' : 'opacity-100'}`}>
            <div className="w-10 h-10 border-[3px] border-[#EBCDCF] border-t-[#ba2028] rounded-full animate-spin"></div>
        </div>
    );
};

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
            <GlobalLoader />
            {!hideLayout && header}
            {children}
            {!hideLayout && footer}
            <FloatingContactButtons />
        </>
    );
};

export default ClientLayout;
