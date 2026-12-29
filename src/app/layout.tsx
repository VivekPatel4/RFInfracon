import type { Metadata } from "next";
import { Play, Open_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ReduxProvider } from "@/store/provider";
import Header from "@/components/Header/Header";
import ClientLayout from "./ClientLayout";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

const play = Play({
  variable: "--font-play",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RFInfracon",
  description: "RFInfracon",
  robots: "index, follow",
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    other: {
      "msvalidate.01": ["9D82ABDE38A599A124A7FCB1AB020BA9"],
    },
  },
};

export const revalidate = 3600;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${play.variable} ${openSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="msvalidate.01" content="9D82ABDE38A599A124A7FCB1AB020BA9" />
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": "https://www.rfinfra.com/#localbusiness",
                name: "Ridhish Factory Infracon Pvt. Ltd.",
                alternateName: "RF Infracon",
                url: "https://www.rfinfra.com",
                logo: "https://www.rfinfra.com/assets/images/logo.png",
                image: "https://www.rfinfra.com/og-image.png",
                description:
                  "Ridhish Factory Infracon is a premier industrial construction company specializing in engineered PEB structures, manufacturing units, and turnkey projects.",
                telephone: "+91 88662 01010",
                email: "info@rfinfra.com",
                priceRange: "$$$",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "A-28-29, Swastik Ind Park, Kuha Daskroi",
                  addressLocality: "Ahmedabad",
                  addressRegion: "Gujarat",
                  postalCode: "382433",
                  addressCountry: "IN",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 23.0189,
                  longitude: 72.7667,
                },
                openingHoursSpecification: {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "09:00",
                  closes: "18:00",
                },
                sameAs: [
                  "https://www.facebook.com/rfinfracon",
                  "https://www.youtube.com/@PEBFactoryGuru",
                  "https://www.linkedin.com/company/rfinfracon/",
                  "https://www.instagram.com/rfinfracon/",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://www.rfinfra.com/#organization",
                name: "Ridhish Factory Infracon Pvt. Ltd.",
                url: "https://www.rfinfra.com",
                logo: "https://www.rfinfra.com/assets/images/logo.png",
                sameAs: [
                  "https://www.facebook.com/rfinfracon",
                  "https://www.youtube.com/@PEBFactoryGuru",
                  "https://www.linkedin.com/company/rfinfracon/",
                  "https://www.instagram.com/rfinfracon/",
                ],
              },
            ]),
          }}
        />

        {/* Google Analytics */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-EC9L7J8NLM"
        ></Script>
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EC9L7J8NLM');
          `}
        </Script>

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5Q2N8V8Q');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ucnogp33a3");
          `}
        </Script>
      </head>
      <body suppressHydrationWarning className={`antialiased font-play`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5Q2N8V8Q"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ReduxProvider>
          <ClientLayout header={<Header />}>
            {children}
          </ClientLayout>
        </ReduxProvider>
      </body>
    </html>
  );
}
