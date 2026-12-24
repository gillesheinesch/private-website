import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "@/styles/globals.css";
import { GeistMono } from "geist/font/mono";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

/**
 * Archivo variable font, self-hosted. One family covers the whole site: its width axis gives
 * condensed headlines (see `.display` in globals.css) and regular-width body text.
 */
const archivo = localFont({
    src: [
        { path: "../fonts/archivo-latin-wdth-normal.woff2", style: "normal" },
        { path: "../fonts/archivo-latin-wdth-italic.woff2", style: "italic" },
    ],
    weight: "100 900",
    declarations: [{ prop: "font-stretch", value: "62% 125%" }],
    variable: "--font-archivo",
    display: "swap",
});

/** Base URL for absolute OG/Twitter links — use NEXT_PUBLIC_SITE_URL or fallback */
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://heinesch.com";

export const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),
    title: {
        default: "Gilles Heinesch",
        template: "%s | Gilles Heinesch",
    },
    description:
        "Gilles Heinesch — First Officer on the Boeing 737 at Luxair and co-founder of Pilotflows, building software for pilots and flight crews.",
    keywords: ["Gilles Heinesch", "pilot", "First Officer", "Boeing 737", "Luxair", "Pilotflows", "aviation software", "Luxembourg"],
    authors: [{ name: "Gilles Heinesch" }],
    robots: { index: true, follow: true },
    icons: {
        apple: "/images/gillesheinesch.png",
    },
    openGraph: {
        type: "website",
        url: "/",
        siteName: "Gilles Heinesch",
        images: [{ url: "/images/gillesheinesch.png", alt: "Gilles Heinesch" }],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: "#eef2f3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${archivo.variable} ${GeistMono.variable} overflow-x-hidden bg-paper font-sans text-ink antialiased`}
            >
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-sheet"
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
