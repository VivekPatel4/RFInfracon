import React, { Suspense } from "react";
import { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Thank You | RF Infracon",
  description:
    "Thank you for contacting RF Infracon. Our engineering team will get back to you shortly.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const LoadingFallback = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 py-16 px-4">
      <div className="w-12 h-12 border-4 border-[#ba2028]/20 border-t-[#ba2028] rounded-full animate-spin" />
    </div>
  );
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Suspense fallback={<LoadingFallback />}>
        <ThankYouClient />
      </Suspense>
    </main>
  );
}
