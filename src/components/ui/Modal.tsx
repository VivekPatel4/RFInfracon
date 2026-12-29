"use client";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
}

const emptySubscribe = () => () => {};

const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    children,
    className = "",
}) => {
    const isMounted = React.useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        // Cleanup function to ensure scroll is restored
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isMounted || !isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-all duration-300"
                onClick={onClose}
            />

            {/* Modal Content Container */}
            <div
                className={`relative bg-(--primary-foreground) rounded-4xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 ${className}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-50 p-2 rounded-full bg-gray-400 text-white hover:bg-gray-500 transition-all cursor-pointer shadow-sm"
                    aria-label="Close modal"
                >
                    <X size={18} />
                </button>

                {children}
            </div>
        </div>,
        document.body
    );
};

export default Modal;
