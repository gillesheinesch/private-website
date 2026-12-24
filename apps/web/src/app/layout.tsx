import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MotionProvider } from "@/components/motion-provider";
import { JsonLd } from "@/components/json-ld";
import { FEED_ALTERNATES, graph, personSchema, PROFILE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, websiteSchema } from "@/lib/site";
import "@/styles/globals.css";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Gilles Heinesch | Airline pilot and software founder from Luxembourg",
        template: "%s | Gilles Heinesch",
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
        "Gilles Heinesch",
        "airline pilot",
        "Luxembourg",
        "Pilotflows",
        "aviation software",
        "pilot logbook",
        "RosterX",
        "startup founder",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    alternates: {
        types: FEED_ALTERNATES,
    },
    icons: {
        apple: PROFILE_IMAGE.path,
    },
    openGraph: {
        type: "website",
        url: "/",
        siteName: SITE_NAME,
        locale: "en_GB",
        title: "Gilles Heinesch | Airline pilot and software founder from Luxembourg",
        description: SITE_DESCRIPTION,
        images: [{ url: PROFILE_IMAGE.path, width: PROFILE_IMAGE.width, height: PROFILE_IMAGE.height, alt: SITE_NAME }],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: "#09090b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body
                className={`${GeistSans.variable} ${GeistMono.variable} min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased overflow-x-hidden`}
            >
                {/* Site-wide structured data: who the site is about and what it is */}
                <JsonLd data={graph(websiteSchema, personSchema)} />
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                    Skip to content
                </a>
                <MotionProvider>
                    <div className="content">
                        <Header />
                        <main id="main-content">{children}</main>
                        <Footer />
                    </div>
                </MotionProvider>
            </body>
        </html>
    );
}
