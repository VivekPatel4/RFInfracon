import type { Metadata } from "next";
import { Play, Open_Sans } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/store/provider";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ClientLayout from "./ClientLayout";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;


const play = Play({
  variable: "--font-play",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "RFInfracon",
  description: "RFInfracon",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${play.variable} ${openSans.variable}`}>
      <body
        suppressHydrationWarning
        className={`antialiased font-play`}
      >
        <ReduxProvider>
          <ClientLayout header={<Header />} footer={<Footer />}>
            {children}
          </ClientLayout>
        </ReduxProvider>
      </body>
    </html>
  );
}
