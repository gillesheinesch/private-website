import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { JsonLd } from "@/components/json-ld";
import { FEED_ALTERNATES, graph, personSchema, PROFILE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, websiteSchema } from "@/lib/site";
import "@/styles/globals.css";
import { GeistMono } from "geist/font/mono";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

/** Source Serif 4 variable font, self-hosted: the one typeface used across the site */
const sourceSerif = localFont({
    src: [
        { path: "../fonts/source-serif-4-latin-wght-normal.woff2", style: "normal" },
        { path: "../fonts/source-serif-4-latin-wght-italic.woff2", style: "italic" },
    ],
    weight: "200 900",
    variable: "--font-source-serif",
    display: "swap",
});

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
    themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${sourceSerif.variable} ${GeistMono.variable} overflow-x-hidden bg-white font-serif text-[1.0625rem] leading-relaxed text-ink antialiased`}
            >
                {/* Site-wide structured data: who the site is about and what it is */}
                <JsonLd data={graph(websiteSchema, personSchema)} />
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
                >
                    Skip to content
                </a>
                <Header />
                <main id="main-content">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
