"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const FloatingContactButtons = dynamic(
    () => import("@/components/Layout/FloatingContactButtons"),
    { ssr: false }
);

const ProjectReviewModal = dynamic(
    () => import("@/components/Layout/ProjectReviewModal"),
    { ssr: false }
);

const Footer = dynamic(() => import("@/components/Footer/Footer"), {
    ssr: true,
});

interface ClientLayoutProps {
    children: React.ReactNode;
    header: React.ReactNode;
}

const GlobalLoader = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[99999] bg-white flex justify-center items-center">
            <div className="w-10 h-10 border-[3px] border-[#EBCDCF] border-t-[#ba2028] rounded-full animate-spin"></div>
        </div>
    );
};

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    header,
}) => {
    const pathname = usePathname();
    const [hostname, setHostname] = useState<string>("");

    useEffect(() => {
        if (typeof window !== "undefined") {
            setHostname(window.location.hostname);

            // Handler for ChunkLoadError / stale deployment files
            const isChunkLoadError = (msg?: string) => {
                if (!msg) return false;
                return (
                    /Loading chunk/i.test(msg) ||
                    /ChunkLoadError/i.test(msg) ||
                    /Failed to fetch dynamically imported module/i.test(msg) ||
                    /error loading dynamically imported module/i.test(msg) ||
                    /Importing a module script failed/i.test(msg)
                );
            };

            const handleError = (e: ErrorEvent) => {
                if (isChunkLoadError(e.message) || isChunkLoadError(e.error?.message)) {
                    const lastReload = sessionStorage.getItem("chunk_reload_key");
                    if (lastReload !== window.location.href) {
                        sessionStorage.setItem("chunk_reload_key", window.location.href);
                        window.location.reload();
                    }
                }
            };

            const handleRejection = (e: PromiseRejectionEvent) => {
                const reason = e.reason?.message || String(e.reason || "");
                if (isChunkLoadError(reason)) {
                    const lastReload = sessionStorage.getItem("chunk_reload_key");
                    if (lastReload !== window.location.href) {
                        sessionStorage.setItem("chunk_reload_key", window.location.href);
                        window.location.reload();
                    }
                }
            };

            window.addEventListener("error", handleError);
            window.addEventListener("unhandledrejection", handleRejection);

            // Clear reload flag on normal smooth load
            sessionStorage.removeItem("chunk_reload_key");

            return () => {
                window.removeEventListener("error", handleError);
                window.removeEventListener("unhandledrejection", handleRejection);
            };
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
            {!hideLayout && <Footer />}
            <FloatingContactButtons />
            <ProjectReviewModal />
        </>
    );
};

export default ClientLayout;

